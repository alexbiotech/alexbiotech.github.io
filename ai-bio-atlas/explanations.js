/* Source-linked editorial explanations; no architecture inference from broad keywords. */
window.ATLAS_EXPLANATIONS = {
  "version": "2026-12-28",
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
    "retrospective-and-experimental": "分别阅读既有数据的回顾性比较与新实验案例，核对独立评价与更正版结果。特定蛋白和任务的有效性不能外推为任意蛋白的通用效果。",
    "cell-representation": "按目标任务在独立供体、组织或数据集上比较，核对预训练与测试重叠；嵌入邻近、标签准确和真实调控关系是不同证据。",
    "cell-text": "分别检查表达任务准确性、文字回答的来源依据与错误；核对描述或标签是否泄漏到测试中。语义合理不能代替表达测量或因果验证。",
    "spatial-context": "用独立空间观测核对组成或标签预测，并区分组织、平台和基因面板；预测空间背景不等于重新测得位置或相互作用。",
    "gene-network": "分别检验表达恢复、表征和网络推断，检查先验与评测关系重叠；网络边、注意力或嵌入相似不能单独证明调控因果。",
    "cell-search": "核对检索结果的研究、组织及批次来源，并用独立标注或测量检验相似性是否支持用途；相似状态不保证相同病因。",
    "temporal-cell": "按供体和时间序列核对留出设置，区分时间、伪时间与谱系；生成轨迹和反事实状态不是同一细胞被直接连续观测的事实。",
    "synthetic-cell": "检查合成样本的分布覆盖、条件一致性和记忆训练样本的风险；合成表达不能作为新增独立测量或机制证据。",
    "causal-cell": "先核对处理分配、混杂与因果识别假设，再评估匹配和效应；观测相似性或最优传输距离本身不保证因果解释。",
    "clinical-research": "区分考试、回顾性数据、模拟问诊与真实临床前瞻研究。按患者和中心检查划分，分别核对错误、偏差和工作流效益；本网站不提供诊疗建议。",
    "clinical-time": "核对时间截断、随访、删失和竞争风险，并按独立患者、中心及时间段检验校准；预后预测不等于治疗效果，也不直接决定个体诊疗。",
    "speech-transcription": "分别检查否定、数字、医学专名等转写错误，并按录音条件和人群验证；总体错误率不证明文书可直接采用。",
    "research-agent": "固定问题、信息和工具权限，核对记录、引用和复现；运行成功、答案正确、科学解释和实验证据分别评价。",
    "structural-search": "分别检查检索召回、错误匹配、对齐质量与计算成本。测试结构与参考库的重叠、预测结构的误差，以及结构相似能否支持具体功能判断，应分开核对。",
    "structural-alignment": "用有参考对应关系的数据检验多结构对齐，并检查局部错配与输入结构误差。对齐置信度不证明结构已实测，也不单独确定进化关系。",
    "image-retrieval": "分别评价检索质量、速度、存储与来源偏差；按患者或样本来源分离查询和参考档案。相似形态不等于相同诊断或治疗反应。",
    "semantic-segmentation": "按独立标本或采集批次评价像素分类与边界误差，核对前景、背景和困难样本。若把语义掩膜进一步用于区分单个对象，还需单独检验实例识别；分割边界不等于诊断。",
    "gen-context-length": "若限制可用序列长度并对齐计算预算，增益还集中在生物学上需要远程信息的任务吗？",
    "gen-gfmbench": "同一组预测在原实现和统一接口中的指标能否逐项复现？坐标、等位基因方向和缺失值处理是否一致？",
    "gen-scdeepvariant": "按供者和祖源留出后，罕见与常见变异的精确率、召回率是否都稳定？未覆盖位点是否从分母中剔除？",
    "gen-grn-evidence": "切换参考库后，同一条边还排在前列吗？高富集是否只由少数有非零召回的扰动贡献？",
    "gen-rna-primitives": "按结构家族和模板可用性分层后，已知片段覆盖较低的 RNA 是否仍有同等收益？",
    "gen-pandora": "按来源队列留出后，突变、预后和药物响应任务的优势是否一致？细胞比例变化能否解释部分基因信号？",
    "sc-study-provenance": "按独立研究和供者分别留出，并将基线可见基因与模型对齐后，模型排名还能保持吗？",
    "sc-schlc": "在相同硬件和细胞输入下，内存、延迟和稀有亚群准确率是否都能维持预期水平？",
    "sc-heimdall": "保持可见基因集合与骨架相同时，顺序和表达值编码各贡献了多少增益？该差异能否跨面板保持？",
    "sc-fusemap": "留出整套平台或脑区后，定位偏差和未测基因误差如何变化？边界区域是否会被过度平滑？",
    "sc-tinydense": "在保持样本和重复测量结构的前提下，变换状态空间的表示方式会改变哪些差异？",
    "sc-paired-inference": "把参与者而非细胞作为留出单位后，通路方向是否由单个参与者驱动？",
    "protein-proteinchat": "在没有近缘训练序列的家族中，每句话能否分别追溯到可靠注释？自动文本指标与专家逐条判断是否一致？",
    "protein-homology-splits": "当近缘序列被分到同一侧后，分类器能否继续超过最近邻？远缘类别的样本量是否充足？",
    "protein-riepair": "在从未出现过的蛋白节点上，改进是否超过随机种子间的波动？未标注关系是否被当作负例？",
    "protein-dynaallo": "按蛋白家族和构象来源分层，动态特征对隐蔽位点的增益是否大于其对已知口袋的增益？",
    "protein-dm-nmr": "在未见采样方式下，弱峰定位、峰强和假峰率能否与完整采样参照一致？",
    "protein-fantasia-chestnut": "对缺少已知同源物的蛋白，新增术语有多少独立证据？结论对术语粒度是否敏感？",
    "protein-cyp2d6-clearance": "分别留出单倍型、药物及两者时，误差是否仍低于只用药物均值的基线？",
    "imaging-cytology-transfer": "如果同一患者的全部图像固定在一个集合中，各适配方法的相对排序是否改变？",
    "imaging-wsi-recurrence": "根据患者划分数据并统一观察期后，复杂聚合方法能否在两个癌种中稳定超过简单基线？",
    "imaging-cryoet-slabs": "留出整套断层图后，细小和大型结构的漏检及合并错误是否同时下降？",
    "imaging-globeready": "去除重复照片及同一患者后，每种病的前十位命中率是否仍稳定？查询图数量是否主导平均表现？",
    "imaging-cellposesam": "按实验室整组留出后，合并、过分割和小目标漏检三类错误如何变化？是否报告每个样本的表现？",
    "imaging-brain-anomaly": "按中心和病灶类别同时留出，正常脑组织上的误报是否集中于特定年龄或设备？",
    "drug-mcff-ddie": "验证集是否出现同一药物对的其他标签？按骨架分开后，知识图谱仍有独立增益吗？",
    "drug-specmol": "比较的候选预算相同吗？只在有效输出上计算的误差是否同时报告了无效输出的比例？",
    "drug-ada-prediction": "在检测定义和随访时间一致的外部试验中，预测概率与实际发生率还能对应吗？",
    "drug-drugchat": "完全留出分子骨架后，回答中的具体主张能否逐条对应可核查的药理资料？",
    "drug-organoid-transfer": "独立患者和未见化合物同时留出时，结果与逐药物均值或简单模型相差多少？",
    "drug-mosq-labels": "测试细胞系是否在预训练的任何阶段贡献过标签？相同输入下，简单回归或最近邻的误差多大？",
    "imaging-cin-signatures": "控制癌种构成后，哪些特征在外部患者中仍保留足够强的相关性？",
    "clinical-ecg-scaling": "按独立患者数重算数据量并更换外部医院后，改善会出现在相近的规模区间吗？",
    "clinical-report-extraction": "在真实的跨机构报告上，可能影响临床解释的字段是否比其他字段更容易出错？",
    "clinical-pcavision": "若把无法取得可评价影像的参与者也纳入诊断路径，整体检出率与额外活检负担如何变化？",
    "clinical-spikenet2": "固定汇总规则和阈值后，在新的中心与不同记录时长下，每百份记录会多出多少次人工复阅？",
    "clinical-moa-idh1": "排除报告中直接或间接提示检测结果的字段后，跨医院、跨时间的增益还剩多少？",
    "tools-variantscape": "按罕见变异和常见变异分层人工复核时，多少条边能在原文中找到方向与人群一致的证据？",
    "tools-scivisagentbench": "图形表面相似而坐标、单位或分组有误时，哪些评判方式会漏检？",
    "tools-el-agente-grafico": "当工具或模型版本变化时，能否识别首次偏离原记录的决定和受影响的下游结果？",
    "tools-medical-agent-evidence": "当输入数值发生足以改变结论的变化时，最终报告和临床决定是否也随之改变？",
    "tools-ophthalmic-code": "重复生成后，每个系统有多少份脚本同时满足患者隔离、评价正确和可复现要求？"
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
      "representation": "局部表示经卷积处理；全局注意力将局部信息汇入全局表示，广播式全连接层再将全局信息传回各个位置。",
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
    },
    "protein-rfdpoly": {
      "kind": "model",
      "representation": "用面向多种生物聚合物的扩散框架生成 RNA 或核蛋白复合物结构假设；生成结构仍需独立实验检验。",
      "validation": "rna-structure",
      "sources": [
        "https://doi.org/10.1038/s41592-026-03340-2"
      ],
      "diagram": "generative"
    },
    "protein-rfdiffusion3": {
      "kind": "model",
      "representation": "以自由原子扩散满足功能位点约束，输出候选酶或核酸结构；原子约束满足不等于催化或折叠功能已实现。",
      "validation": "structure",
      "sources": [
        "https://doi.org/10.1126/science.aeh2982"
      ],
      "diagram": "generative"
    },
    "gen-rhoagent": {
      "kind": "model",
      "representation": "代理提出 RNA 候选，再用实验读出迭代修正；计算设计与实验反馈是不同证据层。",
      "validation": "rna-structure",
      "sources": [
        "https://doi.org/10.1038/s41587-026-03362-3"
      ]
    },
    "gen-compass": {
      "kind": "resource",
      "representation": "按序列关系、预测结构和邻近基因组织原核非编码簇；图谱收录不是功能验证。",
      "validation": "resource",
      "sources": [
        "https://compass.arcinstitute.org/about",
        "https://doi.org/10.64898/2026.10.21.760802"
      ],
      "diagram": "resource"
    },
    "tools-heuristic-learning": {
      "kind": "perspective",
      "representation": "作者用代码迭代替代神经网络策略；分数来自作者自报基准，需核对数据划分与独立重跑。",
      "validation": "challenge",
      "sources": [
        "https://trinkle23897.github.io/beating-neural-nets/"
      ]
    },
    "tools-life-zip": {
      "kind": "benchmark",
      "representation": "五个短程序分别对应 DNA、RNA、蛋白、细胞和组织任务；字节数、教师模型蒸馏和评测不确定性需分开阅读。",
      "validation": "challenge",
      "sources": [
        "https://github.com/Open-SSI/life.zip"
      ]
    },
    "sc-cellgemma": {
      "kind": "model",
      "representation": "非对话自回归模型先生成残差差异基因排序；数据集专用 MLP 解码器结合基线表达，将排序映射为连续表达变化。",
      "validation": "perturbation",
      "sources": [
        "https://storage.googleapis.com/deepmind-media/gemma/cellgemma-report.pdf",
        "https://gemma.ai/models/cellgemma/model-card/",
        "https://deepmind.google/models/gemma/cellgemma/",
        "https://blog.google/innovation-and-ai/models-and-research/google-deepmind/cellgemma/"
      ],
      "diagram": "residual-response",
      "brainstormTemplate": {
        "question": "在未见扰动和未见细胞背景分别留出的任务中，模型能否预测平均响应之外的变化？",
        "comparator": "同一划分下比较平均响应、线性或已有任务基线；区分外部参考数据与模型获得的其他信息。",
        "metric": "分别检查变化方向、幅度和差异信号，并核对指标是否能区分阳性对照与无信息预测。",
        "failure": "若增益仅来自已见条件，或不能超过相同信息量的简单基线，则不支持所设外推目标。",
        "gap": "训练与测试条件重叠、供体差异、可用参考信息、基准校准，以及预测到独立测量的差距。"
      }
    },
    "sc-c2s": {
      "kind": "model",
      "representation": "用表达排序的基因名构成文本序列，再适配语言模型；输出随任务变化，可为标签、文本或生成的排序。",
      "validation": "cell-text",
      "sources": [
        "https://proceedings.mlr.press/v235/levine24a.html",
        "https://raw.githubusercontent.com/mlresearch/v235/main/assets/levine24a/levine24a.pdf"
      ],
      "diagram": "ranked-cell",
      "brainstormTemplate": {
        "question": "加入文本信息后，表达相关任务的收益能否在去除标签泄漏、并更换数据来源后保留？",
        "comparator": "同一数据划分比较仅表达、仅文本及联合表示；区分冻结表示与任务微调。",
        "metric": "分别评价任务错误、来源可追溯性和回答中无依据的断言，不把文字流畅度作为生物学正确性。",
        "failure": "若收益在移除目标标签或换来源后消失，或解释无法对应原始数据，则不能支持所设迁移用途。",
        "gap": "文本生成方式、标签来源、知识截止、测试重叠，以及文字回答与实测事实之间的差别。"
      }
    },
    "sc-c2s-scale": {
      "kind": "model",
      "representation": "以细胞句子和文本构成自回归任务；各任务的条件与输出分别解释，不能把所有回答视作实测表达。",
      "validation": "cell-text",
      "sources": [
        "https://doi.org/10.1101/2025.04.14.648850",
        "https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=DOI%3A%2210.1101%2F2025.04.14.648850%22&format=json&resultType=core&pageSize=5",
        "https://research.google/pubs/scaling-large-language-models-for-next-generation-single-cell-analysis/",
        "https://www.ebi.ac.uk/europepmc/webservices/rest/PMC12632461/fullTextXML"
      ],
      "diagram": "ranked-cell",
      "brainstormTemplate": {
        "question": "加入文本信息后，表达相关任务的收益能否在去除标签泄漏、并更换数据来源后保留？",
        "comparator": "同一数据划分比较仅表达、仅文本及联合表示；区分冻结表示与任务微调。",
        "metric": "分别评价任务错误、来源可追溯性和回答中无依据的断言，不把文字流畅度作为生物学正确性。",
        "failure": "若收益在移除目标标签或换来源后消失，或解释无法对应原始数据，则不能支持所设迁移用途。",
        "gap": "文本生成方式、标签来源、知识截止、测试重叠，以及文字回答与实测事实之间的差别。"
      }
    },
    "sc-transcriptformer": {
      "kind": "model",
      "representation": "由跨物种表达数据学习生成式细胞表示；不把基因表达排序视作 DNA 序列，也不把潜在空间自动解释成谱系。",
      "validation": "cell-representation",
      "sources": [
        "https://doi.org/10.1126/science.aec8514",
        "https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=DOI%3A%2210.1126%2Fscience.aec8514%22&format=json&resultType=core&pageSize=5",
        "https://chanzuckerberg.com/blog/transcriptformer-model-overview/"
      ],
      "diagram": "cell-embedding"
    },
    "sc-nicheformer": {
      "kind": "model",
      "representation": "用解离与空间转录组共同训练 Transformer 表示，再在空间组成或标签任务上检验迁移。",
      "validation": "spatial-context",
      "sources": [
        "https://doi.org/10.1038/s41592-025-02814-z",
        "https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=DOI%3A%2210.1038%2Fs41592-025-02814-z%22&format=json&resultType=core&pageSize=5"
      ],
      "diagram": "spatial-transfer"
    },
    "sc-scprint": {
      "kind": "model",
      "representation": "由多项预训练任务学习基因和细胞表示，再用于网络估计与表达恢复；推断网络不等于实验确认的调控网络。",
      "validation": "gene-network",
      "sources": [
        "https://doi.org/10.1038/s41467-025-58699-1",
        "https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=DOI%3A%2210.1038%2Fs41467-025-58699-1%22&format=json&resultType=core&pageSize=5"
      ],
      "diagram": "cell-embedding"
    },
    "sc-cellfm": {
      "kind": "model",
      "representation": "以改造的 RetNet retention 框架学习表达表示；不能仅凭“基础模型”标签归为标准自注意力 Transformer。",
      "validation": "cell-representation",
      "sources": [
        "https://doi.org/10.1038/s41467-025-59926-5",
        "https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=DOI%3A%2210.1038%2Fs41467-025-59926-5%22&format=json&resultType=core&pageSize=5"
      ],
      "diagram": "cell-embedding"
    },
    "sc-genecompass": {
      "kind": "model",
      "representation": "联合编码表达及多类先验学习基因、细胞表示；输入知识图不是模型新确认的因果网络。",
      "validation": "gene-network",
      "sources": [
        "https://doi.org/10.1038/s41422-024-01034-y",
        "https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=DOI%3A%2210.1038%2Fs41422-024-01034-y%22&format=json&resultType=core&pageSize=5"
      ],
      "diagram": "cell-embedding"
    },
    "sc-scimilarity": {
      "kind": "model",
      "representation": "用度量学习建立细胞嵌入空间，再检索相近参考细胞；这不是语言生成或因果匹配。",
      "validation": "cell-search",
      "sources": [
        "https://doi.org/10.1038/s41586-024-08411-y",
        "https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=DOI%3A%2210.1038%2Fs41586-024-08411-y%22&format=json&resultType=core&pageSize=5"
      ],
      "diagram": "metric-search"
    },
    "sc-genept": {
      "kind": "model",
      "representation": "将基因文字描述变成嵌入后按表达加权，另评估基因名排序的句子表示；不同变体的输入不相同。",
      "validation": "cell-text",
      "sources": [
        "https://doi.org/10.1038/s41551-024-01284-6",
        "https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=DOI%3A%2210.1038%2Fs41551-024-01284-6%22&format=json&resultType=core&pageSize=5"
      ],
      "diagram": "text-cell",
      "brainstormTemplate": {
        "question": "加入文本信息后，表达相关任务的收益能否在去除标签泄漏、并更换数据来源后保留？",
        "comparator": "同一数据划分比较仅表达、仅文本及联合表示；区分冻结表示与任务微调。",
        "metric": "分别评价任务错误、来源可追溯性和回答中无依据的断言，不把文字流畅度作为生物学正确性。",
        "failure": "若收益在移除目标标签或换来源后消失，或解释无法对应原始数据，则不能支持所设迁移用途。",
        "gap": "文本生成方式、标签来源、知识截止、测试重叠，以及文字回答与实测事实之间的差别。"
      }
    },
    "sc-langcell": {
      "kind": "model",
      "representation": "分别编码表达和身份文本并学习对齐；跨模态连接表示对应关系，不是生物调控。",
      "validation": "cell-text",
      "sources": [
        "https://proceedings.mlr.press/v235/zhao24u.html",
        "https://raw.githubusercontent.com/mlresearch/v235/main/assets/zhao24u/zhao24u.pdf"
      ],
      "diagram": "text-cell",
      "brainstormTemplate": {
        "question": "加入文本信息后，表达相关任务的收益能否在去除标签泄漏、并更换数据来源后保留？",
        "comparator": "同一数据划分比较仅表达、仅文本及联合表示；区分冻结表示与任务微调。",
        "metric": "分别评价任务错误、来源可追溯性和回答中无依据的断言，不把文字流畅度作为生物学正确性。",
        "failure": "若收益在移除目标标签或换来源后消失，或解释无法对应原始数据，则不能支持所设迁移用途。",
        "gap": "文本生成方式、标签来源、知识截止、测试重叠，以及文字回答与实测事实之间的差别。"
      }
    },
    "sc-sccello": {
      "kind": "model",
      "representation": "结合表达掩码任务、类型一致性和本体对齐；本体边表示分类层次，不是新推断的谱系。",
      "validation": "cell-representation",
      "sources": [
        "https://proceedings.neurips.cc/paper_files/paper/2024/hash/0be40478ab6ee0006ee3b38b158bbc8f-Abstract-Conference.html",
        "https://proceedings.neurips.cc/paper_files/paper/2024/file/0be40478ab6ee0006ee3b38b158bbc8f-Paper-Conference.pdf"
      ],
      "diagram": "cell-embedding"
    },
    "sc-cellama": {
      "kind": "model",
      "representation": "将表达和元数据组织为文字，再用语言模型形成细胞嵌入；这与直接预测连续表达不同。",
      "validation": "cell-text",
      "sources": [
        "https://doi.org/10.1002/advs.202513210",
        "https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=DOI%3A%2210.1002%2Fadvs.202513210%22&format=json&resultType=core&pageSize=5"
      ],
      "diagram": "text-cell",
      "brainstormTemplate": {
        "question": "加入文本信息后，表达相关任务的收益能否在去除标签泄漏、并更换数据来源后保留？",
        "comparator": "同一数据划分比较仅表达、仅文本及联合表示；区分冻结表示与任务微调。",
        "metric": "分别评价任务错误、来源可追溯性和回答中无依据的断言，不把文字流畅度作为生物学正确性。",
        "failure": "若收益在移除目标标签或换来源后消失，或解释无法对应原始数据，则不能支持所设迁移用途。",
        "gap": "文本生成方式、标签来源、知识截止、测试重叠，以及文字回答与实测事实之间的差别。"
      }
    },
    "sc-cellwhisperer": {
      "kind": "model",
      "representation": "先以对比学习对齐转录组和描述；多模态表示再为语言模型回答提供信息。",
      "validation": "cell-text",
      "sources": [
        "https://doi.org/10.1038/s41587-025-02857-9",
        "https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=DOI%3A%2210.1038%2Fs41587-025-02857-9%22&format=json&resultType=core&pageSize=5",
        "https://cellwhisperer.cemm.at/"
      ],
      "diagram": "text-cell",
      "brainstormTemplate": {
        "question": "加入文本信息后，表达相关任务的收益能否在去除标签泄漏、并更换数据来源后保留？",
        "comparator": "同一数据划分比较仅表达、仅文本及联合表示；区分冻结表示与任务微调。",
        "metric": "分别评价任务错误、来源可追溯性和回答中无依据的断言，不把文字流畅度作为生物学正确性。",
        "failure": "若收益在移除目标标签或换来源后消失，或解释无法对应原始数据，则不能支持所设迁移用途。",
        "gap": "文本生成方式、标签来源、知识截止、测试重叠，以及文字回答与实测事实之间的差别。"
      }
    },
    "sc-tahoe-x1": {
      "kind": "model",
      "representation": "用包含化合物背景的掩码表达目标训练编码器；不是聊天式自回归生成。",
      "validation": "perturbation",
      "sources": [
        "https://doi.org/10.1101/2025.10.23.683759",
        "https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=DOI%3A%2210.1101%2F2025.10.23.683759%22&format=json&resultType=core&pageSize=5",
        "https://huggingface.co/tahoebio/Tahoe-x1",
        "https://www.tahoelabs.ai/news/tahoe-x1-blog"
      ],
      "diagram": "cell-embedding",
      "brainstormTemplate": {
        "question": "在未见扰动和未见细胞背景分别留出的任务中，模型能否预测平均响应之外的变化？",
        "comparator": "同一划分下比较平均响应、线性或已有任务基线；区分外部参考数据与模型获得的其他信息。",
        "metric": "分别检查变化方向、幅度和差异信号，并核对指标是否能区分阳性对照与无信息预测。",
        "failure": "若增益仅来自已见条件，或不能超过相同信息量的简单基线，则不支持所设外推目标。",
        "gap": "训练与测试条件重叠、供体差异、可用参考信息、基准校准，以及预测到独立测量的差距。"
      }
    },
    "sc-tahoe100m": {
      "kind": "dataset",
      "representation": "按样本和条件整理表达观测形成资源；不是独立的响应预测器。",
      "validation": "resource",
      "sources": [
        "https://doi.org/10.1016/j.cell.2026.08.035",
        "https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=TITLE%3A%22Tahoe-100M%22+AND+SRC%3AMED&format=json&resultType=core&pageSize=10",
        "https://www.tahoelabs.ai/news/open-sourcing-tahoe-100m"
      ],
      "diagram": "resource",
      "brainstormTemplate": {
        "question": "这份资源是否覆盖目标问题所需的条件，而且训练与评测能保持独立？",
        "comparator": "按实际样本、条件和测量平台核对其他资源，不用总量大小代替任务适配性。",
        "metric": "分别记录覆盖、缺失、重复与测量可比性；数据条目数量不是独立实验证据数量。",
        "failure": "若目标条件缺失或测试与训练高度重叠，则不能支持原定外推评测。",
        "gap": "数据来源、版本、授权、样本独立性、条件覆盖及测量质量。"
      }
    },
    "sc-scprint2": {
      "kind": "model",
      "representation": "多任务预训练学习基因和细胞表示；不同输出分别检验，不强归为一种生成机制。",
      "validation": "cell-representation",
      "sources": [
        "https://doi.org/10.64898/2025.12.11.693702",
        "https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=DOI%3A%2210.64898%2F2025.12.11.693702%22&format=json&resultType=core&pageSize=5",
        "https://www.jkobject.com/projects/scprint-2/",
        "https://cantinilab.github.io/scPRINT-2/"
      ],
      "diagram": "cell-embedding"
    },
    "sc-geneformer2": {
      "kind": "model",
      "representation": "使用表达排序的掩码学习，比较扩展及量化；量化改变资源需求，不产生新的实验测量。",
      "validation": "cell-representation",
      "sources": [
        "https://doi.org/10.1038/s43588-026-00972-4",
        "https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=DOI%3A%2210.1038%2Fs43588-026-00972-4%22&format=json&resultType=core&pageSize=5",
        "https://huggingface.co/ctheodoris/Geneformer"
      ],
      "diagram": "ranked-cell"
    },
    "sc-maxtoki": {
      "kind": "model",
      "representation": "把多个细胞状态及时间组织成序列，分别学习状态生成和间隔预测；顺序不代表直接观测的谱系。",
      "validation": "temporal-cell",
      "sources": [
        "https://doi.org/10.64898/2026.03.30.715396",
        "https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=DOI%3A%2210.64898%2F2026.03.30.715396%22&format=json&resultType=core&pageSize=5",
        "https://github.com/NVIDIA/maxToki",
        "https://www.theodorislab.gladstone.org/post/maxtoki",
        "https://www.ebi.ac.uk/europepmc/webservices/rest/PMC13060336/fullTextXML"
      ],
      "diagram": "cell-temporal",
      "brainstormTemplate": {
        "question": "模型对后续状态的预测，在未见供体和独立时间序列上是否仍优于静态基线？",
        "comparator": "匹配可用观测信息，比较静态表示与时序模型，区分真实时间、伪时间和谱系标签。",
        "metric": "按时间跨度与细胞背景分别评估误差，核对预测分布而非只看可视化轨迹形状。",
        "failure": "若表现来自供体或批次混杂，或跨时间泛化消失，则不能支持所设动态预测目标。",
        "gap": "采样时间、供体重叠、细胞状态对应和真实谱系证据；生成轨迹不是连续跟踪同一细胞。"
      }
    },
    "sc-txpert": {
      "kind": "model",
      "representation": "用多种知识图支持潜在表示迁移；图边是输入知识，不是新确认的因果关系。",
      "validation": "perturbation",
      "sources": [
        "https://doi.org/10.1038/s41587-026-03113-4",
        "https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=DOI%3A%2210.1038%2Fs41587-026-03113-4%22&format=json&resultType=core&pageSize=5"
      ],
      "diagram": "cell-embedding",
      "brainstormTemplate": {
        "question": "在未见扰动和未见细胞背景分别留出的任务中，模型能否预测平均响应之外的变化？",
        "comparator": "同一划分下比较平均响应、线性或已有任务基线；区分外部参考数据与模型获得的其他信息。",
        "metric": "分别检查变化方向、幅度和差异信号，并核对指标是否能区分阳性对照与无信息预测。",
        "failure": "若增益仅来自已见条件，或不能超过相同信息量的简单基线，则不支持所设外推目标。",
        "gap": "训练与测试条件重叠、供体差异、可用参考信息、基准校准，以及预测到独立测量的差距。"
      }
    },
    "sc-celllm": {
      "kind": "model",
      "representation": "通过分治式对比目标学习细胞嵌入；嵌入邻近不等于生物学因果关系。",
      "validation": "cell-representation",
      "sources": [
        "https://arxiv.org/abs/2306.04371"
      ],
      "diagram": "cell-embedding"
    },
    "sc-scfoundry": {
      "kind": "benchmark",
      "representation": "在固定任务和版本条件下比较输出；它是部署和评测框架，不是新的细胞预测架构。",
      "validation": "resource",
      "sources": [
        "https://doi.org/10.64898/2026.01.06.698060",
        "https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=DOI%3A%2210.64898%2F2026.01.06.698060%22&format=json&resultType=core&pageSize=5",
        "https://svvord.github.io/scFoundry-docs/results/index.html",
        "https://svvord.github.io/scFoundry-docs/about/citation.html",
        "https://www.ebi.ac.uk/europepmc/webservices/rest/PMC12803055/fullTextXML"
      ],
      "diagram": "resource",
      "brainstormTemplate": {
        "question": "更换合理的数据划分、简单基线或评价指标后，这项评测的结论是否仍成立？",
        "comparator": "在同一信息和预算条件下比较，并分别记录模型版本、预训练重叠和监督方式。",
        "metric": "检查多个任务相关指标、阳性对照及不确定性；不把不同论文的数字直接合成排名。",
        "failure": "若结论由单一指标或数据泄漏驱动，则不能维持较宽的性能概括。",
        "gap": "任务覆盖、参考真值、模型版本、测试独立性与复现范围。"
      }
    },
    "sc-linear-benchmark": {
      "kind": "benchmark",
      "representation": "在相同任务中比较预测误差；这是评测，不产生新的机制或治疗结论。",
      "validation": "resource",
      "sources": [
        "https://doi.org/10.1038/s41592-025-02772-6",
        "https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=DOI%3A%2210.1038%2Fs41592-025-02772-6%22&format=json&resultType=core&pageSize=5"
      ],
      "diagram": "resource",
      "brainstormTemplate": {
        "question": "更换合理的数据划分、简单基线或评价指标后，这项评测的结论是否仍成立？",
        "comparator": "在同一信息和预算条件下比较，并分别记录模型版本、预训练重叠和监督方式。",
        "metric": "检查多个任务相关指标、阳性对照及不确定性；不把不同论文的数字直接合成排名。",
        "failure": "若结论由单一指标或数据泄漏驱动，则不能维持较宽的性能概括。",
        "gap": "任务覆盖、参考真值、模型版本、测试独立性与复现范围。"
      }
    },
    "sc-zero-shot-benchmark": {
      "kind": "benchmark",
      "representation": "固定已训练模型的表示后与基线比较；零样本与微调设置分别解释。",
      "validation": "resource",
      "sources": [
        "https://doi.org/10.1186/s13059-025-03574-x",
        "https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=DOI%3A%2210.1186%2Fs13059-025-03574-x%22&format=json&resultType=core&pageSize=5"
      ],
      "diagram": "resource",
      "brainstormTemplate": {
        "question": "更换合理的数据划分、简单基线或评价指标后，这项评测的结论是否仍成立？",
        "comparator": "在同一信息和预算条件下比较，并分别记录模型版本、预训练重叠和监督方式。",
        "metric": "检查多个任务相关指标、阳性对照及不确定性；不把不同论文的数字直接合成排名。",
        "failure": "若结论由单一指标或数据泄漏驱动，则不能维持较宽的性能概括。",
        "gap": "任务覆盖、参考真值、模型版本、测试独立性与复现范围。"
      }
    },
    "sc-calibrated-benchmark": {
      "kind": "benchmark",
      "representation": "先检验指标对阳性对照的敏感性，再比较模型；这是评价方法校准，不是对全部模型的认证。",
      "validation": "resource",
      "sources": [
        "https://doi.org/10.1038/s41587-026-03307-w",
        "https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=DOI%3A%2210.1038%2Fs41587-026-03307-w%22&format=json&resultType=core&pageSize=5"
      ],
      "diagram": "resource",
      "brainstormTemplate": {
        "question": "更换合理的数据划分、简单基线或评价指标后，这项评测的结论是否仍成立？",
        "comparator": "在同一信息和预算条件下比较，并分别记录模型版本、预训练重叠和监督方式。",
        "metric": "检查多个任务相关指标、阳性对照及不确定性；不把不同论文的数字直接合成排名。",
        "failure": "若结论由单一指标或数据泄漏驱动，则不能维持较宽的性能概括。",
        "gap": "任务覆盖、参考真值、模型版本、测试独立性与复现范围。"
      }
    },
    "sc-foundation-benchmark": {
      "kind": "benchmark",
      "representation": "比较预训练表示及其组合对下游预测的贡献；输出是条件化评测，不是普遍排名。",
      "validation": "resource",
      "sources": [
        "https://doi.org/10.64898/2026.02.18.706454",
        "https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=DOI%3A%2210.64898%2F2026.02.18.706454%22&format=json&resultType=core&pageSize=5",
        "https://github.com/genbio-ai/foundation-models-perturbation"
      ],
      "diagram": "resource",
      "brainstormTemplate": {
        "question": "更换合理的数据划分、简单基线或评价指标后，这项评测的结论是否仍成立？",
        "comparator": "在同一信息和预算条件下比较，并分别记录模型版本、预训练重叠和监督方式。",
        "metric": "检查多个任务相关指标、阳性对照及不确定性；不把不同论文的数字直接合成排名。",
        "failure": "若结论由单一指标或数据泄漏驱动，则不能维持较宽的性能概括。",
        "gap": "任务覆盖、参考真值、模型版本、测试独立性与复现范围。"
      }
    },
    "sc-cinema-ot": {
      "kind": "model",
      "representation": "分离候选混杂和处理相关变化，再以最优传输作反事实匹配；连线不代表观测到的真实细胞转变。",
      "validation": "causal-cell",
      "sources": [
        "https://doi.org/10.1038/s41592-023-02040-5",
        "https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=DOI%3A%2210.1038%2Fs41592-023-02040-5%22&format=json&resultType=core&pageSize=5"
      ],
      "diagram": "cell-matching"
    },
    "sc-chemcpa": {
      "kind": "model",
      "representation": "组合细胞潜在表示与化学信息，再解码为表达预测；跨数据迁移的收益需按目标任务独立比较。",
      "validation": "perturbation",
      "sources": [
        "https://proceedings.neurips.cc/paper_files/paper/2022/hash/aa933b5abc1be30baece1d230ec575a7-Abstract-Conference.html",
        "https://proceedings.neurips.cc/paper_files/paper/2022/file/aa933b5abc1be30baece1d230ec575a7-Paper-Conference.pdf"
      ],
      "diagram": "cell-embedding",
      "brainstormTemplate": {
        "question": "在未见扰动和未见细胞背景分别留出的任务中，模型能否预测平均响应之外的变化？",
        "comparator": "同一划分下比较平均响应、线性或已有任务基线；区分外部参考数据与模型获得的其他信息。",
        "metric": "分别检查变化方向、幅度和差异信号，并核对指标是否能区分阳性对照与无信息预测。",
        "failure": "若增益仅来自已见条件，或不能超过相同信息量的简单基线，则不支持所设外推目标。",
        "gap": "训练与测试条件重叠、供体差异、可用参考信息、基准校准，以及预测到独立测量的差距。"
      }
    },
    "sc-tgpt": {
      "kind": "model",
      "representation": "根据前序表达排序基因预测后续标识并学习表示；顺序不是 DNA 顺序或时间轨迹。",
      "validation": "cell-representation",
      "sources": [
        "https://doi.org/10.1016/j.isci.2023.106536",
        "https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=EXT_ID%3A37187700+AND+SRC%3AMED&format=json&resultType=core&pageSize=10"
      ],
      "diagram": "ranked-cell"
    },
    "sc-x-cell": {
      "kind": "model",
      "representation": "在细胞集合层面用扩散式过程迭代预测表达变化，并通过交叉注意力引入先验；不应画成逐词聊天生成。",
      "validation": "perturbation",
      "sources": [
        "https://doi.org/10.64898/2026.03.18.712807",
        "https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=DOI%3A%2210.64898%2F2026.03.18.712807%22&format=json&resultType=core&pageSize=5",
        "https://huggingface.co/Xaira-Therapeutics/X-Cell",
        "https://www.cdn.xaira.com/papers/X_CELL_V1_0316_final.pdf"
      ],
      "diagram": "cell-diffusion",
      "brainstormTemplate": {
        "question": "在未见扰动和未见细胞背景分别留出的任务中，模型能否预测平均响应之外的变化？",
        "comparator": "同一划分下比较平均响应、线性或已有任务基线；区分外部参考数据与模型获得的其他信息。",
        "metric": "分别检查变化方向、幅度和差异信号，并核对指标是否能区分阳性对照与无信息预测。",
        "failure": "若增益仅来自已见条件，或不能超过相同信息量的简单基线，则不支持所设外推目标。",
        "gap": "训练与测试条件重叠、供体差异、可用参考信息、基准校准，以及预测到独立测量的差距。"
      }
    },
    "sc-perturbgen": {
      "kind": "model",
      "representation": "条件化 Transformer 以来源状态和背景预测目标表示，再由计数重建模块映射回表达；不是仅凭模型名推断自回归架构。",
      "validation": "temporal-cell",
      "sources": [
        "https://doi.org/10.64898/2026.03.04.709254",
        "https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=DOI%3A%2210.64898%2F2026.03.04.709254%22&format=json&resultType=core&pageSize=5",
        "https://perturbgen.cog.sanger.ac.uk/",
        "https://www.paediatrics.ox.ac.uk/publication/2397119"
      ],
      "diagram": "conditional-cell",
      "brainstormTemplate": {
        "question": "模型对后续状态的预测，在未见供体和独立时间序列上是否仍优于静态基线？",
        "comparator": "匹配可用观测信息，比较静态表示与时序模型，区分真实时间、伪时间和谱系标签。",
        "metric": "按时间跨度与细胞背景分别评估误差，核对预测分布而非只看可视化轨迹形状。",
        "failure": "若表现来自供体或批次混杂，或跨时间泛化消失，则不能支持所设动态预测目标。",
        "gap": "采样时间、供体重叠、细胞状态对应和真实谱系证据；生成轨迹不是连续跟踪同一细胞。"
      }
    },
    "sc-rhaister": {
      "kind": "model",
      "representation": "在汇总统计层面组合线性建模及适用的校准模块；输出不是逐细胞生成，也不等同于确定的个体命运。",
      "validation": "perturbation",
      "sources": [
        "https://doi.org/10.64898/2026.06.09.731197",
        "https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=DOI%3A%2210.64898%2F2026.06.09.731197%22&format=json&resultType=core&pageSize=5",
        "https://huggingface.co/tahoebio/Rhaister"
      ],
      "brainstormTemplate": {
        "question": "在未见扰动和未见细胞背景分别留出的任务中，模型能否预测平均响应之外的变化？",
        "comparator": "同一划分下比较平均响应、线性或已有任务基线；区分外部参考数据与模型获得的其他信息。",
        "metric": "分别检查变化方向、幅度和差异信号，并核对指标是否能区分阳性对照与无信息预测。",
        "failure": "若增益仅来自已见条件，或不能超过相同信息量的简单基线，则不支持所设外推目标。",
        "gap": "训练与测试条件重叠、供体差异、可用参考信息、基准校准，以及预测到独立测量的差距。"
      }
    },
    "sc-scdiffusion": {
      "kind": "model",
      "representation": "先把表达编码到潜在空间，在条件引导下进行扩散式生成，再解码为合成表达；与离散语言生成是不同实现。",
      "validation": "synthetic-cell",
      "sources": [
        "https://doi.org/10.1093/bioinformatics/btae518",
        "https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=DOI%3A%2210.1093%2Fbioinformatics%2Fbtae518%22&format=json&resultType=core&pageSize=5",
        "https://www.ebi.ac.uk/europepmc/webservices/rest/PMC11368386/fullTextXML"
      ],
      "diagram": "cell-diffusion"
    },
    "clinical-medpalm": {
      "kind": "model",
      "representation": "将医学问题文本映射到生成答案；考试评分与人工回答评价对应不同任务，不是实际患者结局。",
      "diagram": "clinical-text",
      "validation": "clinical-research",
      "sources": [
        "https://doi.org/10.1038/s41586-023-06291-2",
        "https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=DOI%3A10.1038%2Fs41586-023-06291-2&format=json&resultType=core&pageSize=3"
      ],
      "brainstormTemplate": {
        "question": "研究中的模型收益在独立患者、中心和时间段上是否保留，且不会增加关键错误？",
        "comparator": "在相同信息与评估条件下比较研究基线，并把模拟病例、回顾性数据与真实前瞻工作流分开。",
        "metric": "分别观察错误类型、校准、群体差异和工作流负担；考试分数与患者结局分别报告。",
        "failure": "若收益依赖来源重叠或改变信息量，或关键错误增加，则不能支持扩大应用范围。",
        "gap": "研究人群代表性、数据时间边界、人工评估一致性和真实环境证据。本模板仅用于研究问题，不作诊疗决策。"
      }
    },
    "clinical-medpalm2": {
      "kind": "model",
      "representation": "用医学适配的语言模型回答，并按选择题、长回答等任务分别评估；不能换算为临床成功率。",
      "diagram": "clinical-text",
      "validation": "clinical-research",
      "sources": [
        "https://doi.org/10.1038/s41591-024-03423-7",
        "https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=TITLE%3A%22Toward+expert-level+medical+question+answering%22&format=json&resultType=core&pageSize=3"
      ],
      "brainstormTemplate": {
        "question": "研究中的模型收益在独立患者、中心和时间段上是否保留，且不会增加关键错误？",
        "comparator": "在相同信息与评估条件下比较研究基线，并把模拟病例、回顾性数据与真实前瞻工作流分开。",
        "metric": "分别观察错误类型、校准、群体差异和工作流负担；考试分数与患者结局分别报告。",
        "failure": "若收益依赖来源重叠或改变信息量，或关键错误增加，则不能支持扩大应用范围。",
        "gap": "研究人群代表性、数据时间边界、人工评估一致性和真实环境证据。本模板仅用于研究问题，不作诊疗决策。"
      }
    },
    "clinical-amie-diagnostic": {
      "kind": "model",
      "representation": "根据模拟患者的多轮文字病史继续提问或回答，再按研究体系评价；这里是研究模拟。",
      "diagram": "clinical-text",
      "validation": "clinical-research",
      "sources": [
        "https://doi.org/10.1038/s41586-025-08866-7",
        "https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=DOI%3A10.1038%2Fs41586-025-08866-7&format=json&resultType=core&pageSize=3"
      ],
      "brainstormTemplate": {
        "question": "研究中的模型收益在独立患者、中心和时间段上是否保留，且不会增加关键错误？",
        "comparator": "在相同信息与评估条件下比较研究基线，并把模拟病例、回顾性数据与真实前瞻工作流分开。",
        "metric": "分别观察错误类型、校准、群体差异和工作流负担；考试分数与患者结局分别报告。",
        "failure": "若收益依赖来源重叠或改变信息量，或关键错误增加，则不能支持扩大应用范围。",
        "gap": "研究人群代表性、数据时间边界、人工评估一致性和真实环境证据。本模板仅用于研究问题，不作诊疗决策。"
      }
    },
    "clinical-amie-multimodal": {
      "kind": "model",
      "representation": "将问诊文字与图像、心电图和文档用于对话任务；示意不复刻内部架构。",
      "diagram": "clinical-multimodal",
      "validation": "clinical-research",
      "sources": [
        "https://doi.org/10.1038/s41591-026-04371-0",
        "https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=DOI%3A10.1038%2Fs41591-026-04371-0&format=json&resultType=core&pageSize=3"
      ],
      "brainstormTemplate": {
        "question": "研究中的模型收益在独立患者、中心和时间段上是否保留，且不会增加关键错误？",
        "comparator": "在相同信息与评估条件下比较研究基线，并把模拟病例、回顾性数据与真实前瞻工作流分开。",
        "metric": "分别观察错误类型、校准、群体差异和工作流负担；考试分数与患者结局分别报告。",
        "failure": "若收益依赖来源重叠或改变信息量，或关键错误增加，则不能支持扩大应用范围。",
        "gap": "研究人群代表性、数据时间边界、人工评估一致性和真实环境证据。本模板仅用于研究问题，不作诊疗决策。"
      }
    },
    "clinical-amie-management": {
      "kind": "model",
      "representation": "把连续虚拟病例和检索材料用于管理对话并进行虚拟评估；不是现实患者的管理建议。",
      "diagram": "clinical-text",
      "validation": "clinical-research",
      "sources": [
        "https://doi.org/10.1038/s41586-026-10764-5",
        "https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=DOI%3A10.1038%2Fs41586-026-10764-5&format=json&resultType=core&pageSize=3"
      ],
      "brainstormTemplate": {
        "question": "研究中的模型收益在独立患者、中心和时间段上是否保留，且不会增加关键错误？",
        "comparator": "在相同信息与评估条件下比较研究基线，并把模拟病例、回顾性数据与真实前瞻工作流分开。",
        "metric": "分别观察错误类型、校准、群体差异和工作流负担；考试分数与患者结局分别报告。",
        "failure": "若收益依赖来源重叠或改变信息量，或关键错误增加，则不能支持扩大应用范围。",
        "gap": "研究人群代表性、数据时间边界、人工评估一致性和真实环境证据。本模板仅用于研究问题，不作诊疗决策。"
      }
    },
    "clinical-medgemma": {
      "kind": "model",
      "representation": "视觉—语言模型将医学图像与文字联系到生成或预测任务；各任务的输出和验证分别解释。",
      "diagram": "clinical-multimodal",
      "validation": "clinical-research",
      "sources": [
        "https://doi.org/10.1038/s41591-026-04626-w",
        "https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=DOI%3A10.1038%2Fs41591-026-04626-w&format=json&resultType=core&pageSize=3"
      ],
      "brainstormTemplate": {
        "question": "研究中的模型收益在独立患者、中心和时间段上是否保留，且不会增加关键错误？",
        "comparator": "在相同信息与评估条件下比较研究基线，并把模拟病例、回顾性数据与真实前瞻工作流分开。",
        "metric": "分别观察错误类型、校准、群体差异和工作流负担；考试分数与患者结局分别报告。",
        "failure": "若收益依赖来源重叠或改变信息量，或关键错误增加，则不能支持扩大应用范围。",
        "gap": "研究人群代表性、数据时间边界、人工评估一致性和真实环境证据。本模板仅用于研究问题，不作诊疗决策。"
      }
    },
    "clinical-medgemma15": {
      "kind": "model",
      "representation": "新版视觉—语言模型研究体积、纵向影像及文档任务；版本改进不自动等于已证实临床效益。",
      "diagram": "clinical-multimodal",
      "validation": "clinical-research",
      "sources": [
        "https://arxiv.org/abs/2604.05081",
        "https://developers.google.com/health-ai-developer-foundations/medgemma/model-card"
      ],
      "brainstormTemplate": {
        "question": "研究中的模型收益在独立患者、中心和时间段上是否保留，且不会增加关键错误？",
        "comparator": "在相同信息与评估条件下比较研究基线，并把模拟病例、回顾性数据与真实前瞻工作流分开。",
        "metric": "分别观察错误类型、校准、群体差异和工作流负担；考试分数与患者结局分别报告。",
        "failure": "若收益依赖来源重叠或改变信息量，或关键错误增加，则不能支持扩大应用范围。",
        "gap": "研究人群代表性、数据时间边界、人工评估一致性和真实环境证据。本模板仅用于研究问题，不作诊疗决策。"
      }
    },
    "clinical-survivehr": {
      "kind": "model",
      "representation": "从带时间戳的医疗事件学习事件和时间风险表示，连接预后任务；风险预测与干预因果效应分开。",
      "diagram": "event-risk",
      "validation": "clinical-time",
      "sources": [
        "https://doi.org/10.1038/s41746-026-02709-z",
        "https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=DOI%3A10.1038%2Fs41746-026-02709-z&format=json&resultType=core&pageSize=3"
      ],
      "brainstormTemplate": {
        "question": "研究中的模型收益在独立患者、中心和时间段上是否保留，且不会增加关键错误？",
        "comparator": "在相同信息与评估条件下比较研究基线，并把模拟病例、回顾性数据与真实前瞻工作流分开。",
        "metric": "分别观察错误类型、校准、群体差异和工作流负担；考试分数与患者结局分别报告。",
        "failure": "若收益依赖来源重叠或改变信息量，或关键错误增加，则不能支持扩大应用范围。",
        "gap": "研究人群代表性、数据时间边界、人工评估一致性和真实环境证据。本模板仅用于研究问题，不作诊疗决策。"
      }
    },
    "imaging-medsiglip": {
      "kind": "resource",
      "representation": "双编码器分别表示图像与文本，通过对比学习形成可比较嵌入；相似度不是诊断或生成文字。",
      "diagram": "image-text",
      "validation": "clinical-research",
      "sources": [
        "https://developers.google.com/health-ai-developer-foundations/medsiglip/model-card",
        "https://developers.google.com/health-ai-developer-foundations/medsiglip/model-card"
      ],
      "brainstormTemplate": {
        "question": "研究中的模型收益在独立患者、中心和时间段上是否保留，且不会增加关键错误？",
        "comparator": "在相同信息与评估条件下比较研究基线，并把模拟病例、回顾性数据与真实前瞻工作流分开。",
        "metric": "分别观察错误类型、校准、群体差异和工作流负担；考试分数与患者结局分别报告。",
        "failure": "若收益依赖来源重叠或改变信息量，或关键错误增加，则不能支持扩大应用范围。",
        "gap": "研究人群代表性、数据时间边界、人工评估一致性和真实环境证据。本模板仅用于研究问题，不作诊疗决策。"
      }
    },
    "clinical-gmai-perspective": {
      "kind": "perspective",
      "representation": "以概念和应用假设组织多模态医学AI议题；观点文章不提供已验证的统一模型架构。",
      "validation": "review-evidence",
      "sources": [
        "https://doi.org/10.1038/s41586-023-05881-4",
        "https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=DOI%3A%2210.1038%2Fs41586-023-05881-4%22&format=json&resultType=core&pageSize=3"
      ],
      "brainstormTemplate": {
        "question": "这篇综述中的哪些判断仍需要回到原始研究核对，哪些结论可能已受后续证据改变？",
        "comparator": "按实际任务、数据来源和发表时间并列原始研究；分别标出综述判断、原文结果和更正记录。",
        "metric": "记录可追溯的证据覆盖与可比性，不把跨论文的不同指标汇总成性能排名。",
        "failure": "若原始证据只支持特定任务或数据，则不能维持更宽的概括；缺少可比原文时，应把结论保留为待证问题。",
        "gap": "综述的文献范围、引用原文版本、后续更正，以及后来研究是否改变适用边界。"
      }
    },
    "clinical-medasr": {
      "kind": "model",
      "representation": "语音识别模型把医学口述转成文字；输出是转写，不是诊断或医学问答。",
      "validation": "speech-transcription",
      "sources": [
        "https://arxiv.org/abs/2605.16555",
        "https://developers.google.com/health-ai-developer-foundations/medasr/model-card"
      ],
      "diagram": "audio-text",
      "brainstormTemplate": {
        "question": "研究中的模型收益在独立患者、中心和时间段上是否保留，且不会增加关键错误？",
        "comparator": "在相同信息与评估条件下比较研究基线，并把模拟病例、回顾性数据与真实前瞻工作流分开。",
        "metric": "分别观察错误类型、校准、群体差异和工作流负担；考试分数与患者结局分别报告。",
        "failure": "若收益依赖来源重叠或改变信息量，或关键错误增加，则不能支持扩大应用范围。",
        "gap": "研究人群代表性、数据时间边界、人工评估一致性和真实环境证据。本模板仅用于研究问题，不作诊疗决策。"
      }
    },
    "clinical-foresight": {
      "kind": "model",
      "representation": "把临床概念联系到标准表示，再生成后续概念预测；模拟事件不是未来患者事实。",
      "validation": "clinical-research",
      "sources": [
        "https://doi.org/10.1016/s2589-7500(24)00025-6",
        "https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=EXT_ID%3A38519155+AND+SRC%3AMED&format=json&resultType=core&pageSize=3"
      ],
      "diagram": "event-sequence",
      "brainstormTemplate": {
        "question": "研究中的模型收益在独立患者、中心和时间段上是否保留，且不会增加关键错误？",
        "comparator": "在相同信息与评估条件下比较研究基线，并把模拟病例、回顾性数据与真实前瞻工作流分开。",
        "metric": "分别观察错误类型、校准、群体差异和工作流负担；考试分数与患者结局分别报告。",
        "failure": "若收益依赖来源重叠或改变信息量，或关键错误增加，则不能支持扩大应用范围。",
        "gap": "研究人群代表性、数据时间边界、人工评估一致性和真实环境证据。本模板仅用于研究问题，不作诊疗决策。"
      }
    },
    "clinical-motor": {
      "kind": "model",
      "representation": "通过事件发生时间任务学习患者表示；时间分布须结合删失和随访解释。",
      "validation": "clinical-time",
      "sources": [
        "https://proceedings.iclr.cc/paper_files/paper/2024/file/b36554b97da741b1c48c9de05c73993e-Paper-Conference.pdf",
        "https://proceedings.iclr.cc/paper_files/paper/2024/file/b36554b97da741b1c48c9de05c73993e-Paper-Conference.pdf"
      ],
      "diagram": "event-risk",
      "brainstormTemplate": {
        "question": "研究中的模型收益在独立患者、中心和时间段上是否保留，且不会增加关键错误？",
        "comparator": "在相同信息与评估条件下比较研究基线，并把模拟病例、回顾性数据与真实前瞻工作流分开。",
        "metric": "分别观察错误类型、校准、群体差异和工作流负担；考试分数与患者结局分别报告。",
        "failure": "若收益依赖来源重叠或改变信息量，或关键错误增加，则不能支持扩大应用范围。",
        "gap": "研究人群代表性、数据时间边界、人工评估一致性和真实环境证据。本模板仅用于研究问题，不作诊疗决策。"
      }
    },
    "clinical-raven": {
      "kind": "model",
      "representation": "按就诊预测后续事件，评估时区分首次和重复记录；重复记录不等于疾病新发。",
      "validation": "clinical-time",
      "sources": [
        "https://www.nature.com/articles/s41746-026-03386-8",
        "https://www.nature.com/articles/s41746-026-03386-8?code=1&error=cookies_not_supported"
      ],
      "diagram": "event-sequence",
      "brainstormTemplate": {
        "question": "研究中的模型收益在独立患者、中心和时间段上是否保留，且不会增加关键错误？",
        "comparator": "在相同信息与评估条件下比较研究基线，并把模拟病例、回顾性数据与真实前瞻工作流分开。",
        "metric": "分别观察错误类型、校准、群体差异和工作流负担；考试分数与患者结局分别报告。",
        "failure": "若收益依赖来源重叠或改变信息量，或关键错误增加，则不能支持扩大应用范围。",
        "gap": "研究人群代表性、数据时间边界、人工评估一致性和真实环境证据。本模板仅用于研究问题，不作诊疗决策。"
      }
    },
    "clinical-huatuogpt": {
      "kind": "model",
      "representation": "对医学咨询文本作模型适配并回答；评价任务与临床效益分开。",
      "validation": "clinical-research",
      "sources": [
        "https://aclanthology.org/2023.findings-emnlp.725/",
        "https://aclanthology.org/2023.findings-emnlp.725.pdf"
      ],
      "diagram": "clinical-text",
      "brainstormTemplate": {
        "question": "研究中的模型收益在独立患者、中心和时间段上是否保留，且不会增加关键错误？",
        "comparator": "在相同信息与评估条件下比较研究基线，并把模拟病例、回顾性数据与真实前瞻工作流分开。",
        "metric": "分别观察错误类型、校准、群体差异和工作流负担；考试分数与患者结局分别报告。",
        "failure": "若收益依赖来源重叠或改变信息量，或关键错误增加，则不能支持扩大应用范围。",
        "gap": "研究人群代表性、数据时间边界、人工评估一致性和真实环境证据。本模板仅用于研究问题，不作诊疗决策。"
      }
    },
    "clinical-huatuogpt-o1": {
      "kind": "model",
      "representation": "用任务验证信号学习推理说明与回答；可读推理不保证结论正确。",
      "validation": "clinical-research",
      "sources": [
        "https://aclanthology.org/2025.findings-acl.751/",
        "https://aclanthology.org/2025.findings-acl.751.pdf"
      ],
      "diagram": "clinical-text",
      "brainstormTemplate": {
        "question": "研究中的模型收益在独立患者、中心和时间段上是否保留，且不会增加关键错误？",
        "comparator": "在相同信息与评估条件下比较研究基线，并把模拟病例、回顾性数据与真实前瞻工作流分开。",
        "metric": "分别观察错误类型、校准、群体差异和工作流负担；考试分数与患者结局分别报告。",
        "failure": "若收益依赖来源重叠或改变信息量，或关键错误增加，则不能支持扩大应用范围。",
        "gap": "研究人群代表性、数据时间边界、人工评估一致性和真实环境证据。本模板仅用于研究问题，不作诊疗决策。"
      }
    },
    "clinical-huatuogpt-vision": {
      "kind": "model",
      "representation": "图像和问题共同用于问答；描述、问答分数与临床价值分别验证。",
      "validation": "clinical-research",
      "sources": [
        "https://aclanthology.org/2024.emnlp-main.418/",
        "https://aclanthology.org/2024.emnlp-main.418.pdf"
      ],
      "diagram": "clinical-multimodal",
      "brainstormTemplate": {
        "question": "研究中的模型收益在独立患者、中心和时间段上是否保留，且不会增加关键错误？",
        "comparator": "在相同信息与评估条件下比较研究基线，并把模拟病例、回顾性数据与真实前瞻工作流分开。",
        "metric": "分别观察错误类型、校准、群体差异和工作流负担；考试分数与患者结局分别报告。",
        "failure": "若收益依赖来源重叠或改变信息量，或关键错误增加，则不能支持扩大应用范围。",
        "gap": "研究人群代表性、数据时间边界、人工评估一致性和真实环境证据。本模板仅用于研究问题，不作诊疗决策。"
      }
    },
    "tools-era": {
      "kind": "model",
      "representation": "围绕明确指标搜索和比较分析代码；代码分数不直接证明科学解释。",
      "validation": "research-agent",
      "sources": [
        "https://doi.org/10.1038/s41586-026-10658-6",
        "https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=DOI%3A%2210.1038%2Fs41586-026-10658-6%22&format=json&resultType=core&pageSize=3"
      ],
      "diagram": "research-workflow",
      "brainstormTemplate": {
        "question": "固定信息与工具权限后，代理能否产出可复核结果并减少关键错误？",
        "comparator": "比较同任务基线与人工流程，记录工具失败和引用缺失。",
        "metric": "分别评价来源正确性、复现、错误和人工负担。",
        "failure": "若结果无法复现、引用不支持结论或错误被流畅表述掩盖，则不支持扩大范围。",
        "gap": "任务代表性、权限边界、评价一致性、失败记录和独立证据。"
      }
    },
    "tools-google-coscientist": {
      "kind": "model",
      "representation": "多个模型角色生成、评论和比较假设；内部排序不是实验验证。",
      "validation": "research-agent",
      "sources": [
        "https://doi.org/10.1038/s41586-026-10644-y",
        "https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=DOI%3A%2210.1038%2Fs41586-026-10644-y%22&format=json&resultType=core&pageSize=3"
      ],
      "diagram": "research-workflow",
      "brainstormTemplate": {
        "question": "固定信息与工具权限后，代理能否产出可复核结果并减少关键错误？",
        "comparator": "比较同任务基线与人工流程，记录工具失败和引用缺失。",
        "metric": "分别评价来源正确性、复现、错误和人工负担。",
        "failure": "若结果无法复现、引用不支持结论或错误被流畅表述掩盖，则不支持扩大范围。",
        "gap": "任务代表性、权限边界、评价一致性、失败记录和独立证据。"
      }
    },
    "tools-openscientist": {
      "kind": "model",
      "representation": "数据分析形成代码、结果和解释；各案例的评价设计分别核对。",
      "validation": "research-agent",
      "sources": [
        "https://doi.org/10.1038/s41591-026-04808-6",
        "https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=DOI%3A%2210.1038%2Fs41591-026-04808-6%22&format=json&resultType=core&pageSize=3"
      ],
      "diagram": "research-workflow",
      "brainstormTemplate": {
        "question": "固定信息与工具权限后，代理能否产出可复核结果并减少关键错误？",
        "comparator": "比较同任务基线与人工流程，记录工具失败和引用缺失。",
        "metric": "分别评价来源正确性、复现、错误和人工负担。",
        "failure": "若结果无法复现、引用不支持结论或错误被流畅表述掩盖，则不支持扩大范围。",
        "gap": "任务代表性、权限边界、评价一致性、失败记录和独立证据。"
      }
    },
    "tools-coscientist-cmu": {
      "kind": "model",
      "representation": "把研究目标转为工具支持的规划和记录；这里只概括分工。",
      "validation": "research-agent",
      "sources": [
        "https://doi.org/10.1038/s41586-023-06792-0",
        "https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=DOI%3A%2210.1038%2Fs41586-023-06792-0%22&format=json&resultType=core&pageSize=3"
      ],
      "diagram": "research-workflow",
      "brainstormTemplate": {
        "question": "固定信息与工具权限后，代理能否产出可复核结果并减少关键错误？",
        "comparator": "比较同任务基线与人工流程，记录工具失败和引用缺失。",
        "metric": "分别评价来源正确性、复现、错误和人工负担。",
        "failure": "若结果无法复现、引用不支持结论或错误被流畅表述掩盖，则不支持扩大范围。",
        "gap": "任务代表性、权限边界、评价一致性、失败记录和独立证据。"
      }
    },
    "tools-chemcrow": {
      "kind": "model",
      "representation": "调用领域工具辅助回答和任务处理；工具结果和叙述分别核对。",
      "validation": "research-agent",
      "sources": [
        "https://doi.org/10.1038/s42256-024-00832-8",
        "https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=DOI%3A%2210.1038%2Fs42256-024-00832-8%22&format=json&resultType=core&pageSize=3"
      ],
      "diagram": "research-workflow",
      "brainstormTemplate": {
        "question": "固定信息与工具权限后，代理能否产出可复核结果并减少关键错误？",
        "comparator": "比较同任务基线与人工流程，记录工具失败和引用缺失。",
        "metric": "分别评价来源正确性、复现、错误和人工负担。",
        "failure": "若结果无法复现、引用不支持结论或错误被流畅表述掩盖，则不支持扩大范围。",
        "gap": "任务代表性、权限边界、评价一致性、失败记录和独立证据。"
      }
    },
    "tools-labos": {
      "kind": "model",
      "representation": "视觉观察与扩展现实界面支持人与代理协作；演示不等于任意实验的自主完成。",
      "validation": "research-agent",
      "sources": [
        "https://arxiv.org/abs/2510.14861",
        "https://arxiv.org/abs/2510.14861v2"
      ],
      "diagram": "research-workflow",
      "brainstormTemplate": {
        "question": "固定信息与工具权限后，代理能否产出可复核结果并减少关键错误？",
        "comparator": "比较同任务基线与人工流程，记录工具失败和引用缺失。",
        "metric": "分别评价来源正确性、复现、错误和人工负担。",
        "failure": "若结果无法复现、引用不支持结论或错误被流畅表述掩盖，则不支持扩大范围。",
        "gap": "任务代表性、权限边界、评价一致性、失败记录和独立证据。"
      }
    },
    "clinical-medhelm": {
      "kind": "benchmark",
      "representation": "按任务、评分标准和模型版本整理比较；基准评分不是患者疗效。",
      "validation": "resource",
      "sources": [
        "https://doi.org/10.1038/s41591-025-04151-2",
        "https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=DOI%3A%2210.1038%2Fs41591-025-04151-2%22&format=json&resultType=core&pageSize=3"
      ],
      "brainstormTemplate": {
        "question": "更换合理的数据划分、简单基线或评价指标后，这项评测的结论是否仍成立？",
        "comparator": "在同一信息和预算条件下比较，并分别记录模型版本、预训练重叠和监督方式。",
        "metric": "检查多个任务相关指标、阳性对照及不确定性；不把不同论文的数字直接合成排名。",
        "failure": "若结论由单一指标或数据泄漏驱动，则不能维持较宽的性能概括。",
        "gap": "任务覆盖、参考真值、模型版本、测试独立性与复现范围。"
      },
      "diagram": "resource"
    },
    "clinical-ehr-foundations-review": {
      "kind": "review",
      "representation": "组织已有文献与评价问题；综述不对应新训练的患者预测器。",
      "validation": "review-evidence",
      "sources": [
        "https://doi.org/10.1038/s41746-023-00879-8",
        "https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=DOI%3A%2210.1038%2Fs41746-023-00879-8%22&format=json&resultType=core&pageSize=3"
      ],
      "brainstormTemplate": {
        "question": "这篇综述中的哪些判断仍需要回到原始研究核对，哪些结论可能已受后续证据改变？",
        "comparator": "按实际任务、数据来源和发表时间并列原始研究；分别标出综述判断、原文结果和更正记录。",
        "metric": "记录可追溯的证据覆盖与可比性，不把跨论文的不同指标汇总成性能排名。",
        "failure": "若原始证据只支持特定任务或数据，则不能维持更宽的概括；缺少可比原文时，应把结论保留为待证问题。",
        "gap": "综述的文献范围、引用原文版本、后续更正，以及后来研究是否改变适用边界。"
      }
    },
    "clinical-healthbench": {
      "kind": "benchmark",
      "representation": "按任务、评分标准和模型版本整理比较；基准评分不是患者疗效。",
      "validation": "resource",
      "sources": [
        "https://openai.com/index/healthbench/",
        "https://openai.com/index/healthbench/"
      ],
      "brainstormTemplate": {
        "question": "更换合理的数据划分、简单基线或评价指标后，这项评测的结论是否仍成立？",
        "comparator": "在同一信息和预算条件下比较，并分别记录模型版本、预训练重叠和监督方式。",
        "metric": "检查多个任务相关指标、阳性对照及不确定性；不把不同论文的数字直接合成排名。",
        "failure": "若结论由单一指标或数据泄漏驱动，则不能维持较宽的性能概括。",
        "gap": "任务覆盖、参考真值、模型版本、测试独立性与复现范围。"
      },
      "diagram": "resource"
    },
    "clinical-healthbench-professional": {
      "kind": "benchmark",
      "representation": "按任务、评分标准和模型版本整理比较；基准评分不是患者疗效。",
      "validation": "resource",
      "sources": [
        "https://cdn.openai.com/dd128428-0184-4e25-b155-3a7686c7d744/HealthBench-Professional.pdf",
        "https://cdn.openai.com/dd128428-0184-4e25-b155-3a7686c7d744/HealthBench-Professional.pdf"
      ],
      "brainstormTemplate": {
        "question": "更换合理的数据划分、简单基线或评价指标后，这项评测的结论是否仍成立？",
        "comparator": "在同一信息和预算条件下比较，并分别记录模型版本、预训练重叠和监督方式。",
        "metric": "检查多个任务相关指标、阳性对照及不确定性；不把不同论文的数字直接合成排名。",
        "failure": "若结论由单一指标或数据泄漏驱动，则不能维持较宽的性能概括。",
        "gap": "任务覆盖、参考真值、模型版本、测试独立性与复现范围。"
      },
      "diagram": "resource"
    },
    "protein-proteingym": {
      "kind": "benchmark",
      "validation": "resource",
      "sources": [
        "https://proceedings.neurips.cc/paper_files/paper/2023/hash/cac723e5ff29f65e3fcbb0739ae91bee-Abstract-Datasets_and_Benchmarks.html",
        "https://proceedings.neurips.cc/paper_files/paper/2023/hash/cac723e5ff29f65e3fcbb0739ae91bee-Abstract-Datasets_and_Benchmarks.html"
      ],
      "representation": "按明确的数据、条件、版本和任务组织资源或比较结果；收录量与基准分数不是独立实验或临床验证。",
      "diagram": "resource",
      "brainstormTemplate": {
        "question": "更换合理的数据划分、简单基线或评价指标后，这项评测的结论是否仍成立？",
        "comparator": "在同一信息和预算条件下比较，并分别记录模型版本、预训练重叠和监督方式。",
        "metric": "检查多个任务相关指标、阳性对照及不确定性；不把不同论文的数字直接合成排名。",
        "failure": "若结论由单一指标或数据泄漏驱动，则不能维持较宽的性能概括。",
        "gap": "任务覆盖、参考真值、模型版本、测试独立性与复现范围。"
      }
    },
    "protein-flip2": {
      "kind": "benchmark",
      "validation": "resource",
      "sources": [
        "https://proceedings.mlr.press/v306/didi26a.html",
        "https://flip.protein.properties/"
      ],
      "representation": "按明确的数据、条件、版本和任务组织资源或比较结果；收录量与基准分数不是独立实验或临床验证。",
      "diagram": "resource",
      "brainstormTemplate": {
        "question": "更换合理的数据划分、简单基线或评价指标后，这项评测的结论是否仍成立？",
        "comparator": "在同一信息和预算条件下比较，并分别记录模型版本、预训练重叠和监督方式。",
        "metric": "检查多个任务相关指标、阳性对照及不确定性；不把不同论文的数字直接合成排名。",
        "failure": "若结论由单一指标或数据泄漏驱动，则不能维持较宽的性能概括。",
        "gap": "任务覆盖、参考真值、模型版本、测试独立性与复现范围。"
      }
    },
    "gen-bend": {
      "kind": "benchmark",
      "validation": "resource",
      "sources": [
        "https://proceedings.iclr.cc/paper_files/paper/2024/hash/429e7b31625a8b7839f9e4d6e2aa9bb9-Abstract-Conference.html",
        "https://proceedings.iclr.cc/paper_files/paper/2024/hash/429e7b31625a8b7839f9e4d6e2aa9bb9-Abstract-Conference.html"
      ],
      "representation": "按明确的数据、条件、版本和任务组织资源或比较结果；收录量与基准分数不是独立实验或临床验证。",
      "diagram": "resource",
      "brainstormTemplate": {
        "question": "更换合理的数据划分、简单基线或评价指标后，这项评测的结论是否仍成立？",
        "comparator": "在同一信息和预算条件下比较，并分别记录模型版本、预训练重叠和监督方式。",
        "metric": "检查多个任务相关指标、阳性对照及不确定性；不把不同论文的数字直接合成排名。",
        "failure": "若结论由单一指标或数据泄漏驱动，则不能维持较宽的性能概括。",
        "gap": "任务覆盖、参考真值、模型版本、测试独立性与复现范围。"
      }
    },
    "gen-bend2": {
      "kind": "benchmark",
      "validation": "resource",
      "sources": [
        "https://arxiv.org/abs/2611.03806",
        "https://arxiv.org/abs/2611.03806"
      ],
      "representation": "按明确的数据、条件、版本和任务组织资源或比较结果；收录量与基准分数不是独立实验或临床验证。",
      "diagram": "resource",
      "brainstormTemplate": {
        "question": "更换合理的数据划分、简单基线或评价指标后，这项评测的结论是否仍成立？",
        "comparator": "在同一信息和预算条件下比较，并分别记录模型版本、预训练重叠和监督方式。",
        "metric": "检查多个任务相关指标、阳性对照及不确定性；不把不同论文的数字直接合成排名。",
        "failure": "若结论由单一指标或数据泄漏驱动，则不能维持较宽的性能概括。",
        "gap": "任务覆盖、参考真值、模型版本、测试独立性与复现范围。"
      }
    },
    "gen-dart-eval": {
      "kind": "benchmark",
      "validation": "resource",
      "sources": [
        "https://papers.nips.cc/paper_files/paper/2024/hash/71998bfc3217ffe1cca1ee084dfadadd-Abstract-Datasets_and_Benchmarks_Track.html",
        "https://papers.nips.cc/paper_files/paper/2024/hash/71998bfc3217ffe1cca1ee084dfadadd-Abstract-Datasets_and_Benchmarks_Track.html"
      ],
      "representation": "按明确的数据、条件、版本和任务组织资源或比较结果；收录量与基准分数不是独立实验或临床验证。",
      "diagram": "resource",
      "brainstormTemplate": {
        "question": "更换合理的数据划分、简单基线或评价指标后，这项评测的结论是否仍成立？",
        "comparator": "在同一信息和预算条件下比较，并分别记录模型版本、预训练重叠和监督方式。",
        "metric": "检查多个任务相关指标、阳性对照及不确定性；不把不同论文的数字直接合成排名。",
        "failure": "若结论由单一指标或数据泄漏驱动，则不能维持较宽的性能概括。",
        "gap": "任务覆盖、参考真值、模型版本、测试独立性与复现范围。"
      }
    },
    "imaging-pathbench": {
      "kind": "benchmark",
      "validation": "resource",
      "sources": [
        "https://doi.org/10.1038/s41467-026-76004-6",
        "https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=DOI%3A10.1038%2Fs41467-026-76004-6&format=json&resultType=core&pageSize=100"
      ],
      "representation": "按明确的数据、条件、版本和任务组织资源或比较结果；收录量与基准分数不是独立实验或临床验证。",
      "diagram": "resource",
      "brainstormTemplate": {
        "question": "更换合理的数据划分、简单基线或评价指标后，这项评测的结论是否仍成立？",
        "comparator": "在同一信息和预算条件下比较，并分别记录模型版本、预训练重叠和监督方式。",
        "metric": "检查多个任务相关指标、阳性对照及不确定性；不把不同论文的数字直接合成排名。",
        "failure": "若结论由单一指标或数据泄漏驱动，则不能维持较宽的性能概括。",
        "gap": "任务覆盖、参考真值、模型版本、测试独立性与复现范围。"
      }
    },
    "imaging-pathology-robustness": {
      "kind": "benchmark",
      "validation": "resource",
      "sources": [
        "https://doi.org/10.1038/s41467-026-73923-2",
        "https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=DOI%3A10.1038%2Fs41467-026-73923-2&format=json&resultType=core&pageSize=100"
      ],
      "representation": "按明确的数据、条件、版本和任务组织资源或比较结果；收录量与基准分数不是独立实验或临床验证。",
      "diagram": "resource",
      "brainstormTemplate": {
        "question": "更换合理的数据划分、简单基线或评价指标后，这项评测的结论是否仍成立？",
        "comparator": "在同一信息和预算条件下比较，并分别记录模型版本、预训练重叠和监督方式。",
        "metric": "检查多个任务相关指标、阳性对照及不确定性；不把不同论文的数字直接合成排名。",
        "failure": "若结论由单一指标或数据泄漏驱动，则不能维持较宽的性能概括。",
        "gap": "任务覆盖、参考真值、模型版本、测试独立性与复现范围。"
      }
    },
    "imaging-clinical-pathology-benchmark": {
      "kind": "benchmark",
      "validation": "resource",
      "sources": [
        "https://doi.org/10.1038/s41467-025-58796-1",
        "https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=DOI%3A10.1038%2Fs41467-025-58796-1&format=json&resultType=core&pageSize=100"
      ],
      "representation": "按明确的数据、条件、版本和任务组织资源或比较结果；收录量与基准分数不是独立实验或临床验证。",
      "diagram": "resource",
      "brainstormTemplate": {
        "question": "更换合理的数据划分、简单基线或评价指标后，这项评测的结论是否仍成立？",
        "comparator": "在同一信息和预算条件下比较，并分别记录模型版本、预训练重叠和监督方式。",
        "metric": "检查多个任务相关指标、阳性对照及不确定性；不把不同论文的数字直接合成排名。",
        "failure": "若结论由单一指标或数据泄漏驱动，则不能维持较宽的性能概括。",
        "gap": "任务覆盖、参考真值、模型版本、测试独立性与复现范围。"
      }
    },
    "imaging-jump-genetic": {
      "kind": "dataset",
      "validation": "resource",
      "sources": [
        "https://doi.org/10.1038/s41592-025-02753-9",
        "https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=DOI%3A10.1038%2Fs41592-025-02753-9&format=json&resultType=core&pageSize=100"
      ],
      "representation": "按明确的数据、条件、版本和任务组织资源或比较结果；收录量与基准分数不是独立实验或临床验证。",
      "diagram": "resource",
      "brainstormTemplate": {
        "question": "这份资源是否覆盖目标问题所需的条件，而且训练与评测能保持独立？",
        "comparator": "按实际样本、条件和测量平台核对其他资源，不用总量大小代替任务适配性。",
        "metric": "分别记录覆盖、缺失、重复与测量可比性；数据条目数量不是独立实验证据数量。",
        "failure": "若目标条件缺失或测试与训练高度重叠，则不能支持原定外推评测。",
        "gap": "数据来源、版本、授权、样本独立性、条件覆盖及测量质量。"
      }
    },
    "imaging-jump-three-million": {
      "kind": "dataset",
      "validation": "resource",
      "sources": [
        "https://doi.org/10.1038/s41592-024-02241-6",
        "https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=DOI%3A10.1038%2Fs41592-024-02241-6&format=json&resultType=core&pageSize=100"
      ],
      "representation": "按明确的数据、条件、版本和任务组织资源或比较结果；收录量与基准分数不是独立实验或临床验证。",
      "diagram": "resource",
      "brainstormTemplate": {
        "question": "这份资源是否覆盖目标问题所需的条件，而且训练与评测能保持独立？",
        "comparator": "按实际样本、条件和测量平台核对其他资源，不用总量大小代替任务适配性。",
        "metric": "分别记录覆盖、缺失、重复与测量可比性；数据条目数量不是独立实验证据数量。",
        "failure": "若目标条件缺失或测试与训练高度重叠，则不能支持原定外推评测。",
        "gap": "数据来源、版本、授权、样本独立性、条件覆盖及测量质量。"
      }
    },
    "imaging-jump-chemical": {
      "kind": "dataset",
      "validation": "resource",
      "sources": [
        "https://doi.org/10.1101/2023.03.23.534023",
        "https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=TITLE%3A%22JUMP+Cell+Painting+chemical+dataset%22&format=json&resultType=core&pageSize=100"
      ],
      "representation": "按明确的数据、条件、版本和任务组织资源或比较结果；收录量与基准分数不是独立实验或临床验证。",
      "diagram": "resource",
      "brainstormTemplate": {
        "question": "这份资源是否覆盖目标问题所需的条件，而且训练与评测能保持独立？",
        "comparator": "按实际样本、条件和测量平台核对其他资源，不用总量大小代替任务适配性。",
        "metric": "分别记录覆盖、缺失、重复与测量可比性；数据条目数量不是独立实验证据数量。",
        "failure": "若目标条件缺失或测试与训练高度重叠，则不能支持原定外推评测。",
        "gap": "数据来源、版本、授权、样本独立性、条件覆盖及测量质量。"
      }
    },
    "imaging-morphology-ssl-benchmark": {
      "kind": "benchmark",
      "validation": "resource",
      "sources": [
        "https://doi.org/10.1038/s41592-026-03270-z",
        "https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=DOI%3A10.1038%2Fs41592-026-03270-z&format=json&resultType=core&pageSize=100"
      ],
      "representation": "按明确的数据、条件、版本和任务组织资源或比较结果；收录量与基准分数不是独立实验或临床验证。",
      "diagram": "resource",
      "brainstormTemplate": {
        "question": "更换合理的数据划分、简单基线或评价指标后，这项评测的结论是否仍成立？",
        "comparator": "在同一信息和预算条件下比较，并分别记录模型版本、预训练重叠和监督方式。",
        "metric": "检查多个任务相关指标、阳性对照及不确定性；不把不同论文的数字直接合成排名。",
        "failure": "若结论由单一指标或数据泄漏驱动，则不能维持较宽的性能概括。",
        "gap": "任务覆盖、参考真值、模型版本、测试独立性与复现范围。"
      }
    },
    "imaging-dl4miceverywhere": {
      "kind": "software",
      "validation": "software-deployment",
      "sources": [
        "https://doi.org/10.1038/s41592-024-02295-6",
        "https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=TITLE%3ADL4MicEverywhere&format=json&resultType=core&pageSize=100"
      ],
      "representation": "封装已有模型与分析环境以便分享和复现；环境可运行不等于分析结论正确。",
      "brainstormTemplate": {
        "question": "部署软件能否在目标数据条件下改善处理效率，同时保持已有分析模型的结果一致性？",
        "comparator": "在相同分析模型和任务下比较部署方式，单独检查数据传输、资源条件与模型输出；不把吞吐增益解释成准确率提高。",
        "metric": "分别记录处理效率、资源消耗、结果一致性及模型适用性；历史费用与当前运行条件分开。",
        "failure": "若效率收益依赖特定集群条件，或输出一致性不能保持，则不能支持普遍的部署收益。",
        "gap": "目标图像与既有模型的适配性、数据移动开销、软件版本和任务条件。"
      }
    },
    "imaging-hoptimus1": {
      "kind": "resource",
      "validation": "resource",
      "sources": [
        "https://www.bioptimus.com/news/bioptimus-launches-h-optimus-1",
        "https://www.bioptimus.com/news/bioptimus-launches-h-optimus-1"
      ],
      "representation": "本条记录官方资源发布；资源页面与依赖研究分别阅读，不从发布身份推断内部模型架构。",
      "brainstormTemplate": {
        "question": "这份资源是否覆盖目标问题所需的条件，而且训练与评测能保持独立？",
        "comparator": "按实际样本、条件和测量平台核对其他资源，不用总量大小代替任务适配性。",
        "metric": "分别记录覆盖、缺失、重复与测量可比性；数据条目数量不是独立实验证据数量。",
        "failure": "若目标条件缺失或测试与训练高度重叠，则不能支持原定外推评测。",
        "gap": "数据来源、版本、授权、样本独立性、条件覆盖及测量质量。"
      }
    },
    "imaging-hest": {
      "kind": "dataset",
      "validation": "resource",
      "sources": [
        "https://papers.neurips.cc/paper_files/paper/2024/hash/60a899cc31f763be0bde781a75e04458-Abstract-Datasets_and_Benchmarks_Track.html",
        "https://papers.neurips.cc/paper_files/paper/2024/hash/60a899cc31f763be0bde781a75e04458-Abstract-Datasets_and_Benchmarks_Track.html"
      ],
      "representation": "按明确的数据、条件、版本和任务组织资源或比较结果；收录量与基准分数不是独立实验或临床验证。",
      "diagram": "resource",
      "brainstormTemplate": {
        "question": "这份资源是否覆盖目标问题所需的条件，而且训练与评测能保持独立？",
        "comparator": "按实际样本、条件和测量平台核对其他资源，不用总量大小代替任务适配性。",
        "metric": "分别记录覆盖、缺失、重复与测量可比性；数据条目数量不是独立实验证据数量。",
        "failure": "若目标条件缺失或测试与训练高度重叠，则不能支持原定外推评测。",
        "gap": "数据来源、版本、授权、样本独立性、条件覆盖及测量质量。"
      }
    },
    "drug-posebench": {
      "kind": "benchmark",
      "validation": "resource",
      "sources": [
        "https://doi.org/10.1038/s42256-025-01160-1",
        "https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=DOI%3A10.1038%2Fs42256-025-01160-1&format=json&resultType=core&pageSize=100"
      ],
      "representation": "按明确的数据、条件、版本和任务组织资源或比较结果；收录量与基准分数不是独立实验或临床验证。",
      "diagram": "resource",
      "brainstormTemplate": {
        "question": "更换合理的数据划分、简单基线或评价指标后，这项评测的结论是否仍成立？",
        "comparator": "在同一信息和预算条件下比较，并分别记录模型版本、预训练重叠和监督方式。",
        "metric": "检查多个任务相关指标、阳性对照及不确定性；不把不同论文的数字直接合成排名。",
        "failure": "若结论由单一指标或数据泄漏驱动，则不能维持较宽的性能概括。",
        "gap": "任务覆盖、参考真值、模型版本、测试独立性与复现范围。"
      }
    },
    "drug-runs-n-poses": {
      "kind": "benchmark",
      "validation": "resource",
      "sources": [
        "https://doi.org/10.1038/s41594-026-01797-5",
        "https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=DOI%3A10.1038%2Fs41594-026-01797-5&format=json&resultType=core&pageSize=100"
      ],
      "representation": "按明确的数据、条件、版本和任务组织资源或比较结果；收录量与基准分数不是独立实验或临床验证。",
      "diagram": "resource",
      "brainstormTemplate": {
        "question": "更换合理的数据划分、简单基线或评价指标后，这项评测的结论是否仍成立？",
        "comparator": "在同一信息和预算条件下比较，并分别记录模型版本、预训练重叠和监督方式。",
        "metric": "检查多个任务相关指标、阳性对照及不确定性；不把不同论文的数字直接合成排名。",
        "failure": "若结论由单一指标或数据泄漏驱动，则不能维持较宽的性能概括。",
        "gap": "任务覆盖、参考真值、模型版本、测试独立性与复现范围。"
      }
    },
    "drug-tdc2": {
      "kind": "resource",
      "validation": "resource",
      "sources": [
        "https://doi.org/10.1101/2024.06.12.598655",
        "https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=DOI%3A10.1101%2F2024.06.12.598655&format=json&resultType=core&pageSize=100"
      ],
      "representation": "本条记录官方资源发布；资源页面与依赖研究分别阅读，不从发布身份推断内部模型架构。",
      "brainstormTemplate": {
        "question": "这份资源是否覆盖目标问题所需的条件，而且训练与评测能保持独立？",
        "comparator": "按实际样本、条件和测量平台核对其他资源，不用总量大小代替任务适配性。",
        "metric": "分别记录覆盖、缺失、重复与测量可比性；数据条目数量不是独立实验证据数量。",
        "failure": "若目标条件缺失或测试与训练高度重叠，则不能支持原定外推评测。",
        "gap": "数据来源、版本、授权、样本独立性、条件覆盖及测量质量。"
      }
    },
    "drug-nexttopdocker": {
      "kind": "benchmark",
      "validation": "resource",
      "sources": [
        "https://doi.org/10.1021/acs.jmedchem.6c01143",
        "https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=DOI%3A10.1021%2Facs.jmedchem.6c01143&format=json&resultType=core&pageSize=100"
      ],
      "representation": "按明确的数据、条件、版本和任务组织资源或比较结果；收录量与基准分数不是独立实验或临床验证。",
      "diagram": "resource",
      "brainstormTemplate": {
        "question": "更换合理的数据划分、简单基线或评价指标后，这项评测的结论是否仍成立？",
        "comparator": "在同一信息和预算条件下比较，并分别记录模型版本、预训练重叠和监督方式。",
        "metric": "检查多个任务相关指标、阳性对照及不确定性；不把不同论文的数字直接合成排名。",
        "failure": "若结论由单一指标或数据泄漏驱动，则不能维持较宽的性能概括。",
        "gap": "任务覆盖、参考真值、模型版本、测试独立性与复现范围。"
      }
    },
    "drug-drugplayground": {
      "kind": "benchmark",
      "validation": "resource",
      "sources": [
        "https://doi.org/10.1038/s44386-026-00089-8",
        "https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=DOI%3A10.1038%2Fs44386-026-00089-8&format=json&resultType=core&pageSize=100"
      ],
      "representation": "按明确的数据、条件、版本和任务组织资源或比较结果；收录量与基准分数不是独立实验或临床验证。",
      "diagram": "resource",
      "brainstormTemplate": {
        "question": "更换合理的数据划分、简单基线或评价指标后，这项评测的结论是否仍成立？",
        "comparator": "在同一信息和预算条件下比较，并分别记录模型版本、预训练重叠和监督方式。",
        "metric": "检查多个任务相关指标、阳性对照及不确定性；不把不同论文的数字直接合成排名。",
        "failure": "若结论由单一指标或数据泄漏驱动，则不能维持较宽的性能概括。",
        "gap": "任务覆盖、参考真值、模型版本、测试独立性与复现范围。"
      }
    },
    "drug-benchmarking-platforms": {
      "kind": "benchmark",
      "validation": "resource",
      "sources": [
        "https://doi.org/10.1093/bioinformatics/btaf604",
        "https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=DOI%3A10.1093%2Fbioinformatics%2Fbtaf604&format=json&resultType=core&pageSize=100"
      ],
      "representation": "按明确的数据、条件、版本和任务组织资源或比较结果；收录量与基准分数不是独立实验或临床验证。",
      "diagram": "resource",
      "brainstormTemplate": {
        "question": "更换合理的数据划分、简单基线或评价指标后，这项评测的结论是否仍成立？",
        "comparator": "在同一信息和预算条件下比较，并分别记录模型版本、预训练重叠和监督方式。",
        "metric": "检查多个任务相关指标、阳性对照及不确定性；不把不同论文的数字直接合成排名。",
        "failure": "若结论由单一指标或数据泄漏驱动，则不能维持较宽的性能概括。",
        "gap": "任务覆盖、参考真值、模型版本、测试独立性与复现范围。"
      }
    },
    "drug-plinder": {
      "kind": "dataset",
      "validation": "resource",
      "sources": [
        "https://doi.org/10.1101/2024.07.17.603955",
        "https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=DOI%3A10.1101%2F2024.07.17.603955&format=json&resultType=core&pageSize=100"
      ],
      "representation": "按明确的数据、条件、版本和任务组织资源或比较结果；收录量与基准分数不是独立实验或临床验证。",
      "diagram": "resource",
      "brainstormTemplate": {
        "question": "这份资源是否覆盖目标问题所需的条件，而且训练与评测能保持独立？",
        "comparator": "按实际样本、条件和测量平台核对其他资源，不用总量大小代替任务适配性。",
        "metric": "分别记录覆盖、缺失、重复与测量可比性；数据条目数量不是独立实验证据数量。",
        "failure": "若目标条件缺失或测试与训练高度重叠，则不能支持原定外推评测。",
        "gap": "数据来源、版本、授权、样本独立性、条件覆盖及测量质量。"
      }
    },
    "protein-foldseek": {
      "kind": "software",
      "representation": "将蛋白质局部三维关系编码为结构字母，用于结构数据库检索和对齐；检索分数本身不证明功能关系。",
      "validation": "structural-search",
      "sources": [
        "https://doi.org/10.1038/s41587-023-01773-0",
        "https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=DOI%3A10.1038%2Fs41587-023-01773-0&format=json&resultType=core"
      ],
      "brainstormTemplate": {
        "question": "结构检索与对齐的质量与效率能否在独立资料库中同时保持？",
        "comparator": "使用相同输入、参考库和任务定义比较已有方法，分别报告质量与资源消耗。",
        "metric": "检索任务检查召回和错误匹配，对齐任务检查位置对应质量；速度与存储单独报告。",
        "failure": "若收益来自查询与参考库重叠，或提速以错误匹配增加为代价，则不支持稳健迁移。",
        "gap": "参考标准、资料库重叠、输入误差和任务适用范围；相似性不单独证明生物功能。"
      }
    },
    "protein-foldmason": {
      "kind": "software",
      "representation": "借助结构匹配与渐进式对齐组织多条蛋白质结构的位置对应；对齐质量与输入结构的正确性分别判断。",
      "validation": "structural-alignment",
      "sources": [
        "https://doi.org/10.1126/science.ads6733",
        "https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=DOI%3A10.1126%2Fscience.ads6733&format=json&resultType=core"
      ],
      "brainstormTemplate": {
        "question": "结构检索与对齐的质量与效率能否在独立资料库中同时保持？",
        "comparator": "使用相同输入、参考库和任务定义比较已有方法，分别报告质量与资源消耗。",
        "metric": "检索任务检查召回和错误匹配，对齐任务检查位置对应质量；速度与存储单独报告。",
        "failure": "若收益来自查询与参考库重叠，或提速以错误匹配增加为代价，则不支持稳健迁移。",
        "gap": "参考标准、资料库重叠、输入误差和任务适用范围；相似性不单独证明生物功能。"
      }
    },
    "protein-phase-grammar-2026": {
      "kind": "model",
      "representation": "专用语言模型学习相分离相关蛋白的组成规律；计算统计、模拟与少量体外读出是不同层次的证据。",
      "validation": "protein-representation",
      "sources": [
        "https://doi.org/10.1039/d6sc03816f",
        "https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=DOI%3A10.1039%2Fd6sc03816f&format=json&resultType=core"
      ]
    },
    "protein-tcr-esm": {
      "kind": "model",
      "representation": "将已有受体、肽与MHC信息表示为蛋白语言模型特征，用监督学习评估结合兼容性；这与免疫细胞功能并非同一输出。",
      "validation": "protein-representation",
      "sources": [
        "https://doi.org/10.1016/j.csbj.2023.11.037",
        "https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=DOI%3A10.1016%2Fj.csbj.2023.11.037&format=json&resultType=core"
      ]
    },
    "imaging-unet": {
      "kind": "model",
      "representation": "卷积编码路径提取上下文，解码路径恢复空间定位，跨层连接保留较细的图像信息；输出是像素类别掩膜。",
      "validation": "semantic-segmentation",
      "sources": [
        "https://doi.org/10.1007/978-3-319-24574-4_28",
        "https://lmb.informatik.uni-freiburg.de/people/ronneber/u-net/"
      ],
      "diagram": "semantic-segmentation"
    },
    "imaging-hipt": {
      "kind": "model",
      "representation": "分层视觉表示组织局部图块、较大组织区域与全切片上下文；图像表征和下游任务模型分别评价。",
      "validation": "pathology",
      "sources": [
        "https://openaccess.thecvf.com/content/CVPR2022/html/Chen_Scaling_Vision_Transformers_to_Gigapixel_Images_via_Hierarchical_Self-Supervised_Learning_CVPR_2022_paper.html"
      ]
    },
    "imaging-sish": {
      "kind": "software",
      "representation": "将图像编码为可检索表示，再通过索引和排序查找相似图像；相似病例不能直接视为相同诊断。",
      "validation": "image-retrieval",
      "sources": [
        "https://doi.org/10.1038/s41551-022-00929-8",
        "https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=DOI%3A10.1038%2Fs41551-022-00929-8&format=json&resultType=core&pageSize=5"
      ],
      "brainstormTemplate": {
        "question": "图像检索的质量与效率能否在独立资料库中同时保持？",
        "comparator": "使用相同输入、参考库和任务定义比较已有方法，分别报告质量与资源消耗。",
        "metric": "检索任务检查召回和错误匹配，对齐任务检查位置对应质量；速度与存储单独报告。",
        "failure": "若收益来自查询与参考库重叠，或提速以错误匹配增加为代价，则不支持稳健迁移。",
        "gap": "参考标准、资料库重叠、输入误差和任务适用范围；相似性不单独证明生物功能。"
      }
    },
    "imaging-madeleine": {
      "kind": "model",
      "representation": "多种染色提供互补图像视图，通过表示对齐形成可迁移的切片表示；下游图像推断仍需任务特定验证。",
      "validation": "pathology",
      "sources": [
        "https://www.ecva.net/papers/eccv_2024/papers_ECCV/papers/04788.pdf"
      ]
    },
    "gen-context-length": {
      "kind": "benchmark",
      "representation": "按架构和任务交叉组织评测，比较预训练上下文长度改变时的迁移表现。",
      "validation": "gen-context-length",
      "sources": [
        "https://doi.org/10.1101/gr.281731.125",
        "https://pubmed.ncbi.nlm.nih.gov/43172875/"
      ],
      "diagram": "benchmark-split"
    },
    "gen-gfmbench": {
      "kind": "software",
      "representation": "中间接口将模型特有的分词和嵌入映射为任务规定的数据格式，再用统一的指标实现比较。",
      "validation": "gen-gfmbench",
      "sources": [
        "https://doi.org/10.1093/bioinformatics/btag919",
        "https://pubmed.ncbi.nlm.nih.gov/43150555/"
      ],
      "diagram": "resource"
    },
    "gen-scdeepvariant": {
      "kind": "model",
      "representation": "将位点附近的读段证据与人群频率共同编码，以配对 DNA 数据作为参考评价变异识别。",
      "validation": "gen-scdeepvariant",
      "sources": [
        "https://doi.org/10.1093/nargab/lqag134",
        "https://pubmed.ncbi.nlm.nih.gov/43156938/"
      ],
      "diagram": "read-pileup"
    },
    "gen-grn-evidence": {
      "kind": "benchmark",
      "representation": "分别用功能扰动、结合图谱和表型依赖数据评估边的排序，将对随机背景的富集与绝对覆盖分开。",
      "validation": "gen-grn-evidence",
      "sources": [
        "https://doi.org/10.1186/s12859-026-06764-x",
        "https://pubmed.ncbi.nlm.nih.gov/43193895/"
      ],
      "diagram": "benchmark-split"
    },
    "gen-rna-primitives": {
      "kind": "research",
      "representation": "以二级结构中的局部片段为表示单位，综合已观测与模型估计的局部几何关系，评价整体结构的偏差。",
      "validation": "gen-rna-primitives",
      "sources": [
        "https://doi.org/10.1021/acs.jcim.6c03213",
        "https://pubmed.ncbi.nlm.nih.gov/43183047/"
      ],
      "diagram": "sequence"
    },
    "gen-pandora": {
      "kind": "model",
      "representation": "自监督模型共同学习样本嵌入和基因层读出，以冻结编码器的多任务比较评估迁移。",
      "validation": "gen-pandora",
      "sources": [
        "https://doi.org/10.1002/advs.79354",
        "https://pubmed.ncbi.nlm.nih.gov/43218852/"
      ],
      "diagram": "expression-transfer"
    },
    "sc-study-provenance": {
      "kind": "benchmark",
      "representation": "先按发表记录追踪研究来源，再在同一批细胞上比较表达基线、不同编码器和多种划分。",
      "validation": "sc-study-provenance",
      "sources": [
        "https://doi.org/10.1002/advs.79375",
        "https://pubmed.ncbi.nlm.nih.gov/43218833/"
      ],
      "diagram": "benchmark-split"
    },
    "sc-schlc": {
      "kind": "model",
      "representation": "异质低秩压缩为不同组件分配不同的表示容量，分别对照原模型在各自任务上的指标。",
      "validation": "sc-schlc",
      "sources": [
        "https://doi.org/10.1371/journal.pcbi.1015027",
        "https://pubmed.ncbi.nlm.nih.gov/43222430/"
      ],
      "diagram": "cell-embedding"
    },
    "sc-heimdall": {
      "kind": "benchmark",
      "representation": "在简化的 Transformer 骨架上拆分分词组件，比较跨组织、跨物种与跨面板任务。",
      "validation": "sc-heimdall",
      "sources": [
        "https://doi.org/10.1016/j.xgen.2026.101458",
        "https://pubmed.ncbi.nlm.nih.gov/43172223/"
      ],
      "diagram": "cell-embedding"
    },
    "sc-fusemap": {
      "kind": "model",
      "representation": "自监督表征对齐基因、细胞与空间信息。配套智能体在图谱之上支持检索、可视化和注释。",
      "validation": "sc-fusemap",
      "sources": [
        "https://doi.org/10.1038/s41592-026-03322-4",
        "https://pubmed.ncbi.nlm.nih.gov/43224071/"
      ],
      "diagram": "spatial-atlas"
    },
    "sc-tinydense": {
      "kind": "software",
      "representation": "以每个样本在细胞状态空间中的密度形成可比较表示，再关联疾病和治疗史等样本级变量。",
      "validation": "sc-tinydense",
      "sources": [
        "https://doi.org/10.1016/j.crmeth.2026.101678",
        "https://pubmed.ncbi.nlm.nih.gov/43186672/"
      ],
      "diagram": "expression-transfer"
    },
    "sc-paired-inference": {
      "kind": "benchmark",
      "representation": "将细胞级检验与按受试者汇总的配对模型并列，并保持受试者结构进行标签置换。",
      "validation": "sc-paired-inference",
      "sources": [
        "https://doi.org/10.1371/journal.pone.0364282",
        "https://pubmed.ncbi.nlm.nih.gov/43165522/"
      ],
      "diagram": "benchmark-split"
    },
    "protein-proteinchat": {
      "kind": "model",
      "representation": "利用 Swiss-Prot 整理的超过 150 万组蛋白、问题和答案，学习序列与功能文本的对应关系。",
      "validation": "protein-proteinchat",
      "sources": [
        "https://doi.org/10.1038/s41594-026-01943-z",
        "https://pubmed.ncbi.nlm.nih.gov/43206546/"
      ],
      "diagram": "protein-text"
    },
    "protein-homology-splits": {
      "kind": "benchmark",
      "representation": "在随机划分和按序列一致性分组的划分上比较 6 种方法，另看最近邻直接转移标签的表现。",
      "validation": "protein-homology-splits",
      "sources": [
        "https://doi.org/10.1142/s0219720026500174",
        "https://pubmed.ncbi.nlm.nih.gov/43154603/"
      ],
      "diagram": "benchmark-split"
    },
    "protein-riepair": {
      "kind": "model",
      "representation": "把 ESM2 表示放入双曲图模型，结合对称的邻接关系和蛋白对的局部几何特征。",
      "validation": "protein-riepair",
      "sources": [
        "https://doi.org/10.1016/j.compbiolchem.2026.109678",
        "https://pubmed.ncbi.nlm.nih.gov/43243029/"
      ],
      "diagram": "pair-label"
    },
    "protein-dynaallo": {
      "kind": "model",
      "representation": "图模型把残基邻域与动态特征共同表示，对各残基是否属于变构区域评分。",
      "validation": "protein-dynaallo",
      "sources": [
        "https://doi.org/10.1021/acs.jcim.6c02299",
        "https://pubmed.ncbi.nlm.nih.gov/43242101/"
      ],
      "diagram": "sequence"
    },
    "protein-dm-nmr": {
      "kind": "model",
      "representation": "扩散模型学习完整频谱的统计特征，重建时同时考虑时域信号的低秩约束。",
      "validation": "protein-dm-nmr",
      "sources": [
        "https://doi.org/10.1021/acs.analchem.6c06330",
        "https://pubmed.ncbi.nlm.nih.gov/43196503/"
      ],
      "diagram": "spectrum-recovery"
    },
    "protein-fantasia-chestnut": {
      "kind": "benchmark",
      "representation": "对齐 FANTASIA、Blast2GO 和 AHRD 的注释，分开衡量术语完全相同、语义接近与注释覆盖。",
      "validation": "protein-fantasia-chestnut",
      "sources": [
        "https://doi.org/10.3389/fbinf.2026.1993406",
        "https://pubmed.ncbi.nlm.nih.gov/43214438/"
      ],
      "diagram": "benchmark-split"
    },
    "protein-cyp2d6-clearance": {
      "kind": "model",
      "representation": "将变异效应回归与对比学习结合，使蛋白语言模型的表征适配特定药物的代谢任务。",
      "validation": "protein-cyp2d6-clearance",
      "sources": [
        "https://doi.org/10.1186/s13321-026-01347-7",
        "https://pubmed.ncbi.nlm.nih.gov/43150370/"
      ],
      "diagram": "pair-label"
    },
    "imaging-cytology-transfer": {
      "kind": "benchmark",
      "representation": "对比线性探测、低秩适配、提示学习及其他适配方案，并把全量微调和 ResNet-50 纳入基线。",
      "validation": "imaging-cytology-transfer",
      "sources": [
        "https://doi.org/10.1109/tbme.2026.3766486",
        "https://pubmed.ncbi.nlm.nih.gov/43227412/"
      ],
      "diagram": "benchmark-split"
    },
    "imaging-wsi-recurrence": {
      "kind": "benchmark",
      "representation": "比较 15 个病理基础模型搭配线性、MLP、ViT 和 TransMIL 等聚合方法的表现，另评估整张切片编码器。",
      "validation": "imaging-wsi-recurrence",
      "sources": [
        "https://doi.org/10.1016/j.labinv.2026.106191",
        "https://pubmed.ncbi.nlm.nih.gov/43211730/"
      ],
      "diagram": "benchmark-split"
    },
    "imaging-cryoet-slabs": {
      "kind": "research",
      "representation": "聚合扩散模型特征得到区域估计，经 Cellpose 区分相连区域，再把所得掩膜作为监督信号。",
      "validation": "imaging-cryoet-slabs",
      "sources": [
        "https://doi.org/10.1109/cvpr54509.2026.02122",
        "https://pubmed.ncbi.nlm.nih.gov/43225864/"
      ],
      "diagram": "instance-masks"
    },
    "imaging-globeready": {
      "kind": "research",
      "representation": "GlobeReady 把照片映射成视觉向量，按相似度取回前十张候选图像。",
      "validation": "imaging-globeready",
      "sources": [
        "https://doi.org/10.1136/bjo-2026-330846",
        "https://pubmed.ncbi.nlm.nih.gov/43212083/"
      ],
      "diagram": "image-neighbors"
    },
    "imaging-cellposesam": {
      "kind": "model",
      "representation": "将 SAM v1 与 DINO v3 的预训练 Transformer 分别适配至 Cellpose 框架，比较跨图像类别和扰动下的表现。",
      "validation": "imaging-cellposesam",
      "sources": [
        "https://doi.org/10.1038/s41592-026-03283-8",
        "https://pubmed.ncbi.nlm.nih.gov/43228861/"
      ],
      "diagram": "segmentation"
    },
    "imaging-brain-anomaly": {
      "kind": "benchmark",
      "representation": "把重建误差和嵌入空间中的异常程度分别作为病灶线索，对照监督 U-Net 与微调的基础模型。",
      "validation": "imaging-brain-anomaly",
      "sources": [
        "https://doi.org/10.1038/s41746-026-03516-2",
        "https://pubmed.ncbi.nlm.nih.gov/43180389/"
      ],
      "diagram": "benchmark-split"
    },
    "drug-mcff-ddie": {
      "kind": "model",
      "representation": "将结构与图谱表示合并，对每个事件标签分别评分。分开报告辅助事件可见与骨架隔离的结果。",
      "validation": "drug-mcff-ddie",
      "sources": [
        "https://doi.org/10.1080/10255842.2026.2778702",
        "https://pubmed.ncbi.nlm.nih.gov/43217736/"
      ],
      "diagram": "pair-label"
    },
    "drug-specmol": {
      "kind": "model",
      "representation": "不同模态共享带类型标记的数值文本表示，由 70 亿参数模型处理，按各任务的标准分别计分。",
      "validation": "drug-specmol",
      "sources": [
        "https://doi.org/10.1021/acs.jcim.6c02724",
        "https://pubmed.ncbi.nlm.nih.gov/43239987/"
      ],
      "diagram": "spectrum-structure"
    },
    "drug-ada-prediction": {
      "kind": "research",
      "representation": "研究分别评估统计分类与定量系统药理模型，比较分类误差、绝对发生率偏差和相对趋势。",
      "validation": "drug-ada-prediction",
      "sources": [
        "https://doi.org/10.1080/19420862.2026.2769699",
        "https://pubmed.ncbi.nlm.nih.gov/43162156/"
      ],
      "diagram": "benchmark-split"
    },
    "drug-drugchat": {
      "kind": "model",
      "representation": "结构与图像各自编码，结合对话上下文生成回答。不同任务使用不同的评价口径。",
      "validation": "drug-drugchat",
      "sources": [
        "https://doi.org/10.1016/j.crmeth.2026.101698",
        "https://pubmed.ncbi.nlm.nih.gov/43223195/"
      ],
      "diagram": "molecule-text"
    },
    "drug-organoid-transfer": {
      "kind": "research",
      "representation": "显式建模药物与样本特征之间的交互。先比较细胞系数据的预测，再看各类器官队列上的迁移。",
      "validation": "drug-organoid-transfer",
      "sources": [
        "https://doi.org/10.1016/j.isci.2026.118477",
        "https://pubmed.ncbi.nlm.nih.gov/43219712/"
      ],
      "diagram": "expression-transfer"
    },
    "drug-mosq-labels": {
      "kind": "benchmark",
      "representation": "对比标签可见性不同的预训练设置，再用等规模子集、逐药回归和 RNA 近邻估计模型之外的贡献。",
      "validation": "drug-mosq-labels",
      "sources": [
        "https://doi.org/10.1093/bioinformatics/btag934",
        "https://pubmed.ncbi.nlm.nih.gov/43182983/"
      ],
      "diagram": "benchmark-split"
    },
    "imaging-cin-signatures": {
      "kind": "research",
      "representation": "固定病理基础模型的图块表示，利用门控注意力汇聚图块，对不同染色体不稳定性特征分别评分。",
      "validation": "imaging-cin-signatures",
      "sources": [
        "https://doi.org/10.1016/j.prp.2026.156778",
        "https://pubmed.ncbi.nlm.nih.gov/43166220/"
      ],
      "diagram": "attention-pool"
    },
    "clinical-ecg-scaling": {
      "kind": "benchmark",
      "representation": "采用一维视觉 Transformer 掩码自编码器，固定预处理和超参数，比较不同规模的预训练与随机初始化。",
      "validation": "clinical-ecg-scaling",
      "sources": [
        "https://doi.org/10.1093/jamia/ocag213",
        "https://pubmed.ncbi.nlm.nih.gov/43198590/"
      ],
      "diagram": "signal-evaluation"
    },
    "clinical-report-extraction": {
      "kind": "benchmark",
      "representation": "分别测试专用提取工具和通用语言模型，把生成字段与配对参考逐项比较。",
      "validation": "clinical-report-extraction",
      "sources": [
        "https://doi.org/10.2196/92896",
        "https://pubmed.ncbi.nlm.nih.gov/43192079/"
      ],
      "diagram": "evidence-extraction"
    },
    "clinical-pcavision": {
      "kind": "research",
      "representation": "多中心前瞻性配对比较。两种影像独立定位可疑病灶，以检出率差的 95% 置信区间对照预设界值。",
      "validation": "clinical-pcavision",
      "sources": [
        "https://doi.org/10.1016/j.landig.2026.101076",
        "https://pubmed.ncbi.nlm.nih.gov/43161175/"
      ],
      "diagram": "paired-interval"
    },
    "clinical-spikenet2": {
      "kind": "research",
      "representation": "把随时间变化的分数汇总到整份记录。研究对比最大值和在蒙特利尔队列提出的探索性高分位数方法。",
      "validation": "clinical-spikenet2",
      "sources": [
        "https://doi.org/10.1002/epi.70667",
        "https://pubmed.ncbi.nlm.nih.gov/43239149/"
      ],
      "diagram": "signal-evaluation"
    },
    "clinical-moa-idh1": {
      "kind": "model",
      "representation": "先评估关闭组织学工具时生成的结构化报告，再与组织学特征融合，按资料可用性比较三个子队列。",
      "validation": "clinical-moa-idh1",
      "sources": [
        "https://doi.org/10.1109/tbme.2026.3764093",
        "https://pubmed.ncbi.nlm.nih.gov/43192024/"
      ],
      "diagram": "clinical-multimodal"
    },
    "tools-variantscape": {
      "kind": "resource",
      "representation": "先抽取并统一实体名称，再根据摘要上下文复核三方关系，汇入可查询的文献图谱。",
      "validation": "tools-variantscape",
      "sources": [
        "https://doi.org/10.1136/bmjopen-2026-119245",
        "https://pubmed.ncbi.nlm.nih.gov/43243292/"
      ],
      "diagram": "evidence-extraction"
    },
    "tools-scivisagentbench": {
      "kind": "benchmark",
      "representation": "组合图像指标、代码与规则检查、任务专属评估和语言模型评判，再考察与专家判断的一致性。",
      "validation": "tools-scivisagentbench",
      "sources": [
        "https://doi.org/10.1109/tvcg.2026.3767835",
        "https://pubmed.ncbi.nlm.nih.gov/43241589/"
      ],
      "diagram": "benchmark-split"
    },
    "tools-el-agente-grafico": {
      "kind": "software",
      "representation": "图记录允许的状态转换和结果来源，模型在明确的决策点选择后续路径。",
      "validation": "tools-el-agente-grafico",
      "sources": [
        "https://doi.org/10.1039/d6sc06851k",
        "https://pubmed.ncbi.nlm.nih.gov/43208714/"
      ],
      "diagram": "graph-features"
    },
    "tools-medical-agent-evidence": {
      "kind": "perspective",
      "representation": "把各组件分别正确、信息完整传递和最终决策质量拆成三个可独立追问的问题。",
      "validation": "tools-medical-agent-evidence",
      "sources": [
        "https://doi.org/10.2196/112250",
        "https://pubmed.ncbi.nlm.nih.gov/43226748/"
      ],
      "diagram": "research-workflow"
    },
    "tools-ophthalmic-code": {
      "kind": "benchmark",
      "representation": "分开评价能否运行、所需补充提示、训练结果的宏平均 AUROC 与专家对代码质量的评分。",
      "validation": "tools-ophthalmic-code",
      "sources": [
        "https://doi.org/10.1016/j.ophtha.2026.12.010",
        "https://pubmed.ncbi.nlm.nih.gov/43186736/"
      ],
      "diagram": "research-workflow"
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
    },
    "resource": {
      "question": "这项资料的来源、覆盖和版本能否支持目标研究问题？",
      "comparator": "对照明确范围的原始来源或同类资料，检查重复条目、缺项与版本差异。",
      "metric": "分别记录来源可追溯性、覆盖范围、标签或字段一致性；不把收录量等同于研究质量。",
      "failure": "若关键记录无法追溯、样本重叠未说明或版本混用，就不能支持预期的比较或用途。",
      "gap": "资料发现与逐项核验的区别、纳入排除标准、许可与版本，以及未覆盖的对象。"
    },
    "dataset": {
      "question": "这项资料的来源、覆盖和版本能否支持目标研究问题？",
      "comparator": "对照明确范围的原始来源或同类资料，检查重复条目、缺项与版本差异。",
      "metric": "分别记录来源可追溯性、覆盖范围、标签或字段一致性；不把收录量等同于研究质量。",
      "failure": "若关键记录无法追溯、样本重叠未说明或版本混用，就不能支持预期的比较或用途。",
      "gap": "资料发现与逐项核验的区别、纳入排除标准、许可与版本，以及未覆盖的对象。"
    },
    "benchmark": {
      "question": "这一基准的结论在明确任务、数据划分和参考标准下是否可复现？",
      "comparator": "在相同输入信息与划分下比较所列方法，保留简单基线；各子任务分别解释。",
      "metric": "逐项核对任务指标、样本分母、重叠与校准，再检查方法排序对评价设定是否敏感。",
      "failure": "若名次依赖数据泄漏、混合不同任务分数或不合理对照，则不能支持更广泛的方法优劣结论。",
      "gap": "基准版本、模型训练资料、各子任务覆盖、标签依据，以及论文比较与本站研究问题的区别。"
    },
    "perspective": {
      "question": "这篇综述中的哪些判断仍需要回到原始研究核对，哪些结论可能已受后续证据改变？",
      "comparator": "按实际任务、数据来源和发表时间并列原始研究；分别标出综述判断、原文结果和更正记录。",
      "metric": "记录可追溯的证据覆盖与可比性，不把跨论文的不同指标汇总成性能排名。",
      "failure": "若原始证据只支持特定任务或数据，则不能维持更宽的概括；缺少可比原文时，应把结论保留为待证问题。",
      "gap": "综述的文献范围、引用原文版本、后续更正，以及后来研究是否改变适用边界。"
    }
  }
};
