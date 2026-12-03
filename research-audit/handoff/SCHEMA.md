# Mechanism rationale component · v1

跨网站机制解释组件的统一契约。schemaVersion 固定为 `1.0`。模板不是可发布科学内容：除固定版本号外，示例值均以 REPLACE 标明，发布前必须替换。`component-template.json` 故意不满足正式枚举与来源验证，不计入覆盖数。

基线见 `baseline/manifest.json` 及同目录冻结资料；工作归属见 `assignments.json`。组件附加到既有记录，不改主记录身份、条目数或原医疗模型回执。`sourceRecordCommit` 使用与基线对应的完整 Git commit hash，不用 main。

## 字段与类型

全部顶层字段必须存在。一个文件可存一个组件；批次文件可用组件数组，数组外层不属于单个组件的 schema。

| 字段 | 类型与用途 |
|---|---|
| schemaVersion | 字符串，固定 `1.0` |
| recordId | 精确匹配基线记录 ID |
| scope | enums.json 的 scope；包含 diagnostic_monitoring |
| sourceRecordCommit | 基线完整提交哈希 |
| mechanismStatus | 机制理解状态；不是疗效、监管或模型复核等级 |
| diseaseContext | claim；疾病病理或研究问题背景 |
| targets | target 数组；不强迫所有研究有治疗靶点 |
| intervention | claim；干预或研究处理实际做什么 |
| rationale | claim；可读地解释为什么干预/方法与所述问题有关 |
| graph | nodes / edges 数组；3–7个具体节点，按真实关系连接 |
| successConditions | claim 数组；机制成立或产生预期作用的条件 |
| whatItDoesNotSolve | claim 数组；至少一项具体未解决问题，不只写“需要更多研究” |
| failureModes | claim 数组；失效途径或适用边界，不冒充已发生事件 |
| evidenceBridge | mechanistic、clinical、unproven 三个 claim |
| terms | 术语数组，保留标准英文/缩写并解释 |
| references | 来源数组，供 sourceIds 引用 |
| gapNotes | 字符串数组；具体来源/范围缺口，无缺口可为空 |

claim = `{text, evidenceLevel, sourceIds}`。text 非空；evidenceLevel 为枚举；sourceIds 为来源 ID 字符串数组。

target = `{name, kind, role, explanation, evidenceLevel, sourceIds}`。kind 对应 targetKind，role 对应 targetRole。研究工具可用 research_object；未确立靶点时 role=not_established 并解释。targets 可为空，但 rationale/gapNotes 必须解释为何未知或不适用。

node = `{id, kind, label, detail, evidenceLevel, sourceIds}`。id 在组件内唯一；kind 对应 nodeKind；label 为短标题，detail 为可读说明，不能仅列术语或链接。

edge = `{from, to, relation, logic, detail, evidenceLevel, sourceIds}`。from/to 指向组件内不同节点；relation 为关系短语，logic 对应 edgeLogic，detail 说明关系及边界。模板的线性连接只是占位；作者按真实关系重写，不强制单一因果链。

term = `{term, expansion, explanation}`。term 保留标准英文或缩写；expansion 给全称，非缩写可重复标准名；explanation 用清楚中文解释当前语境。不强译成陌生中文。

reference = `{id, url, title, kind, readScope, checkedAt}`。id 在组件内唯一；url 为实际公开HTTP(S)来源；title 准确；kind 对应 sourceKind；readScope 是此次实际读取范围；checkedAt 为真实核对日期 `YYYY-MM-DD`，不得倒填。

所有枚举值以 `enums.json` 为准；其 targetKind、targetRole、nodeKind、edgeLogic、sourceKind 键分别对应上述嵌套字段，不在组件内新增这些键。

## 关系与证据规则

- sourceIds 必须可在 references 中解析。只有 evidenceLevel=unknown 或 not_applicable 可以空 sourceIds；也须说明未知/不适用。假设与编辑推断仍要有支持前提的来源。
- evidenceLevel 是每句/节点/边的支持范围，不是评分或可相加的等级。通用生物学关系成立，不使某产品整条路径自动成立。
- mechanismStatus=documented / partially_understood / hypothesized / undisclosed / not_applicable 与疗效、批准、模型复核独立。设计机制说明不等于人体机制验证。
- 治疗图常用 disease_state / target / intervention / proximal_effect / disease_effect；工具常用 biological_question / data / model_operation / output / validation_gap。按对象选3–7节点，不给工具强造临床获益。
- 诊断/监测使用 diagnostic_monitoring，可用 measurement / decision_support 节点。测量值可用 physiological_measurement，神经环路可用 neural_circuit；role 可用 measurement_object / decision_marker。CardioMEMS 的监测→决策支持不是直接治疗作用；sonobiopsy 采样/检测对象不能写成治疗靶点。
- “需要随机试验”“需要更多数据”是证据要求，不是生物实体作用关系，不画成生物学因果边。限制、残余问题在 evidenceBridge / whatItDoesNotSolve / gapNotes 单独展示。
- CD19 等识别地址可为 cell_address，不能因被识别就默认 disease_driver。区分致病驱动、疾病标志、细胞地址、缺失功能、替代功能、效应细胞、递送受体与测量/决策对象。
- 近端效应、模型读出、患者结局和临床获益分开。clinical 不适用时明确 not_applicable，不把计算工具包装为治疗。
- families 只复用有来源的共同生物学；具体记录必须有自己的 rationale、适用范围与限制，才可计为逐条组件。未建立的联系保留为假设或缺口。

## 公共安全与范围

组件必须 public-safe：不含私有原文、整段抓取内容、内部路径、API response ID、凭据或个人资料。原文定位、文件哈希、抓取日志、访问限制和原始回执留独立私有 ledger，不能复制到公共组件。

不加入剂量、序列、实验参数、病毒工程、制造步骤或实验方案。这些组件解释疾病/研究对象与机制，不提供临床推荐或执行性生物设计建议。

## 最低验收

1. 无 REPLACE；字段/枚举合法；recordId 与基线匹配，sourceRecordCommit 对应冻结来源。
2. 3–7节点，ID唯一；边端点存在且无自指；引用ID唯一且可解析；空来源只用于明确未知/不适用。
3. 有可读 rationale 和至少一项具体 whatItDoesNotSolve；每段支持范围与来源读取范围相符。
4. 标准名/缩写保留并释义；临床前、人体机制、临床结局、方法报告不能互换。
5. 模板、家族简介或原文链接，不计为完成逐条解释。新组件以独立unit/hash审核，不继承父记录的复核状态。

## v1 角色补充（root 批准，2026-12-03）

regulatory_modifier：调节疾病相关过程的作用对象；therapeutic_dependency：特定疾病背景中可被利用的依赖；physiological_regulator：正常生理过程的调节对象；recruited_effector：被招募的效应分子或机器。均不自动表示疾病驱动或已证实临床获益。
