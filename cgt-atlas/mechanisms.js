'use strict';
const mechanismGuides=[
  {
    "id": "car-t",
    "name": "CAR-T",
    "subtitle": "识别细胞表面目标",
    "patient": "相关T细胞；包括体外细胞产品，以及在体内生成表达CAR的T细胞的研究路线。具体依产品和研究。",
    "action": "CAR识别相应细胞表面抗原，触发T细胞效应",
    "endpoint": "肿瘤负荷、缓解持续时间；自身免疫研究还需看疾病活动和用药变化",
    "gap": "靶细胞减少能否带来持续临床改善？抗原变化、细胞持续性和毒性如何影响结果？",
    "examples": [
      "oncology-kymriah",
      "coverage-paper-10-1126-science-abm0594"
    ]
  },
  {
    "id": "tcr-t",
    "name": "TCR-T",
    "subtitle": "识别被呈递的抗原",
    "patient": "符合抗原和HLA条件的患者；研究或产品规定的T细胞",
    "action": "T细胞受体识别特定HLA呈递的抗原片段",
    "endpoint": "肿瘤反应、持续时间及疾病进展",
    "gap": "抗原存在不代表呈递充分；HLA条件、呈递变化及交叉反应限制适用范围。",
    "examples": [
      "oncology-tecelra"
    ]
  },
  {
    "id": "til",
    "name": "TIL",
    "subtitle": "利用肿瘤内已有的免疫识别",
    "patient": "能够提供肿瘤组织的患者；肿瘤浸润淋巴细胞",
    "action": "拟利用肿瘤来源T细胞的抗肿瘤反应；具体产品的确切机制可能尚未确定",
    "endpoint": "缓解是否持续，以及接受完整治疗的人群比例",
    "gap": "细胞群体差异、患者筛选及联合治疗各贡献多少？取材可行性与实际可及性如何？",
    "examples": [
      "oncology-amtagvi"
    ]
  },
  {
    "id": "nk",
    "name": "NK / CAR-NK",
    "subtitle": "由自然杀伤细胞产生效应",
    "patient": "具体研究定义的供者或其他来源NK细胞",
    "action": "天然免疫识别，或借助CAR、抗体相关识别发挥细胞效应",
    "endpoint": "安全性、细胞持续性及疾病相关反应",
    "gap": "不同来源和产品不能互换推断；持续性与长期临床获益仍需分别检验。",
    "examples": [
      "oncology-nct04245722"
    ]
  },
  {
    "id": "treg",
    "name": "Treg",
    "subtitle": "调节免疫反应",
    "patient": "移植受者或免疫疾病患者；来源依具体产品",
    "action": "调节性T细胞抑制过度免疫反应，支持免疫耐受",
    "endpoint": "GvHD、移植物功能、疾病活动及免疫抑制药物负担",
    "gap": "免疫调节能否持久且保留必要免疫防御？细胞功能稳定性与感染风险需要随访。",
    "examples": [
      "immune-tregzi",
      "immune-nct05234190"
    ]
  },
  {
    "id": "msc",
    "name": "MSC",
    "subtitle": "调节炎症与组织环境",
    "patient": "适应证规定的患者；特定来源的间充质基质细胞",
    "action": "拟影响炎症和组织微环境；机制及临床效应依具体制品与疾病而异",
    "endpoint": "疾病特异的反应、器官功能及持续性",
    "gap": "不同组织来源和制品具有差异；机制信号与临床改善之间需要对照证据。",
    "examples": [
      "immune-ryoncil"
    ]
  },
  {
    "id": "hsc-gene",
    "name": "造血干细胞基因治疗",
    "subtitle": "让造血系统提供所需功能",
    "patient": "适应证规定的患者；基因修饰的造血干／祖细胞",
    "action": "经重建的造血系统形成带有所需功能的血细胞后代",
    "endpoint": "疾病事件、血细胞或蛋白功能及长期造血情况",
    "gap": "持久作用依赖造血重建；临床获益与长期遗传安全性需共同观察。",
    "examples": [
      "systemic-lyfgenia",
      "systemic-zynteglo"
    ]
  },
  {
    "id": "in-vivo-gene",
    "name": "体内基因治疗",
    "subtitle": "在目标组织获得或调节基因功能",
    "patient": "符合疾病和组织条件的患者；特定基因治疗产品",
    "action": "在患者体内使相关组织表达、恢复或调节目标功能",
    "endpoint": "相关蛋白或细胞功能，以及患者的疾病特异结局",
    "gap": "分子功能变化能否转化为持续临床改善？组织适用范围、免疫反应和既有损伤影响外推。",
    "examples": [
      "systemic-hemgenix"
    ]
  },
  {
    "id": "gene-editing",
    "name": "基因编辑",
    "subtitle": "改变与疾病相关的遗传信息",
    "patient": "适应证规定的患者；可在体外细胞或体内发挥作用",
    "action": "改变特定遗传信息，试图恢复功能或改变疾病通路",
    "endpoint": "功能恢复、疾病事件及长期遗传安全性",
    "gap": "编辑相关变化与临床获益不是同一终点；异常遗传后果和长期细胞行为需随访。",
    "examples": [
      "systemic-casgevy"
    ]
  },
  {
    "id": "cell-replacement",
    "name": "细胞替代",
    "subtitle": "补充缺失的细胞功能",
    "patient": "功能细胞不足的患者；疾病相关的细胞产品",
    "action": "补充能够承担目标功能的细胞，尝试恢复组织功能",
    "endpoint": "功能指标、患者症状及对原有支持治疗的依赖",
    "gap": "细胞存在是否等于功能整合？持久性、免疫兼容性和异常增生风险需要区分。",
    "examples": [
      "systemic-lantidra"
    ]
  },
  {
    "id": "tissue-engineering",
    "name": "组织工程",
    "subtitle": "恢复组织结构与功能",
    "patient": "局部组织缺损或功能不足；细胞与组织构成依产品不同",
    "action": "以具有结构或组织功能的制品支持修复或替代",
    "endpoint": "结构完整性、血流或器官功能，以及修复持续性",
    "gap": "结构修复不自动代表功能恢复；机械整合、组织成熟度与长期耐久性需分别评价。",
    "examples": [
      "systemic-symvess",
      "immune-rethymic"
    ]
  },
  {
    "id": "oncolytic",
    "name": "溶瘤病毒治疗",
    "subtitle": "局部肿瘤作用与免疫反应",
    "patient": "具体标签或研究规定的肿瘤患者；溶瘤治疗产品",
    "action": "局部肿瘤细胞破坏，并可能诱导抗肿瘤免疫",
    "endpoint": "局部病灶变化、其他病灶反应和疾病结局",
    "gap": "局部反应能否带来全身或生存获益？联合治疗的贡献、可治疗病灶及感染相关风险需要评估。",
    "examples": [
      "oncology-imlygic"
    ]
  },
  {
    "id": "dendritic",
    "name": "树突状细胞及抗原呈递细胞",
    "subtitle": "改变免疫系统对抗原的反应",
    "patient": "肿瘤或免疫疾病研究中的患者；抗原呈递细胞制品",
    "action": "依具体产品促进抗肿瘤免疫，或尝试诱导免疫耐受",
    "endpoint": "免疫反应，以及生存、疾病活动或器官功能等临床结局",
    "gap": "免疫指标变化能否预测临床获益？促进免疫与诱导耐受是不同目的，不能合并推论。",
    "examples": [
      "oncology-provenge",
      "immune-nct01352858"
    ]
  },
  {
    "id": "other-cell",
    "name": "其他细胞治疗",
    "subtitle": "按具体细胞功能判断",
    "patient": "既有技术家族之外的细胞产品；人群和来源依项目",
    "action": "可能涉及抗原特异免疫、组织修复或其他细胞功能",
    "endpoint": "以具体产品的疾病终点为准",
    "gap": "这是收录分类，不是具有共同机制的一种技术；必须逐产品读取机制和证据。",
    "examples": [
      "oncology-ebvallo",
      "neuro-approved-zevaskyn"
    ],
    "productMechanisms": [
      {
        "record_id": "neuro-approved-zevaskyn",
        "name": "ZEVASKYN：基因修饰的表皮细胞片",
        "patient": "成人及儿童隐性营养不良型大疱性表皮松解症（RDEB）创面；自体基因修饰表皮细胞片",
        "action": "细胞表达VII型胶原，支持锚定纤维相关功能及表皮与真皮的连接",
        "endpoint": "VIITAL共同主要终点：第6个月创面愈合程度≥50%的比例，以及患者报告的疼痛变化；愈合在两周后复核。",
        "gap": "局部改善不等于全身疾病根治；持续性需长期证据，潜在插入性致癌风险需终身监测，创面并发症另行评估。",
        "evidence": "11名患者的86处创面（43对）进入患者内配对随机疗效比较；ZEVASKYN与标准敷料各43处。创面数不是患者数。",
        "sources": [
          {
            "title": "FDA ZEVASKYN产品页",
            "url": "https://www.fda.gov/vaccines-blood-biologics/zevaskyn",
            "note": "自体细胞片基因治疗、成人及儿童RDEB创面适应证。"
          },
          {
            "title": "FDA ZEVASKYN说明书，第12.1与14节",
            "url": "https://www.fda.gov/media/186511/download",
            "note": "VII型胶原与皮肤连接机制、VIITAL患者内对照、样本单位及终点；不重现制备或临床操作。"
          }
        ]
      }
    ]
  },
  {
    "id": "hsc-transplant",
    "name": "未基因修饰的造血细胞移植",
    "subtitle": "重建血液与免疫系统",
    "patient": "需造血重建的患者；供者来源造血干／祖细胞",
    "action": "供者造血细胞植入后参与血液和免疫系统重建",
    "endpoint": "造血恢复、感染、GvHD及无病或总生存",
    "gap": "植入速度与长期获益不同；移植背景、供受者匹配和免疫并发症共同影响结果。",
    "examples": [
      "additional-zemcelpro",
      "additional-hpc-cord-blood-family"
    ]
  }
];
const regulatoryDateNotes={
  "oncology-tecelra": {
    "region": "US",
    "date": "2026-06-17",
    "eventLabel": "转为常规批准并扩展适应证",
    "note": "首次美国加速批准为2024-08-01。2026-06-17是补充批准：转为常规批准，并将标签扩展至12岁及以上儿童；不是首次上市日期。",
    "sources": [
      {
        "title": "FDA TECELRA首次加速批准函（2024-08-01）",
        "url": "https://www.fda.gov/media/180568/download?attachment=",
        "note": "确认首次美国加速批准日期。"
      },
      {
        "title": "FDA TECELRA补充批准函（2026-06-17）",
        "url": "https://www.fda.gov/media/193220/download?attachment=",
        "note": "明确常规批准转换及12岁及以上儿童适应证扩展。"
      }
    ]
  }
};
