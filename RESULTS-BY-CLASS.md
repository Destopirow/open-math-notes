# 按成果性质分类：A–F / Research outcomes by contribution

命乌（Destopirow）· 德谬蕾（Demiuleo）。2027-01-01 首版，依据已公开的证明、审计、计算证书和问题来源整理。  
[研究成果总览](RESULTS.md) · [按学科的全部 597 个顶层目录](RESULTS-INVENTORY.md) · [基准提交](https://github.com/Destopirow/open-math-notes/tree/83fd7c3867664db515c8d630785ce17fbece5a00)。

本轮登记数量：A 37 条（含先前同阶/独立再证条目；CRIM 一条含三个猜想），B 16 条，C 20 条，D 101 条，E 18 条，F 14 条；类别可交叉，其他类别仍是阶段性登记，不可直接相加当作定理数。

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
| GAME-001c · [B17 无错彩票前沿](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/guess-number-arena-optimal-policy/codex63-window17-unrestricted-frontier/README.md) | 固定 86 名称四币后验，精确 U=min(δ,(38+13δ)/89)，0≤δ≤63/37 | 超出范围只有新上界；原博弈全局最优值仍未知 |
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

## D 类：新数学工具、方法及理论框架

**[完整工具主目录（101 个可复用机制／模块）](MATHEMATICAL-TOOLS.md)** · [历史 T01–T256 来源索引](TOOLS-HISTORY.md)。首版 8 项保留原 TOOL 编号，新增 TOOL-009–101；独立机制、可复用的扩展模块及具体应用区别登记。历史 256 条来源均已定位，但不当成 256 个独立新工具。

| 分组 | 当前登记项 |
|---|---:|
| 首批工具（保留编号，未按领域拆分） | 8 |
| 代数、组合与算术转移 | 26 |
| 有限决策、动态规划与量子信息 | 13 |
| 凸几何、实代数与体积算法 | 16 |
| 概率、解析与逆问题 | 19 |
| 谱理论、图与随机过程 | 9 |
| 第三轮补登记：图论、代数、概率与逆谱 | 10 |
| 合计 | 101 |

[逐项查看机制、数学适用域与公开证明来源 →](MATHEMATICAL-TOOLS.md)

## E 类：可复现的计算成果

这些证书可以补充 A/B/C/D，也可以独立成为有限问题计算成果。完整穷举的精确结论与回归检查分开描述。

| ID / 计算成果 | 复现材料 / 范围 | 关联 |
|---|---|---|
| COMP-001 · D9 最终排除证书 | [完整证书入口](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/four-role-parity-adjoint/fourteen-width-terminal/README.md)、[独审](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/four-role-parity-adjoint/fourteen-width-terminal/AUDIT.md)：582 几何、18,624 符号 syndrome、3,178,302 根；精确排除 41 项 | NT-001 |
| COMP-002 · R89 全门槛 | [证明及复现入口](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/guess-number-arena-optimal-policy/r89-gate-normal-form/README.md)、[独审](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/guess-number-arena-optimal-policy/r89-gate-normal-form/ROOT-AUDIT.md)：完整 243,324 partition census、2,250 路径复算 | GAME-001a |
| COMP-003 · R95 精确阶梯 | [九段有理值与证书入口](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/guess-number-arena-optimal-policy/r95-complete-low-cap-staircase/README.md)；逐 cap 精确上下界和彩票见证 | GAME-001b |
| COMP-004 · R99 十四票排除 | [证书](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/guess-number-arena-optimal-policy/r99-three-root-lottery-lattice/README.md)、[独审](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/guess-number-arena-optimal-policy/r99-three-root-lottery-lattice/ROOT-AUDIT.md)：316 物理树、118,500 路径、两种独立有限相容性检验 | GAME-001 / OPEN-002 |
| COMP-005 · B17 前沿 | [证书与十树彩票](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/guess-number-arena-optimal-policy/codex63-window17-unrestricted-frontier/README.md)、[根审](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/guess-number-arena-optimal-policy/codex63-window17-unrestricted-frontier/ROOT-AUDIT.md)；86 名称独立核算 | GAME-001c |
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

## 后续维护

- 每次新公开研究成果都补充主 ID、A–F 分类、学科、来源/版本、精确陈述、验证、发表及归属。先审证据再升级；F 关闭时移动对应目标，不新增重复问题。
- A 要求真正覆盖公开原题；原题的指定参数或限定子模型优先 C。证明否定公开全称命题的反例可以是 A；反驳已有定理的必要性、独立反例与一般新定理宜 B。
- D/E 严格区分独立方法或可复现计算与附带材料；同一结果通过多方法验证仍是同一结果。统计类别条目不直接相加。
- 未覆盖的目录按 [学科完整目录](RESULTS-INVENTORY.md) 逐项补齐，未审阅的目录不能硬归 F；F 必须有实际研究证据和明确未完成的目标。
