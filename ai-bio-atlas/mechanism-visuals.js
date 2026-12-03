/* Concept diagrams use fixed illustrative marks, never study measurements or inferred citation relations. */
(function(){
const ink='#31596b',light='#d6e5eb',accent='#8f3f50';
const line=(x1,y1,x2,y2,color=ink,width=2)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${width}"/>`;
const circle=(x,y,r=8,fill=ink)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
const rect=(x,y,w,h,fill=light)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${fill}"/>`;
const path=(d,color=ink,width=3)=>`<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
const grid=(x,y,cols,rows,size=18)=>Array.from({length:cols*rows},(_,i)=>rect(x+(i%cols)*(size+3),y+Math.floor(i/cols)*(size+3),size,size,[light,'#a1bfcc','#5c8799'][((i*7+Math.floor(i/cols))%7)%3])).join('');
const cloud=(x,y)=>[[0,0],[-20,-14],[13,24],[28,-8],[-29,19],[2,-29],[39,17],[-8,38]].map(([a,b],i)=>circle(x+a,y+b,5,i%2?ink:accent)).join('');
const nodes=[[0,0],[60,-35],[65,38],[125,-12],[165,44]];
const graph=(x,y,highlight=false)=>[[0,1],[0,2],[1,3],[2,3],[3,4]].map(([a,b])=>line(x+nodes[a][0],y+nodes[a][1],x+nodes[b][0],y+nodes[b][1],highlight?accent:'#9db7c3',highlight?4:2)).join('')+nodes.map(([a,b],i)=>circle(x+a,y+b,10,i===2?accent:ink)).join('');
const sequence=(x,y)=>Array.from({length:8},(_,i)=>rect(x+i*22,y,16,30,i%3===0?accent:light)).join('');
const cells=(x,y,outline=false)=>[[0,5,22,15],[55,3,16,25],[27,51,28,17],[87,51,18,23],[124,4,25,20],[145,58,20,16]].map(([a,b,rx,ry])=>`<ellipse cx="${x+a}" cy="${y+b}" rx="${rx}" ry="${ry}" fill="${outline?'none':light}" stroke="${outline?accent:ink}" stroke-width="${outline?4:1.5}"/>`).join('');
const arrow=(x)=>path(`M ${x} 90 h 48 m -10 -7 10 7 -10 7`,'#9aafb8',2);
const labels={
'structure':['序列与进化信息','位置与残基对表征','三维坐标候选'],
'sequence':['序列位置','跨位置的信息整合','任务对应的输出'],
'count-latent':['细胞 × 基因计数','概率潜在表示','观测分布与下游分析'],
'latent':['观测或序列','概率潜在表示','任务对应的输出'],
'generative':['示意候选状态','学习得到的逆扩散','生成候选'],
'graph-diffusion':['数据或关系图','图上的扩散','任务对应的表示或估计'],
'graph-features':['图关系','描述符、统计或抽象','特征或图结构'],
'graph-message':['分子图','邻域信息聚合','图级或配对表示'],
'attention-pool':['图块特征','注意力加权汇聚','切片表示'],
'segmentation':['显微图像','流场等预测量','细胞实例掩膜'],
'image-restoration':['较低质量观测','图像恢复','待核对的恢复结果'],
'image-keypoints':['动物图像','身体部位定位','关键点与姿势'],
'read-pileup':['位点附近的测序读段','读段堆叠表示','基因型预测'],
'resource':['来源资料或提交结果','版本、来源与索引','资料条目或评测结果']};
function draw(kind){
 switch(kind){
 case 'structure':return sequence(40,75)+grid(362,33,6,6,16)+path('M 665 85 C 700 15 740 145 785 70 S 835 35 855 110')+path('M 690 120 C 730 175 770 20 815 110',accent);
 case 'sequence':return sequence(40,75)+sequence(355,100)+[0,1,2].map(i=>path(`M ${370+i*35} 90 Q ${435+i*6} ${15+i*8} ${508-i*17} 90`,i%2?accent:ink,2)).join('')+Array.from({length:9},(_,i)=>rect(675+i*18,120-(i*23%65),12,20+(i*23%65),i%3?ink:accent)).join('');
 case 'count-latent':return grid(44,28,7,6)+`<ellipse cx="443" cy="88" rx="88" ry="59" fill="#edf3f5" stroke="#b6cbd5"/>`+cloud(439,88)+[80,25,47,58,48,35,22,14,7].map((h,i)=>rect(675+i*19,138-h,8,h,ink)+rect(684+i*19,138-Math.round(h*(i===0?.7:1.2)),7,Math.round(h*(i===0?.7:1.2)),accent)).join('');
 case 'latent':return sequence(40,76)+`<ellipse cx="443" cy="88" rx="88" ry="59" fill="#edf3f5" stroke="#b6cbd5"/>`+cloud(439,88)+[0,1,2].map(i=>rect(682,40+i*36,154-i*20,21,i===1?accent:light)).join('');
 case 'generative':return cloud(110,86)+cloud(175,91)+cloud(421,88)+path('M 473 54 Q 501 88 479 125',accent,2)+[0,1,2].map(i=>path(`M ${665+i*54} 60 l 20 15 -10 25 20 18`,i===1?accent:ink)).join('');
 case 'graph-diffusion':return graph(42,80)+graph(355,80,true)+circle(420,80,33,'#31596b22')+[0,1,2,3,4].map(i=>circle(690+i*33,110-(i%3)*26,9,i%2?accent:ink)).join('');
 case 'graph-features':return graph(42,80)+grid(385,35,5,5,18)+[0,1,2,3].map(i=>rect(682,40+i*30,140-i*25,17,i===2?accent:light)).join('');
 case 'graph-message':return graph(42,80)+graph(355,80)+[[355,80],[415,45],[480,68]].map(([x,y])=>path(`M ${x} ${y+16} Q 430 139 420 118`,accent,2)).join('')+grid(699,39,5,5,18);
 case 'attention-pool':return grid(45,37,6,5,19)+[0,1,2,3].map(i=>line(358,35+i*34,489,90,i===2?accent:'#b5c9d2',i===2?6:2)).join('')+circle(489,90,14,accent)+grid(706,47,4,4,20);
 case 'segmentation':return cells(68,61)+Array.from({length:12},(_,i)=>path(`M ${364+(i%4)*42} ${44+Math.floor(i/4)*37} l 17 6 -6 -8 m 6 8 -9 3`,i%3?ink:accent,2)).join('')+cells(695,61,true);
 case 'image-restoration':return cells(68,61)+[0,1,2,3].map(i=>rect(360+i*40,55,29,70,[light,'#a4c0cc','#6d95a6',ink][i])).join('')+cells(695,61,true);
 case 'image-keypoints':return path('M 45 110 Q 75 50 140 67 Q 170 70 195 95 l -22 10 -12 37 M 80 107 l -15 35')+rect(378,39,130,100)+path('M 680 110 715 80 767 85 812 108 M 715 80 705 136 M 767 85 785 136')+[[680,110],[715,80],[767,85],[812,108],[705,136],[785,136]].map(([x,y])=>circle(x,y,6,accent)).join('');
 case 'read-pileup':return [0,1,2,3].map(i=>sequence(40+i*7,28+i*32)).join('')+grid(366,28,7,6)+[0,1,2].map(i=>rect(690,43+i*35,145-i*25,20,i===1?accent:light)).join('');
 case 'resource':return [0,1,2].map(i=>rect(46+i*48,30+i*23,65,77,i===1?'#a6c2ce':light)).join('')+grid(372,36,6,5,18)+[0,1,2,3].map(i=>rect(679,34+i*30,158,20,i===2?'#a6c2ce':light)).join('');
 default:return '';
 }
}
window.atlasConceptDiagram=function(kind){if(!labels[kind])return '';const l=labels[kind];return `<figure class="concept-diagram"><div class="concept-heading"><strong>${l.join(' → ')}</strong><span>概念示意</span></div><svg viewBox="0 0 900 180" role="img" aria-label="${l.join('，随后')}；图形为示意而非真实数据">${draw(kind)}${arrow(262)}${arrow(574)}</svg><div class="concept-labels">${l.map(x=>`<span>${x}</span>`).join('')}</div><figcaption>固定示意图形，非真实数据、非原论文架构。箭头表示资料处理，不表示生物学因果。</figcaption></figure>`;};
})();
