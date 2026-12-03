/* Source-linked editorial explanations; no architecture inference from broad keywords. */
window.ATLAS_EXPLANATIONS = {
  "version": "2026-12-03-round2",
  "scope": "按具体条目与原文核对的说明；未列条目不由关键词推断架构。验证文字是编辑提出的问题，不代表论文缺少对应验证。",
  "validationQuestions": {
    "generic": "先确定本条输出的参考标准和适用对象，再检查数据划分与外部验证。若是资料库、基准或综述，应核对来源、版本、覆盖范围及数据重叠，不能把它当作已验证的预测器。",
    "structure": "用独立实验结构检验，说明训练截止、同源性和复合物界面重叠。若提供置信度，分别比较局部、链间或界面误差；结构预测本身不证明功能。",
    "ensemble": "分别检查构象覆盖和状态占比是否与适当参考相符。近似平衡构象集合不是按时间排列的动力学轨迹，也不单独证明功能。",
    "protein-representation": "按实际下游任务检验表征或评分，并在独立蛋白质家族上评估。接触、局部特征、变异评分和完整三维坐标是不同输出；不由预测评分直接推出功能机制。",
    "local-feature": "以对应的逐残基实验标签检验二级结构、可及性等输出；这类局部特征不能按完整三维结构准确率统一评价。",
    "error-estimate": "将预测误差与独立参考结构的实测误差比较。对已有模型的误差估计、结构精修和直接生成结构应分开报告。",
    "regulatory": "研究新位点时留出基因组区域，并检查重叠及近同源序列；研究跨人群表现时另用独立队列。分数可提出调控假设，不单独证明机制或临床致病性。",
    "genome-representation": "按实际下游任务定义留出对象，分别核对预训练与下游数据重叠；序列分类、信号轨迹和变异效应使用不同终点，长上下文本身不证明生物机制。",
    "protein-stability": "在独立蛋白及突变集合上对照相同定义的实测稳定性变化，并说明实验条件与单点、多点适用范围；稳定性预测不直接等于体内功能或临床致病性。",
    "variant-calling": "以独立样本、测序平台和可信基准真值检验变异检出；区分变异是否存在与其是否致病，不能以基因组区段留出代替所有跨平台检验。",
    "rna-structure": "按独立 RNA 家族、序列同源性与结构类型检验三维预测；结构准确性、序列表征表现和功能机制需要不同证据。",
    "integration": "在目标供体、批次或组织上检验整合，并分别衡量技术差异去除与真实生物差异保留。批次与生物学因素混杂时，不能只用混合程度判断效果。",
    "perturbation": "分别检验未见扰动、未见细胞背景及二者同时未见的情形；与实测响应和简单基线比较方向、幅度及差异基因识别。群体响应不等于每个细胞的确定命运。",
    "spatial-composition": "在独立标本或切片检验空间位置的细胞组成估计，说明参考细胞类型和测量差异。表达分解得到的组成不是逐个细胞的直接观测。",
    "spatial-alignment": "用独立切片及可核对的空间或组织对应关系检验对齐；区分几何匹配、表达相似和真实组织对应，不能只用批次混合评价。",
    "lineage": "将推断的轨迹、伪时间或命运概率与独立时间、谱系或其他适当证据比较；表达相似与图连通性本身不证明真实谱系。",
    "visualization": "检查低维可视化保留了哪些邻域和全局结构，并评估参数及采样的影响。图上的距离和分支不自动成为生物学距离或谱系证据。",
    "imputation": "用独立或留出观测检查恢复结果及引入的相关性；平滑后的表达不等于新增测量，不能直接把由平滑产生的相关性解释成调控关系。",
    "pathology": "按患者分组，另在独立中心、扫描条件或目标人群检验误差。若声称临床效用，另需目标工作流中的比较、决策或患者结局证据。",
    "segmentation": "按独立标本或采集批次评估，并与实例标注比较漏检、误分、分裂与合并；分割边界不是细胞类型或病理诊断。",
    "restoration": "对照独立参考图像，检查真实信号是否保留、是否引入伪影；图像更清晰不等于测量更准确。",
    "cryoem": "用独立数据或分子样本检查密度重建和异质性结果，并核对姿态、噪声及结构假设；潜在空间中的变化不自动证明动力学路径。",
    "behavior": "按动物个体或录像留出，并与独立人工标注比较定位误差；姿势或行为嵌入不是行为机制的直接证据。",
    "calcium": "对照适当的独立参考检查信号提取、组分选择和噪声影响；辅助分类模块的准确性不代表整个分析流程都已验证。",
    "docking": "按目标用途检验未见靶点或配体，并另看几何合理性。接近参考姿态不保证亲和力；计算评分、体外实测、动物结果和人体疗效及安全性应分开。",
    "property": "按目标用法留出新化学骨架、近邻化合物或独立测量批次。性质预测、体外测量、动物结果与人体疗效及安全性属于不同证据层次。",
    "affinity": "按目标用法留出化合物、靶点或两者，并对照实测亲和力；亲和力评分不是对接姿态，也不等于体内疗效。",
    "synergy": "检验独立药对与细胞背景，说明协同参照和实测终点；细胞系中的协同预测不能直接外推人体获益或安全性。",
    "link-prediction": "检验独立药物、靶点或关系对，核对已有关系是否泄漏到测试集。预测关系需要独立实测支持，不能直接当作已建立的作用机制。",
    "resource": "核对资料来源、版本、覆盖范围、标注或测量条件，以及与训练和测试数据的重叠；资源收录或基准得分本身不等于新的实验或临床验证。",
    "generation-benchmark": "分别检查有效性、新颖性、分布覆盖与任务评分；生成基准得分不等于可合成性或实测生物活性。",
    "challenge": "核对赛事统一输入、允许的外部数据、评测单位及简单基线。排行榜结果限于所报告任务和划分，不等同于普遍外推或生物学因果结论。",
    "software-deployment": "分别检查处理吞吐、计算与数据传输条件，以及已有分析模型对目标图像的准确性。部署扩展性不等于分割准确性提高；论文当时的成本不是当前报价。",
    "review-evidence": "这是综述：请沿引用回到原始研究，核对各案例的任务、数据和证据层次。不同论文的结果不能被当作这篇综述新做的统一对照实验。",
    "retrospective-and-experimental": "分别阅读既有数据的回顾性比较与新实验案例，核对独立评价与更正版结果。特定蛋白和任务的有效性不能外推为任意蛋白的通用效果。"
  },
  "profiles": {
    "protein-alphafold-2": {
      "kind": "model",
      "representation": "Evoformer 联合更新多序列比对与残基对表征；后续结构模块据此生成和更新三维坐标。",
      "validation": "structure",
      "sources": [
        "https://doi.org/10.1038/s41586-021-03819-2"
      ],
      "diagram": "structure"
    },
    "protein-alphafold-3": {
      "kind": "model",
      "representation": "以学习得到的生成式扩散模块形成原子坐标候选；这一逆扩散过程不同于图上的扩散映射。",
      "validation": "structure",
      "sources": [
        "https://doi.org/10.1038/s41586-024-07487-w"
      ],
      "diagram": "generative"
    },
    "protein-bioemu": {
      "kind": "model",
      "representation": "由单链蛋白序列生成近似平衡构象集合；集合样本不按时间组成动力学轨迹。",
      "validation": "ensemble",
      "sources": [
        "https://doi.org/10.1126/science.adv9817"
      ],
      "diagram": "generative"
    },
    "drug-diffdock": {
      "kind": "model",
      "representation": "在对接姿态空间中学习逆扩散，产生多个候选结合姿态；姿态置信度不是亲和力。",
      "validation": "docking",
      "sources": [
        "https://openreview.net/forum?id=kKF8_K-mBbS"
      ],
      "diagram": "generative"
    },
    "gen-enformer": {
      "kind": "model",
      "representation": "卷积模块提取序列特征，Transformer 整合较远位置的信息，输出基因组实验信号轨迹。",
      "validation": "regulatory",
      "sources": [
        "https://doi.org/10.1038/s41592-021-01252-x"
      ],
      "diagram": "sequence"
    },
    "gen-extra-1": {
      "kind": "model",
      "representation": "Hyena 的隐式长卷积在每层提供全局序列上下文；不能将其概括为仅靠局部 CNN 堆叠扩大感受野。",
      "validation": "genome-representation",
      "sources": [
        "https://proceedings.neurips.cc/paper_files/paper/2023/hash/86ab6927ee4ae9bde4247793c46797c7-Abstract-Conference.html"
      ],
      "diagram": "sequence"
    },
    "sc-scvi": {
      "kind": "model",
      "representation": "2018 年原论文以变分潜变量表示细胞状态，并用零膨胀负二项观测模型描述计数；潜变量与观测分布是不同部分。",
      "validation": "integration",
      "sources": [
        "https://doi.org/10.1038/s41592-018-0229-2"
      ],
      "diagram": "count-latent"
    },
    "imaging-cellpose": {
      "kind": "model",
      "representation": "卷积网络预测用于形成实例掩膜的流场等量；流场是预测量，不能单凭“流场预测”标签判断编码器架构。",
      "validation": "segmentation",
      "sources": [
        "https://doi.org/10.1038/s41592-020-01018-x"
      ],
      "diagram": "segmentation"
    },
    "imaging-clam": {
      "kind": "model",
      "representation": "对图块特征作注意力加权汇聚，得到切片级表示；这不等同于逐图块的自注意力上下文编码。",
      "validation": "pathology",
      "sources": [
        "https://doi.org/10.1038/s41551-020-00682-w"
      ],
      "diagram": "attention-pool"
    },
    "protein-proteinbert": {
      "kind": "model",
      "representation": "同时维护局部与全局表示，用局部卷积和全局注意力交换信息；不能统一解释成逐位置自注意力。",
      "validation": "protein-representation",
      "sources": [
        "https://doi.org/10.1093/bioinformatics/btac020"
      ],
      "diagram": "sequence"
    },
    "sc-palantir": {
      "kind": "model",
      "representation": "扩散映射描述细胞状态几何，马尔可夫过程用于推断命运概率等量；不是生成式逆扩散，推断概率也不是实测谱系。",
      "validation": "lineage",
      "sources": [
        "https://doi.org/10.1038/s41587-019-0068-4"
      ],
      "diagram": "graph-diffusion"
    },
    "sc-phate": {
      "kind": "model",
      "representation": "在数据邻域图上构建扩散几何，再形成低维可视化；不是训练一个逆扩散生成器。",
      "validation": "visualization",
      "sources": [
        "https://doi.org/10.1038/s41587-019-0336-3"
      ],
      "diagram": "graph-diffusion"
    },
    "sc-magic": {
      "kind": "model",
      "representation": "通过数据图上的扩散平滑和恢复表达信号；这种图扩散去噪不同于生成式逆扩散。",
      "validation": "imputation",
      "sources": [
        "https://doi.org/10.1016/j.cell.2018.05.061"
      ],
      "diagram": "graph-diffusion"
    },
    "drug-446e5fc33b": {
      "kind": "model",
      "representation": "在异质网络上用随机游走和扩散成分分析得到低维节点特征，再预测药物—靶点关系；不是分子结构生成。",
      "validation": "link-prediction",
      "sources": [
        "https://doi.org/10.1038/s41467-017-00680-8"
      ],
      "diagram": "graph-diffusion"
    },
    "sc-paga": {
      "kind": "model",
      "representation": "计算细胞分区间的连通关系，形成抽象图；图在这里用于轨迹表示，不等同于神经消息传递。",
      "validation": "lineage",
      "sources": [
        "https://doi.org/10.1186/s13059-019-1663-x"
      ],
      "diagram": "graph-features"
    },
    "sc-monocle-3": {
      "kind": "model",
      "representation": "在低维细胞表示上学习主图以组织轨迹；主图学习不等同于图神经网络。",
      "validation": "lineage",
      "sources": [
        "https://doi.org/10.1038/s41586-019-0969-x"
      ],
      "diagram": "graph-features"
    },
    "drug-3ac634d3bb": {
      "kind": "model",
      "representation": "由分子图距离等信息构造特征签名，用于性质预测；图衍生特征不意味着采用神经消息传递。",
      "validation": "property",
      "sources": [
        "https://doi.org/10.1021/acs.jmedchem.5b00104"
      ],
      "diagram": "graph-features"
    },
    "protein-dynamut2": {
      "kind": "model",
      "representation": "组合图签名、正常模态等特征，以随机森林预测稳定性变化；不能仅凭 graph 标签归为 GNN。",
      "validation": "protein-stability",
      "sources": [
        "https://doi.org/10.1002/pro.3942"
      ],
      "diagram": "graph-features"
    },
    "protein-deepsequence": {
      "kind": "model",
      "representation": "用变分潜变量和离散序列的概率模型描述蛋白家族分布；这不等于对实验测量噪声作了专门建模。",
      "validation": "protein-representation",
      "sources": [
        "https://doi.org/10.1038/s41592-018-0138-4"
      ],
      "diagram": "latent"
    },
    "drug-4528125b45": {
      "kind": "model",
      "representation": "把分子字符串映射到连续潜在表示，再作概率解码；潜空间或解码的随机性不等于测量误差。",
      "validation": "generation-benchmark",
      "sources": [
        "https://doi.org/10.1021/acscentsci.7b00572"
      ],
      "diagram": "latent"
    },
    "imaging-cryodrgn": {
      "kind": "model",
      "representation": "以潜变量描述结构异质性，结合投影生成模型重建密度；原文另有加性高斯观测噪声假设。",
      "validation": "cryoem",
      "sources": [
        "https://doi.org/10.1038/s41592-020-01049-4"
      ],
      "diagram": "latent"
    },
    "imaging-livecell": {
      "kind": "dataset",
      "representation": "带人工标注的相差显微图像数据集及分割基准；资料本身没有一个可统一描述的模型内部表征。",
      "validation": "resource",
      "sources": [
        "https://doi.org/10.1038/s41592-021-01249-6"
      ],
      "diagram": "resource"
    },
    "imaging-caiman": {
      "kind": "pipeline",
      "representation": "包含钙成像信号提取与组分评价等步骤；CNN 用于辅助组分分类，不能代表整个工具的核心计算。",
      "validation": "calcium",
      "sources": [
        "https://doi.org/10.7554/elife.38173"
      ]
    },
    "gen-deepvariant": {
      "kind": "model",
      "representation": "将候选位点附近的测序读段堆叠表示交给深度网络，预测基因型；目标是变异检出而非调控信号。",
      "validation": "variant-calling",
      "sources": [
        "https://doi.org/10.1038/nbt.4235"
      ],
      "diagram": "read-pileup"
    },
    "gen-rhofold": {
      "kind": "model",
      "representation": "从 RNA 序列及相关序列表征预测三维结构；其结构输出需要 RNA 任务的独立验证。",
      "validation": "rna-structure",
      "sources": [
        "https://doi.org/10.1038/s41592-024-02487-0"
      ]
    },
    "sc-cell2location": {
      "kind": "model",
      "representation": "用概率模型将空间表达分解为参考细胞类型的组成；估计组成不等于直接看到了每个细胞。",
      "validation": "spatial-composition",
      "sources": [
        "https://doi.org/10.1038/s41587-021-01139-4"
      ]
    },
    "sc-paste": {
      "kind": "method",
      "representation": "结合空间和表达信息对齐相邻空间转录组切片；这是切片对应与整合任务。",
      "validation": "spatial-alignment",
      "sources": [
        "https://doi.org/10.1038/s41592-022-01459-6"
      ]
    },
    "sc-scvelo": {
      "kind": "method",
      "representation": "用转录与剪接动力学模型推断 RNA velocity；推断的变化方向不是已观测的谱系。",
      "validation": "lineage",
      "sources": [
        "https://doi.org/10.1038/s41587-020-0591-3"
      ]
    },
    "protein-esm-1b": {
      "kind": "model",
      "representation": "从序列学习表征，再评价接触、二级结构或其他下游任务；表征本身不等于完整原子坐标。",
      "validation": "protein-representation",
      "sources": [
        "https://doi.org/10.1073/pnas.2016239118"
      ],
      "diagram": "sequence"
    },
    "protein-netsurfp-3-0": {
      "kind": "model",
      "representation": "利用蛋白语言模型和深度网络预测逐残基局部特征，如二级结构、可及性与无序；不是完整三维坐标。",
      "validation": "local-feature",
      "sources": [
        "https://doi.org/10.1093/nar/gkac439"
      ],
      "diagram": "sequence"
    },
    "protein-deepaccnet": {
      "kind": "model",
      "representation": "对已有结构模型估计局部及残基对误差，为结构精修提供信息；误差估计与直接预测结构不同。",
      "validation": "error-estimate",
      "sources": [
        "https://doi.org/10.1038/s41467-021-21511-x"
      ]
    },
    "protein-alphafold-db": {
      "kind": "database",
      "representation": "汇集预计算的 AlphaFold 预测结构及质量指标；数据库与产生结构的模型是不同对象。",
      "validation": "resource",
      "sources": [
        "https://doi.org/10.1093/nar/gkab1061"
      ],
      "diagram": "resource"
    },
    "protein-alphafold-db-2024": {
      "kind": "database",
      "representation": "汇集预计算的 AlphaFold 预测结构及质量指标；数据库与产生结构的模型是不同对象。",
      "validation": "resource",
      "sources": [
        "https://doi.org/10.1093/nar/gkad1011"
      ],
      "diagram": "resource"
    },
    "drug-4a3726c658": {
      "kind": "database",
      "representation": "汇集蛋白—小分子实测结合数据与测量来源；资料库不是一个独立的亲和力预测器。",
      "validation": "resource",
      "sources": [
        "https://doi.org/10.1093/nar/gkae1075"
      ],
      "diagram": "resource"
    },
    "imaging-care": {
      "kind": "model",
      "representation": "从低信噪比图像学习恢复到相应参考图像；恢复结果仍需检验信号保真与伪影。",
      "validation": "restoration",
      "sources": [
        "https://doi.org/10.1038/s41592-018-0216-7"
      ],
      "diagram": "image-restoration"
    },
    "imaging-deeplabcut": {
      "kind": "model",
      "representation": "从标注图像学习定位指定身体部位；预测关键点用于姿势分析，不是直接解释行为机制。",
      "validation": "behavior",
      "sources": [
        "https://doi.org/10.1038/s41593-018-0209-y"
      ],
      "diagram": "image-keypoints"
    },
    "drug-2b91bbccc0": {
      "kind": "model",
      "representation": "结合药物图表示与蛋白序列表示预测结合亲和力；输出不是对接坐标。",
      "validation": "affinity",
      "sources": [
        "https://doi.org/10.1093/bioinformatics/btaa921"
      ],
      "diagram": "graph-message"
    },
    "drug-71316c47c4": {
      "kind": "model",
      "representation": "结合药物图与细胞背景等输入预测药物组合协同；同一模型中的不同模块不都属于图消息传递。",
      "validation": "synergy",
      "sources": [
        "https://doi.org/10.1093/bib/bbab390"
      ],
      "diagram": "graph-message"
    },
    "drug-ab5eb9fa59": {
      "kind": "benchmark",
      "representation": "用于比较分子生成模型的基准与评价任务；基准本身没有单一生成器的内部表示。",
      "validation": "generation-benchmark",
      "sources": [
        "https://doi.org/10.1021/acs.jcim.8b00839"
      ],
      "diagram": "resource"
    },
    "sc-vcc2026": {
      "kind": "benchmark",
      "representation": "汇总多队伍预测与统一评测结果的竞赛报告；赛事统一输入和各队使用的外部训练资料需分开。",
      "validation": "challenge",
      "sources": [
        "https://arcinstitute.org/news/virtual-cell-challenge-2026-wrap-up"
      ],
      "diagram": "resource"
    },
    "sc-state": {
      "kind": "model",
      "validation": "perturbation",
      "sources": [
        "https://doi.org/10.1016/j.cell.2026.07.052"
      ]
    },
    "sc-pie": {
      "kind": "model",
      "validation": "perturbation",
      "sources": [
        "https://doi.org/10.64898/2026.10.02.756297"
      ]
    },
    "sc-scgen": {
      "kind": "model",
      "validation": "perturbation",
      "sources": [
        "https://doi.org/10.1038/s41592-019-0494-8"
      ]
    },
    "sc-scvidr": {
      "kind": "model",
      "validation": "perturbation",
      "sources": [
        "https://doi.org/10.1016/j.patter.2023.100817"
      ]
    },
    "imaging-deepcell-kiosk": {
      "kind": "software",
      "representation": "提供部署和扩展已有图像分析模型的软件流程；Kubernetes 组织计算任务，不是细胞分割模型的内部表征。",
      "validation": "software-deployment",
      "sources": [
        "https://doi.org/10.1038/s41592-020-01023-0",
        "https://www.nature.com/articles/s41592-021-01059-w"
      ]
    },
    "protein-ml-directed-evolution-review2019": {
      "kind": "review",
      "representation": "按概念、文献和案例组织机器学习与蛋白功能预测思路；综述本身不对应一个新的统一模型架构。",
      "validation": "review-evidence",
      "sources": [
        "https://doi.org/10.1038/s41592-019-0496-6"
      ]
    },
    "protein-ml-assisted-evolution2019": {
      "kind": "research",
      "representation": "比较基于已有实测标签的监督学习预测，并结合具体实验案例；不同数据评估与实验证据需分别解释。",
      "validation": "retrospective-and-experimental",
      "sources": [
        "https://doi.org/10.1073/pnas.1901979116",
        "https://pmc.ncbi.nlm.nih.gov/articles/PMC6955331/"
      ]
    }
  },
  "brainstormByRecordKind": {
    "review": {
      "question": "这篇综述中的哪些判断仍需要回到原始研究核对，哪些结论可能已受后续证据改变？",
      "comparator": "按实际任务、数据来源和发表时间并列原始研究；分别标出综述判断、原文结果和更正记录。",
      "metric": "记录可追溯的证据覆盖与可比性，不把跨论文的不同指标汇总成性能排名。",
      "failure": "若原始证据只支持特定任务或数据，则不能维持更宽的概括；缺少可比原文时，应把结论保留为待证问题。",
      "gap": "综述的文献范围、引用原文版本、后续更正，以及后来研究是否改变适用边界。"
    },
    "software": {
      "question": "部署软件能否在目标数据条件下改善处理效率，同时保持已有分析模型的结果一致性？",
      "comparator": "在相同分析模型和任务下比较部署方式，单独检查数据传输、资源条件与模型输出；不把吞吐增益解释成准确率提高。",
      "metric": "分别记录处理效率、资源消耗、结果一致性及模型适用性；历史费用与当前运行条件分开。",
      "failure": "若效率收益依赖特定集群条件，或输出一致性不能保持，则不能支持普遍的部署收益。",
      "gap": "目标图像与既有模型的适配性、数据移动开销、软件版本和任务条件。"
    }
  }
};
