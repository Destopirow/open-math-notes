# 按成果性质分类：A–F / Research outcomes by contribution

命乌（Destopirow）· 德谬蕾（Demiuleo）。2027-01-01 首版，依据已公开的证明、审计、计算证书和问题来源整理。  
[研究成果总览](RESULTS.md) · [按学科的全部 597 个顶层目录](RESULTS-INVENTORY.md) · [基准提交](https://github.com/Destopirow/open-math-notes/tree/83fd7c3867664db515c8d630785ce17fbece5a00)。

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

证据标识：**独审**＝独立 AI 审核（非人类同行评议）；**文档**＝公开证明或结论已定位，本轮未逐项检查完整审计；**证书**＝有公开可复现计算材料。新颖性以所列来源及文献比较为限，不等于全面优先权认证。此为首批成果级登记，不是对 597 个目录逐一做完的定理论文审计。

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

## D 类：新数学工具、方法及理论框架

| ID / 工具 | 可复用方法 | 适用范围与关联 |
|---|---|---|
| TOOL-001 · [原始法向格多面体支架](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/convex-ehrhart-periods/primitive-normal-lattice-scaffold.md) | 用长原始整法向和局部格坐标将有限有理帽组合进凸支架，Ehrhart 准多项式可按模多项式相加 | 有明确帽条件；GEO-001 的几何构造工具 |
| TOOL-002 · [相位等式强制传播](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/spectral-angle-phase-closure/README.md) | 饱和之后对自由相位作通用选择，实现可行行的光谱约束 | 任意拓扑实权及指定支持；ALG-002/003 |
| TOOL-003 · [线性 Frobenius 核判据](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/blind-paired-ray-normal-calibration/README.md) | 用真实成对方向的微分场和恒定度量合同把盲标定转化为线性核 | 光滑正曲率及规定框架；GEO-006，不是有限样本形状定理 |
| TOOL-004 · [指数标签合成](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/integer-box-optimum-multiplicity/README.md) | 用素数指数标签迫使参数分组，独立最优解重数相乘 | 整数盒目标及特定缩放假设；GEO-007 |
| TOOL-005 · [纯素数幂阶掩码零点](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/root-lattice-anticodes/PRIMARY-DENSITY.md) | 对有限平移瓷砖体积的每个素因子分别构造对应纯素数幂阶零点，无需补集周期性 | 平移瓷砖阻碍问题；NT-004 |
| TOOL-006 · [corner-flow 角流泛函](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/corner-flow-fineness/README.md) | 将有理填充和转角/边关联起来，获得 fineness 及 ℓₚ 边界反例 | COM-005，保留已知角 fineness 理论与格流构造的归属 |
| TOOL-007 · [物理策略逐名称支配的门规范形](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/guess-number-arena-optimal-policy/r89-gate-normal-form/README.md) | 把全部可行首次提问约化到一个 GREEN 4860/c2，不增加诊断成本，也不损失任何正收益名称 | 规定物理诊断模型；不适用于带符号收益的一般策略；GAME-001a |
| TOOL-008 · [凸体支持观测与 Waring 秩门槛](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/convex-support-packets-waring-rank/README.md) | 将指定有限维先验的识别问题转化为复 Waring 秩、将实稳定问题转化为实典型秩 | 真实注册方向片段与特定先验；不声称新的 Waring 秩分类 |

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

## 后续维护

- 每次新公开研究成果都补充主 ID、A–F 分类、学科、来源/版本、精确陈述、验证、发表及归属。先审证据再升级；F 关闭时移动对应目标，不新增重复问题。
- A 要求真正覆盖公开原题；原题的指定参数或限定子模型优先 C。证明否定公开全称命题的反例可以是 A；反驳已有定理的必要性、独立反例与一般新定理宜 B。
- D/E 严格区分独立方法或可复现计算与附带材料；同一结果通过多方法验证仍是同一结果。统计类别条目不直接相加。
- 未覆盖的目录按 [学科完整目录](RESULTS-INVENTORY.md) 逐项补齐，未审阅的目录不能硬归 F；F 必须有实际研究证据和明确未完成的目标。
