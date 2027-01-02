# 按成果性质分类：A–F / Research outcomes by contribution

命乌（Destopirow）· 德谬蕾（Demiuleo）。2027-01-01 首版，依据已公开的证明、审计、计算证书和问题来源整理。  
[研究成果总览](RESULTS.md) · [按学科的全部 597 个顶层目录](RESULTS-INVENTORY.md) · [基准提交](https://github.com/Destopirow/open-math-notes/tree/83fd7c3867664db515c8d630785ce17fbece5a00)。

全仓盘点正式登记数量：A 51 条（含明确标注的独立再证及同阶结果），B 63 条，C 67 条，D 174 条，E 28 条，F 23 条。类别可以交叉，不可直接相加当作独立定理数。[全部来源逐项登记](RESULTS-SOURCE-CATALOG.md)、[六类全来源检索](RESULTS-SOURCE-BY-CLASS.md)和[研究线归并表](RESULTS-RESEARCH-FAMILIES.md)覆盖基准全部研究目录，候选证据不计入上述正式编号。

## 分类标准

| 类别 | 定义 | 入类条件 |
|---|---|---|
| **A** | 完整解决公开数学问题 | 可定位公开原题，证明覆盖其完整量词与条件；也可用严格反例彻底回答是/否问题。 |
| **B** | 具有独立价值的新定理 | 有明确陈述与证明，具有独立数学内容；不必源自外部公开问题。 |
| **C** | 条件性证明及部分问题的解决 | 假设依赖、原题的真子情形、单侧界、限定模型或局部闭合；须写清未解部分。 |
| **D** | 新数学工具、方法及理论框架 | 可独立复用的引理、算法、构造、表示、归约与分类框架；需说清适用域及用途。 |
| **E** | 可复现的计算成果 | 有确定实例、可读证书/程序、复现材料；区分完整有限枚举和辅助算例；不是自动等于一般证明。 |
| **F** | 尚未完成证明的研究进展 | 已有具体进展，但目标命题仍未得到足够证明；明确现有证据与剩余障碍。 |

主分类按**具体贡献**而非仓库目录决定。A/B/C 分别描述证明结果，D/E 可记录同一问题另有独立价值的工具或计算证书，F 是未闭合的目标。后面表中若有关联，列出主问题 ID；不将同一定理、证明附件、复算以及 F→C→A 的状态迁移重复累计为独立数学问题或新发现。已有/更早结果的再发现只作独立复核标记，不冒充新定理。

证据标识：**独审**＝独立 AI 审核（非人类同行评议）；**文档**＝公开证明或结论已定位，本轮未逐项检查完整审计；**证书**＝有公开可复现计算材料。新颖性以所列来源及文献比较为限，不等于全面优先权认证。2027-01-01 第二轮已完成 597 个顶层目录的来源扫读和 D 类扩编；第三轮重点回溯公开原题、具备独立价值的分类定理及精确证书；合并 Markov 同一原题的更新界、横截因子同一原题的 C₅ 特例，不重复计数。公开原题及审计归属按仓库原文登记，本轮不是独立复证或全面文献新颖性检查。

## A 类：完整解决公开数学问题

| ID / 结果 | 公开原题与答案 | 证据与限定 |
|---|---|---|
| GEO-001 · [任意维凸 Ehrhart 周期](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/convex-ehrhart-periods/ALL-DIMENSIONS.md) | McAllister 2021 Remark 5.1：任意 (p₀,…,pₙ₋₁,1) 都可成为满维凸有理多面体的最小系数周期 | 文档；三维基础已独审；只指定周期而非系数值 |
| GEO-002 · [伪整多边形的九点界](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/pseudo-integral-nine-point-bound/README.md) | Bohnert Remark 5.9：一个内部格点时，边界格点数 1≤B≤9 | 独审；各值实现为既有结果 |
| GEO-004 · [五点弱距离序的反例](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/five-point-weak-distance-order/README.md) | Lu–Zhang–Li Remark 2.15 的普遍正面猜测为假，平面五点给出反例，三维可实现 | 文档；含非零且允许重合标签的原模型 |
| COM-002 · [有限值构型湮灭理想根性](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/radical-configuration-annihilators/FINITE-ALPHABET.md) | Kari–Szabados 有限值猜想：任意有限复颜色、任意维数的 Laurent 湮灭理想为根理想 | 独审；另有 torsion-flat 分解，不等于 Nivat 猜想 |
| COM-003 · [整数卷积周期解与可判定性](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/integer-convolution-periodicity/README.md) | Greenfeld–Tao Questions 1.11、1.12：周期整数数据的单未知量平移方程，有界整数解可推出周期整数解，存在性可判定 | 独审记录由导读指明；不含指示函数等额外限制 |
| COM-004 · [选择性颜色反转反例](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/local-inversion-p4-counterexample/README.md) | Porte–Sandeep–Santra Problem 5 及 Kumar–Porte–Sandeep §5：选择性反转不必比全反转更短；P₄ 的精确长度分别 10、8 | 证书；反例完整回答该比较问题，其他问题未声称解决 |
| ALG-001 · [指数 Puiseux 单项式代数](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/exponential-puiseux-bf-atomicity/README.md) | Benelmekki–Boulayat–Tamoussit Q4.2：任意域上规定的指数本原元素有界分解；结合已知 MCD 性质证明 Gotti 原子性猜想 4.11 | 独审；不推广为一般 Puiseux 代数或整环有界分解 |
| COM-005 · [有理填充与图的 fineness](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/corner-flow-fineness/README.md) | Martínez–Pedroza Theorem 1.6 后第一个问题：在原有界周长及有限边入射设置下，逐点有限有理 ℓ₁ 填充足以推出 fineness | 独审；无周长界或正规 ℓₚ 范数 p>1 可失败；不涉及另一群问题 |
| QI-001 · [量子测试分组最优性反例](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/amr-partition-counterexample/README.md) | Arunachalam–Molina–Russo §5：五轮联合策略保两胜，但任何独立真分组失败 | 独审与 32 种测量结果复算；原秩一量子比特模型，另证五轮最小性 |
| ALG-002 · [任意拓扑可实现单个谱角](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/spectral-angle-phase-closure/README.md) | Michel–O’Donncha–Basu §6 的谱角问题，在允许边权取任意实值、包括零的模型中给出多项式分类 | 独审；精确非零权及多特征值分配不属于此答案 |
| PRO-001 · [有限阿贝尔群随机部分和期望](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/lev-random-partial-sums/README.md) | Lev 期望猜想：E N=(1−e⁻¹)n+Oε(n^ε) | 独审，[arXiv:2612.33544](https://arxiv.org/abs/2612.33544)；**独立再证**，[Brasoveanu 2612.33393](https://arxiv.org/abs/2612.33393) 更强且更早提交，不计作优先发现 |
| GEO-011 · [四维精确有理投影面积反例](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/d4-exact-rational-projection-area-counterexample/README.md) | Huang–Huh–Michałek–Wang–Wang arXiv:2505.08881v2 p.3 精确有理多面体猜想：给出 (3,2,1,1,2,3) 不可精确有理实现 | 独审；不否定实实现或共同正比例有理实现 |
| COM-006 · [三元 Hamming 图忠实单位距交叉数](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/ternary-hamming-unit-crossing-order/README.md) | Costa Silva Filho–Pegg Problem P1：严格忠实单位距离平面绘图交叉数 Θ(n² log n) | 独审；上界归原作者，保留严格绘图计数模型，非任意图的交叉数 |
| PRO-004 · [有限 Markov 链一次充分长平稳访问](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/discrete-markov-single-count-general-finite-upper/README.md) | Pemmasani arXiv:2611.14587v1 §5 的有限访问问题：任意不可约 n 状态链的精确访问计数律，在 N−1 > 80 n^7 时决定全部主子式（[后续多项式改进](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/discrete-markov-single-count-polynomial-visit-upper/README.md)） | 独审；只解决充分固定长度存在性，界未最优，非单次随机样本 |
| COM-007 · [近 231/321 避免的二次生成函数域](https://github.com/Destopirow/almost-avoiding-permutations/blob/main/README.md) | Brignall–Ekhad–Smith–Vatter Conjecture 11：任意固定删除额度下两类计数生成函数均属于 Q(x,√(1−4x)) | 独立数学核查；内禀组合注入 Problem 10 仍未解决 |
| COM-008 · [有界间隔 132 的谱块切换](https://github.com/Destopirow/bounded-gap-132-avoiders/blob/main/README.md) | Mayama–Akita Problem P3：m=2,3,4 为 U 主导，所有 m≥5 为 V 主导 | 两种独立精确有限证书结合无限参数证明；严格增长的先前结果不重领 |
| GAME-002 · [CRIM 的三个 hook 猜想](https://github.com/Destopirow/crim-hook-conjectures/blob/main/README.md) | Bašić–Gottlieb–Krnc §5.1 Conjectures 7–9：厚 hook meld、普通 hook stack 保败及 parity 自共轭胜态判定 | 独审；一般 boundary-word 判据归 Denyven，此处为三个推论，非全部 nimber |
| GEO-012 · [五连六边形围栏精确 597](https://github.com/Destopirow/pentahex-fence-597/blob/main/README.md) | Langlois-Rémillard 等 Optimal Polyomino Fences §8 列为开放的 pentahex 实例：最大单一空腔为 597 | 显式见证、解析上界与独立复算；22 种各一次，不覆盖另一 heptiamond 问题 |
| COM-009 · [十维以下全射影满秩铺砌](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/projective-tilings/README.md) | Krotov §3 所问十维以下的存在性：每个 q>2 的 F⁶ 有两个整线、满秩、无周期唯一和因子 | 公开证明；循环因子源自 Krotov，不声称 q=2 或最小维数 |

| QI-002 · [四阶 Hermitian Grothendieck 常数](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/centered-toroidal-core-four/README.md) | Eriksson AIRR v2 §8 Open Problem 1：均匀中心半径 √3/2，等价 Hermitian 常数 2/√3；极端矩阵恰为四面体 SIC 轨道 | 独审；原作者 AIRR v3 公开记载独立解析、符号验证并致谢；非人类同行评议，SIC 单点半径原作者已知 |
| COM-013 · [中心图的 AVD 全染色](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/central-graph-avd-total-coloring/README.md) | Panda–Verma–Keerti §5 / Banerjee Q1.6：任意中心图 ≤Δ+3 色；偶数阶 n≥4 精确 n 或 n+1 | 文档；最小度≥2 的早期子类和循环数组归前作 |
| COM-014 · [连通生成子图偏序非 Sperner](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/connected-spanning-nonsperner-q22/README.md) | Smith–Tomon Q22：46 点 73 边的二连通平面反例，有反链大于最大同边数层 | 独审、精确整数证书；未确定最小反例或精确宽度 |
| NT-007 · [循环群三点最短等差窗](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/cyclic-triple-windows/README.md) | Kadlec Open Problem 4.1：最小素因子 p 下 M(m)≤max(m/p,⌊2√(m/3)⌋)，除子界占优时达等；其余半素数有精确算术判据 | 独审；偶模数先前结果为输入，非简短闭式或 Lean 形式化 |
| PRO-005 · [归一化熵向量主序](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/entropy-vector-majorization/README.md) | MathOverflow 476966：任意概率向量经非负凹函数逐分量变换并归一化后被原向量主序支配，包含 Shannon 熵 | 文档记独审；显式双随机矩阵，不主张全面优先权 |
| PRO-006 · [图核连通性的锐时间窗](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/graphon-laplace-connectivity-window/README.md) | Gacitúa Fuentes–Kiwi–Pavez-Signé §5 第三问：在规定连通图核、低度尾 o(t) 下，当且仅当度分布 Laplace 变换在无穷远迅变时有相对宽度趋零的确定时间窗 | 独审；命中时间等式和 Poisson 机制为前作，未解另外两猜想 |
| ALG-005 · [几何顶点分解退化条件冗余](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/gvd-degenerate-condition-redundancy/README.md) | Cummings–Da Silva Q2.18：删除递归定义 condition (ii) 不扩大类，任意域成立 | 独审；保留其它递归假设，不主张任意 unmixed CM 理想 |
| GEO-014 · [特征二 Kantor 卵形等价](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/kantor-ovoid-characteristic-two-equivalence/README.md) | Bartoli–Durante–Grimaldi–Timpanella Open Problem 5.6：给定五参数图在特征二等距于零参数图，有限域恰 q≡2 mod 3 时为卵形 | 独审；经典 Kantor 构造及原参数族归前作 |
| GEO-015 · [特征三 Thas–Kantor 三次卵形](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/thas-kantor-ovoid-characteristic-three/README.md) | 同文 Open Problem 5.7：规定双曲二次曲面坐标中次数≤3 的多项式图卵形在 q=3^h≥9 属 Thas–Kantor 射影类 | 独审；q=3 归 Patterson，不分类任意卵形 |
| COM-015 · [给定奇异邻接因子的 NP 完全性](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/specified-singular-adjacency-factor/README.md) | Bose 等 Open Problem 8：给定奇异简单图邻接矩阵 B，判定 A_G=BC 的另一简单图邻接矩阵 C 存在性为 NP-complete | 独审；B 随实例变化；不覆盖无指定因子或连通目标 |
| COM-016 · [无平衡双星分裂图的 DOM 有界性](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/split-double-star-domatic/README.md) | Chuet 等 §8.3 Problem 3：固定 r 的无诱导 S_{r,r} 分裂图 DOM-bounded；r≥2 时 dom≥max(1,⌊(δ+1)/r⌋) | 文档；r=1 已知，不推广任意图 |
| GEO-016 · [实心正方形 magnitude 小尺度反例](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/square-magnitude-first-variation/README.md) | Meckes 初始斜率猜想与 Finch §7 Q8 相应平面等式：边长 2 的实心欧氏正方形斜率严格小于 2 | 独审；未求精确斜率或空心边界 magnitude |
| PRO-007 · [Skip-free 随机游走反例](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/skip-free-return-and-banded-trace-counterexamples/README.md) | Lin Problem 4：严格满足 p_j<1/8 (j≤7) 的有理四跳例子仍 p_8>1/8，否定全称不等式 | 独审；不是最小 k 结论；给出推广机制 |
| QI-003 · [三星量子图 Dirichlet 分割平台](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/quantum-graph-finite-zeta/DIRICHLET-STAR-PLATEAU.md) | Kennedy–Kurasov–Léna–Mugnolo Conjecture 6.6(1)(2)：臂长 1,1,3/4 的三星分割能量在 p≥p*≈1.3961 恒定，反驳两部分 | 独审；单一反例，不推广一般最优分割分类 |
| QI-004 · [任意规定特征基中的全支持频繁本征函数](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/quantum-graph-finite-zeta/FULL-SUPPORT-RECURRENT-CLUSTERS.md) | Hofmann–Kennedy–Mugnolo–Plümer Conjecture 4.3：每个正交特征基都有无限全边支持子列，且在充分高频有有界间隔与正顶点振幅下界 | 独审；不要求或推出简单特征值，树情形已有前作 |
| QI-005 · [量子图最短边不可由谱确定](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/quantum-graph-finite-zeta/SIMPLE-SHORTEST-EDGE.md) | Kurasov Problem 36：同一无自环、无平行边简单组合图，两种标准 Kirchhoff 度量完全同谱而最短边为 1 与 2 | 文档；即便给组合图和圈周长也不够，不称全部同谱图分类 |
| COM-017 · [任意固定图 F 的渐近横截因子阈值](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/transversal-factor-templates/README.md) | McGuigan Q7.2：将任意有限 F 渐近 F-factor traversal 阈值化为有限显式代数优化；另有 C₅ 精确极限 1/2 | 文档；[C₅ 独审特例](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/transversal-c5-factors/README.md) 归同原问题，不双计；不声称通用闭式或有限 r 精确阈值 |
| GEO-017 · [非全等多三角形分割亚线性缺陷](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/taeuber-arp-sublinear-defect/README.md) | Roldán Q10.3：n≥4096³ 的构造给缺陷≤238n^(5/6)，故 o(n) | 独审；同阶结论 He 更早，登记显式常数与独立构造，不计首解优先权 |
| COM-024 · [插入覆盖序列的确定性寻址](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/addressable-insertion-covering-sequences/README.md) | Pham–Ta–Vu §6：固定 q,R，最优长度阶 qⁿ/nᴿ 的循环字有多项式描述、确定性多项式位时间定位目标和读取任意窗口 | 独审；领先常数仍开，非打印整条指数长字 |
| QI-008 · [完美秩一量子对冲的最大纠缠规范形](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/amr-pure-rank-one-normal-form/README.md) | AMR §5 确定性模型：纯态准备、秩一成功测量可替成最大纠缠准备而保留上闭胜事件；支持匹配时仅需广义特征值两个端点 | 独审；可改变测量，非固定测量或非完美概率 |
| PRO-009 · [均衡着色随机游走的精确可达域](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/balanced-transit-polytope/README.md) | Williams §3 长步问题：固定度与步长，可达红蓝留存概率恰为有效有理多边形的有理点；连通宿主给出内部及原点 | 独审；普通随机游走，非简单路径；附四步三度精确证书 |
| PRO-010 · [Occil 双指数 Bernoulli factory](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/bernoulli-factory-double-exponential/README.md) | PD：对 p∈[0,1]、m≥0、0<k<e 有理，精确模拟 exp(−[exp(m+p)−k(m+p)])，期望少于8次偏币及1000公平位 | 独审；允许公平辅助位，不声称无辅助或最坏时间 |
| ALG-007 · [Gaussian 主子式不等式锥非半代数](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/gaussian-minor-cone-real-nonsemialgebraic/README.md) | Boege–Bouthat Theorem D 后系数域问题：n≥4 实正定矩阵对数主子式有效线性不等式锥，即使用任意实系数多项式也非半代数 | 独审；有理系数情形归前作，非离散熵锥 |
| QI-009 · [XS 稳定子态全切割反例](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/xs-entanglement-21/README.md) | Ni–Buerschaper–Van den Nest 式119后问题：21量子位 XS 态不存在一个 Pauli 态匹配全部二分 Schmidt 秩 | 独审；外层四能级态及 Fano 障碍归 Song–Cao，不宣称最小量子位 |
| PRO-011 · [森林 hard-core 谱隙的精确门槛](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/tree-hardcore-threshold/README.md) | Chen–Yang–Yin–Zhang 谱隙阈值：λ*=(1/√5)/(1−1/√5)^6，低于时一致谱独立及 Θ(1/n)，达到或超过时均失效 | 独审；单点 heat-bath，非总变差混合或一般图 |
| NT-008 · [一维非负多格共同铺砌的线性阻碍](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/multi-lattice-tilings/QUESTION-6.md) | Kolountzakis–Papageorgiou Q6 否定：N 个不同周期的非负共同铺砌函数支撑直径 ≥ N min aⱼ/2 | 文档；既有 Logan 零点定理作为输入，非支撑测度或 Q3 |
| NT-009 · [有限域首一多项式 primitive-set 不等式](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/primitive-polynomials-over-finite-fields/README.md) | Gómez-Colunga–Kavaler–McNew–Zhu Conj.7.2：所有首一不可约多项式唯一最大化 Erdős 和；对任意指定不可约因子子集亦成立 | 公开自含证明；不主张优先发现，既有相关工作/未公开证明报告注明 |
| COM-033 · [平面图覆盖时间三个常数的反例](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/planar-cover-time-degree-counterexamples/README.md) | Dembo–Peres–Rosen–Zeitouni §9(3)：最大度3、4、6各有反例，极限分别 5√5/(9π)、9√3/(16π)、2/(3π) | 独审；不否定正的普适下界或指定规则格点 |
| GEO-033 · [三点多重集的精确投影门槛](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/three-point-projection-threshold/README.md) | 实 k 维 2k 个泛型方向识别全部三点多集（含重数） | 独审；2k−1 下界及 k≤4 先例归 Lester–Sørensen；非稳定性 |
| ALG-018 · [多变量 Schwartz–Zippel 任意 λ-可约判定](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/multivariate-schwartz-zippel-full-reducibility/README.md) | Doğan–Ergür–Mundo–Tsigaridas 识别问题：代数闭域块维 r_i、次数界 d_i，存在正维代数集合直积 iff 存在各 d_i^r_i+1 个点的有限直积 | 独审；有限符号判定，非多项式时间或有限域 |
| COM-050 · [零因子图独立多项式严格根环](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/zero-divisor-graph-annulus-and-maxima/README.md) | Rather Remark 3.6：p<q 素数、h≥3，模 p^h q 图除 −1 外所有根满足 1/2<模(1+x)<2 | 独审；h=2及−1重数归前作，对数凹另问未解 |
| NT-015 · [八维二元 Fourier 稀疏度](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/davenport-fourier-dimension-eight-exact-thirty/README.md) | ν(8)=30，排除27项完成，结合[24项障碍](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/davenport-binary-eight-bent-obstruction/README.md)得到相应 Davenport r=12..20 精确值 | 独审及有限证书；30项构造属 Liu；不同于 NT-001 九维，早期 ν(9) 界已由后者取代 |

## B 类：具有独立价值的新定理

以下是有明确命题与适用域的公开研究成果；新意以原证明中的文献对照为限。

| ID / 结果 | 主要定理 | 证据及边界 |
|---|---|---|
| NT-001 · [九维二元 Fourier 稀疏度](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/davenport-fourier-dimension-nine/README.md) | ν(9)=44；D(C₃⊕C₂ʳ)=r+9（r=31,32,33） | 独审、精确枚举；不推广至所有 r |
| GEO-005 · [注册边界射线逆测量](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/registered-boundary-ray-law/README.md) | 粗糙/C¹/多面体类有不同精确识别门槛；q≥0 的完整分布 TV→Hausdorff 映射有尖锐幂指数 | 独审；不是有限角采样、负权 TV 定理 |
| GEO-006 · [盲射线—法向联测](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/blind-paired-ray-normal-calibration/README.md) | d≥3 时，联合框架与形状可识别当且仅当实对称线性核维度为 1；正曲率类开稠密 | 文档；有限一阶数据只认证度量，不直接恢复完整形状 |
| GEO-007 · [最小表面积整数盒的重数](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/integer-box-optimum-multiplicity/README.md) | 每个固定 k≥3 有无穷多个体积，其最优盒恰有 2^⌊k/3⌋ 个（忽略边排列） | 独审；不限定平方自由体积，也不声称最大重数 |
| GEO-008 · [凸体混合亮度尖锐稳定率](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/convex-geometry-reading-map/README.md) | 三维固定 C² 近球先验下的两条完整镜像探针曲线，在对应角向范数下达到锐 4/7 稳定率；含非轴对称形状 | 文档；已知/未知宽度协议分列；不推广至有限方向或点态噪声 |
| PRO-002 · [Gaussian 配对能量的有限球壳极小化](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/gaussian-pair-energy-shells/README.md) | 固定二阶矩的唯一极小分布由有限球壳组成，无需预设有界支撑；一维第一壳转变阈值精确 | 独审；高维一般锐转变仍开放 |
| PRO-003 · [局部 Malliavin 下界反例](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/malliavin-terminal-covariance-counterexample/README.md) | 平滑有界漂移、单位扩散的标量方程有全部有限负矩，但局部协方差本质下确界为零 | 独审；只反驳 Banek v1 定理的必要性方向，不是充分性失效 |
| GEO-009 · [带容差的局部序数简单形解码](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/robust-local-ordinal-simplex-coloring/README.md) | 明确正归一化容差下，所述局部平方距离比较可解当且仅当图可合法着色，并可舍入恢复着色 | 文档；一般精确 NP-hard 性已有来源，创新只在给出的稳健模板 |
| ALG-004 · [Tate 根域与局部对数壳边界](https://github.com/Destopirow/tate-root-log-shells/blob/main/README.md) | 显式局部域中保持全根域及每个预选 theta 的 Galois 自同构同时达到 251 标签及公共单位根最小赋值；≥218 个单位可选 | 文档、有限算术校验；非 IUT 原比较的可容许性结论，不证明/反驳 abc |
| COM-010 · [可分排列 mesh 代数/非 D-finite 二分](https://github.com/Destopirow/separable-mesh-dichotomy/blob/main/README.md) | 512 掩码有 396 代数、116 非 D-finite 的精确判据与每尺度最大值 | 独审；S105 已知，不声称剩余 11 帧简单标量闭式 |
| GAME-003 · [Gordon 循环博弈终局谱](https://github.com/Destopirow/cyclic-gordon-game/blob/main/README.md) | 偶 N 的终局长度 N/2 至 N−1；奇 N≥9 为 (N−1)/2 至 N−2，其余小 N 例外；固定剩余尺寸的抽象终局计数另有公式 | 文档；不是最优胜者或素数阶 Isbell 猜想 |

| QI-006 · [绝对 PPT 直接矩阵阶数](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/absolute-ppt-minimum-direct-pencil/README.md) | 两 qutrit 的直接谱判定尖锐矩阵阶数分别 45,360、14、6，对应无序、强制排序及先验排序 | 独审；下界不涉及辅助变量 SDP 提升 |
| QI-007 · [量子图有限 ζ 数据确定谱](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/quantum-graph-finite-zeta/README.md) | 边数≤E 的紧连通标准量子图，前 ⌈(E+2)3^E/2⌉ 个整数 ζ 值确定 Laplace 谱及重数，树/等边类有改进 | 文档；此前定性有限性归 Jorgenson 等，不保证稳定恢复或拓扑识别 |
| COM-018 · [弱无和集的奇偶渐近常数](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/weak-sum-free-parity/README.md) | W(2n+δ)=Cδ·2^n+O(2^(N/2−N/1000))，给指数收敛常数级数与 C₁>C₀+2 | 文档；计所有弱无和子集，非极大集或五色问题 |
| COM-019 · [块图 property (P) 分类](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/block-graph-property-p/README.md) | 块图有逆矩阵对角为零的规定支持对称可逆证据 iff 顶点可分解成边与三角形，线性算法和可扰动见证 | 独审；原因子判据为已知；Raickwade 猜想仅块图子类，另见 C |
| COM-020 · [分裂图 property (P) 分类](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/split-graph-property-p/README.md) | 反复删除叶及邻点后余图空或无孤点 iff 有规定支持的逆零对角见证；适格分裂种子加边保 (P) | 独审；加边结论不覆盖一般种子 |
| COM-025 · [变秩 Turán 系统的可寻址构造](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/addressable-growing-rank-turan/README.md) | 3≤r<n 时确定性描述比既有存在系数至多大 e^(1/n)，计数、rank/unrank 与覆盖寻址关于 n 的值为统一多项式 | 独审；非二进制输入长度多项式，既有模板归前作 |
| ALG-008 · [互易张量转移的最近极点前因子](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/adjoint-reversal-zeta-polar-prefactor/README.md) | 反向边矩阵互为转置、最大范数边顶奇异值简单时，偶阶对称幂最近极点前因子由奇异方向匹配图控制并指数收敛 | 独审；两正三态同容量异前因子，非任意矩阵元或奇阶 |
| COM-026 · [交替色 Hamilton 路径窗口和识别](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/alternating-colour-path-sum-tomography/README.md) | 平衡双色 k 个名称，ℓ=k−m+1 时，所有交替路窗口和精确识别 iff ℓ 奇且 ℓ=1 或 ℓ 不整除 k | 独审；p>2 一般分类开放 |
| GEO-019 · [各向异性 Brownian 单球壳二阶矩反演](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/anisotropic-brownian-single-shell-exit-tensor/README.md) | 固定已知单位球、无漂移常 SPD：首退出时一阶均值只见 trace，二阶矩单壳可恢复整个张量 | 独审；注册起点与固定球，非随机时钟 |
| PRO-012 · [匿名 Grassmann 行列式谱反演](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/anonymous-grassmann-determinant-spectral-inverse/README.md) | Haar Grassmann 压缩行列式的分布奇点用于恢复 SPD 谱：一般对数谱属显式泛型集合（n=2k 有对偶倒数歧义），n=4,k=2 去除泛型假设 | 独审；见原文重根与观测假设，无优先权保证 |
| COM-027 · [四通道二值层析最小歧义](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/binary-carry-tomography/README.md) | 有限阿贝尔群阶 N、最小素因子 h，四个非零中心脊分量的差支撑最少 N³(1−h⁻²)/3，极值由单个 h 阶商的平衡进位刻画 | 独审；已指定数字代表的素数情形归 Alon，不允许省掉通道 |
| ALG-009 · [二元惯性覆盖 Kodaira 门槛](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/binary-inertia-kodaira-threshold/README.md) | 初始一般型分支数 M=2d+3，交平坦权及权一平坦张成确定 Kodaira 维数 | 独审；分支图固定时可因惯性标签置换而不同 |
| PRO-013 · [固定多重碰撞概率的生日极值](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/birthday-fixed-multicollision/README.md) | k≥3，抽 n 次至少 k 重碰撞概率最小为 Bin(n,q^(1/k)) 尾；极值为一原子与无原子余量 | 公开证明；纯离散时相同下确界，通常不可达；不是首个二重碰撞结果 |
| GEO-020 · [三偏置盲单调支持校准](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/blind-support-calibration-offset-overlap/README.md) | 已知偏移 0<a<b、a/b 无理，支撑值域宽 ≥b 则精确确定至常数；低于有别名，解析校准任意正宽可行 | 独审；Fine–Wilf 机制归前作，无噪声或离散方向保证 |
| PRO-014 · [Boolean 圆盘随机模型的半径运输锐率](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/boolean-disk-void-radius-stability/README.md) | 固定正半径和强度区间，两点空洞概率稳定地给强度误差 O(δ) 及半径 W₁ 误差 Θ(δ^(2/5)) | 独审；精确总体概率，非有限样本估计或一般颗粒 |
| GEO-021 · [均匀正曲率中心对称亮度锐估计](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/brightness-uniform-nonperturbative-symmetric-sharp-two-thirds/README.md) | 固定 C^{2,1} 上界及正曲率下界，无需近球，Hausdorff ≤ C 亮度 L² 误差^(2/3)，指数锐 | 独审；中心对称注册模型，先前一般稳定性归 Campi 等 |
| GEO-022 · [平移并的中心对称悬挂构造](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/centrally-symmetric-translate-suspension/README.md) | 固定凸体、有限平移族的悬挂可由高一维固定中心对称体的平移并实现至同伦 | 文档；附加平移数固定，非任意空间嵌入 |
| GEO-023 · [手征随机点云联合锚的维数门槛](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/chiral-dependent-point-cloud-anchors/README.md) | d−1 个联合锚可完全混淆，d 个锚名单的恢复有匹配上界 | 独审；以正文的真实随机有限点云和远锚模型为限 |
| ALG-010 · [交换正对角多 Gram 的有理 SDP 普适性](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/commuting-diagonal-multi-gram-sdp-universality/README.md) | 多个共同向量的二次 Gram 约束即使各度量正对角且交换，也能编码任意有界有理 SDP 可行性 | 独审；非单一 Gram 问题 |
| PRO-015 · [复 bispectrum 切片的紧支撑概率识别](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/compact-probability-bispectrum-slice-inverse/README.md) | 一维单个已注册非零复 bispectrum 切片且方向支撑宽×|t|<2π 可恢复至平移；d 维 d 个独立标记 | 文档及原审计；严格宽度条件，完整复值非功率谱 |
| PRO-016 · [交叉距离表共同偏移的最小维数](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/cross-distance-dimension/README.md) | 双中心秩 r 时最小 Euclidean 维数为 r、r+1 或 r+2，用正定可行测试判定 | 文档；有限标记点集、平方交叉距离及单一公共偏移 |
| ALG-011 · [循环信号相位拼接](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/cyclic-phase-gluing/README.md) | 各通道轨道、选定对和轨道与互相关在各素数幂活动图连通时决定联合轨道 | 独审；允许稀疏频谱/抵消，非无互相关信息 |
| PRO-017 · [有效电阻补全的精确噪声半径](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/exact-resistance-noise-radius/README.md) | 连通标号简单图在任意已知候选缺边列表，误差严格小于 1/[n(n−2)] 可识别，等号即有二图混淆 | 独审；有限 n 最优来自独立审计，非最优阈值高效解码 |
| PRO-018 · [三维 Gaussian 二次型对至多双纤维](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/gaussian-quadratic-pair-3d-fiber/README.md) | 两实对称 3×3 二次型完整联合律至多两个同时正交等价类，A 重谱唯一，附加 tr(A²B²) 总能分离 | 独审；光滑三次表示计数归前作 |
| COM-028 · [加权生成树度律非同构别名](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/weighted-spanning-tree-all-n-nonisomorphic-aliases/README.md) | 每 n≥4 均有全正整数权完整图相同标记度律而不经置换或统一比例同构；n=3 唯一至比例 | 独审；非全部纤维分类 |
| GEO-024 · [等距完整经线轮廓的尖锐噪声相变](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/analytic-silhouette-meridian-exact-noise-transition/README.md) | 固定经线布局、解析管先验和 Hausdorff 噪声给条件 minimax 相变 | 独审；非任意视角或适应性策略 |
| NT-012 · [秩四指数六 Davenport 常数](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/davenport-rank-four-exponent-six/README.md) | D(C₂^(4−h)⊕C₆^h)=4h+5，h=1,2,3,4 | 独立精确复算；h=1经典，非更高秩 |
| NT-013 · [秩四 Davenport 三进下降](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/davenport-ternary-descent/README.md) | 0≤a≤b≤c，D(C₂⊕C_(2·3^a)⊕C_(2·3^b)⊕C_(2·3^c))=2(3^a+3^b+3^c)−1 | 计算辅助；有限输入不随指数增长，既有覆盖转移归前作 |
| PRO-020 · [对数度谱的点故障临界窗](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/degree-profile-site-fault-window/README.md) | 固定度谱均匀简单图独立删点后连通概率近 exp(−θ)，θ=(1−q)Σq^deg；典型固定图同样成立 | 指定度矩与最大度条件，幂律 γ>5 子类；非任意图 |
| PRO-021 · [密图一次性换位洗牌的奇偶余类混合](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/dense-edge-once-transposition-shuffle/README.md) | 任三点共同邻居≥ηn，随机执行各边换位一次，偏离奇偶余类均匀律至多 exp(−c√n) | 独审；非锐率或任意固定块序列 |
| COM-035 · [无限无四共圆集合的确定性前缀](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/extensible-circle-deterministic-prefix/README.md) | 统一算法数值 n 多项式时间列出同一无限集合在 [n]² 的限制、密度≥cn | 独审；存在性及密度归 Ghosal–Goenka；常数输入未数值化 |
| ALG-012 · [PSD 相位松弛首阶锐隙](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/first-psd-phase-gaps/README.md) | 实、复、四元数首次不精确阶数 3、4、6；最坏比 8/9、(2+√3)/4、(11+2√10)/18 | 独审；实情形经典；不是一般 Grothendieck 最优常数 |
| PRO-022 · [低秩 Gaussian 混合的分组识别门槛](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/gaussian-mixing-affine-carrier/README.md) | 任意均值和秩≤r协方差混合需且足 r+1 条件 iid 观测，固定已知均值 r | 独审；总体分布，不是有限样本估计 |
| ALG-013 · [图群类计数首项系数复杂性](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/graph-class-counting-fixed-excess-leading-hardness/README.md) | 给定分裂划分与完美匹配的连通 split graph，Rossmann 类计数多项式次数 m+1；首项系数 #P 完全 | 独审；固定超额1，非固定次数或全多项式 |
| ALG-014 · [图群类大小双轴 jet 盲性](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/graph-group-zeta-two-axis-jets/README.md) | 任 j≥1 有 n≤12j+9 的非同构 subcubic 树，实际规范化 C 差被 (X−1)^(j+1)(Y−1)^(j+1) 整除而全 C 不同 | 独审；实际 F 的第二轴为 Y=X，非 Y=1 |
| PRO-023 · [graphon 宿主条件连通方差](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/graphon-quenched-connectivity-variance/README.md) | 临界 nL(C)→θ 时方差 exp(−2θ)[exp(nL(2C))−1]+o(1)；rapid variation 恰是自平均条件 | 独审；固定连通 graphon、低度尾 o(t)；同一宿主两个独立边序 |
| GEO-034 · [临界 Jordan 曲线全边界密度谱](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/green-boundary-density-spectrum/README.md) | 存在 1/2-Hölder Jordan 环，其所有细化有序简单内接多边形内部指标弱星极限恰为 1Ω+θ1Γ，θ 任意可测0至1 | 独审；特定正面积边界曲线，不是任意 Jordan 环 |
| PRO-024 · [硬核树广播重构精确门槛](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/hardcore-tree-reconstruction/README.md) | 2≤d≤5 的平稳 hard-core broadcast，恰 dp²>1 可重构，等号不可 | 独审；与谱隙、Gibbs 唯一性不同，d≥6未解 |
| PRO-025 · [Linial–Meshulam 临界窗的对抗删面韧性](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/homological-hitting-adversarial-resilience/README.md) | 固定 d≥2、完备低骨架，局部删面预算≤⌊log n/1600⌋，有理上同调消失恰无孤立面 | 独审；无删除定理是前作，非整数同调或一般复形 |
| PRO-026 · [同调命中时间独立擦除极限](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/homological-hitting-erasure/README.md) | 命中时独立擦除概率 q，若 q log binom(n,d)→c，仍消失概率→e^(−c)，另有耦合延迟律 | 独审；固定 d、指定系数，非对抗删面 |
| ALG-015 · [整数矩阵跨阶对称幂 zeta 有理性](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/integer-matrix-cross-order-zeta/README.md) | F(s,t) 为各对称幂 log-derivative 和；联合谱半径≤1 iff 有理，>1 时无非零线性 t 微分方程 | 文档；不是单个无限行列式 |
| COM-036 · [单四染色特化恢复膨胀带权树](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/inflated-four-color-load-decoding/README.md) | 不同正整数权、足够大共同叶膨胀，单次 t=1 四色幂和特化恢复核与权 | 独审；不包括任意重复权/单倍膨胀 |
| COM-037 · [异模差分码与四状态硬度](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/layered-difference-codes/README.md) | 循环相位精确 Hamming 距离为活跃精度层最小割；二位状态加 XOR 边的距离判定 NP 完全 | 文档；仅共同相位商，非任意群 |
| COM-038 · [极大弱无和集的指数计数](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/maximal-weak-sum-free/README.md) | M_w(N)=3^(N/6+o(N))，典型低区锚及高区三角形结构 | 文档；不主张精确模六系数或最大基数 |
| COM-039 · [无积集平方根边界计数](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/product-free-square-boundary/README.md) | 重复因子规则 Θ(2^(N−⌊√N⌋))，归一化子序列存在无穷多个极限 | 文档；区别全异因子和仅异对规则 |
| PRO-027 · [非阿贝尔随机前缀乘积占据](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/nonabelian-random-prefix-products/README.md) | 任意有限群阶 n，期望不同前缀积数 (1−e⁻¹)n+O(n^ε)，另有终态混合与条件占据 | 独审；终态交换子余类支持属前作 |
| COM-040 · [八色限制的四列表总染色 NP 完全](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/prescribed-total-list-coloring-eight-color-hardness/README.md) | 指定 cubic bipartite R₃(B) 的单个4-list实例二套互斥 palette，八颜色仍 NP 完全 | 文档；普通总色数4、普适列表总色数5归前作 |
| PHY-002 · [完全图量子 interchange 的有限尺寸共存窗](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/quantum-interchange-critical-window/README.md) | 固定 d≥3，热力学转变点下移 (d−1)log(n)/(κn)，窗口 1/n，临界点有序井占优 | 独审；静态完全图交换 Hamiltonian，非局域格点或动力学 |
| PHY-003 · [排斥 delta 度量图长度最优化](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/repulsive-delta-graph-length-optimization/README.md) | 遍历收缩 H 解 Lk_H=Σd_v arctan(α_v/(k_Hd_v))，谱底上确界为 max k_H²；正长度最优存在当且仅当 G 取最大 | 文档；正 α，无磁场或势，枚举可能指数 |
| COM-034 · [零迫多项式单峰性的精确补图度门槛](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/zero-forcing-complement-degree/README.md) | n≥75 每阶构造最大补图度4反例，配合 Kishore 度≤3定理确立门槛 | 独审；不声称最小阶 |
| ALG-019 · [Golden–Thompson 双交换子锐常数](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/golden-thompson-sharp-double-commutator/README.md) | 归一化误差上界系数1/24，对有限 Jacobi 链构造达普适最优 | 独审；此前维数无关误差阶归前作，非固定维 |
| ALG-020 · [图群首项系数的锐最大度阈值](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/subcubic-leading-coefficient-ising-threshold/README.md) | 连通简单图 Δ≤3 真次数已知的首项系数 #P-hard、#P扩展且 AP等价#SAT；Δ≤2 即使次数未知也在 FP | 独审；[Δ≤4](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/sparse-graph-class-leading-number-complexity/README.md)是早期较弱结果；不宣称#P≠FP |

## C 类：条件性证明及部分问题的解决

| ID / 结果 | 已证部分 | 尚未解决 / 依赖 |
|---|---|---|
| COM-001 · [4-block 的最小度阈值](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/minimum-degree-four-block/README.md) | Devine 等 Problem 7.1 的 k=4 精确阈值 4，K₃,₃ 给出锐性；独审，[arXiv:2612.39459](https://arxiv.org/abs/2612.39459) | 整个原题的一般 k≥5 不由此解决；因此归 C |
| NT-002 · [PMB-001 整数迭代](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/pmb-001-integer-iteration/README.md) | 迭代无条件有定义；由三项上游结果演绎统一最终有界，推导独审 | 使用整数 abc、Dirichlet L 函数 GRH、π 的无理指数 2；未独立核实上游证明 |
| NT-004 · [根格完美码的密度零](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/root-lattice-anticodes/PRIMARY-DENSITY.md) | 不限制中心集线性或周期，允许 Aₙ 半径一完美码的秩集合自然密度零 | Kovačević 猜想的部分结果，非完整素数幂猜想 |
| GEO-010 · [第五 Busemann–Petty 的四维旋转体版本](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/busemann-petty-fifth-four-dimensional-rotational/README.md) | 原点对称、严格凸 C² 四维旋转体，在指定乘积恒定条件下为椭球，不需近球 | 非旋转体、其他一般维数未据此解决 |
| ALG-003 · [谱角的精确非零支持版本](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/spectral-angle-phase-closure/README.md) | 指定特征向量支持可多项式判定；未指定支持有完整枚举 | 整个精确非零模型未证多项式复杂性，与 ALG-002 区分 |
| NT-003 · [D10 五耦合割排除](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/davenport-fourier-dimension-nine/README.md) | 51 项的 12/39 和 39/12 符号配置被排除 | 其他符号配置仍待处理，D10/D11 全局数值界不变 |
| GAME-001a · [R89 精确门槛](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/guess-number-arena-optimal-policy/r89-gate-normal-form/README.md) | 指定 375 名称物理诊断模型完美阈值 813 | 原生签名分数与全局策略最优值未改变；此处“条件”指局部模型，不是假设未经证明的命题 |
| GAME-001b · [R95 公平性阶梯](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/guess-number-arena-optimal-policy/r95-complete-low-cap-staircase/README.md) | 个体成本 cap 585–610 的最优共同成功概率九段全部精确 | 更广泛成本/原始全局目标另论 |
| GAME-001c · [B17 无错彩票前沿](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/guess-number-arena-optimal-policy/codex63-window17-unrestricted-frontier/README.md) | 固定 86 名称四币后验，精确 U=min(δ,(38+13δ)/89)，0≤δ≤63/37 | B19 延至 δ=150/73；[B20](https://github.com/Destopirow/open-math-notes/blob/48b321cb1abc1368b4280b27f78b592b0f47406c/guess-number-arena-optimal-policy/codex63-window20-finite-menu-frontier/README.md)：δ=5/2 的物理下界 1489/1984，有限菜单内五段精确；[B21](guess-number-arena-optimal-policy/codex63-window21-joint-price-upper/README.md) 全域条件上界降为1599/2116；原博弈全局最优值未知 |
| NT-005 · [Chowla–Milnor 条件性结果](https://github.com/Destopirow/conditional-chowla-milnor) | 指定假设下得到推论 | 按专题库明确假设，不当作无条件解决 |
| NT-006 · [Erdős 168 的无限密度与刚性](https://github.com/Destopirow/erdos-168-infinite-density/blob/main/README.md) | 自然/下自然/上对数密度最优为 3/4，上自然最优 ρ 可与对数 3/4 同时达到；刚性与二尺度损失 | 独审；上自然最优本身先前已知；Erdős 168 主问题 ρ 无理性未证 |
| COM-011 · [弱 Schur 第五色](https://github.com/Destopirow/weak-schur-delayed-fifth/blob/main/README.md) | 207≤WS(5)≤641；首 62 点至多四色限定下最大196；208 特定结构排除 | 全局精确值仍未知 |
| GEO-013 · [Sophie Taeuber–Arp 四片最小缺陷](https://github.com/Destopirow/sophie-taeuber-arp-four-pieces/blob/main/README.md) | 缺陷一不可能，缺陷二 iff n=2m 且 x²−10m²=1；有一般下界 | 构造家族来源原论文/Claude Fable 5.2，新增必要性；其他边长最小差未全分类 |
| COM-012 · [双环面 Grünbaum dot-product](https://github.com/Destopirow/grunbaum-genus-two-dot-products/blob/main/README.md) | 排除平面中心双连接及双环面非交替分支，给环面局部边界颜色限制 | 交替双环面分支未决，不能称完整猜想解决 |

| PRO-008 · [椭圆 Student 先验后验尾](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/elliptic-student-posterior-tails/README.md) | Karakuş–Eyüpoğlu Conj.7.3 的多元 Student 先验情形：尾指数 ν+d−dim span K、正常数及联合 TV 收敛 | 其它先验不自动覆盖；独审，无可行射线超多项式衰减 |
| COM-021 · [连通不可分三点集的尖锐阈值](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/connected-three-block-threshold/README.md) | Devine Problem 7.2 在 k=3 的边数界 ⌊(3n−4)/2⌋、最小度及平均度阈值 3 | 独审；k≥4 未解决，已知构造归 Devine |
| ALG-006 · [三股辫结 HZ 分类](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/three-braid-hz-classification/README.md) | Petrou–Hikami Conj.4.1 在三股辫结完整反向：因式分解 iff 给定 HOMFLY–PT/Kauffman 恒等式 iff 特定满扭族 | 独审；不覆盖四股以上或链环 |
| GEO-018 · [耗散外面积台球三周期](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/dissipative-outer-area-billiards-period-three/README.md) | Baracco 等 Conj.7.7 在圆/椭圆三周期：正有限可测参数下固定点集零面积，C² 下 Hausdorff 维数≤1 且锐 | 文档；其他周期及一般凸曲线未解 |
| COM-022 · [逆零对角见证的保加边猜想](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/block-graph-property-p/README.md) | Raickwade Conj.2 在块图与分裂图种子成立，构造正规见证；[分裂图版本](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/split-graph-property-p/README.md) | 独审；一般图仍开放；与 COM-019/020 分类定理区分 |
| COM-023 · [被动乘法表交换性检验](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/passive-group-commutativity/README.md) | Balister 等 Problem 25 固定误差最坏样本复杂度 Θ(n)，超线性样本使最坏误差消失 | 独审；固定线性常数是否使误差消失及同构识别未决 |
| QI-010 · [AMR 偶数半胜门槛](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/amr-even-half-win-threshold/README.md) | n=2k，larger normalized loss amplitude ≤1/√2 当且仅当保证 k 胜 | 独审；n≥6 新范围；更高阈值仍开 |
| QI-011 · [AMR 两胜精确阈值](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/amr-exact-two-win-threshold/README.md) | n≥4、较小归一化损失幅 b 时 n b[1+2(1−b)^(n−1)]≥2 当且仅当至少两胜 | 独审；仅 k=2，不推广任意 k |
| QI-012 · [AMR 一胜分组的全参数分类](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/amr-one-win-grouping-classification/README.md) | k=1 或 2k≥n 一胜每组可行域等于联合通道；2≤k<n/2 存在严格失败区间 | 独审；一般多胜分组及中间精确阈值不在此；关联 QI-001 |
| QI-013 · [AMR 阈值的可认证近似](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/amr-rational-harmonic-sdp/README.md) | 1≤k≤n/2 的有理多项式规模 SDP 和加性多项式位精度近似 | 独审；不精确判定边界或闭式阈值 |
| GEO-025 · [BP5 有限球面谱刚性](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/bp5-complex-polarity-rigidity/README.md) | 中心截面体积（等价径向幂）有有限球面谱时 BP5 解必为球；线性归一化后为椭球 | 独审；一般 BP5 未解 |
| GEO-026 · [BP5 全局 C¹,¹ 正则性](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/busemann-petty-fifth-dimension-three-regularity/README.md) | n=3 及 [n≥4](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/busemann-petty-fifth-polar-regularity/README.md)：C¹,¹ 解光滑且正曲率；[单异常赤道](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/busemann-petty-fifth-single-exceptional-equator/README.md) 亦进入该类 | 独审；非一般椭球分类 |
| GEO-027 · [BP5 正交分裂 gauge 分类](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/busemann-petty-fifth-split-gauge/README.md) | 正交 p-和满足 BP5 当且仅当 p=2 且两因子椭球，附无因子光滑性增强 | 文档；限精确分裂类 |
| GEO-028 · [BP5 赤道—极点接触阶必要条件](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/busemann-petty-fifth-contact-orders/README.md) | 唯一支撑接触的真实局部边界与赤道接触阶受恒定乘积方程约束 | 文档；必要条件非普遍分类 |
| PHY-001 · [Bopp 晶格临界窗低能谱](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/bopp-lattice-critical-window/README.md) | 固定低指标 rescaled eigenvalues 收敛到磁交叉模型两份并保留临界电项 | 独审；只答非微扰问题的低能部分，不含精确有限简并 |
| COM-029 · [互补加权 join 极值小权重区](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/complementary-weighted-joins-small-block-rigidity/README.md) | 块比例避开端点、小内部正权下，极值系数与单块精确归约 | 文档；大块精确最优未定 |
| GEO-029 · [凸多边形射线—支撑重建 NP-hard](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/convex-polygon-ray-support-hardness/README.md) | Baumann §4.8 二进制有理输入的 SUBSET-SUM 多对一归约 | 独审；不证明 NP 成员性、强 NP-hard 或短字 WordRAM |
| GEO-030 · [成对边数据的凸多边形重建 NP-hard](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/convex-polygon-side-support-hardness/README.md) | Baumann §4.9，哪怕相邻边测量成对相同，闭链转角仍编码 SUBSET-SUM | 独审；与上一问题不同，不证明 NP 成员性 |
| GEO-031 · [不同顶点公平 n-fan 的存在与任意有限多](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/fair-fans-prescribed-apices/README.md) | Nandakumar MO：n≥3 任意有限 m 个近共同中心的指定 apices，在解析正曲率凸体中实现公平 fan | 独审；不涉及无限多或三 fan 唯一性 |
| GEO-032 · [固定维旗向量仿射可行性的复杂度](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/fixed-dimensional-flag-feasibility/README.md) | Nevo Problem 6.6：任意固定 D 的 simplicial 多面体普通 flag 数问题在 NP，D≤5 在 P | 独审；D≥6 与变量维数未定；已有 Macaulay 结构归前作 |
| COM-030 · [可逆 Critical Set 核下界](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/reversible-critical-set-kernel-lower-bound/README.md) | Marcilon–da Costa Silva §5：除非 NP⊆coNP/poly，仅 seed budget 参数无多项式核或确定性压缩 | 独审；标准复杂性假设，非否定 FPT |
| QI-014 · [奇异态二元 Shannon 投影严格上升](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/singular-projective-information/README.md) | Salazar Q12.2 的二元 Shannon 子类，非全局环境驻点有同零模式严格二阶上升 | 独审；不及一般 f 散度/分层驻点 |
| QI-015 · [奇异 qutrit 局部极大反例](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/singular-qutrit-projective-trap/README.md) | Salazar Q12.2 分层/单侧解读：完整复投影旗局部极大非全局，精确有理证书 | 独审；目标非 Fréchet 可微，不否定 faithful-state 定理 |
| COM-031 · [非平凡树×偶环彩虹三项式](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/tree-even-cycle-rainbow-progressions/README.md) | Miller–Warnberg Conj.5.2 非单点树版本：偶直径则 anti-van der Waerden 数3 | 独审；字面单点 C₁₂ 为已知例外 |
| COM-032 · [三角形自由非对称双星的 domatic 界](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/triangle-free-asymmetric-double-star-domatic/README.md) | δ≥c²+1 的结构定理，δ≥2c(c−1)+1 有 ⌊δ/2⌋ total domatic partition | 文档；一般双星自由图原猜想未解 |
| PRO-019 · [独立 pure-power 先验的对数链后验尾](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/product-prior-log-chain-posterior-tails/README.md) | Karakuş–Eyüpoğlu §7.1 在指定独立双边纯幂与轻尾链接假设下精确 Ct^(−κ)(log t)^(m−1) | 独审；非慢变因子或依赖先验，另有 PRO-008 椭圆 Student 子类 |
| NT-010 · [有符号多格铺砌卷积反例](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/multi-lattice-tilings/QUESTION-2.md) | Kolountzakis–Papageorgiou Q2 字面 L¹ 非紧因子模型反例，卷积可返回单位立方 | 文档；可能意指紧支撑因子版本仍开 |
| NT-011 · [稀疏非负多格共同铺砌](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/multi-lattice-tilings/QUESTION-3.md) | Q3 任意满秩格非零集测度 ≤ 余体积和，闭支撑任意 ε 放宽；d≥2 给 O(N)=o(Nᵈ) | 文档；d=1 一般次线性未解 |
| NT-014 · [同循环 Davenport 下界改进](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/davenport-homocyclic/README.md) | n=PQ、P,Q互素，k=n−min(P,Q)+1，有 D(C_n^r)≥r(n−1)+1+⌊(r−1)/(6k)⌋ | 全部非素数幂反例归 Gao 等；更强特殊界仍保留 |
| COM-041 · [直径亏损控制短奇环覆盖](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/diameter-deficit-mixed-odd-cycle-coverage/README.md) | 连通简单无桥 m 边图直径 D，长≤奇数 s 的奇环覆盖边数≤(2s−1)(m−2D) | 独审；非 Marey–Hilaire 一般极值 |
| COM-042 · [有向弧 girth 序列极值](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/directed-arc-girth-sequences/README.md) | 同弧 girth g≥3 可实现 m 时最大有向直径⌊(g−1)m/g⌋，混合给界及递推 | 独审；混合最大值未普遍计算 |
| GEO-035 · [泛型椭圆内部阻点可见性](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/generic-conic-blockers-pseudoforest/README.md) | 固定阻点数几乎所有配置，对所有有限边界集不可见图为 pseudoforest，至多三团，最大团最坏渐近一半 | 独审；非任意阻点或一般三次曲线 |
| GEO-036 · [泛型 ℓp 环面的等距子群](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/generic-p-torus-equilateral-subgroups/README.md) | 可数例外外有限等距子群为初等阿贝尔；最大阶为≤2n+1奇素数幂或≤n+1二幂的最大值 | 独审；不解决任意等距点集 |
| COM-043 · [假设 pg(6,10,5) 的小阶自同构](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/hyperfactorization-small-automorphisms/README.md) | 对2阶/3阶自同构固定匹配的必要条件 | 文档；不证明存在或排除这些自同构 |
| GEO-037 · [十二顶点多面体七方向照明](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/illumination-twelve-vertex-polytope/README.md) | 最大互反点集≤4 的三维12顶点多面体7方向足够，结合 Wu 五反足情形覆盖全12顶点 | 独审；借助前作，不声称一般照明猜想 |
| GEO-038 · [标准斜线构型的有限群刚性](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/large-standard-skew-line-rigidity/README.md) | n≥15 同 smooth quadric 同 ruling 的单位根参数是保持有限群的唯一扩展 | 文档；定性大 n 已知，15不主张最优 |
| ALG-016 · [Lee 阴影范数不等式三阶两精确常数](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/lee-three/README.md) | 二矩阵3×3 p=4/3、3/2 的全局代数最优分别约1.0183342、1.0364251 | 独审；其余 p 仅驻点系统，非维数无关 |
| COM-044 · [MDS 停止冗余的 Turán 修补](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/mds-stopping-redundancy-turan-repair/README.md) | 补秩增长时单排除数与 Turán 数渐近相等；实际 MDS 码序列维数增长时同停止冗余 | 独审；非有限精确等式、非固定域 MDS 存在 |
| COM-045 · [单色盒 trace 着色二阶项](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/monochromatic-box-trace-second-order/README.md) | q=2^m 密度 1/128−19/(128(q−1))+O(q⁻²)，确定性删标签给所有大 n 上界 | 独审；非最优二阶系数，领先项归前作 |
| COM-046 · [133 符号邻接边缘非半代数](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/nearest-neighbor-marginals-133/README.md) | 方格平移不变律左右与上下有向邻接边缘集合，在字母≥133时非实多面体及非半代数 | 独审；改进2947符号先例，非最小或不可判定性 |
| QI-016 · [奇量子位 EJM 余弦家族](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/odd-cosine-elegant-joint-measurements/README.md) | 每奇 n≥5 显式正交基连续族，局部四面体方向固定、半径乘 cos θ | 独审；原 EJM 与偶数家族归 Pauwels–Gisin；n=3非此结果 |
| COM-047 · [平面有向四连通 Euler 圈线性差距](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/planar-oriented-euler-deficiency/README.md) | 每偶 N≥60 构造 μ≥2+4⌊(N−60)/278⌋，任一 Euler 圈 interlacement 图有完美匹配但无正交对 | 文档；多重图反例归 Wang–Yan，不称最优 |
| GEO-039 · [有限强 2-变差的矩形钉](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/rectangular-pegs-finite-2-variation/README.md) | 具有有限强2变差参数的 Jordan 曲线内接任意指定长宽比矩形 | 独审；非一般 Jordan，使用 Asano–Ike 既有定理 |
| COM-048 · [四种 separable mesh pattern 显式公式](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/separable-mesh-formulas/README.md) | S3/S6 显式和，S4 小型函数系统，S7 压缩递推；10880个排列到8阶复算 | 独审；通用系数递推为 trureturing Lean 先例，S7不是闭式 |
| ALG-017 · [signed circulant 周期八全局最小](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/signed-circulant-unrestricted-period-eight/README.md) | n≥32且8整除及偶8≤n≤30 精确任意 signings，其他大同余严格分离 | 文档；其他大同余精确最小未解 |
| COM-049 · [三端口 p-power 星网络锐稀疏化](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/three-terminal-power-star-sparsification/README.md) | 原星正比例重权近似用 O_p(ε^−1/3)，p≠2 最坏必要，p=2三颗精确 | 独审；限并联三端星；任意替代图下界未闭 |
| PRO-028 · [七输入 Hilbert Tomaszewski 精确常数](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/vector-tomaszewski-n7/README.md) | Σ∥v_i∥²=1，七公平符号，随机和平方范数≤1与≥1概率各至少3/16，均锐 | 54份整数证书；Eriksson 六输入与上例归前作，非一般 n |
| PRO-029 · [Csóka 同时押注明确窄楔精确值](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/csoka-simultaneous-bets/README.md) | 0.499999≤q<1/2，q≤t≤1/2，最优双等注概率2q−q²，允许可数可和下注 | 文档；t=1/2 已知，非全猜想 |
| PRO-030 · [单一平稳访问计数的泛型三步阈值](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/discrete-markov-count-principal-minor-threshold/README.md) | Pemmasani §5：任固定连通双向 support、正对角、泛型参数，N≥3 单个计数律决定全部主子式；图 circuit components 控制有限纤维 | 独审；非非泛型；配合原更一般计数界族，不替代它 |
| ALG-021 · [固定符号有向图的谱角分胞](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/signed-spectral-angle-cells/README.md) | 逐边符号已定、幅度自由，非实单特征值角在 kπ/q、q≤n 分隔的开胞上恒可行或不可行；边界个判 | 独审；关联 ALG-002/003，非未限制支持下多项式复杂性、增益限幅、稳定性 |
| ALG-022 · [单端口拼接的 property(P) 精确转移](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/one-port-threaded-property-p/README.md) | 在根间按线程图添边，存在指定支撑可逆对称矩阵且逆对角零 iff 某根子集及相应模块满足子 property(P) | 独审；非任意加边/多端口 |
| COM-051 · [弱 Schur 奇偶消去的指数复杂性](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/weak-schur-sparse-parity-projection/README.md) | 稀疏 induced 五色扩展编码任意具多项式 existential 3-CNF 的向下封闭谓词；无辅助的偶层 CNF 可指数 | 独审；不改变 WS(5) 数值界，不推至连续整数域 |
| NT-016 · [高重数分裂 Davenport 结构阻碍](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/davenport-split-generator-p-local/README.md) | H 为 p 群且 exponent 整除 N，含≥N−p^{v_p(N)} 个最大因子生成元的零和自由列，长度≤d*(G) | 独审；不是 D(G) 一般上界 |

## D 类：新数学工具、方法及理论框架

**[完整工具主目录（174 个可复用机制／模块）](MATHEMATICAL-TOOLS.md)** · [历史 T01–T256 来源索引](TOOLS-HISTORY.md)。首版 8 项保留原 TOOL 编号，新增 TOOL-009–174；独立机制、可复用的扩展模块及具体应用区别登记。历史 256 条来源均已定位，但不当成 256 个独立新工具。

| 分组 | 当前登记项 |
|---|---:|
| 首批工具（保留编号，未按领域拆分） | 8 |
| 代数、组合与算术转移 | 26 |
| 有限决策、动态规划与量子信息 | 13 |
| 凸几何、实代数与体积算法 | 16 |
| 概率、解析与逆问题 | 19 |
| 谱理论、图与随机过程 | 9 |
| 第三轮补登记：图论、代数、概率与逆谱 | 10 |
| 第四轮补登记：关系码、可寻址构造、量子、逆问题及几何 | 32 |
| 第五轮补登记：精确编码、几何探针、复杂性及逆问题 | 21 |
| 第六轮补登记：代数判定、盲反演、几何测量与离散编码 | 20 |
| 合计 | 174 |

[逐项查看机制、数学适用域与公开证明来源 →](MATHEMATICAL-TOOLS.md)

## E 类：可复现的计算成果

这些证书可以补充 A/B/C/D，也可以独立成为有限问题计算成果。完整穷举的精确结论与回归检查分开描述。

| ID / 计算成果 | 复现材料 / 范围 | 关联 |
|---|---|---|
| COMP-001 · D9 最终排除证书 | [完整证书入口](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/four-role-parity-adjoint/fourteen-width-terminal/README.md)、[独审](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/four-role-parity-adjoint/fourteen-width-terminal/AUDIT.md)：582 几何、18,624 符号 syndrome、3,178,302 根；精确排除 41 项 | NT-001 |
| COMP-002 · R89 全门槛 | [证明及复现入口](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/guess-number-arena-optimal-policy/r89-gate-normal-form/README.md)、[独审](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/guess-number-arena-optimal-policy/r89-gate-normal-form/ROOT-AUDIT.md)：完整 243,324 partition census、2,250 路径复算 | GAME-001a |
| COMP-003 · R95 精确阶梯 | [九段有理值与证书入口](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/guess-number-arena-optimal-policy/r95-complete-low-cap-staircase/README.md)；逐 cap 精确上下界和彩票见证 | GAME-001b |
| COMP-004 · R99 十四票排除 | [证书](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/guess-number-arena-optimal-policy/r99-three-root-lottery-lattice/README.md)、[独审](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/guess-number-arena-optimal-policy/r99-three-root-lottery-lattice/ROOT-AUDIT.md)：316 物理树、118,500 路径、两种独立有限相容性检验 | GAME-001 / OPEN-002 |
| COMP-005 · B17 前沿 | [证书与十树彩票](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/guess-number-arena-optimal-policy/codex63-window17-unrestricted-frontier/README.md)、[根审](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/guess-number-arena-optimal-policy/codex63-window17-unrestricted-frontier/ROOT-AUDIT.md)；86 名称独立核算；[B20](https://github.com/Destopirow/open-math-notes/blob/48b321cb1abc1368b4280b27f78b592b0f47406c/guess-number-arena-optimal-policy/codex63-window20-finite-menu-frontier/README.md) 新增7396紧凑路径与3354真实路径、六端点和五有限菜单证书；[B21](guess-number-arena-optimal-policy/codex63-window21-joint-price-upper/ROOT-AUDIT.md) 全冷复算及534265词关键分支独审 | GAME-001c |
| COMP-006 · P₄ 选择性颜色反转 | [状态枚举证书及最短词](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/local-inversion-p4-counterexample/README.md)；精确 10 vs 8、16 种 parity mask 距离 | COM-004；有限反例证明 |
| COMP-007 · AMR 五轮量子模型 | [证明、32 种输出复算及独立检查脚本](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/amr-partition-counterexample/README.md)；Node.js 两个复算程序 | QI-001 |
| COMP-008 · 五连六边形围栏 | [597 格构造 JSON](https://github.com/Destopirow/pentahex-fence-597/blob/main/layout597.json) 与 [排除 598 的独立论证入口](https://github.com/Destopirow/pentahex-fence-597/blob/main/proof-zh/exclude598_zh.md) | 本索引先登记可复现构造；最优性的完整核验另查论证，不以见证替代上界 |
| COMP-009 · Puiseux 分解诊断 | [Node.js 精确有限诊断](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/exponential-puiseux-bf-atomicity/README.md)；辅助回归，不等同一般证明 | ALG-001 |
| COMP-010 · 谱角分类复算 | [两份 Node.js 精确比较脚本](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/spectral-angle-phase-closure/README.md)；独立测试算法，有限回归不是全称证明 | ALG-002 |
| COMP-011 · 近避免排列复算 | [独立枚举及原证明](https://github.com/Destopirow/almost-avoiding-permutations/blob/main/README.md)：字面三元模式到长度8，钩长计数、规范插入与 20 万以上标记输入核验 | COM-007；有限检查不代替一般证明 |
| COMP-012 · 有界 132 有限谱证书 | [两份独立程序与 SHA256](https://github.com/Destopirow/bounded-gap-132-avoiders/blob/main/README.md)：m=2–49 有理分离及正整数向量，m≥50 另有解析证明 | COM-008 |
| COMP-013 · 512 mesh 掩码复算 | [C++ 与独立 Python 枚举](https://github.com/Destopirow/separable-mesh-dichotomy/blob/main/README.md)：到长度10分布回归、独立字面枚举至7、极值验证 | COM-010 |

| COMP-014 · [非 Sperner 精确反链证书](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/connected-spanning-nonsperner-q22/README.md) | Node.js 整数复算：反链 14,951,124,754,759,680，超最大层 86,071,144,611,840 | COM-014；构造反例的精确有限证明 |
| COMP-015 · [循环三点窗口复算](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/cyclic-triple-windows/README.md) | Node.js 与独立 C++ 对算术判据、仿射轨道直接枚举 | NT-007；有限回归，不替代解析证明 |
| COMP-016 · [特征三卵形复算](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/thas-kantor-ovoid-characteristic-three/README.md) | 有限域最小适用域 q=9 的精确诊断脚本 | GEO-015；非穷举所有卵形 |
| COMP-017 · [四阶环面半径符号检查](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/centered-toroidal-core-four/README.md) | 两份 Node.js 检查与 AIRR v3 作者独立符号复算记载 | QI-002；全称证明另见公开文稿 |
| COMP-018 · [Skip-free 有理概率证书](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/skip-free-return-and-banded-trace-counterexamples/README.md) | (711,124,30,135)/1000 概率及幂多项式常数项的 8 个精确整数 | PRO-007；完整有限反例 |
| COMP-019 · [F11/T3 真接触旗 37 轨道](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/actual-f11-thirty-seven-contact-flag-orbits/README.md) | 8 主形状进一步完整商去合法基与坐标变化，恰 37 个实际 (A,L) 轨道 | 独立解析与精确有限枚举；非完整 D9 解的数目 |
| COMP-020 · [三度四步随机游走域精确证书](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/balanced-transit-polytope/README.md) | 全部 10 个下边界顶点的 exact primal/dual 证书 | 独审；关联 PRO-009 |
| COMP-021 · [三条 barcode 分量计数](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/barcode-signature-bridge-components/README.md) | 60 有标记 strict endpoint chambers 对应 42 二阶不可约分量 | 独审；指定 continuous cumulative naive path；非排序 barcodes |
| COMP-022 · [奇异 qutrit 两测量比较](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/singular-qutrit-projective-trap/README.md) | 有理精确证书显示第二个三结局秩一投影测量严格更高散度 | 独审；关联 QI-015 |
| COMP-023 · [电阻补全边界的精确矩阵树复算](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/exact-resistance-noise-radius/README.md) | n 有限下界见证与矩阵树 exact replay | 证书；关联 PRO-017 |
| COMP-024 · [18点距离余谱反双分性证书](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/distance-cospectral-bipartiteness-order18/README.md) | 一二部图与一个含三角形的连通图距离谱一致，整数行列式可重放 | 独审；此前61点改进，最小阶未知 |
| COMP-025 · [qutrit AVN 39-context 显式证书](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/qutrit-avn-39-contexts/README.md) | 39 contexts、57 edges 连通图精确实现 Hossain 模型 AVN | 独审；存在性归 Voráček–Navara，无最小性 |
| COMP-026 · [Hilbert 七输入整数排除证书](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/vector-tomaszewski-n7/README.md) | 64符号型归并，以54整数证书排除两侧反例 | 关联上列七输入定理，不重复计独立公开问题 |
| COMP-027 · [指数六 Davenport 有限枚举](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/davenport-rank-four-exponent-six/README.md) | tensors.cpp 与独立 verify-independent.cpp 复算 h=2..4 | 关联秩四定理；独立整数复算 |
| COMP-028 · [ν(8) 的完整证明依赖 DAG](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/davenport-fourier-dimension-eight-exact-thirty/README.md) | 27项各符号人口排除及独立有限证书，30项已知上界 | 关联八维定理，旧九维状态仅历史 |

## F 类：尚未完成证明的研究进展

仅列公开已有证据、缺口清楚的研究目标，不把尚未公开的内部猜想写进公共清单。

| ID / 目标 | 当前进展 | 未完成部分 |
|---|---|---|
| OPEN-001 · 猜数字原游戏最优值 | [认证区间](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/guess-number-arena-optimal-policy/CURRENT-BOUND.md) [15,465,894,21,318,993]/10! ≈ [4.26198578,5.87494296] | 全局上下界未合拢；不能用 R/B 分支局部得分替代原生值 |
| OPEN-002 · 611–614 的小支持公平彩票 | [14 票障碍](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/guess-number-arena-optimal-policy/r99-three-root-lottery-lattice/README.md)：至多 14 票公平值 [44/49,71/79] | 右端可达性未证；达到 80/89 的最小支持只知 [15,19] |
| OPEN-003 · Davenport 更高维稀疏问题 | [D10 已排部分配置](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/davenport-fourier-dimension-nine/README.md) | 其他三种主要符号人口未排；D10、D11 的全局值未改变 |
| OPEN-004 · Busemann–Petty 第五问题的一般四维形状 | [旋转体版本已证](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/busemann-petty-fifth-four-dimensional-rotational/README.md) | 非旋转、一般维数不由此结论覆盖 |
| OPEN-005 · 根格完美码的完整素数幂猜想 | [密度零与相关障碍](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/root-lattice-anticodes/PRIMARY-DENSITY.md) | 尚不能对各具体非素数幂参数给出一般排除 |
| OPEN-006 · Gaussian 球壳转变 | [有限壳及一维首次转变](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/gaussian-pair-energy-shells/README.md) | 一般高维首次锐门槛、后续转变和精确壳数渐近未完成 |
| OPEN-007 · 4-block 对应的一般公开问题 | [k=4 已证](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/minimum-degree-four-block/README.md) | k≥5 一般问题仍不由该论文解决 |
| OPEN-008 · WS(5) 精确值 | [207≤WS(5)≤641](https://github.com/Destopirow/weak-schur-delayed-fifth/blob/main/README.md)；延迟第五色特例已闭合 | 全局 208–641 的可能值未消除 |
| OPEN-009 · Erdős 168 极限无理性 | [无限密度与有限极限已知](https://github.com/Destopirow/erdos-168-infinite-density/blob/main/README.md) | ρ 是否无理仍未知 |
| OPEN-010 · 双环面 Grünbaum | [两个分支排除](https://github.com/Destopirow/grunbaum-genus-two-dot-products/blob/main/README.md) | 双环面交替分支及一般简单双环面问题尚未解决 |

| OPEN-011 · [property (P) 的一般保加边性](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/block-graph-property-p/README.md) | 块图、分裂图种子及正规见证机制已证明 | 一般有限图与所有合法支持仍未闭合 |
| OPEN-012 · [被动乘法样本消失误差及同构](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/passive-group-commutativity/README.md) | 固定误差 Θ(n)，超线性消失误差 | 线性预算能否消失误差及同构识别 |
| OPEN-013 · [耗散外面积台球一般周期](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/dissipative-outer-area-billiards-period-three/README.md) | 三周期圆/椭圆零面积 | 其他周期与一般曲线 |
| OPEN-014 · [范围外的 HZ 变换分类](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/three-braid-hz-classification/README.md) | 三股辫结完全分类 | 一般链环及更高股辫结 |

| OPEN-015 · [AMR 全部胜数门槛](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/amr-rational-harmonic-sdp/README.md) | 半胜、两胜及一胜分组分类已解决；一般低半数阈值可认证近似 | 一般精确阈值、边界判定与多胜分组未完成 |
| OPEN-016 · [普通旗向量可行性复杂度](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/fixed-dimensional-flag-feasibility/README.md) | 固定维 NP、D≤5 P | D≥6 P 与否及变量维复杂度未解 |
| OPEN-017 · [一般非对称双星自由的 DOM 有界](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/triangle-free-asymmetric-double-star-domatic/README.md) | 三角形自由高最小度切片及分裂图部分成立 | 一般 forbidden-induced 类未解 |
| OPEN-018 · [多格铺砌剩余问题](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/multi-lattice-tilings/QUESTION-3.md) | d≥2 非负稀疏共同铺砌、Q6 一维非负直径障碍已证 | Q3 一维支撑测度至 o(N)、Q2 紧因子版本未解决 |
| OPEN-019 · [多色交替路径和层析](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/alternating-colour-path-sum-tomography/README.md) | 双色精确判据、部分 p 色 gate | p>2 一般分类未完成 |
| OPEN-020 · [混合有向弧 girth 一般最优](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/directed-arc-girth-sequences/README.md) | 同弧长精确、混合上界及递推 | 任意混合序列全局极值未计算 |
| OPEN-021 · [Lee 不等式其他指数和维数](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/lee-three/README.md) | 3×3 p=4/3、3/2 已得锐常数 | 其余 1<p<2、更多 summands 及维数无关未闭 |
| OPEN-022 · [任意替代图的 p-power 稀疏下界](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/three-terminal-power-star-sparsification/README.md) | 并联三端星固定字典已得锐立方律 | 任意替代网络仍有对数缺口 |
| OPEN-023 · [pg(6,10,5) 存在性](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/hyperfactorization-small-automorphisms/README.md) | 小阶自同构必要条件 | 未构造或排除 |

## 后续维护

- 每次新公开研究成果都补充主 ID、A–F 分类、学科、来源/版本、精确陈述、验证、发表及归属。先审证据再升级；F 关闭时移动对应目标，不新增重复问题。
- A 要求真正覆盖公开原题；原题的指定参数或限定子模型优先 C。证明否定公开全称命题的反例可以是 A；反驳已有定理的必要性、独立反例与一般新定理宜 B。
- D/E 严格区分独立方法或可复现计算与附带材料；同一结果通过多方法验证仍是同一结果。统计类别条目不直接相加。
- 其余来源见 [逐项目录](RESULTS-SOURCE-CATALOG.md) 与 [学科完整目录](RESULTS-INVENTORY.md)，仍需依据实际具体贡献判定是否升级为正式编号，未审阅的目录不能硬归 F；F 必须有实际研究证据和明确未完成的目标。
