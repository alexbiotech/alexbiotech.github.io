'use strict';
const conceptDiagrams={
  "car-t": {
    "id": "car-t",
    "family": "recognition-car",
    "title": "CAR：直接识别细胞表面目标",
    "nodes": [
      {
        "id": "target",
        "label": "靶细胞",
        "subLabel": "表面抗原",
        "description": "识别对象位于靶细胞表面；是否存在合适抗原取决于具体产品与疾病。"
      },
      {
        "id": "recognition",
        "label": "CAR",
        "subLabel": "识别连接",
        "description": "CAR介导对细胞表面抗原的识别，连接到T细胞效应。图中不表示所有表达该抗原的组织都适合被攻击。"
      },
      {
        "id": "effector",
        "label": "T细胞",
        "subLabel": "免疫效应",
        "description": "能识别靶点与能够产生持久临床获益，是需要分别评价的问题。"
      }
    ],
    "limitation": "图示不表达抗原阈值、受体构成或细胞制备。"
  },
  "tcr-t": {
    "id": "tcr-t",
    "family": "recognition-tcr",
    "title": "TCR：识别HLA呈递的片段",
    "nodes": [
      {
        "id": "target",
        "label": "靶细胞",
        "subLabel": "HLA＋片段",
        "description": "图中展示抗原片段与HLA共同组成的识别对象；只知道抗原名称不足以确定适用人群。"
      },
      {
        "id": "recognition",
        "label": "TCR",
        "subLabel": "识别连接",
        "description": "机制上，TCR识别特定HLA呈递的抗原片段；临床筛选按产品标签核对HLA分型和肿瘤抗原表达，不等于必须直接检测每个肽–HLA复合物。"
      },
      {
        "id": "effector",
        "label": "T细胞",
        "subLabel": "免疫效应",
        "description": "T细胞免疫效应仍需用具体研究的反应、安全性和持续性终点评价。"
      }
    ],
    "limitation": "HLA限制与呈递条件按产品核对；图中未指定某个HLA型。"
  },
  "til": {
    "id": "til",
    "family": "recognition-til",
    "title": "TIL：肿瘤来源的异质细胞群",
    "nodes": [
      {
        "id": "target",
        "label": "肿瘤细胞",
        "subLabel": "识别关系示意",
        "description": "示意可能存在的多个识别关系；不代表某产品已经验证了这些抗原对临床获益的贡献。"
      },
      {
        "id": "recognition",
        "label": "识别关系示意",
        "subLabel": "群体异质性",
        "description": "不同肿瘤来源淋巴细胞可以具有不同的抗肿瘤反应；不能把一个细胞群体视作单一靶点产品。"
      },
      {
        "id": "effector",
        "label": "肿瘤浸润淋巴细胞",
        "subLabel": "群体效应",
        "description": "TIL路线拟利用肿瘤来源细胞的抗肿瘤反应；AMTAGVI的确切作用机制尚不清楚。"
      }
    ],
    "limitation": "取材人群、细胞群体与联合治疗背景均会影响证据解释。"
  },
  "nk": {
    "id": "nk",
    "family": "recognition-nk",
    "title": "NK：识别关系依产品不同",
    "nodes": [
      {
        "id": "target",
        "label": "目标细胞",
        "subLabel": "识别信号",
        "description": "NK产品研究的目标与细胞识别方式需要逐产品核对。"
      },
      {
        "id": "recognition",
        "label": "天然／CAR／抗体相关",
        "subLabel": "可选识别方式",
        "description": "这些是不同产品可能采用的识别关系，不表示每个NK制品同时具有全部方式。"
      },
      {
        "id": "effector",
        "label": "NK细胞",
        "subLabel": "细胞效应",
        "description": "细胞来源、体内持续性和临床结果分别评价；不能从NK类别推断具体安全性。"
      }
    ],
    "limitation": "关系图没有画出完整天然免疫网络，也不描述受体或细胞构建。"
  },
  "treg": {
    "id": "treg",
    "family": "regulation-treg",
    "title": "Treg：抑制过强免疫反应",
    "nodes": [
      {
        "id": "input",
        "label": "Treg",
        "subLabel": "调节细胞",
        "description": "调节性T细胞的研究目的包括免疫耐受、移植相关免疫平衡等，具体人群依产品。"
      },
      {
        "id": "process",
        "label": "过强免疫反应",
        "subLabel": "抑制关系",
        "description": "T形末端表示抑制过强免疫反应；不表示可以任意关闭整个免疫系统。"
      },
      {
        "id": "function",
        "label": "免疫耐受目标",
        "subLabel": "待验证",
        "description": "仍需用GvHD、器官功能或疾病活动等具体终点评价，同时关注必要免疫防御。"
      }
    ],
    "limitation": "功能稳定性与长期感染等风险需由临床随访评价。"
  },
  "msc": {
    "id": "msc",
    "family": "regulation-msc",
    "title": "MSC：拟议的免疫与组织环境调节",
    "nodes": [
      {
        "id": "input",
        "label": "MSC",
        "subLabel": "特定细胞制品",
        "description": "不同组织来源与制品具有差异，不能因名称相同就视为可以互换。"
      },
      {
        "id": "process",
        "label": "免疫／组织环境",
        "subLabel": "拟议调节",
        "description": "箭头表示拟议的调节关系；机制及临床效应依具体制品与疾病而异。"
      },
      {
        "id": "function",
        "label": "疾病相关功能",
        "subLabel": "待验证联系",
        "description": "组织环境变化能否带来患者相关改善，需要具体疾病中的对照证据。"
      }
    ],
    "limitation": "图示不把MSC统一描述为能直接替代所有受损组织。"
  },
  "hsc-gene": {
    "id": "hsc-gene",
    "family": "hematopoiesis-gene",
    "title": "造血细胞后代承接相关功能",
    "nodes": [
      {
        "id": "input",
        "label": "基因修饰HSC",
        "subLabel": "造血干／祖细胞",
        "description": "记录所指的是带有目标基因功能的造血干／祖细胞。"
      },
      {
        "id": "process",
        "label": "血细胞后代",
        "subLabel": "造血重建",
        "description": "分叉表示血细胞后代的形成，不表示不同产品会产生相同组成或重建速度。"
      },
      {
        "id": "function",
        "label": "疾病相关功能",
        "subLabel": "持续性与安全性",
        "description": "后代细胞的相关功能与临床获益仍需分别观察，长期遗传安全性不能由机制图推定。"
      }
    ],
    "limitation": "图中分叉只是血细胞后代概念，不展示谱系培养或移植操作。"
  },
  "hsc-transplant": {
    "id": "hsc-transplant",
    "family": "hematopoiesis-donor",
    "title": "供者造血细胞重建血液系统",
    "nodes": [
      {
        "id": "input",
        "label": "供者HSC",
        "subLabel": "未基因修饰",
        "description": "这类记录以未基因修饰的供者造血干／祖细胞为基础。"
      },
      {
        "id": "process",
        "label": "血细胞后代",
        "subLabel": "血液与免疫重建",
        "description": "分叉示意造血重建，与基因修饰HSC共用造血后代概念，但起点的细胞属性不同。"
      },
      {
        "id": "function",
        "label": "造血恢复",
        "subLabel": "移植结局",
        "description": "植入速度、感染、GvHD和生存等需要分开评价。"
      }
    ],
    "limitation": "供受者匹配与治疗背景影响结果；图中不提供移植方案。"
  },
  "cell-replacement": {
    "id": "cell-replacement",
    "family": "replacement",
    "title": "补充细胞，检验功能整合",
    "nodes": [
      {
        "id": "input",
        "label": "功能细胞",
        "subLabel": "细胞产品",
        "description": "用于补充疾病所需功能的细胞类型取决于具体产品或研究。"
      },
      {
        "id": "process",
        "label": "功能不足的组织",
        "subLabel": "补充关系",
        "description": "图中空缺只是功能不足的概念，不意味着每种疾病都是物理上缺少同样数量的细胞。"
      },
      {
        "id": "function",
        "label": "组织功能",
        "subLabel": "整合仍需验证",
        "description": "细胞能够存在，不自动证明已实现长期功能整合或临床改善。"
      }
    ],
    "limitation": "成熟度、免疫兼容性、异常增生与持久性需分别评价。"
  },
  "tissue-engineering": {
    "id": "tissue-engineering",
    "family": "tissue",
    "title": "组织工程：以血管结构替代为例",
    "nodes": [
      {
        "id": "input",
        "label": "组织制品",
        "subLabel": "结构或组织功能",
        "description": "组织工程制品可能有细胞或无细胞，具体组成由产品决定。"
      },
      {
        "id": "process",
        "label": "局部组织缺损",
        "subLabel": "结构支持／替代",
        "description": "图示缺口与修复结构的关系，强调局部整合问题；不是所有组织工程都采用同一材料。"
      },
      {
        "id": "function",
        "label": "功能恢复",
        "subLabel": "需观察的终点",
        "description": "结构完整性、血流或器官功能的改善，需要各自的临床证据。"
      }
    ],
    "limitation": "此图以SYMVESS的血管结构替代为例；RETHYMIC以胸腺组织支持免疫重建，不能把两者视为同一流程。"
  },
  "in-vivo-gene": {
    "id": "in-vivo-gene",
    "family": "gene-function",
    "title": "从基因功能到组织功能",
    "nodes": [
      {
        "id": "input",
        "label": "目标组织的细胞",
        "subLabel": "作用所在",
        "description": "体内基因治疗的组织适用范围依产品和疾病而定。"
      },
      {
        "id": "process",
        "label": "相关基因功能",
        "subLabel": "表达／恢复／调节",
        "description": "图示相关基因功能在细胞内的作用，不表示原有染色体已被定点编辑，也不表示所有产品都永久改变遗传信息。"
      },
      {
        "id": "function",
        "label": "相关蛋白或细胞功能",
        "subLabel": "临床结局需独立证据",
        "description": "分子或细胞功能变化与疾病特异临床结局分别评价；部分具体产品已有临床证据，应回到各自研究设计。"
      }
    ],
    "limitation": "图中不显示递送载体、遗传序列或实施步骤。"
  },
  "gene-editing": {
    "id": "gene-editing",
    "family": "editing",
    "title": "遗传信息改变与功能后果",
    "nodes": [
      {
        "id": "input",
        "label": "相关遗传信息",
        "subLabel": "疾病相关位置",
        "description": "仅表示存在与疾病相关的遗传信息，不展示真实序列或位点。"
      },
      {
        "id": "process",
        "label": "遗传信息改变",
        "subLabel": "体内或体外研究",
        "description": "高亮片段表示遗传信息发生变化；不表示所有编辑都能修复疾病。"
      },
      {
        "id": "function",
        "label": "生物学功能",
        "subLabel": "获益与风险均需观察",
        "description": "功能恢复、疾病事件和潜在遗传安全后果需要长期观察。"
      }
    ],
    "limitation": "没有序列、编辑工具、构建方法或参数；图中变化不表示效率或准确性。"
  },
  "oncolytic": {
    "id": "oncolytic",
    "family": "local-tumor",
    "title": "局部肿瘤作用与免疫联系",
    "nodes": [
      {
        "id": "input",
        "label": "溶瘤治疗",
        "subLabel": "具体产品",
        "description": "此处仅展示临床概念，不展示病毒组成、复制、工程或传播过程。"
      },
      {
        "id": "process",
        "label": "局部肿瘤作用",
        "subLabel": "肿瘤破坏",
        "description": "局部肿瘤破坏是机制层面的作用，不能直接推定全身疾病控制。"
      },
      {
        "id": "function",
        "label": "相关抗肿瘤免疫",
        "subLabel": "临床联系待验证",
        "description": "其他病灶反应、疾病进展或生存需要单独证据，联合治疗贡献也需区分。"
      }
    ],
    "limitation": "只画临床作用关系，未展示操作性病毒学内容。"
  },
  "dendritic": {
    "id": "dendritic",
    "family": "presentation",
    "title": "抗原呈递改变免疫反应",
    "nodes": [
      {
        "id": "input",
        "label": "抗原呈递细胞",
        "subLabel": "具体细胞制品",
        "description": "这一组既包括抗肿瘤免疫目的，也包括耐受性目的，具体组成依产品。"
      },
      {
        "id": "process",
        "label": "抗原呈递",
        "subLabel": "免疫识别联系",
        "description": "呈递环节与后续免疫反应相连接，图示不代表某个统一制品。"
      },
      {
        "id": "function",
        "label": "免疫反应／耐受",
        "subLabel": "研究目的有别",
        "description": "两种目的应分别读取证据；免疫指标变化不能自动证明临床获益。"
      }
    ],
    "limitation": "不同方向来自不同产品和研究目的，不能合并推断为同一治疗效果。"
  },
  "other-cell": {
    "id": "other-cell",
    "family": "other",
    "title": "分类中存在不同的生物学关系",
    "nodes": [
      {
        "id": "input",
        "label": "Ebvallo示例",
        "subLabel": "特异免疫识别",
        "description": "示意EBV相关抗原的特异免疫识别；适用人群和疗效由该产品证据限定。"
      },
      {
        "id": "process",
        "label": "ZEVASKYN示例",
        "subLabel": "皮肤结构支持",
        "description": "自体基因修饰表皮细胞片表达VII型胶原，支持皮肤层间连接。"
      },
      {
        "id": "function",
        "label": "逐产品读终点",
        "subLabel": "没有统一机制",
        "description": "这两个例子分别追踪疾病控制与创面相关结局。other-cell只是收录类别。"
      }
    ],
    "limitation": "实例不能代表该分类的全部产品，也不能因为同属一类而互换证据。"
  }
};

conceptDiagrams["car-t"].sources=[{"title": "FDA KYMRIAH说明书，第12.1节", "url": "https://www.fda.gov/media/107296/download?attachment=", "note": "识别CD19相关靶细胞与T细胞效应的机制概述；不展示受体构成、细胞制备或用法。"}];

function conceptSvg(spec){
 const sid=spec.id, arrow=`bio-arrow-${sid}`,cap=`bio-cap-${sid}`;
 const label=(x,y,text,cls='')=>`<text x="${x}" y="${y}" text-anchor="middle" class="${cls}">${esc(text)}</text>`;
 // Sparse strokes need a local hit surface; keep it behind its own glyphs and away from other nodes.
 const hitAreas={
  'gene-function':{function:[275,112,130,120]},
  editing:{input:[25,105,130,105],process:[233,105,131,125]},
  'local-tumor':{process:[173,85,132,160]},
  presentation:{process:[188,105,82,130]},
  other:{input:[47,50,225,108],process:[34,197,252,95]}
 };
 const node=(id,body)=>{const n=spec.nodes.find(n=>n.id===id),h=hitAreas[spec.family]?.[id],hit=h?`<rect x="${h[0]}" y="${h[1]}" width="${h[2]}" height="${h[3]}" class="bio-hit"/>`:'';return `<g class="bio-node" role="button" tabindex="0" data-concept-node="${id}" aria-label="${esc(n.label+'：'+n.subLabel)}" aria-pressed="false">${hit}${body}<title>${esc(n.description)}</title></g>`;};
 const cell=(x,y,r=49,extra='')=>`<circle cx="${x}" cy="${y}" r="${r}" class="bio-cell"/><circle cx="${x-10}" cy="${y-12}" r="${r*.3}" class="bio-nucleus"/>${extra}`;
 const link=(d,ids,type='arrow')=>`<path d="${d}" class="bio-link ${type==='dashed'?'bio-dashed':''}" data-concept-link="${ids}" marker-end="url(#${type==='inhibit'?cap:arrow})"/>`;
 const bottom=()=>{const y=spec.family==='gene-function'?294:266;return `<path d="M386 222V${y}H247" class="bio-link bio-dashed" marker-end="url(#${arrow})"/>${label(164,y+8,'临床联系需要独立证据','bio-clinical-label')}`;};
 let drawing='';
 if(spec.family.startsWith('recognition')){
  const isTcr=spec.family==='recognition-tcr',isTil=spec.family==='recognition-til',isNk=spec.family==='recognition-nk';
  const antigen=isTcr?`<path d="M175 146Q192 175 209 146" class="bio-receptor"/><path d="M183 138L192 132L201 138L192 145Z" class="bio-antigen"/>${label(194,108,'HLA＋片段')}`:isTil?`<circle cx="180" cy="137" r="6" class="bio-antigen"/><rect x="179" y="159" width="12" height="12" class="bio-antigen"/><path d="M176 186l8-9 8 9Z" class="bio-antigen"/>${label(191,108,'识别关系示意')}`:`<rect x="174" y="146" width="23" height="17" rx="5" class="bio-antigen"/>${label(192,108,isNk?'识别信号':'表面抗原')}`;
  drawing=node('target',cell(105,160,72)+label(105,191,isTil?'肿瘤细胞':'靶细胞')+antigen);
  const binding=isTil?`<path d="M199 138L278 126M199 165L274 162M199 185L278 198" class="bio-binding"/>`:isNk?`<path d="M204 152L276 135M204 166L276 184" class="bio-binding"/>`:`<path d="M205 153H251" class="bio-binding"/>`;
  const receptor=isTil?`<path d="M303 135l-24-9-10-10m10 10-8 13M300 162h-25l-10-12m10 12-10 12M304 189l-25 9-10-9m10 9-9 12" class="bio-receptor"/>`:`<path d="M303 161H277L256 138M277 161L256 184" class="bio-receptor"/>`;
  drawing+=node('recognition',`<rect x="200" y="113" width="105" height="99" rx="8" class="bio-hit"/>${binding}${receptor}${label(252,228,isTcr?'TCR':isTil?'群体识别':isNk?'方式依产品':'CAR')}`);
  drawing+=node('effector',cell(375,160,72)+label(375,192,isNk?'NK细胞':isTil?'TIL细胞群':'T细胞'))+bottom();
 }else if(spec.family.startsWith('regulation')){
  const isTreg=spec.family==='regulation-treg';
  drawing=node('input',cell(82,144,47)+label(82,214,isTreg?'Treg':'MSC'));
  drawing+=node('process',`<ellipse cx="265" cy="147" rx="65" ry="66" class="bio-tissue"/>${cell(245,132,20)}${cell(282,164,20)}<path d="M218 105l8-12 9 13 10-12M286 102l8-10 8 12" class="bio-inflammation"/>${label(263,237,isTreg?'过强免疫反应':'免疫／组织环境')}`);
  drawing+=link('M135 146H194','input process',isTreg?'inhibit':'arrow');
  drawing+=label(167,122,isTreg?'抑制':'拟议调节','bio-link-label');
  drawing+=node('function',`<path d="M374 124q25-26 50 0v52q-25 25-50 0Z" class="bio-function"/>${label(399,148,'功能')}${label(399,213,isTreg?'耐受目标':'疾病相关功能')}${isTreg?label(399,233,'待验证','bio-secondary'):''}`);
  drawing+=link('M333 150H369','process function','dashed');
 }else if(spec.family.startsWith('hematopoiesis')){
  const gene=spec.family==='hematopoiesis-gene';
  drawing=node('input',cell(88,156,53)+(gene?`<path d="M63 149h47m-47 9h47" class="bio-gene"/>`:'')+label(88,233,gene?'基因修饰HSC':'供者HSC')+label(88,253,gene?'带有目标基因功能':'未基因修饰','bio-secondary'));
  drawing+=node('process',cell(267,79,29)+cell(267,157,29)+cell(267,235,29)+label(267,292,'血细胞后代'));
  drawing+=link('M144 156H191V79H231','input process')+link('M191 156H231','input process')+link('M191 156V235H231','input process');
  drawing+=node('function',`<path d="M369 117h67v85h-67z" class="bio-function"/>${label(402,147,'相关')}${label(402,171,'功能')}${label(402,242,'持续性需随访','bio-secondary')}`);
  drawing+=link('M304 157H362','process function','dashed');
 }else if(spec.family==='replacement'||spec.family==='tissue'){
  const tissue=spec.family==='tissue';
  drawing=node('input',tissue?`<path d="M36 114h95v60H36z" class="bio-function"/><path d="M49 128h68M49 142h68M49 156h68" class="bio-structure"/>${label(85,219,'组织制品')}`:cell(76,132,28)+cell(116,165,24)+label(84,219,'功能细胞'));
  drawing+=node('process',`<path d="M186 91v132h137V91" class="bio-tissue"/><path d="M194 142h34m58 0h29M194 172h34m58 0h29" class="bio-structure"/><path d="M237 127h39v61h-39z" class="bio-gap-shape"/>${label(253,256,tissue?'局部组织缺损':'功能不足的组织')}`);
  drawing+=link('M131 148H229','input process');drawing+=label(174,128,tissue?'支持／替代':'补充','bio-link-label');
  drawing+=node('function',`<path d="M363 112h70v74h-70z" class="bio-function"/><path d="M374 161l12-14 13 7 22-25" class="bio-signal"/>${label(398,223,'功能整合')}`)+link('M327 149H357','process function','dashed');
 }else if(spec.family==='gene-function'){
  drawing=node('input',`<path d="M34 96q93-77 165 3v118q-97 56-165-9Z" class="bio-tissue"/>${label(116,263,'目标组织中的细胞')}`);
  drawing+=node('process',`<ellipse cx="165" cy="152" rx="29" ry="54" class="bio-nucleus"/><path d="M149 127q32 18 0 47M181 127q-32 18 0 47" class="bio-gene"/><path d="M155 139h20m-20 19h20" class="bio-gene"/>${label(144,216,'相关基因功能','bio-secondary')}`);
  drawing+=node('function',`<path d="M297 134l21-14 19 18-10 20-23-1Z" class="bio-protein"/><path d="M346 157l21-14 19 18-10 20-23-1Z" class="bio-protein"/>${label(337,221,'相关蛋白／细胞功能')}`);
  drawing+=link('M203 152H286','process function')+`<text x="245" y="115" text-anchor="middle" class="bio-link-label"><tspan x="245">表达／恢复</tspan><tspan x="245" dy="15">／调节</tspan></text>`+bottom();
 }else if(spec.family==='editing'){
  const dna=(x,y,changed)=>`<path d="M${x} ${y}h115m-115 34h115" class="bio-gene"/>${[0,1,2,3,4,5].map((n)=>`<path d="M${x+n*21} ${y}v34" class="${changed&&n===3?'bio-changed':'bio-gene'}"/>`).join('')}`;
  drawing=node('input',dna(32,119,false)+label(88,195,'相关遗传信息'));
  drawing+=node('process',dna(240,119,true)+label(296,195,'遗传信息改变')+label(296,218,'彩色片段仅为概念','bio-secondary'));
  drawing+=link('M160 137H225','input process')+label(193,105,'改变','bio-link-label');
  drawing+=node('function',`<circle cx="425" cy="136" r="27" class="bio-function"/>${label(425,142,'功能')}${label(425,195,'后果需观察','bio-secondary')}`)+link('M365 137H390','process function','dashed');
 }else if(spec.family==='presentation'){
  drawing=node('input',`<path d="M42 130l17-8-8-26 28 11 16-28 11 31 30-5-17 27 23 20-30 8-4 31-24-20-24 19 1-33-26-10Z" class="bio-cell"/>${label(89,224,'抗原呈递细胞')}`);
  drawing+=node('process',`<path d="M202 137q25 34 50 0" class="bio-receptor"/><path d="M215 125l14-9 14 9-14 10Z" class="bio-antigen"/>${label(228,224,'呈递与识别')}`)+link('M142 143H192','input process');
  drawing+=node('function',cell(366,142,47)+label(366,224,'免疫反应／耐受')+label(366,246,'取决于产品目的','bio-secondary'))+link('M259 145H311','process function');
 }else if(spec.family==='local-tumor'){
  drawing=node('input',`<circle cx="72" cy="145" r="44" class="bio-function"/>${label(72,141,'溶瘤')}${label(72,164,'治疗')}`);
  drawing+=node('process',`<path d="M239 92a57 57 0 0 0-32 105m44 1a57 57 0 0 0 24-99" class="bio-fragment"/><path d="M215 127l19 15-9 16m28-17l-5 19 17 9" class="bio-fragment"/>${label(237,236,'局部肿瘤破坏')}`)+link('M122 147H171','input process');
  drawing+=node('function',cell(374,142,42)+label(374,235,'可能的免疫反应')+label(374,256,'机制假说','bio-secondary'))+link('M297 148H325','process function','dashed');
 }else{
  drawing=node('input',cell(89,88,29)+`<path d="M133 90H190" class="bio-link" marker-end="url(#${arrow})"/>`+cell(229,88,29)+label(162,143,'Ebvallo：特异免疫识别'));
  drawing+=node('process',`<path d="M44 209H276M44 240H276" class="bio-structure"/><path d="M74 210v29m34-29v29m34-29v29m34-29v29m34-29v29m34-29v29" class="bio-protein-line"/>${label(159,281,'ZEVASKYN：皮肤层间连接')}`);
  drawing+=node('function',`<path d="M353 94h88v133h-88z" class="bio-function"/>${label(397,132,'逐产品')}${label(397,157,'核对')}${label(397,182,'临床终点')}`)+link('M277 90H326V128H345','input function','dashed')+link('M285 225H326V190H345','process function','dashed');
 }
 return `<svg viewBox="0 0 480 310" class="concept-svg" aria-label="${esc(spec.title)}的可交互概念图"><defs><marker id="${arrow}" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M1 1L7 4L1 7" fill="none" stroke="#3e778a" stroke-width="1.5"/></marker><marker id="${cap}" markerWidth="8" markerHeight="14" refX="5" refY="7" orient="auto"><path d="M5 1V13" fill="none" stroke="#966719" stroke-width="2"/></marker></defs>${drawing}</svg>`;
}
function biologicalConceptDiagram(g){
 const spec=conceptDiagrams[g.id];if(!spec)return '';
 const examples=g.examples.map(therapy).filter(Boolean),links=spec.sources||[...new Map(examples.flatMap(d=>d.sources).filter(s=>s.kind==='regulator'||s.kind==='paper').sort((a,b)=>Number(/insert|prescribing|说明书|package/i.test(b.title))-Number(/insert|prescribing|说明书|package/i.test(a.title))).map(s=>[s.url,s])).values()].slice(0,3);
 const switches=['car-t','tcr-t'].includes(g.id)?`<div class="recognition-switch" aria-label="比较识别关系"><button data-concept-switch="car-t" aria-pressed="${g.id==='car-t'}">CAR：表面抗原</button><button data-concept-switch="tcr-t" aria-pressed="${g.id==='tcr-t'}">TCR：HLA与片段</button></div>`:'';
 return `<figure class="biological-concept" data-concept-diagram="${g.id}"><figcaption><h3>${esc(spec.title)}</h3><p>选择图中的结构或下方标签，查看它表示的关系。</p></figcaption>${switches}<div class="concept-canvas">${conceptSvg(spec)}</div><div class="concept-node-controls" aria-label="概念图中的结构">${spec.nodes.map(n=>`<button data-concept-node="${n.id}" aria-pressed="false">${esc(n.label)}</button>`).join('')}</div><p class="concept-explanation" aria-live="polite">${esc(spec.nodes[0].description)}</p><ul class="concept-legend">${spec.family.startsWith('recognition')?'<li><span class="legend-binding" aria-hidden="true">─</span>识别接触的连接</li>':''}<li><span class="legend-arrow" aria-hidden="true">⟶</span>机制层面的作用或功能关系</li><li><span class="legend-stop" aria-hidden="true">⊣</span>抑制关系</li><li><span class="legend-dotted" aria-hidden="true">⇢</span>待验证的机制或临床联系</li></ul><p class="concept-limit">${esc(spec.limitation)} 图形不按比例，连线不表示已证实的疗效大小。</p><p class="concept-sources">概念依据：${links.map(s=>`<a href="${safeUrl(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.title)}</a>`).join('；')}。具体产品的支持范围见下方实例。</p></figure>`;
}
function activateConceptNode(el){const figure=el.closest('[data-concept-diagram]');if(!figure)return;const spec=conceptDiagrams[figure.dataset.conceptDiagram],id=el.dataset.conceptNode,n=spec.nodes.find(n=>n.id===id);if(!n)return;figure.querySelectorAll('[data-concept-node]').forEach(v=>{v.classList.toggle('concept-selected',v.dataset.conceptNode===id);v.setAttribute('aria-pressed',String(v.dataset.conceptNode===id));});figure.querySelectorAll('[data-concept-link]').forEach(v=>v.classList.toggle('concept-selected',v.dataset.conceptLink.split(' ').includes(id)));figure.querySelector('.concept-explanation').textContent=n.description;}
document.addEventListener('click',e=>{const sw=e.target.closest('[data-concept-switch]');if(sw){renderTechnologyGuide(sw.dataset.conceptSwitch);history.replaceState(null,'','#mechanisms?type='+sw.dataset.conceptSwitch);document.querySelector('[data-concept-switch="'+sw.dataset.conceptSwitch+'"]').focus({preventScroll:true});return;}const el=e.target.closest('[data-concept-node]');if(el)activateConceptNode(el);});
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches('g[data-concept-node]')){e.preventDefault();activateConceptNode(e.target);}});
