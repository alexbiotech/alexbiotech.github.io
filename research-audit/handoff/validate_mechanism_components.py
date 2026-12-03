"""Mechanism schema/provenance check; NOT scientific adjudication."""
import argparse,json,re,pathlib,hashlib
from urllib.parse import urlparse

def validate(items,enums,baselines):
 errors=[];seen=set();allowed={}
 def collect(x):
  if isinstance(x,dict):
   if isinstance(x.get('id'),str):yield x['id']
   for v in x.values():yield from collect(v)
  elif isinstance(x,list):
   for v in x:yield from collect(v)
 for records,commit in baselines:
  for rid in collect(records):allowed.setdefault(rid,set()).add(commit)
 required=set('schemaVersion recordId scope sourceRecordCommit mechanismStatus diseaseContext targets intervention rationale graph successConditions whatItDoesNotSolve failureModes evidenceBridge terms references gapNotes'.split())
 for idx,d in enumerate(items):
  loc=d.get('recordId',str(idx)) if isinstance(d,dict) else str(idx)
  def err(s):errors.append(loc+': '+s)
  def text(v,path):
   if not isinstance(v,str) or not v.strip():err(path+' needs nonempty text')
  def enum(v,key,path):
   if v not in enums.get(key,[]):err(path+' invalid '+str(v))
  if not isinstance(d,dict):err('component must be object');continue
  if set(d)!=required:err('top-level fields differ '+str(sorted(set(d)^required)))
  if d.get('schemaVersion')!='1.0':err('schemaVersion invalid')
  if loc in seen:err('duplicate recordId')
  seen.add(loc)
  if d.get('sourceRecordCommit') not in allowed.get(loc,set()):err('ID/source commit not in frozen baseline')
  enum(d.get('scope'),'scope','scope');enum(d.get('mechanismStatus'),'mechanismStatus','mechanismStatus')
  if re.search(r'REPLACE|/workspace/|/dev/shm/|resp_[0-9a-z]|sk-(?:proj|svcacct)-[A-Za-z0-9_-]{15,}',json.dumps(d,ensure_ascii=False)):err('placeholder/private data')
  refs=d.get('references',[]);source_ids=set()
  for ref in refs:
   if set(ref)!=set('id url title kind readScope checkedAt'.split()):err('reference fields differ')
   if ref.get('id') in source_ids:err('duplicate reference')
   source_ids.add(ref.get('id'));text(ref.get('id'),'reference.id');text(ref.get('title'),'reference.title')
   u=urlparse(ref.get('url',''))
   if u.scheme not in ['http','https'] or not u.netloc or u.username or u.password:err('reference URL invalid')
   enum(ref.get('kind'),'sourceKind','reference.kind');enum(ref.get('readScope'),'readScope','reference.readScope')
   if not re.fullmatch(r'\d{4}-\d{2}-\d{2}',ref.get('checkedAt','')):err('reference date invalid')
  def support(o,path):
   level=o.get('evidenceLevel');enum(level,'evidenceLevel',path);ss=o.get('sourceIds')
   if not isinstance(ss,list) or any(not isinstance(s,str) or s not in source_ids for s in ss):err(path+' unresolved sources')
   if not ss and level not in ['unknown','not_applicable']:err(path+' unsupported claim')
  def claim(o,path):
   if not isinstance(o,dict):err(path+' must be claim');return
   if set(o)!=set('text evidenceLevel sourceIds'.split()):err(path+' fields differ')
   text(o.get('text'),path);support(o,path)
  for key in ['diseaseContext','intervention','rationale']:claim(d.get(key),key)
  for key in ['successConditions','whatItDoesNotSolve','failureModes']:
   ar=d.get(key)
   if not isinstance(ar,list) or not ar:err(key+' needs nonempty list');continue
   for i,v in enumerate(ar):claim(v,key+'.'+str(i))
  eb=d.get('evidenceBridge',{})
  if not isinstance(eb,dict) or set(eb)!=set('mechanistic clinical unproven'.split()):err('evidenceBridge fields differ')
  else:
   for key,v in eb.items():claim(v,'evidenceBridge.'+key)
  ts=d.get('targets',[])
  if not ts and not d.get('gapNotes'):err('empty targets need explicit gap')
  for t in ts:
   if set(t)!=set('name kind role explanation evidenceLevel sourceIds'.split()):err('target fields differ')
   text(t.get('name'),'target.name');text(t.get('explanation'),'target.explanation');enum(t.get('kind'),'targetKind','target.kind');enum(t.get('role'),'targetRole','target.role');support(t,'target')
  g=d.get('graph',{});nodes=g.get('nodes',[]);edges=g.get('edges',[])
  if set(g)!={'nodes','edges'}:err('graph fields differ')
  if not isinstance(nodes,list) or not 3<=len(nodes)<=7:err('graph needs3–7nodes');nodes=[]
  ids=[x.get('id') for x in nodes]
  if len(set(ids))!=len(ids):err('duplicate graph nodes')
  for v in nodes:
   if set(v)!=set('id kind label detail evidenceLevel sourceIds'.split()):err('node fields differ')
   for f in ['id','label','detail']:text(v.get(f),'node.'+f)
   enum(v.get('kind'),'nodeKind','node.kind');support(v,'node')
  if not isinstance(edges,list) or not edges:err('edges missing');edges=[]
  for v in edges:
   if set(v)!=set('from to relation logic detail evidenceLevel sourceIds'.split()):err('edge fields differ')
   if v.get('from') not in ids or v.get('to') not in ids or v.get('from')==v.get('to'):err('edge endpoints invalid')
   for f in ['relation','detail']:text(v.get(f),'edge.'+f)
   enum(v.get('logic'),'edgeLogic','edge.logic');support(v,'edge')
  terms=d.get('terms',[])
  if not terms:err('terms missing')
  for t in terms:
   if set(t)!=set('term expansion explanation'.split()):err('term fields differ')
   for f in ['term','expansion','explanation']:text(t.get(f),'term.'+f)
  if not isinstance(d.get('gapNotes'),list) or any(not isinstance(x,str) for x in d.get('gapNotes',[])):err('gapNotes must be strings')
 return errors

def main():
 p=argparse.ArgumentParser();p.add_argument('--input',required=True);p.add_argument('--enums',required=True);p.add_argument('--baseline-dir',required=True);p.add_argument('--report',required=True);a=p.parse_args();bp=pathlib.Path(a.baseline_dir);baselines=[]
 for b in json.loads((bp/'manifest.json').read_text()):
  payload=(bp/b['file']).read_bytes();assert hashlib.sha256(payload).hexdigest()==b['sha256'];baselines.append((json.loads(payload),b['sourceCommit']))
 payload=pathlib.Path(a.input).read_bytes();items=json.loads(payload)
 if isinstance(items,dict):items=items.get('components',[items])
 errors=validate(items,json.loads(pathlib.Path(a.enums).read_text()),baselines)
 report={'inputSha256':hashlib.sha256(payload).hexdigest(),'count':len(items),'passed':not errors,'scope':'Structural/provenance validation, not medical review','errors':errors}
 pathlib.Path(a.report).write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n');print(json.dumps(report,ensure_ascii=False));raise SystemExit(bool(errors))
if __name__=='__main__':main()
