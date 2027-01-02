# 数学研究成果总览 / Research results

命乌（Destopirow）与 Demiuleo 的 AI 辅助研究公共索引。  
首版及全仓盘点：2027-01-01（北京时间），公开仓库基准提交 [83fd7c386766](https://github.com/Destopirow/open-math-notes/tree/83fd7c3867664db515c8d630785ce17fbece5a00)。

**从这里开始：** [A–F 六类成果清单（主分类）](RESULTS-BY-CLASS.md) · [全部 597 个顶层研究目录（按领域）](RESULTS-INVENTORY.md) · [逐项证据登记](RESULTS-SOURCE-CATALOG.md) · [六类全来源检索](RESULTS-SOURCE-BY-CLASS.md) · [研究线归并](RESULTS-RESEARCH-FAMILIES.md) · [D 类数学工具（174 项）](MATHEMATICAL-TOOLS.md) · [历史 T01–T256](TOOLS-HISTORY.md) · [详细主题导读](README.md#topic-index) · [专题仓库](#专题仓库) · [维护规范](#维护规范)。

参考 OpenAI 的 [Ten advances in mathematics and theoretical computer science](https://openai.com/index/ten-advances-in-mathematics/) 与 [Early experiments in accelerating science with GPT-5](https://openai.com/index/accelerating-science-gpt-5/) 的组织思路：突出具体问题、实际进展、可验证证据以及贡献归属，区分完整答案、部分进展、条件性推论、已有结果的再发现。仅借鉴展示结构，不代表 OpenAI 参与、审定或认可本仓库。

## A–F 主分类与三个独立维度

按命乌指定：[A 完整解决公开数学问题；B 具有独立价值的新定理；C 条件性证明及部分问题的解决；D 新数学工具、方法及理论框架；E 可复现的计算成果；F 尚未完成证明的研究进展](RESULTS-BY-CLASS.md)。每项分类与证明核验、发表状态分别登记，关联同一原问题，避免重复计数。

| 解决程度 | 定义 |
|---|---|
| 完整 | 对明确列出的原问题或子问题给出完整答案；不自动推广到母问题 |
| 部分/精确特例 | 只解决指定参数、范围、模型或改进界；未解决一般情形 |
| 条件 | 证明依赖明确列出的未在本工作独立验证的深层输入或假设 |
| 工具/障碍 | 可迁移方法、反例、不可行性、归约、精确有限证书；不自动等于原问题解决 |
| 再发现/复核 | 已知或同期独立结果；清楚标注已有文献、时间线，不主张优先权 |
| 待核验 | 尚无足够信息作可靠成果级定性；不得以已证明成果宣传 |

验证状态另列：**独立 AI 核验**（有对应审计记录，非人类同行评审）；**作者/仓库证明**（完整或局部证明已公开，但索引未独立核实完整审计）；**待核验**。计算证书必须区分穷举证明与有限回归。发表状态另列：**公开预印本**、**公开仓库**、**待公开**（只记于内部登记，不提前披露）；预印本不等于同行评审。引用和同行反馈也不等于证明验证。

## 有明确外部问题来源的结果（按领域）

| ID · 主题 | 问题与实际结果 | 解决程度 / 边界 | 验证 / 公开状态 |
|---|---|---|---|
| GEO-001 · [凸 Ehrhart 系数周期](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/convex-ehrhart-periods/ALL-DIMENSIONS.md) | McAllister Remark 5.1：任意维数 N，指定最小系数周期 (p₀,…,pₙ₋₁,1) 可由满维凸有理多面体实现 | 完整；仅周期，不是任意指定系数值 | 仓库证明；三维基础有独立核验，本索引未逐项复核高维审计 |
| GEO-002 · [伪整多边形九点界](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/pseudo-integral-nine-point-bound/README.md) | Bohnert Remark 5.9：恰有一个内部格点的凸有理伪整多边形，边界格点数 1≤B≤9 | 完整（该精确范围）；各值实现此前已知 | 独立 AI 核验；公开仓库 |
| COM-001 · [最小度与 4-block](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/minimum-degree-four-block/README.md) | Devine 等 Problem 7.1 的 k=4：任意非空有限简单图最小度≥4 含 4-block；K₃,₃ 说明阈值尖锐 | 完整（k=4 子问题）；总体问题 k≥5 不在此结论内 | 独立 AI 核验；[arXiv:2612.39459](https://arxiv.org/abs/2612.39459) |
| COM-002 · [有限颜色构型的根理想](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/radical-configuration-annihilators/FINITE-ALPHABET.md) | Kari–Szabados 有限值构型猜想：任意维数、任意有限复数颜色，Laurent 湮灭理想为根理想，并有 torsion-flat 分解 | 完整（所述有限值版本）；不声称解决 Nivat 猜想 | 独立 AI 核验；公开仓库 |
| COM-003 · [整数卷积周期性](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/integer-convolution-periodicity/README.md) | Greenfeld–Tao Questions 1.11–1.12：周期整数右端的单未知量平移方程，存在有界整数解即有周期整数解，并可判定 | 完整（所述整数方程）；不包含指定值域、指示函数铺砌限制 | 原主题导读标明独立审计；公开仓库 |
| NT-001 · [Davenport 常数的九维 Fourier 问题](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/davenport-fourier-dimension-nine/README.md) | ν(9)=44 精确；得 D(C₃⊕C₂ʳ)=r+9，r=31,32,33 | 精确特例；不是一般维数的 Davenport 常数公式，D10/D11 不据此关闭 | 独立 AI 核验；公开仓库 |
| PRO-001 · [随机部分和的期望](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/lev-random-partial-sums/README.md) | Lev 的有限阿贝尔群随机部分和期望猜想：E N=(1−e⁻¹)n+Oε(n^ε) | 完整（期望问题）；更强同期独立工作先提交，见 [Brasoveanu arXiv:2612.33393](https://arxiv.org/abs/2612.33393)，不主张优先权 | 独立 AI 核验；[arXiv:2612.33544](https://arxiv.org/abs/2612.33544) |
| NT-002 · [PMB-001 整数迭代](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/pmb-001-integer-iteration/README.md) | 迭代始终有定义；借助已公开的整数 abc、Dirichlet L 函数 GRH、π 无理指数为 2 三项输入，推出统一最终上界 | 无条件定义性 + 条件推论；上游证明未独立核实 | 该演绎独立 AI 核验；公开仓库 |

## 持续推进的研究计划

### GAME-001 · 猜数字竞技场

- [全局当前界](https://github.com/Destopirow/open-math-notes/blob/6b3e9f1f67859d282c7bbef1f2b22e25a7c434e4/guess-number-arena-optimal-policy/CURRENT-BOUND.md)：原离线博弈的全局认证区间为 **[15,465,894, 21,318,993]/10! ≈ [4.26198578, 5.87494296]**。这是上下界，不是已经确定最优值。
- R99：[三根彩票结构及 14 票障碍](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/guess-number-arena-optimal-policy/r99-three-root-lottery-lattice/README.md)；仅针对所述 611–614 成本约束的物理策略，最优公平值界 [44/49,71/79]，14 票达 80/89 被排除。
- B17：[固定初始角色的无限制前沿](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/guess-number-arena-optimal-policy/codex63-window17-unrestricted-frontier/README.md)；86 名称、108 权重的固定四币后验，无错且目标无关彩票，E[S]≥106−δ 时，0≤δ≤63/37 的前沿 U=min(δ,(38+13δ)/89)，δ=1 对应 51/89；超出所证区间不声称可达。
- B19/B20：B19 精确延至 δ=150/73；[B20 有限菜单延伸与物理彩票](https://github.com/Destopirow/open-math-notes/blob/48b321cb1abc1368b4280b27f78b592b0f47406c/guess-number-arena-optimal-policy/codex63-window20-finite-menu-frontier/README.md)，δ=5/2 的物理下界 1489/1984，有限 86 列内五段精确；[B21](guess-number-arena-optimal-policy/codex63-window21-joint-price-upper/README.md) 全域条件上界降为1599/2116，尚未闭合。原游戏整体界未变。
- 两条线均为独立 AI 核验的公开结果；R/B 特定分支、固定四与原生全局值不可混为一谈。各轮是同一研究计划的检查点，不逐轮增加“已解决原问题”统计。

### GEO-003 · 凸几何测量与逆问题

[专题阅读地图](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/convex-geometry-reading-map/README.md) 以观测方式、定理、反例、证据导航。代表：[注册边界射线逆测量及尖锐稳定性](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/registered-boundary-ray-law/README.md)、[凸体支持片段与 Waring 秩](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/convex-support-packets-waring-rank/README.md)、[匿名透视轮廓](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/anonymous-pinhole-silhouettes/README.md)。各结果依赖具体测量模型、先验类及噪声口径，不汇总成无条件的任意凸体重建定理；严格区分精确可识别性、稳定性、有限样本以及反例。证据逐项目查阅。

### NT-003 · Davenport 后续研究

[九维主结果](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/davenport-fourier-dimension-nine/README.md) 与 [完整目录中的数论及 D9 子系列](RESULTS-INVENTORY.md)。已关闭的有限子情形、分类引理、排除证书及更高维未决问题分别保留，不能把几十份分类证明算作几十个独立原问题。

## 专题仓库

以下是已有公开专题的稳定入口，不重复计数；具体问题是否解决依照各仓库的定理、限制、审计与文献判断。

- 组合： [弱 Schur](https://github.com/Destopirow/weak-schur-delayed-fifth) · [几乎避免排列](https://github.com/Destopirow/almost-avoiding-permutations) · [有界间隔 132](https://github.com/Destopirow/bounded-gap-132-avoiders) · [可分排列网格二分](https://github.com/Destopirow/separable-mesh-dichotomy) · [图 Zeta 与森林](https://github.com/Destopirow/graphical-zeta-forests)
- 几何： [Sophie Taeuber–Arp 四片问题](https://github.com/Destopirow/sophie-taeuber-arp-four-pieces) · [Grünbaum genus two](https://github.com/Destopirow/grunbaum-genus-two-dot-products) · [五连六边形围栏（597 构造及单独最优性论证）](https://github.com/Destopirow/pentahex-fence-597)
- 数论： [Erdős 168 密度](https://github.com/Destopirow/erdos-168-infinite-density) · [条件性 Chowla–Milnor](https://github.com/Destopirow/conditional-chowla-milnor) · [Tate root/log shell 局部模型](https://github.com/Destopirow/tate-root-log-shells)（不等于 IUT/abc）
- 游戏与铺砌： [Cyclic Gordon game](https://github.com/Destopirow/cyclic-gordon-game) · [CRIM hook conjectures](https://github.com/Destopirow/crim-hook-conjectures)

## 维护规范

每个原问题/研究计划使用永久 ID；若两个条目同属一问题，列为子结果并关联同一主 ID。结果合并时重定向旧 ID，不删除历史。收录新结果必须记录：

- [ ] 原问题、作者、链接、精确版本；若为自行提出的问题则明确标注。
- [ ] 陈述、量词、前提、模型限定、精确界和反例；尚未完成的部分单列。
- [ ] 解决程度、验证状态、发表状态相互独立；不得只因有程序复跑或预印本就升级。
- [ ] 证明、计算证书、独立核验、可复现命令、版本/哈希；缺失者写“待核验”而非补造。
- [ ] 相关工作及优先权复查，区分出题人、既有结果、自己的贡献；注明 AI 辅助，AI 核验非人类同行评审。
- [ ] 条目内注明更新日期；证据更新则保留旧定位、修改范围与状态，避免重复计数。
- [ ] 公共成果发布时更新本文件及 [A–F 分类清单](RESULTS-BY-CLASS.md)，按领域刷新完整目录；严格区分内部候选与已公开结果。

本版精选清单为起点，不把 597 个目录全部当成已经逐项审阅的独立成果；后续逐条据证据补入或合并。目录级覆盖完整，成果级定性按证据渐进维护。
