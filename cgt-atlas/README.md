# CGT Atlas / 细胞与基因治疗研究地图

公开网站：https://alexbiotech.github.io/cgt-atlas/

资料更新：2026-12-28。当前版本数量见 release.json。疗法、登记试验和产品—监管地区资料分别计数，不能混加成产品总数。

## 使用

疾病地图支持点击筛选；疗法库可按疾病、技术、阶段和地区查找。详情提供人群与材料范围、目标或观察结果、机制、证据、优缺点、安全性和监管来源。最多比较四项，并可导出 JSON、CSV、Markdown 与引用来源。具体疗法支持 #therapy=记录ID 分享链接。

机制图解覆盖 15 类主要技术，并关联具体记录与原始来源。图示连接人群与材料、生物学作用、可观察终点和证据缺口，不包含实验或制备步骤。机制家族与单个产品的证据范围分别呈现。

疾病领域、来源阶段和 NCT 状态图均从当前数据计算，标注计数单位和分母；点击可筛选记录。疗法与试验筛选、机制类型支持 URL 分享与刷新恢复。

研究画布按所选资料与关注点整理证据、待检验假设、反证条件和替代解释。浏览器内的提纲生成不证明新疗法可行，不自动验证用户问题。Markdown 导出保留原始来源。收藏和笔记只保存在各自浏览器，可导出备份。

## 覆盖边界

这是有边界的研究资料集，不声称收齐全球全部 CGT。临床前研究为精选；试验库以 ClinicalTrials.gov 为主，没有完整整合 WHO ICTRP、CTIS、ChiCTR 及全部国家注册库。关键词层未逐项人工审阅，可能漏检与误收；关联补录包含长期随访。登记状态不等于疗效、当前招募资格或独立产品。

每项解读附监管、登记或原始论文来源。阶段可能对应特定来源、研究与时间，不代表全球最高研发阶段。疾病标签不是统一疾病本体，数量不等于独立疾病数。

监管日期可能对应初次批准、适应证扩展、批准路径转换或再注册；不能统一理解为首次上市日期。Tecelra 的 2024 年首次加速批准与 2026 年补充批准已分别说明。监管目录保留撤回、到期、申请被拒及历史记录；批准不等于实际供应。附条件和加速批准须结合确证研究要求理解。用于研究与学习，不构成个体诊疗建议。

## 数据

- concept-diagrams.js：可点击或键盘选择的生物概念SVG与结构说明；15类技术按实际关系共享图形家族。
- mechanisms.js：15 类非操作性机制概览、具体产品机制补充及监管日期说明。
- explanation-sources.json：新增显示层科学说明的原始来源与支持范围。
- therapies.json：疗法解读与各项原始来源。
- trials.json：合并登记索引，classification 区分系统关键词筛选与关联补录。
- trials-supplemental.json：关联补录子集。
- registry-coverage.json：检索式、分页、排除规则、分类规则与补录审计。
- approved-catalog.json / regulatory-coverage.json：监管来源索引与覆盖统计。
- coverage.json / release.json：版本统计。
- sources.json：去重的引用来源链接。

纯静态 HTML/CSS/JavaScript，无需账户或后台。原始出版物权利归各权利人。公开仓库提供摘要性解读及溯源链接，不复制全文论文和完整研究方案。

`comparators` 是相关技术路线或治疗选项，不代表原研究实际对照；页面和 Markdown/CSV 导出均明确标注。地区字段综合研究、开发与所列监管资料，不能直接当作获批或可及地区清单。预临床论文作者机构与试验申办方分列。

## 2026-12-28

本次重新读取 ClinicalTrials.gov 的 17 组查询和补充注册号，保留原有 ID，并补充有明确干预依据的记录。登记结果模块、分配、分期、入组口径和登记时间可以分别检索或导出。收录范围与日期见 registry-classification.md。新增论文与监管来源的适用人群、终点和分母见 therapies.json 的 outcomes 及 sources。不同研究的百分比不可作疗效排名。对照组、亚组或随访时间存在差异时，须按所列原文解释。

监管目录核对了 2026-12-22 的 FDA 产品页。其余地区按各条来源日期保留。加拿大 DPD 的上市前取消、已批准和登记销售状态，以及韩国历史表的日期均不作首次批准或供货结论。

按 [新增收录](https://alexbiotech.github.io/cgt-atlas/#trials?scope=new)、[状态变化](https://alexbiotech.github.io/cgt-atlas/#trials?scope=changed) 或 [关联疗法](https://alexbiotech.github.io/cgt-atlas/#trials?scope=linked) 过滤。新增收录按进入本索引的日期计算。状态变化与上次登记快照比较。疗法记录中的 `registryLinks` 保存对应登记的类型、状态、分期、更新日及结果模块标志。观察性研究仅链接到官方页面。

[分享疗法对比](https://alexbiotech.github.io/cgt-atlas/#compare?ids=cgt-zenddmya,systemic-casgevy) 不改变读者自己的选择。2026-12-28 标记为新增的 36 项疗法与研究包括当天先行发布的 7 项。

在仓库根目录运行 `python3 _build/check_atlases.py --refresh` 更新前端文件版本与清单，运行 `python3 _build/check_atlases.py` 核对统计、来源、登记关联与文件哈希。
