"""Public, allow-listed scope summaries; imported by build_research_audit."""
from collections import defaultdict

def normalise_extensions(raw,public_text,integer):
 def counts(obj,field):return {public_text(k,field,200):integer(v,field+'.'+k) for k,v in obj.items()}
 p=raw.get('reviewProgress',{});progress={k:integer(p[k],'reviewProgress.'+k) for k in ['actual_response_count','received_units','editor_bound_units','source_trace_checked_units'] if k in p}
 if p:progress.update(generatedAt=public_text(p.get('generated_at',''),'reviewProgress.generatedAt',100),actualTerminalResponseStatuses=counts(p.get('actual_terminal_response_statuses',{}),'terminalStates'),apiFailureReasons=counts(p.get('api_failure_reasons',{}),'apiFailureReasons'))
 if p:
  states=progress['actualTerminalResponseStatuses']
  if set(states)-{'completed','failed','incomplete','cancelled'}:raise ValueError('Unknown terminal API response status')
  if 'actual_response_count' not in progress or sum(states.values())!=progress['actual_response_count']:raise ValueError('Terminal API response status counts do not match actual_response_count')
 gaps=raw.get('sourceTraceGaps',{});gap={'completeResponseFieldCounts':counts(gaps.get('completeResponseFieldCounts',{}),'fieldCounts'),'reasons':counts(gaps.get('reasons',{}),'sourceTraceReasons'),'notMedicalCertification':True} if gaps else {}
 rc=raw.get('registryCoverage',{});registry={k:public_text(rc.get(k,''),'registry.'+k) for k in ['generatedAt','receiptsSnapshotAt','notice']} if rc else {};registry['counts']={}
 allowed=['prepared_units','prepared_unique_record_ids','submitted_with_response_id_units','submitted_unique_record_ids','review_received_units','records_in_received_batches','records_with_explicit_indexed_field_result','records_with_at_least_one_source_traced_field','indexed_field_results','source_traced_field_results']
 for kind in ['metadata_batch','classification_delta']:
  if kind not in rc.get('counts',{}):continue
  r=rc['counts'][kind];registry['counts'][kind]={k:integer(r[k],'registry.'+k) for k in allowed if k in r};registry['counts'][kind]['field_verdicts']=counts(r.get('field_verdicts',{}),'registry.verdicts')
 vc=raw.get('versionCoverage',{});versions={k:public_text(vc.get(k,''),'version.'+k) for k in ['generatedAt','receiptsSnapshotAt','notice']} if vc else {};versions['links']=[];versions['entityMerges']=[];versions['parentInputEvidence']=[]
 for parent in vc.get('parentInputEvidence',[]):
  versions['parentInputEvidence'].append({k:public_text(parent.get(k,''),'parentInputEvidence.'+k,400 if k=='unitId' else 64) for k in ['unitId','contentSHA256','inputSHA256','sourceQueueSHA256']})
 for m in vc.get('entityMerges',[]):
  versions['entityMerges'].append({**{k:public_text(m.get(k,''),'merge.'+k,2000) for k in ['siteId','retiredEntityId','retainedEntityId','reason']},'retiredInputPreserved':m.get('retiredInputPreserved') is True})
 for x in vc.get('links',[]):
  y={k:public_text(x.get(k,''),'version.'+k,400) for k in ['siteId','entityId','entityKind','scope','unitId','contentSHA256','inputSHA256']}
  y.update({k:x.get(k) is True for k in ['reviewReceived','editorBoundReceived','sourceTraceChecked']});y['submissionDisposition']=public_text(x.get('submissionDisposition') or '','submissionDisposition',300);y['baseRefs']=[];y['retiredIntoEntityId']=public_text(x.get('retiredIntoEntityId') or '','retiredIntoEntityId',400)
  for b in x.get('baseRefs',[]):y['baseRefs'].append({'unitId':public_text(b.get('unit_id',''),'base.unitId',400),'contentSHA256':public_text(b.get('content_sha256') or '','base.contentSHA256',100)})
  y['unresolvedFields']=[{'fieldPath':public_text(f.get('field_path') or '','fieldPath',400),'verdict':public_text(f.get('verdict') or '','verdict',100),'sourceTraceGap':bool(f.get('provenance_error'))} for f in x.get('unresolvedFields',[])]
  versions['links'].append(y)
 return {'reviewProgress':progress,'sourceTraceGaps':gap,'registryCoverage':registry,'versionCoverage':versions}

SITES={'aibio':'AI × Bio','cgt':'CGT','biomed':'生物医药研发图谱','registry':'登记资料','regulatory':'监管资料','synbio':'生物技术人物与机制','mrnax':'mRNAx','personal':'个人站'}
SCOPES={'full_snapshot':'完整输入快照','changed_fields_only':'局部科学改文','new_component':'独立说明 / 图示','added_record':'新增资料记录','metadata_only':'来源 / 目录元数据'}

def render_extensions(report,E,number):
 p=report.get('reviewProgress',{});g=report.get('sourceTraceGaps',{});rc=report.get('registryCoverage',{});vc=report.get('versionCoverage',{});out=[]
 if p:
  out.append('<section class="section review-progress"><h2>截至本次快照</h2><p class="section-intro">以下计数是不同版本的复核输入，不是独立论文、产品或试验的数量。完整输入与局部改文不可互相替代。</p><dl class="progress-numbers" data-count-unit="input-version">')
  for key,label in [('received_units','收到模型稿的输入版本'),('editor_bound_units','另有人工关联的输入版本'),('source_trace_checked_units','来源追溯检查通过的输入版本')]:out.append(f'<div><dt>{E(label)}</dt><dd>{number(p.get(key))}</dd></div>')
  out.append('</dl><p class="table-note">只有 API 实际完成，且模型、推理设置、单元 ID 与哈希符合条件的返回，才计入收到。人工关联例外单列。来源检查通过只表示引用和字段可追溯，不表示所有科学事实被确认。</p>')
  states=p.get('actualTerminalResponseStatuses',{})
  out.append('<h3>API 终态响应</h3><p class="small">以下按响应计数，与上面的输入版本数分开；一个响应可能包含多个输入单元。状态统计生成时间：<time datetime="'+E(p.get('generatedAt',''))+'">'+E(p.get('generatedAt',''))+'</time>。</p><dl class="progress-numbers response-numbers" data-count-unit="api-response">')
  for status,label in [('completed','已完成响应'),('failed','失败响应'),('incomplete','未完成响应'),('cancelled','已取消响应')]:
   if status=='cancelled' and status not in states:continue
   out.append(f'<div><dt>{E(label)}</dt><dd data-response-status="{status}">{number(states.get(status,0))}</dd></div>')
  out.append('</dl><p class="small">共 <strong data-response-total>'+number(p.get('actual_response_count'))+'</strong> 个有终态记录的响应。失败、未完成或取消的响应不计入收到模型稿；已完成响应还须通过单元 ID、哈希与模型设置检查。限次补审必须有新的实际完成回执。</p></section>')
 if vc.get('links'):
  groups=defaultdict(dict)
  for x in vc['links']:groups[(x['siteId'],x['scope'])][(x['unitId'],x['inputSHA256'])]=x
  out.append('<section class="section"><h2>完整资料与局部变化分开看</h2><p class="section-intro">版本关联表保留历史及待审输入；按“单元 ID ＋ 完整输入哈希”去重。以下是输入版本数，不是当前条目整体验证率。</p><details class="coverage-details"><summary>展开各网站的完整快照、局部修订与新增输入计数</summary><div class="table-wrap scope-table"><table><thead><tr><th>网站</th><th>输入范围</th><th>已准备版本</th><th>收到模型稿</th><th>人工关联</th><th>来源追溯检查</th></tr></thead><tbody>')
  for (site,scope),rows in sorted(groups.items()):
   v=list(rows.values());out.append(f'<tr><th data-label="网站">{E(SITES.get(site,site))}</th><td data-label="输入范围">{E(SCOPES.get(scope,scope))}</td><td data-label="已准备版本">{number(len(v))}</td><td data-label="收到模型稿">{sum(x["reviewReceived"] for x in v):,}</td><td data-label="人工关联">{sum(x["editorBoundReceived"] for x in v):,}</td><td data-label="来源追溯检查">{sum(x["sourceTraceChecked"] for x in v):,}</td></tr>')
  out.append('</tbody></table></div></details><p class="table-note">'+E(vc.get('notice',''))+' 完整映射、父版本关联和未核字段保留在下载的 JSON；不能因某张新图已有回稿，就把整项研究标为重新复核完毕。</p>')
  if vc.get('parentInputEvidence'):
   out.append('<p class="table-note">父版本按单元 ID 与正文内容哈希匹配不可变输入队列；完整输入哈希和队列文件哈希另列。这项检查只保证版本引用可追溯，不增加模型回稿或来源核验计数。</p>')
  out.append('</section>')
 if vc.get('entityMerges'):
  out.append('<section class="section"><h2>实体消重保留历史</h2><p class="section-intro">同一产品的别名或监管事件合并时，保留旧输入及关联，不把旧条目当作另一个产品。</p><ul>')
  for m in vc['entityMerges']:out.append('<li>'+E(SITES.get(m['siteId'],m['siteId']))+'：'+E(m['reason'])+'<br><small>'+E(m['retiredEntityId'])+' → '+E(m['retainedEntityId'])+'</small></li>')
  out.append('</ul></section>')
 if rc.get('counts'):
  out.append('<section class="section"><h2>登记资料：批次不等于逐条核验</h2><p class="section-intro">元数据批次与分类修订分别列出。收到 100 条输入所在批次的模型稿，并不表示 100 条都有逐行结论，也不表示每条的所有字段已核实。</p><div class="table-wrap registry-table"><table><thead><tr><th>复核范围</th><th>准备的登记记录</th><th>已回稿批次</th><th>回稿批次涉及记录</th><th>至少一个字段有明确返回</th><th>至少一个字段来源可追溯</th></tr></thead><tbody>')
  for key,r in rc['counts'].items():
   vals=[('准备的登记记录','prepared_unique_record_ids'),('已回稿批次','review_received_units'),('回稿批次涉及记录','records_in_received_batches'),('至少一个字段有明确返回','records_with_explicit_indexed_field_result'),('至少一个字段来源可追溯','records_with_at_least_one_source_traced_field')]
   out.append('<tr><th data-label="复核范围">'+('登记元数据' if key=='metadata_batch' else '分类局部修订')+'</th>'+''.join(f'<td data-label="{E(label)}">{number(r.get(k))}</td>' for label,k in vals)+'</tr>')
  out.append('</tbody></table></div><p class="table-note">'+E(rc.get('notice',''))+'</p></section>')
 if g.get('reasons'):
  labels={'Supported/conflicted field lacks accessed source from response evidence':'结论字段缺少可对应的实际访问来源','Claimed source absent from actual web-search/citation evidence':'所列来源未出现在实际检索或引用证据中','As-of boundary changed':'来源或判断改变了原输入的时间边界'}
  out.append('<section class="section"><h2>来源追溯仍有的缺口</h2><p class="section-intro">这些是已完成响应中的字段问题，和 API 是否返回分开统计。同一输入可能涉及多个字段；此表不是未解决科学争议的总数。</p><ul class="trace-gap-list">')
  for reason,n in g['reasons'].items():out.append(f'<li><span>{E(labels.get(reason,reason))}</span><strong>{number(n)} 个字段</strong></li>')
  out.append('</ul><p class="table-note">原始输入、返回和来源记录保留用于编辑追溯。字段定位或引用链通过程序检查，也不等于医学结论成立。</p></section>')
 return ''.join(out)
