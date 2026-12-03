"""Generate a public CGT crosswalk. Inputs stay private; output is allowlisted.
Usage: --audit audit.json --corpus cgt-atlas --templates templates --out cgt-atlas
"""
import argparse
from collections import Counter
from hashlib import sha256
from html import escape
import json
from pathlib import Path

LABELS = {
 'covered_alias':'已关联既有记录','covered_family':'已关联产品家族',
 'resolved_regional_event':'已补地区事件','resolved_added_record':'已补独立记录',
 'verified_missing_regional_event':'地区事件待补齐',
 'insufficient_cross_region_product_identity':'跨地区身份仍待确认',
 'covered_alias_or_link':'已关联既有记录',
 'insufficient_primary_detail_candidate':'原始资料细节不足',
 'insufficient_original_evidence_candidate':'原始证据待查',
 'verified_missing_research_record':'研究记录待补入',
 'verified_missing_gene_delivered_rna_therapy':'基因递送RNA调节记录待补入',
 'excluded_non_cgt_identity':'身份核对后不属于CGT',
 'excluded_non_cgt_scope':'属于其他治疗范围',
 'excluded_platform_not_therapy':'平台，不是疗法',
 'boundary_scope_candidate':'纳入范围仍待判断',
 'cross_node_duplicate_candidate':'疑似跨节点重复',
}
REGIONS={'US':'美国','EU':'欧盟','JP':'日本','CN':'中国','BR':'巴西','KR':'韩国','CA':'加拿大','IN':'印度','AU':'澳大利亚'}
RESOLVED={'covered_alias','covered_family','resolved_regional_event','resolved_added_record'}

def digest(path):
 return sha256(Path(path).read_bytes()).hexdigest()

def urls(values):
 return list(dict.fromkeys(u for u in values if isinstance(u,str) and u.startswith(('https://','http://'))))

def matches(row,by_id):
 return [{'record_id':m['record_id'],'name':by_id[m['record_id']]['name'],'basis':m.get('basis','editorial_crosswalk')} for m in row.get('matched_records',[])]

def verify_biomed_baseline(audit,baseline):
 provenance=json.loads((baseline/'baseline-provenance.json').read_text())
 paths={f['path'] for f in provenance['files']}
 if paths!={'data/index.json','data/migration-audit.json'}:raise ValueError('Incomplete biomed baseline')
 for f in provenance['files']:
  if digest(baseline/f['path'])!=f['sha256']:raise ValueError('Biomed baseline hash mismatch')
 original={k.rsplit('/data/',1)[-1]:v for k,v in audit['source_snapshots'].items() if '/data/' in k}
 if digest(baseline/'data/index.json')!=original['index.json']:raise ValueError('Biomed index baseline changed')
 if digest(baseline/'data/migration-audit.json')!=original['migration-audit.json'] and provenance.get('replacementForUnavailableDraft')!=original['migration-audit.json']:
  raise ValueError('Unexplained migration baseline replacement')
 migration=json.loads((baseline/'data/migration-audit.json').read_text())
 expected={m['originalNodeId']+'-example-'+str(m['originalIndex']+1) for m in migration['productSourceMapping']}
 actual=[r['example_id'] for r in audit['biomed_example_mapping']]
 if len(actual)!=len(set(actual)) or set(actual)!=expected or len(expected)!=migration['originalProductExampleCount']:
  raise ValueError('Original example identity set changed')
 provenance['originalExampleIdentityCount']=len(expected)
 return provenance

def normalise(audit,corpus,biomed_baseline):
 biomed=verify_biomed_baseline(audit,biomed_baseline)
 for name in ('therapies.json','approved-catalog.json'):
  expected=[v for k,v in audit['current_source_snapshots'].items() if k.endswith('/cgt-atlas/'+name)]
  if len(expected)!=1 or digest(corpus/name)!=expected[0]:
   raise ValueError('Crosswalk does not match current '+name)
 therapies=json.loads((corpus/'therapies.json').read_text());by_id={x['id']:x for x in therapies};ids=set(by_id)
 catalog=json.loads((corpus/'approved-catalog.json').read_text());rows=audit['catalog_mapping']
 if len({r['catalog_id'] for r in rows})!=len(rows) or {r['catalog_id'] for r in rows}!={r['id'] for r in catalog}:
  raise ValueError('Duplicate or missing catalog mapping')
 by_catalog_id={r['id']:r for r in catalog}
 for r in rows:
  original=by_catalog_id[r['catalog_id']]
  if r['catalog_name']!=original['name'] or r['region']!=original['region']:raise ValueError('Catalog identity fields differ')
  if r['classification'] in RESOLVED and not r.get('matched_records'):raise ValueError('Associated catalog entry has no therapy identity')
 for row in rows+audit['biomed_example_mapping']:
  if row['classification'] not in LABELS:raise ValueError('Unknown classification: '+row['classification'])
  if any(m['record_id'] not in ids for m in row.get('matched_records',[])):raise ValueError('Missing mapped therapy')
 cat=[{'id':r['catalog_id'],'name':r['catalog_name'],'region':r['region'],'classification':r['classification'],
       'classificationLabel':LABELS[r['classification']],'matchedRecords':matches(r,by_id),
       'sourceUrls':urls(r.get('source_urls',[])),'needsFollowUp':r['classification'] not in RESOLVED} for r in rows]
 examples=[{'id':r['example_id'],'nodeId':r['node_id'],'name':r['name'],'classification':r['classification'],
            'classificationLabel':LABELS[r['classification']],'matchedRecords':matches(r,by_id),
            'context':r.get('context',''),'scopeNote':r.get('note','关联一条记录不自动覆盖所有适应证、地区或版本。'),
            'sourceUrls':urls(r.get('source_urls',[]))} for r in audit['biomed_example_mapping']]
 matrix=[{k:r[k] for k in ('area','modality','stage','count','record_ids','classification','reason')} for r in audit['structure_matrix']]
 seen=set()
 for r in matrix:
  key=(r['area'],r['modality'],r['stage'])
  expected={t['id'] for t in therapies if (t['area'],t['modality'],t['stage'])==key}
  if key in seen or r['stage'] not in {'preclinical','clinical','approved'}:raise ValueError('Duplicate or unknown structural cell')
  seen.add(key)
  if len(r['record_ids'])!=r['count'] or len(set(r['record_ids']))!=r['count'] or set(r['record_ids'])!=expected:raise ValueError('Structural cell does not match actual therapy classification')
 expected_cells={(area,modality,stage) for area in {t['area'] for t in therapies} for modality in {t['modality'] for t in therapies} for stage in ('preclinical','clinical','approved')}
 if seen!=expected_cells:raise ValueError('Incomplete structural cross product')
 return {'schemaVersion':1,'auditedAt':audit['audited_at'],'evidenceAsOf':audit['as_of'],
  'auditVersion':audit['audit_version'],'curatedRecords':len(therapies),'biomedBaseline':biomed,
  'sourceSnapshots':{'cgt-atlas/'+n:digest(corpus/n) for n in ('therapies.json','approved-catalog.json')},
  'scope':'按已列来源逐行交叉关联；这是有边界的资料集检查，不是全球所有疗法的清单。',
  'countingNotes':['目录行按产品与监管地区计数，同一产品可以出现多次；目录收录不证明当前批准或供应。',
   '原始例证按出现次数建立交叉索引，后续拆分仍沿用原例证来源链；不等于独立产品数。关联一条记录不自动覆盖其所有适应证、地区或版本。',
   '结构格按主要疾病领域、主要技术和三种证据阶段组合；空格只表示这份资料集尚无相应记录。',
   '已关联或已补入是编辑整理状态，不表示每个科学陈述已经通过模型或独立医学审查。'],
  'catalog':cat,'biomedExamples':examples,'structureMatrix':matrix,
  'counts':{'catalog':dict(Counter(r['classification'] for r in cat)),
            'biomedExamples':dict(Counter(r['classification'] for r in examples)),
            'representedStructureCells':sum(r['count']>0 for r in matrix)}}

def bars(counts,total):
 return ''.join('<div class="coverage-bar-row"><span>'+escape(LABELS[k])+'</span><div class="coverage-bar-track" aria-hidden="true"><i style="width:'+str(round(v/total*100,3))+'%"></i></div><b>'+str(v)+'</b></div>' for k,v in counts.items())

def table_rows(data):
 out=[]
 for r in data['catalog']:
  known='、'.join('<a href="./#therapy='+escape(m['record_id'],quote=True)+'">'+escape(m['name'])+'</a>' for m in r['matchedRecords']) or '尚未确认对应记录'
  sources=' · '.join('<a href="'+escape(u,quote=True)+'" target="_blank" rel="noopener noreferrer">来源 '+str(i+1)+'</a>' for i,u in enumerate(r['sourceUrls'])) or '见目录条目'
  region=REGIONS.get(r['region'],r['region'])
  search=' '.join([r['name'],r['region'],region,r['classificationLabel'],*[m['name'] for m in r['matchedRecords']]]).lower()
  out.append('<tr data-follow-up="'+str(r['needsFollowUp']).lower()+'" data-search="'+escape(search,quote=True)+'"><th scope="row">'+escape(r['name'])+'<small>'+escape(region)+' · '+escape(r['id'])+'</small></th><td data-label="整理状态">'+escape(r['classificationLabel'])+'</td><td data-label="对应资料">'+'<span>'+known+'</span></td><td data-label="出处"><span>'+sources+'</span></td></tr>')
 return ''.join(out)

def main():
 p=argparse.ArgumentParser(description=__doc__)
 for key in ('audit','corpus','templates','out','biomed-baseline'):p.add_argument('--'+key,required=True,type=Path)
 a=p.parse_args();d=normalise(json.loads(a.audit.read_text()),a.corpus,a.biomed_baseline);d['crosswalkSha256']=digest(a.audit)
 a.out.mkdir(parents=True,exist_ok=True)
 (a.out/'coverage-audit.json').write_text(json.dumps(d,ensure_ascii=False,indent=2)+'\n')
 values={'DATE':escape(d['auditedAt']),'EVIDENCE_DATE':escape(d['evidenceAsOf']),
  'CATALOG_COUNT':str(len(d['catalog'])),'EXAMPLE_COUNT':str(len(d['biomedExamples'])),
  'CELL_COUNT':str(len(d['structureMatrix'])),'REPRESENTED':str(d['counts']['representedStructureCells']),
  'EMPTY_CELLS':str(len(d['structureMatrix'])-d['counts']['representedStructureCells']),
  'CURATED_COUNT':str(d['curatedRecords']),'PENDING_COUNT':str(sum(r['needsFollowUp'] for r in d['catalog'])),
  'ASSOCIATION_SUMMARY':('这批目录中仍有 '+str(sum(r['needsFollowUp'] for r in d['catalog']))+' 行需要补齐记录身份或地区事件关联。' if any(r['needsFollowUp'] for r in d['catalog']) else '这批目录行均已建立站内关联。关联不表示标签、供应和各项科学陈述已经全部核实。'),
  'CATALOG_BARS':bars(d['counts']['catalog'],len(d['catalog'])),
  'EXAMPLE_BARS':bars(d['counts']['biomedExamples'],len(d['biomedExamples'])),
  'ROWS':table_rows(d),'NOTES':''.join('<li>'+escape(n)+'</li>' for n in d['countingNotes'])}
 html=(a.templates/'coverage.html').read_text()
 for k,v in values.items():html=html.replace('{{'+k+'}}',v)
 if '{{' in html:raise ValueError('Unfilled template token')
 for name in ('coverage.css','coverage.js'):html=html.replace(name+'"',name+'?v='+digest(a.templates/name)[:12]+'"')
 (a.out/'coverage.html').write_text(html)
 for name in ('coverage.css','coverage.js'):(a.out/name).write_bytes((a.templates/name).read_bytes())
 print(json.dumps({k:values[k] for k in ('CATALOG_COUNT','EXAMPLE_COUNT','CELL_COUNT','CURATED_COUNT','PENDING_COUNT')}))

if __name__=='__main__':main()
