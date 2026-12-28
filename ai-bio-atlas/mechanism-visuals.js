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
/* Editorial schematics. All positions are illustrative. */
const rows=(x,y,w=144,shade=ink)=>[0,1,2,3].map(i=>rect(x,y+i*22,w-[10,34,0,19][i],9,i===1?accent:shade)).join('');
const dots=(x,y,color)=>[0,1,2].map(i=>[0,1,2,3].map(j=>circle(x+j*22,y+i*23,7,color)).join('')).join('');
const spectrum=(x,y,heights,color=ink)=>line(x-3,y,x+173,y,'#98b5c1')+heights.map((h,i)=>line(x+i*15,y,x+i*15,y-h,i===6?accent:color,4)).join('');
const trace=(x,y)=>path('M '+x+' '+y+' h 25 q 6 -12 12 0 h 14 l 9 15 10 -61 10 76 7 -30 h 16 q 13 -35 26 0 h 32',ink,3);
const sampleTiles=(x,y)=>[1,0,0,1,1,0,1,0,0,1,0,1].map((type,i)=>rect(x+Math.floor(i/3)*36,y+(i%3)*33,27,25,type?ink:'#acc9d3')).join('');
const evaluate=(x,y)=>[0,1,2].map((i)=>line(x,y+i*30,x+144,y+i*30,light,4)+line(x+[28,73,61][i],y+i*30,x+[83,132,104][i],y+i*30,ink,3)+circle(x+[62,98,81][i],y+i*30,6,i===1?accent:ink)).join('');
const labels={
'benchmark-split':['研究对象与参照','分组或更换评测条件','各条件下的结果比较'],
'expression-transfer':['表达与样本资料','样本特征与差异','跨样本比较或预测'],
'spatial-atlas':['空间表达与坐标','切片间的共同表征','区域与细胞映射'],
'protein-text':['蛋白质序列与问题','序列与语言的联合表示','待核查的功能描述'],
'pair-label':['两类对象或对象对','汇合配对信息','关系或属性估计'],
'spectrum-recovery':['频谱观测','信号表示与模型处理','重建频谱与参照比较'],
'spectrum-structure':['光谱或分子数据','带标记的数值文本','结构等跨模态输出'],
'instance-masks':['三维显微图像','多尺度区域与分割','分离的目标掩膜'],
'image-neighbors':['查询图像','图库中的特征距离','相似病例候选'],
'molecule-text':['分子图与图像','结构表示与语言问题','开放式问答结果'],
'signal-evaluation':['生理信号记录','时间信号的表示或汇总','分类表现与误差'],
'evidence-extraction':['文档与摘要','识别实体与上下文','待核对的结构化字段'],
'paired-interval':['同一受试者的两种检查','配对检出结果','检出率差与非劣界值'],
"semantic-segmentation":["待分析图像","卷积编码、解码与跨层联系","像素类别掩膜"],
"audio-text":["医学口述音频", "语音识别表示", "待核对的转写文字"],
"event-sequence":["按时间组织的医疗记录", "事件序列表示", "后续事件的概率预测"],
"research-workflow":["研究问题与资料", "研究任务中的模型工作流", "待复核的结果或假设"],
"ranked-cell":["细胞表达", "按表达排序的基因表示", "任务相关表示或输出"],
"cell-embedding":["细胞 × 基因数据", "学习得到的细胞表示", "任务相关的比较或预测"],
"text-cell":["细胞表达与文字", "表达与文字的表示联系", "嵌入或文字相关任务"],
"spatial-transfer":["解离与空间表达", "共同学习的细胞表示", "待核对的空间背景"],
"metric-search":["查询细胞状态", "参考细胞嵌入空间", "相似细胞检索"],
"residual-response":["基线与平均响应参照", "残差差异基因排序", "专用解码器的表达预测"],
"cell-temporal":["带时间信息的状态", "时序条件化表示", "待核对的状态与间隔"],
"cell-matching":["处理与对照观测", "假设下的匹配关系", "反事实配对与效应估计"],
"conditional-cell":["来源状态与条件", "条件化目标表示", "待核对的表达读出"],
"cell-diffusion":["条件信息与初始状态", "扩散式迭代处理", "表达预测或合成样本"],
"clinical-text":["研究中的文字问题", "文本上下文与模型处理", "待核实的研究任务回答"],
"clinical-multimodal":["研究中的图像与文字", "多模态上下文与模型处理", "待核实的研究任务输出"],
"event-risk":["事件编码与时间", "事件和时间风险表示", "任务相关的预后估计"],
"image-text":["医学图像与文本", "各自编码并对齐", "嵌入相似度"],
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
 case 'benchmark-split':return sampleTiles(61,47)+dots(360,68,ink)+line(446,32,446,147,'#adc4cd')+dots(465,68,accent)+evaluate(684,60);
 case 'expression-transfer':return grid(56,33,7,5,20)+cloud(401,90)+cloud(483,76)+path('M 678 132 C 710 132 735 124 743 62 S 780 133 842 133')+path('M 678 132 C 715 132 770 122 792 68 S 824 126 842 133',accent,3);
 case 'spatial-atlas':return grid(40,46,4,4,19)+grid(134,62,4,4,20)+cloud(399,77)+cloud(477,99)+path('M 394 119 Q 444 164 495 48',accent)+path('M 660 91 Q 671 19 759 33 T 854 110 Q 833 157 764 140 T 660 91 Z',ink,2)+cloud(714,83)+cloud(799,88);
 case 'protein-text':return sequence(40,52)+rect(40,104,94,10,ink)+rect(147,104,57,10,'#a7bcc8')+sequence(358,36)+[0,1,2,3].map(i=>line(366+i*44,67,497-i*33,111,i%2?accent:ink,2)).join('')+rect(373,111,144,22,'#aac8d3')+rows(687,50);
 case 'pair-label':return graph(46,82)+[0,1].map(i=>circle(379,52+i*72,18,i?ink:accent)+line(398,52+i*72,490,88,i?ink:accent,3)).join('')+circle(493,88,21,light)+rows(688,53,149);
 case 'spectrum-recovery':return spectrum(46,134,[7,15,42,8,17,7,98,9,10,33,6,18])+grid(379,32,6,5,20)+spectrum(674,134,[7,18,48,7,19,10,92,28,14,35,5,18],'#83a7b7')+path('M 671 106 Q 727 94 761 42 Q 794 88 844 105',ink,2);
 case 'spectrum-structure':return spectrum(46,134,[7,15,42,8,17,7,98,9,10,33,6,18])+rows(368,51,155)+graph(681,81,true);
 case 'instance-masks':return [0,1,2].map(i=>rect(46+19*i,28+20*i,134,83,['#b1ccd5','#82a2b2','#e4eef2'][i])).join('')+cloud(148,99)+cells(373,60)+cells(688,60,true);
 case 'image-neighbors':return circle(124,90,61,light)+circle(143,81,17,'#85aabc')+path('M 80 58 Q 135 142 158 72 L 179 67 M 97 79 L 92 105 M 137 103 L 159 134',ink)+cloud(411,84)+cloud(475,71)+circle(443,99,7,accent)+[0,1,2].map(i=>circle(697+i*59,86,25,light)+circle(702+i*59,82+i*4,10,i?ink:accent)+rect(680+i*59,125,35-i*7,5,ink)).join('');
 case 'molecule-text':return graph(45,85)+grid(362,42,4,5,16)+rows(447,48,91,'#86a2af')+rows(688,48,145);
 case 'signal-evaluation':return trace(43,88)+rect(359,36,75,113,light)+rect(439,36,40,113,'#9fc0ce')+rect(484,36,46,113,light)+trace(361,94)+evaluate(689,58);
 case 'evidence-extraction':return rect(47,22,163,135,'#e5eff2')+rows(58,49,141)+rows(362,49,164,'#a3bfca')+rect(367,47,41,13,ink)+rect(438,91,49,13,ink)+[0,1,2].map(i=>rect(689,40+34*i,42,21,ink)+rect(737,40+34*i,96-i*18,21,i===1?accent:light)).join('');
 case 'paired-interval':return [0,1,2].map(i=>circle(72,48+i*42,10,ink)+line(83,48+i*42,148,48+i*42)+rect(148,37+i*42,23,22,light)+rect(178,37+i*42,23,22,'#96b6c6')).join('')+grid(390,35,2,2,49)+line(671,90,850,90,'#94b3bf',2)+line(741,35,741,144,accent,3)+line(803,45,803,137,light,3)+path('M 695 78 v 24 m 0 -12 h 130 m 0 -12 v 24')+circle(769,90,8,ink);
 case 'structure':return sequence(40,75)+grid(362,33,6,6,16)+path('M 665 85 C 700 15 740 145 785 70 S 835 35 855 110')+path('M 690 120 C 730 175 770 20 815 110',accent);
 case 'sequence':return sequence(40,75)+sequence(355,100)+[0,1,2].map(i=>path(`M ${370+i*35} 90 Q ${435+i*6} ${15+i*8} ${508-i*17} 90`,i%2?accent:ink,2)).join('')+Array.from({length:9},(_,i)=>rect(675+i*18,120-(i*23%65),12,20+(i*23%65),i%3?ink:accent)).join('');
 case 'count-latent':return grid(44,28,7,6)+`<ellipse cx="443" cy="88" rx="88" ry="59" fill="#edf3f5" stroke="#b6cbd5"/>`+cloud(439,88)+[80,25,47,58,48,35,22,14,7].map((h,i)=>rect(675+i*19,138-h,8,h,ink)+rect(684+i*19,138-Math.round(h*(i===0?.7:1.2)),7,Math.round(h*(i===0?.7:1.2)),accent)).join('');
 case 'latent':return sequence(40,76)+`<ellipse cx="443" cy="88" rx="88" ry="59" fill="#edf3f5" stroke="#b6cbd5"/>`+cloud(439,88)+[0,1,2].map(i=>rect(682,40+i*36,154-i*20,21,i===1?accent:light)).join('');
 case 'generative':return cloud(110,86)+cloud(175,91)+cloud(421,88)+path('M 473 54 Q 501 88 479 125',accent,2)+[0,1,2].map(i=>path(`M ${665+i*54} 60 l 20 15 -10 25 20 18`,i===1?accent:ink)).join('');
 case 'graph-diffusion':return graph(42,80)+graph(355,80,true)+circle(420,80,33,'#31596b22')+[0,1,2,3,4].map(i=>circle(690+i*33,110-(i%3)*26,9,i%2?accent:ink)).join('');
 case 'graph-features':return graph(42,80)+grid(385,35,5,5,18)+[0,1,2,3].map(i=>rect(682,40+i*30,140-i*25,17,i===2?accent:light)).join('');
 case 'graph-message':return graph(42,80)+graph(355,80)+[[355,80],[415,45],[480,68]].map(([x,y])=>path(`M ${x} ${y+16} Q 430 139 420 118`,accent,2)).join('')+grid(699,39,5,5,18);
 case 'attention-pool':return grid(45,37,6,5,19)+[0,1,2,3].map(i=>line(358,35+i*34,489,90,i===2?accent:'#b5c9d2',i===2?6:2)).join('')+circle(489,90,14,accent)+grid(706,47,4,4,20);
 case 'semantic-segmentation':return cells(68,61)+grid(345,37,3,4,16)+grid(413,58,2,2,18)+grid(474,37,3,4,16)+path('M 371 31 Q 431 0 504 31',accent,2)+cells(695,61,true);
 case 'segmentation':return cells(68,61)+Array.from({length:12},(_,i)=>path(`M ${364+(i%4)*42} ${44+Math.floor(i/4)*37} l 17 6 -6 -8 m 6 8 -9 3`,i%3?ink:accent,2)).join('')+cells(695,61,true);
 case 'image-restoration':return cells(68,61)+[0,1,2,3].map(i=>rect(360+i*40,55,29,70,[light,'#a4c0cc','#6d95a6',ink][i])).join('')+cells(695,61,true);
 case 'image-keypoints':return path('M 45 110 Q 75 50 140 67 Q 170 70 195 95 l -22 10 -12 37 M 80 107 l -15 35')+rect(378,39,130,100)+path('M 680 110 715 80 767 85 812 108 M 715 80 705 136 M 767 85 785 136')+[[680,110],[715,80],[767,85],[812,108],[705,136],[785,136]].map(([x,y])=>circle(x,y,6,accent)).join('');
 case 'read-pileup':return [0,1,2,3].map(i=>sequence(40+i*7,28+i*32)).join('')+grid(366,28,7,6)+[0,1,2].map(i=>rect(690,43+i*35,145-i*25,20,i===1?accent:light)).join('');
 case 'resource':return [0,1,2].map(i=>rect(46+i*48,30+i*23,65,77,i===1?'#a6c2ce':light)).join('')+grid(372,36,6,5,18)+[0,1,2,3].map(i=>rect(679,34+i*30,158,20,i===2?'#a6c2ce':light)).join('');
 case 'ranked-cell':return grid(42,30,7,6)+[0,1,2,3,4].map(i=>rect(367,31+i*26,155-i*21,16,i===1?accent:light)).join('')+cloud(748,85);
 case 'cell-embedding':return grid(42,30,7,6)+[0,1,2].map(i=>rect(367+i*47,40+i*17,35,86-i*19,i===1?accent:light)).join('')+cloud(748,85);
 case 'text-cell':return grid(38,26,4,5,16)+[0,1,2,3].map(i=>rect(141,38+i*27,70-(i%2)*14,9,ink)).join('')+cloud(401,80)+cloud(480,93)+line(412,91,470,88,accent,3)+grid(699,41,5,4,20);
 case 'spatial-transfer':return grid(38,28,4,5,15)+[0,1,2,3].map(i=>circle(157+(i%2)*36,61+Math.floor(i/2)*42,13,i%2?accent:light)).join('')+cloud(439,88)+grid(678,29,7,6,18)+circle(748,84,24,'#8f3f5033');
 case 'metric-search':return grid(83,48,4,4,20)+cloud(428,83)+path('M 465 99 a 16 16 0 1 0 1 0 m 10 28 15 15',accent,3)+[0,1,2].map(i=>circle(698,45+i*40,10,i?ink:accent)+rect(721,36+i*40,112-i*19,18,i?light:accent)).join('');
 case 'residual-response':return [42,65,29,77,50,34].map((h,i)=>rect(50+i*25,130-h,10,h,light)+rect(62+i*25,130-h*.7,9,h*.7,ink)).join('')+line(444,29,444,145,'#a6bec8',1)+[-61,83,-35,57,-80].map((w,i)=>rect(w<0?444+w:444,35+i*23,Math.abs(w),13,w<0?accent:ink)).join('')+[30,76,48,94,59,28].map((h,i)=>rect(680+i*25,139-h,15,h,i%2?accent:ink)).join('');
 case 'cell-temporal':return line(45,132,216,132,'#a6bec8',2)+cloud(75,69)+cloud(168,72)+[0,1,2].map(i=>rect(365+i*54,48+i*11,38,66-i*10,i===1?accent:light)).join('')+cloud(745,79)+path('M 685 145 h 123',accent,2);
 case 'cell-matching':return cloud(83,78)+cloud(179,85)+[[0,0],[0,1],[1,2],[2,0],[2,2]].map(([a,b])=>line(368,42+a*43,516,42+b*43,'#9eb9c6',2)).join('')+[0,1,2].map(i=>circle(368,42+i*43,9,ink)+circle(516,42+i*43,9,accent)).join('')+[0,1,2].map(i=>circle(704,47+i*38,9,ink)+line(718,47+i*38,799,47+i*38,'#9eb9c6',2)+circle(812,47+i*38,9,accent)).join('');
 case 'conditional-cell':return grid(42,36,5,5,18)+rect(166,61,51,56,accent)+grid(370,30,7,6,18)+[32,61,44,85,51,35].map((h,i)=>rect(683+i*25,137-h,16,h,i%2?accent:ink)).join('');
 case 'cell-diffusion':return grid(43,34,6,5,19)+grid(352,49,3,4,15)+path('M 416 86 h 20 m -6 -5 6 5 -6 5',accent,2)+grid(449,35,4,5,18)+grid(686,33,6,5,20);
 case 'clinical-text':return [0,1,2,3,4].map(i=>rect(47,35+i*25,166-(i%3)*26,11,i===0?accent:light)).join('')+[0,1,2].map(i=>rect(363+i*51,45+i*12,39,74-i*12,i===1?accent:light)).join('')+[0,1,2,3].map(i=>rect(678,42+i*28,168-(i%3)*31,12,i===0?ink:light)).join('');
 case 'clinical-multimodal':return rect(43,34,97,105)+path('M 49 107 77 74 93 91 113 58 134 103',ink,3)+[0,1,2,3].map(i=>rect(153,45+i*26,66-(i%2)*18,10,i===0?accent:ink)).join('')+grid(366,36,6,5,19)+[0,1,2,3].map(i=>rect(679,43+i*28,166-(i%3)*30,12,i===0?ink:light)).join('');
 case 'event-risk':return line(43,93,215,93,'#9eb9c6',3)+[0,1,2,3].map(i=>circle(57+i*48,93,9,i%2?accent:ink)+rect(45+i*48,38+(i%2)*13,28,23,light)).join('')+grid(372,39,6,5,18)+path('M 676 43 v 103 h 167','#9eb9c6',2)+path('M 683 131 Q 737 128 759 86 T 838 49',ink,3)+path('M 683 137 Q 753 136 784 104 T 838 92',accent,3);
 case 'image-text':return rect(42,37,82,101)+path('M 48 112 73 72 96 93 118 65',ink,3)+[0,1,2,3].map(i=>rect(147,46+i*25,72-(i%2)*15,10,i===0?accent:ink)).join('')+cloud(396,82)+cloud(482,88)+line(418,88,459,88,accent,3)+[0,1,2].map(i=>rect(691,45+i*38,142-i*32,19,i===0?accent:light)).join('');
 case 'audio-text':return path('M 42 92 h 17 l 9 -29 12 64 12 -95 12 120 12 -89 12 51 12 -33 12 11 h 25',ink,3)+grid(372,38,6,5,18)+[0,1,2,3].map(i=>rect(681,43+i*28,161-(i%3)*29,12,i===0?accent:light)).join('');
 case 'event-sequence':return line(43,92,218,92,'#9eb9c6',3)+[0,1,2,3].map(i=>rect(47+i*47,69,28,44,i%2?accent:light)).join('')+grid(368,36,6,5,19)+[0,1,2].map(i=>rect(684,43+i*39,146-i*32,21,i===0?accent:light)).join('');
 case 'research-workflow':return [0,1,2].map(i=>rect(48+i*46,39+i*15,60,79,i===1?accent:light)).join('')+rect(358,42,61,90)+rect(456,42,61,90)+line(420,88,453,88,accent,3)+[0,1,2,3].map(i=>rect(680,40+i*30,160-(i%2)*28,17,i===1?accent:light)).join('');
 default:return '';
 }
}
window.atlasConceptDiagram=function(kind){if(!labels[kind])return '';const l=labels[kind];return `<figure class="concept-diagram"><div class="concept-heading"><strong>${l.join(' → ')}</strong><span>概念示意</span></div><svg viewBox="0 0 900 180" role="img" aria-label="${l.join('，随后')}；图形为示意而非真实数据">${draw(kind)}${arrow(262)}${arrow(574)}</svg><div class="concept-labels">${l.map(x=>`<span>${x}</span>`).join('')}</div></figure>`;};
})();
