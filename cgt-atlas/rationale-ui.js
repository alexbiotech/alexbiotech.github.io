/* Source-bounded explanations. No inference or external AI calls. */
(function () {
'use strict';
const evidence={established_biology:'基础生物学',preclinical:'临床前证据',human_mechanistic:'人体机制观察',clinical_outcome:'临床结局',method_report:'方法报告',hypothesis:'待检验联系',unknown:'尚未明确',not_applicable:'不适用'};
const state={records:new Map(),loading:false,loaded:false,error:'',request:null,selection:new Map(),terms:new Map()};
const array=v=>Array.isArray(v)?v:[];
const nodeKinds={disease_state:'疾病病理',target:'作用或研究对象',intervention:'干预或处理',proximal_effect:'近端效应',disease_effect:'疾病相关结果',biological_question:'生物学问题',data:'测量与资料',model_operation:'模型的计算',output:'模型输出',validation_gap:'待验证联系',measurement:'监测或测量',decision_support:'决策支持'};
const logicLabels={causal:'作用关系',recognition:'识别',replacement:'功能替代',association:'观察关联',conditional:'条件依赖',hypothesis:'假设'};
const statuses={documented:'已有机制资料',partially_understood:'机制部分明确',hypothesized:'以机制假设为主',undisclosed:'机制未公开',not_applicable:'不以治疗机制为目标'};
const sourceKinds={label:'产品说明书',regulator:'监管资料',paper:'论文',registry:'试验登记',official_resource:'官方资源',review:'综述'};
const readScopes={full_text:'全文',label:'说明书',abstract:'摘要',registry:'登记资料',official_page:'官方页面',metadata_only:'仅题录',unavailable:'未能访问'};
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const url=v=>{try{const u=new URL(v);return ['http:','https:'].includes(u.protocol)&&!u.username&&!u.password?u.href:'';}catch{return '';}};
const idKey=id=>encodeURIComponent(id).replace(/%/g,'_');
const badge=level=>`<span class="rationale-evidence evidence-${esc(level)}">${esc(evidence[level]||'支持范围待核')}</span>`;
function checkComponent(c,allowedIds){
 if(!c||c.schemaVersion!=='1.0'||!allowedIds.has(c.recordId)||!c.rationale?.text)return false;
 const nodes=array(c.graph?.nodes),refs=array(c.references);
 if(nodes.length<3||nodes.length>7||new Set(nodes.map(n=>n.id)).size!==nodes.length)return false;
 const nodeIds=new Set(nodes.map(n=>n.id)),refIds=new Set(refs.map(r=>r.id));
 if(refIds.size!==refs.length||refs.some(r=>!r.id||!url(r.url)))return false;
 const claims=[c.diseaseContext,c.intervention,c.rationale,...array(c.targets),...nodes,...array(c.graph?.edges),...array(c.successConditions),...array(c.whatItDoesNotSolve),...array(c.failureModes),...Object.values(c.evidenceBridge||{})];
 if(claims.some(v=>!v||!evidence[v.evidenceLevel]||array(v.sourceIds).some(id=>!refIds.has(id))||(!array(v.sourceIds).length&&!['unknown','not_applicable'].includes(v.evidenceLevel))))return false;
 return array(c.graph?.edges).every(e=>nodeIds.has(e.from)&&nodeIds.has(e.to)&&e.from!==e.to&&logicLabels[e.logic]);
}
async function load(ids,path='mechanism-rationales.json',retry=false){
 if(state.request&&!retry)return state.request;
 state.loading=true;state.error='';
 state.request=(async()=>{try{
  const response=await fetch(path,{cache:'no-cache'});if(!response.ok)throw Error('HTTP '+response.status);
  const raw=await response.json(),records=Array.isArray(raw)?raw:raw.components;if(!Array.isArray(records))throw Error('资料格式不符');
  const allowedIds=new Set(ids),unique=new Set();state.records.clear();
  for(const c of records)if(checkComponent(c,allowedIds)&&!JSON.stringify(c).includes('REPLACE')&&!unique.has(c.recordId)){state.records.set(c.recordId,c);unique.add(c.recordId);}
  state.loaded=true;
 }catch(error){state.error=String(error.message||error);state.loaded=false;}
 finally{state.loading=false;document.dispatchEvent(new CustomEvent('mechanism-rationales-ready'));}
 return state.records.size;})();return state.request;
}
function sourceLinks(c,ids){
 const refs=array(ids).map(id=>array(c.references).find(r=>r.id===id)).filter(Boolean);
 if(!refs.length)return '<p class="rationale-source-empty">这一步尚无可对应的来源，请结合明确标注的未知或不适用范围阅读。</p>';
 return `<ul class="rationale-sources">${refs.map(r=>`<li><a href="${esc(url(r.url))}" target="_blank" rel="noopener noreferrer">${esc(r.title)}</a><small>${esc(sourceKinds[r.kind]||r.kind)} · 本次读取：${esc(readScopes[r.readScope]||r.readScope)} · 核对日期 ${esc(r.checkedAt)}</small></li>`).join('')}</ul>`;
}
function claim(c,v,sources=true){return v?.text?`<div class="rationale-claim"><p>${esc(v.text)}</p>${badge(v.evidenceLevel)}${sources?sourceLinks(c,v.sourceIds):''}</div>`:'<p class="rationale-missing">本项说明尚未提供。</p>';}
function claimList(c,values){return array(values).map(v=>claim(c,v)).join('')||'<p class="rationale-missing">本项尚未补齐，不能据此认定不存在限制。</p>';}
function inspector(c,selected){
 const nodes=array(c.graph.nodes),edges=array(c.graph.edges);let item,title;
 if(selected?.startsWith('edge:')){const e=edges[Number(selected.slice(5))];if(e){item=e;title=(nodes.find(n=>n.id===e.from)?.label||'')+' → '+(nodes.find(n=>n.id===e.to)?.label||'');}}
 else{item=nodes.find(n=>n.id===selected)||nodes[0];title=item?.label;}
 return `<section class="rationale-inspector" aria-live="polite"><p class="rationale-eyebrow">所选关系与证据</p><h4>${esc(title)}</h4><p>${esc(item?.detail)}</p>${badge(item?.evidenceLevel)}${sourceLinks(c,item?.sourceIds)}</section>`;
}
function termPanel(c){
 const terms=array(c.terms);if(!terms.length)return '';
 const selected=state.terms.get(c.recordId),term=Number.isInteger(selected)?terms[selected]:null;
 return `<section class="rationale-glossary"><h4>本条关键术语</h4><div class="rationale-term-buttons">${terms.map((t,i)=>`<button type="button" class="rationale-term" data-rationale-term="${i}" data-rationale-record="${esc(c.recordId)}" aria-expanded="${selected===i}">${esc(t.term)}</button>`).join('')}</div><div class="rationale-term-definition" ${term?'':'hidden'}>${term?`<strong>${esc(term.term)}</strong>${term.expansion&&term.expansion!==term.term?`<p lang="en">${esc(term.expansion)}</p>`:''}<p>${esc(term.explanation)}</p><button type="button" class="text-button" data-rationale-term-close data-rationale-record="${esc(c.recordId)}">收起术语解释</button>`:''}</div></section>`;
}
function nodeButton(c,n,i,selected){return `<button type="button" class="rationale-node ${selected===n.id?'is-selected':''}" data-rationale-select="${esc(n.id)}" data-rationale-record="${esc(c.recordId)}" aria-pressed="${selected===n.id}"><span class="rationale-step">${String(i+1).padStart(2,'0')} · ${esc(nodeKinds[n.kind]||'说明节点')}</span><strong>${esc(n.label)}</strong>${badge(n.evidenceLevel)}</button>`;}
function edgeButton(c,e,i,selected){const nodes=array(c.graph.nodes);return `<button type="button" class="rationale-edge logic-${esc(e.logic)} ${selected==='edge:'+i?'is-selected':''}" data-rationale-select="edge:${i}" data-rationale-record="${esc(c.recordId)}" aria-pressed="${selected==='edge:'+i}"><span>${esc(nodes.find(n=>n.id===e.from)?.label)}</span><span class="rationale-relation"><small>${esc(logicLabels[e.logic])}</small>${esc(e.relation)}<i aria-hidden="true">${e.logic==='association'?'—':'→'}</i></span><span>${esc(nodes.find(n=>n.id===e.to)?.label)}</span></button>`;}
function graph(c){const nodes=array(c.graph.nodes),selected=state.selection.get(c.recordId)||nodes[0]?.id;return `<div class="rationale-graph"><div class="rationale-nodes">${nodes.map((n,i)=>nodeButton(c,n,i,selected)).join('')}</div><h4 class="rationale-relations-title">它们怎样联系</h4><div class="rationale-edges">${array(c.graph.edges).map((e,i)=>edgeButton(c,e,i,selected)).join('')}</div>${inspector(c,selected)}</div>`;}
function heading(c){if(c.scope==='diagnostic_monitoring')return '为什么进行这种测量与监测';if(['research_tool','research_study'].includes(c.scope))return '研究问题与方法怎样相连';return '为什么考虑这种干预';}
function section(c,title,body,open=false){return `<details class="rationale-detail" ${open?'open':''}><summary>${esc(title)}</summary><div>${body}</div></details>`;}
function targets(c){return array(c.targets).map(t=>`<article class="rationale-target"><h4>${esc(t.name)}</h4><p>${esc(t.explanation)}</p>${badge(t.evidenceLevel)}${sourceLinks(c,t.sourceIds)}</article>`).join('')||'<p>该组件未列独立作用靶点；请按上方研究对象和适用范围阅读。</p>';}
function render(record){const id=typeof record==='string'?record:record.id,c=state.records.get(id);
 if(!c)return `<section class="rationale-unavailable"><h3>逐项机制解释</h3><p>${state.loading?'正在载入机制资料…':state.error?'机制资料暂未载入；下方仍可阅读原记录的机制摘要与证据。':'这条记录的逐项机制解释尚未补齐；下方保留原有机制摘要与证据。'}</p></section>`;
 const bridge=c.evidenceBridge||{};
 let body=`<header class="rationale-header"><p class="rationale-eyebrow">MECHANISM · 机制与证据</p><h3>${heading(c)}</h3><p class="rationale-status">${esc(statuses[c.mechanismStatus]||c.mechanismStatus)} · 描述机制理解范围，不是疗效评级</p><p class="rationale-review-note">本轮新增解释已注明原始来源；独立医疗模型复核尚未完成，不沿用旧资料卡回执。</p></header>`;
 body+=`<div class="rationale-intro"><h4>从什么问题出发</h4>${claim(c,c.diseaseContext,false)}<h4>为什么与这项干预或方法有关</h4>${claim(c,c.rationale,false)}<details class="rationale-intro-sources"><summary>查看这两段的支持来源</summary>${sourceLinks(c,[...new Set([...array(c.diseaseContext?.sourceIds),...array(c.rationale?.sourceIds)])])}</details></div>`;
 body+=termPanel(c)+graph(c);
 body+=section(c,'作用对象与具体处理',targets(c)+claim(c,c.intervention));
 body+=section(c,'从机制到获益，还差哪些联系',`<h4>机制证据</h4>${claim(c,bridge.mechanistic)}<h4>患者或临床结果</h4>${claim(c,bridge.clinical)}<h4>仍未建立的联系</h4>${claim(c,bridge.unproven)}`,true);
 body+=section(c,'什么条件下才可能奏效',claimList(c,c.successConditions));
 body+=section(c,'没有解决什么，以及可能怎样失效',claimList(c,c.whatItDoesNotSolve)+claimList(c,c.failureModes),true);
 if(array(c.gapNotes).length)body+=`<aside class="rationale-gaps"><h4>本条资料仍有的缺口</h4><ul>${c.gapNotes.map(t=>`<li>${esc(t)}</li>`).join('')}</ul></aside>`;
 body+=`<footer class="rationale-footer"><p>节点和连线各有自己的证据范围。选择一项可查看来源；图中提出的联系不等于整条路径已在人群中验证。</p><button type="button" class="button" data-rationale-export="${esc(id)}">导出机制说明</button></footer>`;
 return `<section class="mechanism-rationale" data-rationale-root="${esc(id)}" aria-label="${esc(heading(c))}">${body}</section>`;
}
function findRoot(id){return [...document.querySelectorAll('[data-rationale-root]')].find(e=>e.dataset.rationaleRoot===id);}
function select(id,key){const c=state.records.get(id),root=findRoot(id);if(!c||!root)return;state.selection.set(id,key);root.querySelector('.rationale-graph').outerHTML=graph(c);root.querySelector(`[data-rationale-select="${CSS.escape(key)}"]`)?.focus({preventScroll:true});}
function showTerm(id,index){const c=state.records.get(id),root=findRoot(id);if(!c||!root)return;state.terms.set(id,index);root.querySelector('.rationale-glossary').outerHTML=termPanel(c);root.querySelector(`[data-rationale-term="${index}"]`)?.focus({preventScroll:true});}
function closeTerm(id){const c=state.records.get(id),root=findRoot(id),index=state.terms.get(id);if(!c||!root)return;state.terms.delete(id);root.querySelector('.rationale-glossary').outerHTML=termPanel(c);root.querySelector(`[data-rationale-term="${index}"]`)?.focus({preventScroll:true});}
function markdown(id){const c=state.records.get(id);if(!c)return '逐项机制解释尚未补齐。';const line=v=>v?`${v.text}\n支持范围：${evidence[v.evidenceLevel]}；来源：${array(v.sourceIds).join(', ')}`:'';let text=`## 机制说明 · ${id}\n\n${line(c.diseaseContext)}\n\n${line(c.rationale)}\n\n`;
 text+=c.graph.nodes.map(n=>`### ${n.label}\n${n.detail}\n${evidence[n.evidenceLevel]}；来源 ${n.sourceIds.join(', ')}`).join('\n\n');
 text+='\n\n### 关系\n'+c.graph.edges.map(e=>`${e.from} → ${e.to}：${e.relation}（${logicLabels[e.logic]}）\n${e.detail}\n来源 ${e.sourceIds.join(', ')}`).join('\n\n');
 text+='\n\n### 证据与限制\n'+[...Object.values(c.evidenceBridge),...array(c.successConditions),...array(c.whatItDoesNotSolve),...array(c.failureModes)].map(line).join('\n\n');
 text+='\n\n### 术语\n'+array(c.terms).map(t=>`${t.term} · ${t.expansion}\n${t.explanation}`).join('\n\n');
 return text+'\n\n### 来源\n'+c.references.map(r=>`- [${r.id}] [${r.title}](${url(r.url)})；读取${readScopes[r.readScope]}；${r.checkedAt}`).join('\n')+'\n\n组件来源版本：'+c.sourceRecordCommit+'\n';}
function compareRows(){return [['病理与研究问题','diseaseContext'],['作用依据','rationale'],['干预怎样作用','intervention'],['机制到人体结果','bridge'],['机制未解决的问题','limitations']].map(([label,key])=>[label,d=>{const c=state.records.get(d.id);if(!c)return '逐项机制解释尚未补齐';const v=key==='bridge'?c.evidenceBridge.clinical:key==='limitations'?array(c.whatItDoesNotSolve)[0]:c[key];return claim(c,v,false)+`<p><button class="text-button" data-detail="${esc(d.id)}" data-rationale-step="${esc(c.graph.nodes[0].id)}">查看机制来源</button></p>`;}]);}
function download(id){const blob=new Blob([markdown(id)],{type:'text/markdown;charset=utf-8'}),a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=id+'-mechanism.md';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);}
document.addEventListener('click',event=>{const b=event.target.closest('button');if(!b)return;const id=b.dataset.rationaleRecord;if(b.dataset.rationaleSelect){select(id,b.dataset.rationaleSelect);return;}if(b.dataset.rationaleTerm!==undefined){showTerm(id,Number(b.dataset.rationaleTerm));return;}if(b.hasAttribute('data-rationale-term-close')){closeTerm(id);return;}if(b.dataset.rationaleExport){download(b.dataset.rationaleExport);return;}if(b.dataset.rationaleStep)setTimeout(()=>select(b.dataset.detail,b.dataset.rationaleStep),0);});
document.addEventListener('keydown',event=>{if(event.key!=='Escape')return;const root=event.target.closest('[data-rationale-root]');if(root&&state.terms.has(root.dataset.rationaleRoot)){event.preventDefault();event.stopImmediatePropagation();closeTerm(root.dataset.rationaleRoot);}},true);
window.MechanismRationaleUI={load,render,markdown,compareRows,select,has:id=>state.records.has(id),count:()=>state.records.size,state,checkComponent};
})();
