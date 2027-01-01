# D 类：数学工具、方法及理论框架 / Mathematical toolkit

命乌（Destopirow）· 德谬蕾（Demiuleo） · 2027-01-01 全仓盘点。 [六类成果总表](RESULTS-BY-CLASS.md) · [历史工具来源 T01–T256](TOOLS-HISTORY.md) · [全部成果目录](RESULTS-INVENTORY.md)

**174 项已定位公开证据的可复用机制／模块，包含首版的 8 项、第二轮 83 项、第三轮 10 项、第四轮 32 项、第五轮 21 项和第六轮 20 项。** 本轮扫读公开基准提交 `83fd7c3867664db515c8d630785ce17fbece5a00` 的 597 个顶层研究目录（595 份 README、2 个没有标准 README 的目录），并回溯历史工具条目及 12 个独立公开数学专题仓库的导读。此处为经过机制与适用范围筛选的扩充清单，不表示已完整证明、查重或独立复核全部仓库，更不是 174 项经外部同行认证的首创。具有独立机制的同一框架扩展可以分项，但这不是互斥基本工具数量；已知技术的复用、新增机制及应用边界须分别说明。各来源保留自身的独立 AI 核查声明（非人类同行评议）和先例。未有充分依据者继续留在历史来源索引。

## 首批登记（保留稳定编号）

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

## 代数、组合与算术转移

| ID / 工具 | 可复用机制 | 已证适用范围与边界 |
|---|---|---|
| TOOL-009 · [图群 ζ 的 Kruskal 权扇](https://github.com/Destopirow/graphical-zeta-forests/tree/5159c720272097d8dd2086a74cc756dc77c2ae16) | 最大权生成森林与权比较扇把赋值积分转化为分层共轭计数、极点及最高系数。 | 无符号奇圈子式须分式域特征非 2；混特征另计 vπ(2)。 |
| TOOL-010 · [块秩差转移](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/rank-gap-transfer/README.md) | 同一排序块秩函数连接模核级数、逆 Gram 矩及独立块尺度低谱尾的幂和对数阶。 | 固定矩阵、指定赋值或正独立尺度；坏约化须校正，非完整级数快速展开。 |
| TOOL-011 · [算术图相的 Smith–Walsh 割](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/atg-modular-cut-rank-and-integral-gaps/README.md) | 将固定坐标图相的整除截断转成 Smith 估值与二元交叉秩；得到精确秩门槛。 | 固定计算基、指定 dyadic 代表；不能代替任意基 Schmidt 秩。 |
| TOOL-012 · [碰撞电荷的配对边界](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/collision-charge-pair-boundary-quotient/README.md) | 以同差无序输入对计数代替卷积 floor(n/2) 的奇偶，定位商群中的跨项。 | 有限二元群、真实卷积纤维；不直接决定全局 Davenport 常数。 |
| TOOL-013 · [纤维多数仿射割译码](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/fiber-majority-affine-cut-decoder/README.md) | 把物理割最小化写成一个仿射评价码的加权译码，而非逐纤维独立选符号。 | 特定仿射支撑；已用于 F14 的三奇陪集障碍。 |
| TOOL-014 · [偶仿射关系码切割障碍](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/affine-relation-code-forced-thin-cut/README.md) | 真实仿射增广行迫使关系码偶重，用校验矩阵列结构推出少数割。 | 十四点满仿射秩 8 的已证模型；非任意规模码分类。 |
| TOOL-015 · [Plücker 幂的平方自由分次](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/powered-plucker-squarefree-sparsity-and-distance-grid/README.md) | 将固定顶点分次化为完美匹配；把稀疏关系问题转到同线距离幂。 | 限平方自由顶点分次；奇 Pfaffian 归前人，非完整理想分类。 |
| TOOL-016 · [对称低秩的有号割估值](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/symmetric-rank-two-four-term-cut-rigidity/README.md) | 用割估值与真实秩二参数化排除四项以下的多项式关系。 | 对称秩至多二，任意矩阵阶和指数；一般秩三未闭合。 |
| TOOL-017 · [整数矩设计的基数周期](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/rational-moment-cardinality-period-lattice/README.md) | 相对内部正表示消除有符号整数组合负项；可行等权基数最终恰为整格周期。 | 有理字典、目标在相对内部；允许重复点；有限字典可用 Smith 正规形。 |
| TOOL-018 · [有理群设计的局部无限性](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/rational-orthogonal-group-cofinite-designs/README.md) | 局部幺幂多项式无界性与局部评价模约束打通有理 Haar 设计最终基数。 | SO/O 维数≥5、规定多项式次数；已有设计存在性归前人；酉群见扩展。 |
| TOOL-019 · [有理酉设计行列式周期](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/rational-unitary-determinant-period-grassmann/README.md) | 把 U(n) 全多项式设计的基数约束通过行列式商与局部积分传给有理圆周。 | n≥3 给精准最终周期；n=2 的二素因子另需 Newton 图表。 |
| TOOL-020 · [子三次图 ζ 首项的 Ising 归约](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/planar-subcubic-leading-coefficient-field/README.md) | 利用叶尖与周期 gadget 使首项成为固定场配分函数，对比零场 Pfaffian 情形。 | 所述平面简单连通子三次输出类；精确 #P-hard；不是零场算法的新发明。 |
| TOOL-021 · [Gaussian 图码割积分](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/arithmetic-gaussian-cut-decoders/README.md) | 规定几何坐标的原始 Gaussian 割积分解码二端网络可靠性。 | 指定 binary graphic tensor 与高维简洁描述；ATG 原操作及一般低维近似不归此文。 |
| TOOL-022 · [图逆对角的 Schur 延拓](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/split-graph-property-p/README.md) | 叶—邻点删减与 Schur 补构造规则见证，用逆对角微分满射扩展边。 | split seed 的性质 P，非所有图。 |
| TOOL-023 · [局部反转的辛奇偶账本](https://github.com/Destopirow/open-math-notes/blob/0e2b38e7ef33bab554dbf52781b4e388f44b7b97/local-inversion-p4-counterexample/SYMPLECTIC-CORONA-PARITY.md) | 通过固定图状态的辛矩阵及标记袋奇偶记账把局部反转变成组合计费。 | 特定局部反转模型；不认领一般稳定子形式主义。 |
| TOOL-069 · [低秩有限 L1 割字典](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/rank-parametric-l1-cut-dictionary-rigidity-uniqueness/README.md) | 从中心化二值割 Gram 的行空间抽取有限割字典，得到秩层扰动与满火花唯一性条件。 | 有限已标号 L1 度量；经典割锥/PSD/Welch 归前人。 |
| TOOL-070 · [Frattini 拟阵共用色打包](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/frattini-matroid-pinning/README.md) | 把各素数分量的 Frattini 秩差合并为统一拟阵打包，获得真正共享且互不交色的生成树。 | 有限幂零群正则右作用；不解决一般匹配问题。 |
| TOOL-071 · [射影无周期唯一和因子构造](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/projective-tilings/README.md) | 在有限域六维空间结合两个整线因子构造满秩无周期唯一和铺砌。 | q>2，六维；循环因子归 Krotov，不声称最小维数。 |
| TOOL-072 · [prime-local 多项式插值](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/cofinite-rational-equal-weight-polynomial-moments/README.md) | 逐素数用 Z_(p) 有理插值与实正性组合，确保开放域内有理矩的所有充分大等权基数。 | 开放域和指定有限多项式；重复点允许；与整数格周期互补。 |
| TOOL-073 · [紧算术群分量局部矩格](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/compact-arithmetic-group-moment-lattice-components/README.md) | 利用实连通与 p-adic 开子群，把每个非空局部开集的整数评价跨度扩展到整个分量。 | 指定兼容群嵌入、解析/连续评价及紧 p-adic 闭包；分量间周期可异。 |
| TOOL-074 · [算术部分割的局部—实不提升](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/arithmetic-multicut-local-real-nonlift/README.md) | 限制实际子集割秩测试而非完整拟阵，编译射影关联以分离 2-adic 可行与实可行。 | 固定模2、整数张量、选定16割、零 Euclidean 误差；不推论所有割。 |
| TOOL-075 · [带标记 Catalan 树删除 transversal](https://github.com/Destopirow/almost-avoiding-permutations/blob/main/README.md) | 规范删除见证把固定删除额度的计数编译成有限标签树方程，分离未标记 Catalan 状态。 | 231 近避免及所证子类；321 采用另一套 RSK 机制。 |
| TOOL-076 · [RSK 固定尾部的加权 Vandermonde 消零](https://github.com/Destopirow/almost-avoiding-permutations/blob/main/README.md) | Greene 界把删除距离化成固定形状尾；钩长和加权 Vandermonde 双零消除确定生成函数所在域。 | 固定额度的 321 近避免；RSK/Greene/钩长公式均为前人。 |
| TOOL-077 · [边界保持 Galois transvection](https://github.com/Destopirow/tate-root-log-shells/blob/main/README.md) | 保留指定根域及预选 theta 值，通过共轭根域关联计数与 transvection 同时到达局部壳边界。 | 显式 tame 局部域及有限标签；不是 IUT admissibility 或 abc 证明/反驳。 |
| TOOL-090 · [多重比率禁形的互易权覆盖](https://github.com/Destopirow/erdos-168-infinite-density/blob/main/README.md) | 将乘法禁形化为光滑数格点覆盖和互易权证书，分离自然/对数/上自然密度。 | 规定乘法比率族；有限极限先例归原作者，ρ 的无理性未证。 |
| TOOL-091 · [ATG 路径割积分的周长容斥](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/atg-path-graph-state-gaussian-cut/README.md) | 由二元横割秩及连续子路径的交替凸包差，将原始 Gaussian 割积分化为周长交替和。 | 平面路径图状态；原 ATG 定义归 OpenAI，此处为特定转移公式。 |

## 有限决策、动态规划与量子信息

| ID / 工具 | 可复用机制 | 已证适用范围与边界 |
|---|---|---|
| TOOL-024 · [加权张量 Gram 提升](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/weighted-tensor-gram/README.md) | 指定中心化张量的可行性等价为布尔格网络流，可迁移到量子对冲、列表排除和差异度。 | 仅所述构造，不等于任意 Gram 解或一般 SDP。 |
| TOOL-025 · [重叠窗非负补权编译](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/permutation-r-one-shot/README.md) | 重复边界字母消去非预期跨窗匹配，补权及有限域矩编码未知排列。 | 固定 R 反馈的一次问法，精确领先指数；非自适应全游戏。 |
| TOOL-026 · [反馈分割前沿与历史计数商](https://github.com/Destopirow/open-math-notes/blob/829e348acf7ebc5f12107aa271247c3a25c33d61/guess-number-arena-optimal-policy/menu-quotient/MENU-COUNT-QUOTIENT.md) | 同费同史分割保留细化极大前沿，按等前沿聚类且保留各类未使用长度数。 | 需合法查询的完整覆盖、一次性新鲜费；历史更新不等价时重证。 |
| TOOL-027 · [计费树加权分层包络](https://github.com/Destopirow/open-math-notes/tree/424b4455edd9589692e71842e6bb69fec415e15f/guess-number-arena-optimal-policy/priced-layer-envelope) | 以有限层的容量与价格包络组合计费决策树，并给出原子上界。 | 限定外层树模型；具体隐藏状态的单独策略仍需核验。 |
| TOOL-028 · [共同动作与历史费用容量证书](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/shared-action-history-dependent-capacity-certificates/README.md) | 把公开状态、真实共同动作、同时合法分支及费用编译成容量树和对偶证书。 | 外层抽象；不可删掉不方便的真实回执；不是原游戏精确求解器。 |
| TOOL-029 · [可定义自适应查询的维数下降](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/definable-adaptive-query-dimension-drop/README.md) | 利用 o-minimal 维数与坏查询一致有限性，确定性精确标量查询最坏在 d 与 d+1 之间。 | 任意不同参数等回执阶只有有限个；不保证数值稳健或算法复杂度。 |
| TOOL-030 · [加法纤维协方差素因子分解](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/additive-fibre-covariance-prime-factorization/README.md) | 条件交叉协方差迹图的连通分量恰为真实联合后验的最细独立块；可堆叠适应历史。 | 原因素独立，有限正质量，真实精确加法观测；非一般成对独立判据。 |
| TOOL-031 · [盒胞腔签名压缩](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/box-cell-compression/README.md) | 相同坐标盒成员签名只留 min(b,q) 份；同一删减贯穿滤过保持持久模。 | 保持单纯同伦，不保最短路或总状态数。 |
| TOOL-032 · [星图重染色顺序代价](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/star-list-recolouring-metric/README.md) | 把中心访问顺序分解为稳定叶访问罚与定向叶先后罚，再以子集动态规划精确求距。 | 普通星图、叶表恰两色、逐点合法重染。 |
| TOOL-033 · [端点缺陷模式与 sweep 障碍](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/sweep-barrier-tool/README.md) | 端点局部赋值模式把单调翻转化为顺序障碍；稀疏扩展放大与任意翻转之间的差。 | 指定离散有符号能量模型；不推论热混合时间或铁磁体。 |
| TOOL-034 · [局部酉单项式压缩](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/local-unitary-monomial-compression/README.md) | 重复编码的任意单物理 qudit 酉重叠最大值精确化为逻辑置换及相位。 | 重复长度≥2，纯态及单物理局域酉；非共同控制、噪声或一般编码。 |
| TOOL-035 · [二元熵缺口转移](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/entropy-gap-transfer/README.md) | 将二元后验与指定 qubit ensemble 的缺口约束化为一维矩问题及精确相对曲率表。 | 二元或指定 qubit；不普遍推广任意熵和高维态。 |
| TOOL-036 · [带容差序数简单形解码](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/robust-local-ordinal-simplex-coloring/README.md) | 稳健归一化平方距离局部比较编码图着色，给出可舍入恢复。 | 所述模板与正容差；一般精确 NP-hard 性已有。 |

## 凸几何、实代数与体积算法

| ID / 工具 | 可复用机制 | 已证适用范围与边界 |
|---|---|---|
| TOOL-037 · [凸纤维消元](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/convex-fiber-elimination/README.md) | 在变量—因子森林上做凸截面消息消元，给体积和 Gibbs 积分相对有理上下证书。 | 显式有界有理多面体、固定因子元数、关联森林；非一般循环或有符号析取。 |
| TOOL-038 · [非负装填体关联树宽](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/fixed-incidence-width-packing-volume/README.md) | 坐标归一化、舍入和树分解得到确定性相对体积 FPTAS。 | 固定关联树宽、非负系数、环境体积；不要求固定行元数。 |
| TOOL-039 · [Brunn 正曲率补片](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/busemann-petty-fifth-brunn-local-patch/README.md) | 每个中央截面的一个正曲率局部补片产生全局统一强凸 gauge 界。 | 原点对称，n≥3，每中央截面须有好点；非任意粗糙体。 |
| TOOL-040 · [余子式线性化与秩一精确修正](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/rational-affine-orbit-cofactor-rank-one-calibration/README.md) | 在有理分片仿射约束单元内用秩一方向使行列式精确仿射，稠密有理化仍保测量。 | 需有理秩一切向且行列式导数非零；不是一般非线性有理逼近。 |
| TOOL-041 · [正基变换轨道提升](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/volume-polynomial-positive-orbit-lifting-planar-interior/README.md) | 通过目标系数空间正 GL 变量替换轨道，将平面混合面积内部目标提升到正则光滑见证。 | 平面 full mixed-area 内部；高维轨道未必满，不覆盖全部边界。 |
| TOOL-042 · [全参数曲率 jet 正则化](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/volume-polynomial-uniform-jet-regularization-degree-lifting/README.md) | 以多组独立局部曲率 jet 与代数维数控制，使有限维度数承载族所有参数同步正则。 | 需要连续局部实现截面或度数族；二元严格对数凹情形闭合。 |
| TOOL-043 · [混合体积二阶法向符号修复](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/mixed-volume-second-order-symbol-exact-fibre-repair/README.md) | 局部高频支持变分、精确核投影与二阶锥对偶得到奇异见证的同纤维修复。 | 满足给定法向符号判据；非所有奇异见证。 |
| TOOL-044 · [绝对值骨架与极射线](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/d4-projection-boundary-polar-ray-reduction/README.md) | 将绝对值等式零集上的真实顶点、边化成符号极射线结构。 | 指定正负系数与极体骨架条件；不独立解决全部正边界精确比例。 |
| TOOL-045 · [饱和截面的混合张量转移](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/rogers-shephard-saturated-section-mixed-tensor-transfer/README.md) | 把达到 Rogers–Shephard 等式的截面结构变成全部混合系数转移及有理锚恢复。 | 饱和设置；不声称新 Rogers–Shephard 不等式。 |
| TOOL-046 · [偶锥体积的固定维 bit 重建](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/even-cone-volume-bit-algorithm/README.md) | 量化支持比后得到多项式 bit 复杂度的有理多面体残差认证。 | 固定维、偶离散有理数据；高维依赖已公开 OpenAI 091，上游未自行重跑（C/D）。 |
| TOOL-047 · [真实连接骨架观测容量](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/connected-gate-observation-capacity/README.md) | 以曲桥与直线读数的不同极限分离连接成本和新增体积，得到固定骨架容量。 | 数学测度与指定连通开集模型；非一般工程模型。 |
| TOOL-078 · [多体独立法向补片插值](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/full-multibody-mixed-volume-tensor-rational-fibres/README.md) | 跨不同未知凸体安排全局不交法向补片与曲率 jet，给全混合体积 tensor 微分泛型满秩及有理精确纤维。 | 固定 n,r 的光滑正曲率元组开稠密点；不覆盖所有边界/Lorentzian 多项式。 |
| TOOL-079 · [嵌入维数稳定的余子式提升](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/subspace-mixed-surface-arithmetic-stabilization-cofactor-lift/README.md) | 额外自由互补行的面积向量变换消除行列式开根算术障碍，匹配给定有理体积与混合面数据。 | 跨度 k 的有理子空间探针；n≥2k+r−1 且 n>k，不覆盖满跨度。 |
| TOOL-080 · [有限平移铺砌的中心秩产品分解](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/finite-translative-tiling-product-classification/README.md) | 真实中心集的仿射秩决定非平凡一维平移因素，以单侧面迹引导产品分类。 | 凸目标、正体积 regular-closed 探针、有限平移且内点不交。 |
| TOOL-081 · [体积等号剥离与原子矩运输](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/homothetic-finite-tiling-rigidity-and-stability/README.md) | 积分体积上界的等号迫使真实有限平移铺砌，剥离确定均匀原子律；固定对的缺口控制 W₂。 | 指定紧凸目标/探针或零边界正则探针；变动形状只得紧性，无统一形状率。 |
| TOOL-082 · [六扇区围栏面积亏量](https://github.com/Destopirow/pentahex-fence-597/blob/main/README.md) | 联系人中点多边形加 Pick 定理、六扇区整数负载动态规划与临界内部占据排除。 | 22 自由五连六边形、单个有界连通孔；不自动推广其他拼块。 |

## 概率、解析与逆问题

| ID / 工具 | 可复用机制 | 已证适用范围与边界 |
|---|---|---|
| TOOL-048 · [有理直线方向刚性](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/rational-stieltjes-fantappie-direction-and-curvature/README.md) | 正测度方向的一元有理 germ 强制多元有理性，由 Hankel 条件控制有理方向。 | 实解析 germ；经典 Fantappié 和光滑可积分类归前人。 |
| TOOL-049 · [固定支撑曲孔径逆估计](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/fixed-support-single-curved-aperture/README.md) | 正曲率孔径的驻相主项及支撑约束弥补 Fourier 零点，得锐 Sobolev 阶 (n+1)/2。 | 已知有界支撑、全平移、光滑严格正曲率；不等于有限读数噪声模型。 |
| TOOL-050 · [协变图符号采样图](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/restricted-covariogram-sign-graph/README.md) | 近球凸体的相互作用补片编码二元符号，取样位移化成图识别。 | 构造的校准光滑族，非一般 covariogram 反演。 |
| TOOL-051 · [成对观测奇关系判据](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/paired-observation-odd-relator/README.md) | 解析对合生成的奇长单位词等价于 f+f∘J 的统一范数线性控制。 | 紧连通正维解析流形；物理三源的非线性结果仅相对圆盘。 |
| TOOL-052 · [自由噪声受控反卷积](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/controlled-deconvolution-invariant-covariance/README.md) | 用控制矩阵共同 PSD 不变量的半正定可行性判定普遍的信号噪声分离。 | 紧支撑信号、独立任意噪声、精确边际律、基准控制可逆。 |
| TOOL-053 · [重叠子空间卷积分解](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/overlapping-subspace-convolution-rigidity/README.md) | 通过私有纤维正性和暴露倾斜识别重叠子空间的紧支撑独立成分。 | 真正和分布、固定子空间及文中刚性条件；非一般 ICA。 |
| TOOL-054 · [真实联合距离矩与 Gram](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/joint-distance-moment-tomography/README.md) | 同源 iid 元组的平方距离构造 Gram/平方单纯形矩，用于密度上界模型判别。 | 真同一元组；不能用彼此独立的成对距离替代。 |
| TOOL-055 · [Gaussian 参考资源的 Schur 分离](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/gaussian-packet-reference-resources/README.md) | 独立单位参考的共同 GL 行空间图表恢复绝对 Gram，Schur 余维给不可辨识门槛。 | 指定参考设计完整分布；q≥N 且 r≥q；非有限样本。 |
| TOOL-056 · [已知边际加权矩断层](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/weighted-marginal-tomography-continuous-fibre/README.md) | 已知边际排除共线零矩支撑，把未知正权的 k 原子模型所需全矩次数降到 k。 | 固定坐标边际及完整矩；CB 几何归前人，不是单标量探针。 |
| TOOL-057 · [单轨 Gaussian 衰减层级](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/gaussian-rate-one-track-fourier-identification/README.md) | 沿指数衰减轨迹按独立速率分离级数，精确复 Fourier 识别 iff 速率有理独立。 | 紧支撑源、已知轨迹和任意开弧复数据；不声称噪声稳定。 |
| TOOL-058 · [正随机凸包边际的最近面机制](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/random-convex-hull-positive-margin/README.md) | 最近面见证和符号平均锥消除转化为单个径向—投影乘积尾。 | 独立 Haar 方向、任意相依正半径且独立于方向；不含 Wendel 零原子。 |
| TOOL-059 · [有限复杂度 holonomic 探针的别名构造](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/random-convex-body-holonomic-probe-alias/README.md) | 比较有理 Fourier 递推与真定面积系数球的谐多项式维数，构造有限深度等观测随机体。 | 固定复杂度、平面正曲率中心对称近圆族；无界多边形菜单可识别。 |
| TOOL-060 · [解析剪影的圆截面乘积理想](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/analytic-silhouette-exact-tube-exponent-adaptive-kernel/README.md) | 确定多个大圆截面限制的精确分次核，据此预算自适应观测及尖锐指数。 | 注册三维固定体积、指定复球管解析先验。 |
| TOOL-061 · [两叶椭圆符号与 Fredholm 路径](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/projection-area-centroid-generic-minkowski-path-fredholm/README.md) | 投影面积与未归一化一阶矩的联合线性化，以双叶符号和解析 Fredholm 路径给局部泛型反演。 | 全方向同一注册框架，光滑正曲率参考；局部而非全局或有限采样。 |
| TOOL-062 · [注册方向通量与子式直化](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/registered-directional-flux-packets/README.md) | 旋转不变冲击半径得到 Haar 正端点；真实交叉的剪切标定用方向矩与子式条件。 | 共同内球横截裕量与规定图射线；不能把有号、正通量混同。 |
| TOOL-083 · [匿名 rank-3 谱的局部特征读出](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/local-rank-three-spectral-measure-reconstruction/README.md) | 用秩3余弦核的三个谱值恢复特征函数反射数据，并求精确弱距离模数。 | 完整局部频谱、紧支撑或有限指数矩；只到平移和中心反射。 |
| TOOL-084 · [单热快照的 Sidon 幂轨设计](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/one-snapshot-heat-sidon-tensor/README.md) | 沿整数幂轨道将真实热扩散的二次指数编码成不同和频，控制未知紧支撑源项。 | 常 SPD 扩散率、固定已知正时间、非负紧支撑初值、2m₁>m_d，成对和互异。 |
| TOOL-085 · [随机行的体积 pivot 低谱尾](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/random-row-spectral-tail-volume-pivot/README.md) | 用古典体积 pivot 选择把随机角秩损失化为标量投影乘积及补集的有限优化。 | 固定维、独立 Gaussian/球方向、独立或单项式相关尺度；主常数仅严格尺度支配情形。 |
| TOOL-086 · [有限混合的指数符号预算](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/lognormal-mixture-sharp-real-moments/README.md) | 用相消指数和的符号预算与对称指数构造识别至多 k 个 lognormal 的全局最少普通矩。 | 4k−2 正整数矩，给定有限混合族；不解决不受限矩问题或稳定性。 |

## 谱理论、图与随机过程

| ID / 工具 | 可复用机制 | 已证适用范围与边界 |
|---|---|---|
| TOOL-063 · [历史旋转 ζ 阶奇偶门](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/historical-rotation-zeta-parity/README.md) | 对称幂分解为旋转字符的加权历史矩阵；整数闭路相位关系决定奇阶门。 | 有限强连通有向多重图、平面旋转；非一般 JSR。 |
| TOOL-064 · [SL₂ 原始闭路谱解码](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/sl2-zeta-primitive-spectral-decoder/README.md) | 双变量 ζ 系数经迹部分分式与 Chebyshev 推前 Möbius 反演，恢复按长度原始循环谱重集。 | 精确有理函数、SL₂(Q)；不识别具体循环身份。 |
| TOOL-065 · [单谱编码探针](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/one-spectrum-coded-probe/README.md) | 选可校准有理顶点耦合，使一份完整谱编码带标签 metric multigraph。 | 有可访问标签、边数上界、精确完整谱；整数时滞只互易指定模型。 |
| TOOL-066 · [两谱秩一校准](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/two-spectrum-rank-one-calibration-real-inverse/README.md) | 已知 rank-one 校准跨基准每个特征方向即可从两份秩一加载谱恢复 xxᵀ。 | 已知简单实对称基准；非一般相位恢复。 |
| TOOL-067 · [高阶代数谱支接触与 Wronskian 门槛](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/discrete-markov-single-count-general-finite-upper/README.md) | 用代数 eigenbranch 高阶接触、Wronskian 重数预算和常比组，恢复一次充分长平稳计数的主子式。 | 所有有限不可约链的完整概率律；极大的充分上界，不是最优或采样算法。 |
| TOOL-068 · [匿名标签、双锚 holonomy 谱逆](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/directed-vertex-tilted-spectral-inverse/README.md) | 以顶点倾斜谱匿名标签、双锚 holonomy 和 active-factor 排除反演正有向矩阵族。 | 指定正非对角率、固定损失和真实倾斜矩阵；非任意有向矩阵。 |
| TOOL-087 · [历史张量 ζ 的首返首极点修正](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/tensor-zeta-directional-first-pole-displacement/README.md) | 以 Schur/Feshbach 消元和首返指数差分离最邻极点趋近1的方向依赖首项。 | 分别针对互易、严格首返差、共同非负基等模型；非一般受限 JSR 算法。 |
| TOOL-088 · [顶点倾斜森林谱的模块替换](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/vertex-tilted-forest-spectral-module-replacement/README.md) | 把非零 Laplacian 谱因子与统一邻居连接转换成可替换多项式模块，放大非识别族。 | 对称非负带权图与实际顶点倾斜；不声称一般图谱唯一性。 |
| TOOL-089 · [Catalan 加权首返矩阵谱分离](https://github.com/Destopirow/bounded-gap-132-avoiders/blob/main/README.md) | 高维状态块化为低维首返矩阵，用统一 Catalan 权证书把无限参数谱比较和有限证书衔接。 | 指定 132 避免块、固定 adjacency m；一般谱归约非自动。 |

## 第三轮补登记：图论、代数、概率与逆谱

| ID / 工具 | 可复用机制 | 已证适用范围与边界 |
|---|---|---|
| TOOL-092 · [中心环面相位修复](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/centered-toroidal-core-four/README.md) | 把椭圆体复相关矩阵的秩/相位条件组合成全局中心半径约束，并跟踪 SIC 等号轨道 | 四阶复相关矩阵；非一般维数的 Grothendieck 常数 |
| TOOL-093 · [切点所有权与局部可扰动证据](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/block-graph-property-p/README.md) | 借块树与切点所有权实现边/三角形分解判据，构造能用对角变量调节的逆零对角证据 | 有限简单块图；因子判据本身已有 |
| TOOL-094 · [对称双随机凹变换矩阵](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/entropy-vector-majorization/README.md) | 从凹函数的割线差商显式构造对称双随机矩阵实现归一化主序 | 有限概率向量、f 非负凹且 f(0)=0 |
| TOOL-095 · [Laplace 迅变时间窗判据](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/graphon-laplace-connectivity-window/README.md) | 以度 Laplace 变换的迅变、倾斜弹性与低度质量等价刻画随机图过程的乘法时间窗 | 规定图核连通、低度尾 o(t)；非其它性质的普适窗口 |
| TOOL-096 · [Artin–Gorenstein 退化分支抬升](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/gvd-degenerate-condition-redundancy/README.md) | 用局部 Artin–Gorenstein 自内射性结合逐分支平坦退化推出等根分支重合及递归条件冗余 | GVD 规定替换条件；非任意 CM 理想 |
| TOOL-097 · [Radon 联合投影矩阻碍](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/square-magnitude-first-variation/README.md) | 方向逐点最优的有符号投影测度必须共享由原测度二阶矩给出的二次型，从不兼容性推出严格联合能量差 | 欧氏平方 magnitude 初始斜率；不是任意凸体完整 magnitude 公式 |
| TOOL-098 · [行列式活跃边界分块的直接铅笔下界](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/absolute-ppt-minimum-direct-pencil/README.md) | 构造各不同行列式类独立活跃的光滑代数边界片，迫使任意直接矩阵铅笔具有必要因子与最小阶数 | 绝对 PPT 谱直接仿射 Hermitian 判定；不推 SDP lift 下界 |
| TOOL-099 · [成对谱域高度消去](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/discrete-markov-single-count-polynomial-visit-upper/README.md) | 完整 resolvent 部分分式处理重特征值，成对比较置于子域而非全分裂域控制高度，用消去证明多项式观测门槛 | 全体有限不可约链精确一次计数；区分 TOOL-067 高阶局部接触方法 |
| TOOL-100 · [有色压缩有限模板优化](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/transversal-factor-templates/README.md) | 保持禁止彩色同态与密度的 Zykov 克隆、孪生类压缩，把渐近横截因子问题压到有限代数模板 | 固定有限 F；经典克隆原理归前作，非高效算法 |
| TOOL-101 · [有序需求 Hall 转移](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/split-double-star-domatic/README.md) | 将有序行差控制变成未获指定颜色的点对需求，每个未用种子限制需求度，通过 Hall 匹配一次补齐 | 分裂图 clique/independent 结构；非一般支配分解 |

## 第四轮：组合与量子、谱、凸几何及逆问题模块

| ID / 工具 | 可复用机制 | 已证适用范围与边界 |
|---|---|---|
| TOOL-102 · [双层实际仿射接触旗](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/actual-f11-contact-flag-code-normal-form/README.md) | 以 C⊂C′ 的偶关系码与双层列距条件同时恢复物理点集及方向商，避免虚假独立投影色 | 有限二元点集/小割代价；关联 TOOL-014 的扩展，多重码旗而非单一关系码 |
| TOOL-103 · [自适应连续幅编码与单符号探针](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/adaptive-diagonal-energy-amplitude-one-sign-probe/README.md) | 先从连续对角幅值的同次幂信息恢复绝对量，再由数据决定末次加载读取符号合同类 | 任意实对称矩阵，允许末次自适应；区别固定多项式单 knob |
| TOOL-104 · [变秩条件期望与 rank/unrank 寻址](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/addressable-growing-rank-turan/README.md) | 确定性良好 Turán 系统描述可直接计数、随机访问和查询覆盖地址，统一处理增长秩 | n 值多项式，固定模板/存在系数归前作 |
| TOOL-105 · [可寻址残差覆盖构造](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/addressable-insertion-covering-sequences/README.md) | 将残差构造成可排序可读的循环结构，一次建立目标→覆盖地址和地址→窗口双向访问 | 插入半径及字母表固定；已有 necklace/patching 技术归前作 |
| TOOL-106 · [互易极点的奇异方向接触图](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/adjoint-reversal-zeta-polar-prefactor/README.md) | 只保留范数最大边的匹配顶奇异方向，刻画偶幂转移极点归一化后的前因子 | 逆边转置和顶奇异值简单；非任意张量容量 |
| TOOL-107 · [五点残余割的谱电路](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/affine-five-cut-residual-extension-spectral-circuit/README.md) | 以真实 A5 的平面外点或四维单纯形把 Fourier 高幅位置写为商中的单 coset 或五元 circuit，配合 B14 幅级过滤 | 自补二元仿射码最小割5；实际物理配准，不把谱当独立选择 |
| TOOL-108 · [高密度关系列的删除陪集](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/affine-high-rate-deleted-coset-classification/README.md) | 零和无三元依赖列借小加倍引理落到指数二陪集，转为偶零和删集的完全分类 | n>(2/5)2^r、相应 r≥4；既有加倍引理作为输入 |
| TOOL-109 · [真最小割残余与零和校验](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/affine-residual-code-zero-sum-parity-check/README.md) | 对含全一字的真实最小码字删支撑，精确残余秩后转无短电路零和列集合，直接调用组合极值分类 | 经典 residual code 参数是前作；这里是实际仿射点层接入与零和转移，作为方法模块 |
| TOOL-110 · [代数 Fourier 孔径极点—理想规则](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/algebraic-fourier-aperture-density-threshold/README.md) | 对非线性不可约观测曲线封闭反射并取因子积，以最高/最低项次数差刻画分片多项式的消失障碍 | 平面有界多边形分片密度、真实复 Fourier 开弧；允许非有理曲线 |
| TOOL-111 · [完美量子测试的双端点规范形](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/amr-pure-rank-one-normal-form/README.md) | 纯准备秩一测量的匹配支持通过广义特征值端点和最大纠缠 Bell 替换保留上闭确定事件，附抽象 cylinder endpoint 工具 | 可改变 verifier；非固定测量和一般成功概率 |
| TOOL-112 · [有理 AMR 谐波 SDP 清隙](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/amr-rational-harmonic-sdp/README.md) | 把 Boolean 谐波块分解显式有理化并证明定量 clearance，弱 SDP 优化得到可认证加性阈值近似 | 1≤k≤n/2；谐波/SOS 先例，非精确边界决策 |
| TOOL-113 · [匿名坐标表单仿射标量矩](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/anonymous-coordinate-list-moment-recovery/README.md) | 在边际坐标多重集之外加入一随机线性组合的标量矩以配对真实点，处理重复根及有限间隙稳定性 | 有限等权多重集；不等于体积测量或无限点过程 |
| TOOL-114 · [平衡走步类型直方图多面体](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/balanced-transit-polytope/README.md) | 把有色局部 walk 类型直方图的有限支持与宿主构造组合，得到有理可达域与连通实现门槛 | 固定度和步长、普通 walk；既有 semilinear 结果归前作 |
| TOOL-115 · [barcode 桥边的二阶分量遗忘](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/barcode-signature-bridge-components/README.md) | 将端点重叠图的桥类型消去，只保留环边类型和不交对顺序，区分二阶 signature 不可约分量 | 有标记连续 cumulative naive 模型，非排序或高阶全分类 |
| TOOL-116 · [双指数正切线级数—有理包络](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/bernoulli-factory-double-exponential/README.md) | 使用正 tangent-series 分解、阶乘尾的有理几何上界与 Poisson thinning，实现精确无浮点 Bernoulli factory | 公平辅助位及给定参数；复用经典 thinning，无任意函数工厂保证 |
| TOOL-117 · [抽象脊函数的平衡进位压缩](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/binary-carry-tomography/README.md) | 四个真实中心化脊通道的二值差强制 quotient carry 结构，获得最小支撑与等号分类 | 有限阿贝尔群，全部四通道非零；素数已指定代表情形归前作 |
| TOOL-118 · [分支交平坦权与惯性 XOR](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/binary-inertia-kodaira-threshold/README.md) | 把超平面交平坦的余维、重数、惯性标签 XOR 压成 weight，临界分支数时由 weight-one 张成决定 Kodaira 维 | 连通 elementary abelian 二覆盖，固定 M=2d+3；经典 log-resolution 归前作 |
| TOOL-119 · [自适应半均值转录与真实二值反例](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/binary-layer-adaptive-weighted-readout/README.md) | 对实际适应性选的每个核先给一半均值，再用 Hobby–Rice 消零构造两个等转录补集，避开选择函数连续性假设 | 单线有限区间二值占据；Hobby–Rice 经典，适应性真实模型为应用 |
| TOOL-120 · [中心对称平移并悬挂](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/centrally-symmetric-translate-suspension/README.md) | 在高一维用固定带中心对称结构的凸体和少量额外平移实现有限并的悬挂同伦 | 固定有界平移族；非任意同伦类型完整分类 |
| TOOL-121 · [标号块打包的矩秩阻碍](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/codim2-projection-block-packing-linear-rank-obstruction/README.md) | 以标号块而非独立单点作矩秩下界，结合 L¹ 球割收紧 marked-flat 大小至线性，排除真实投影表闭包 | codim2 full-spark Lorentzian 表，允许非单纯辅助体；不声称最小反例 |
| TOOL-122 · [极帽行空间支撑与定向面复形](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/codim2-projection-polar-cap-rowspace-face-complex/README.md) | 从实际余维二坐标投影的极帽导出行空间非负支撑及面复形条件，统一推广至任意秩 | 此前秩三障碍归 Folkerts；工具不等于一般投影猜想解决 |
| TOOL-123 · [符号 pivot 的矩秩抵消](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/codim2-projection-signed-pivot-bipyramid48-obstruction/README.md) | 保留非零符号矩作为额外枢轴，得到不靠简单顶点的 dual rank obstruction | 真实投影表闭包，通用双锥例；与简单顶点消去不同 |
| TOOL-124 · [正系数多 Gram 的 SDP 编码](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/commuting-diagonal-multi-gram-sdp-universality/README.md) | 添加 PSD 总和 slack 并平移各线性行系数为正，再按块 Gram 实现任意有界有理 SDP | 交换正对角 metrics；不等于单矩阵三 slack |
| TOOL-125 · [仿射作用共用色的模秩缺额预算](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/coprime-affine-pinning/README.md) | 组合素数与模秩缺额、色约束下的 matroid packing，一次为 coprime affine/幂零 Hall 作用给对数预算 | TOOL-070 的结构化延伸；经典 Frattini/拟阵并归前作 |
| TOOL-126 · [循环覆盖局部差分和反周期校准](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/cyclic-interval-antipodal-cover/README.md) | 沿加 k 的轨道积分有限差分，反周期约束固定核常数，再判整二值提升；避免全局卷积逆 | 有限偶长度 cyclic covers，反周期指定背景；附多 spike 确切可行性 |
| TOOL-127 · [逐素数幂的相位图拼接](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/cyclic-phase-gluing/README.md) | 将有限循环群上稀疏信号的局部 pair orbit 和互相关还原为各活动素数幂层连通图，再统一平移相位 | 允许零频支撑/抵消；完整 pair-orbit 旧拼接归前作 |
| TOOL-128 · [关系码定义的共方向碰撞图](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/d9-weighted-high-rank-c8-code-collision-graphs/README.md) | 将实际 C 标签间的差嵌入偶空间 E/R，使用共享方向 D 的单射与碰撞约束代替全 GL(W) 枚举 | D9 高秩 C8；区别前述双层接触旗，非任意物理全局可行 |
| TOOL-129 · [保持度律的双胞复制与素标倾斜](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/weighted-spanning-tree-all-n-nonisomorphic-aliases/README.md) | 从真实 K5 alias 通过 twin-copy 扩维，再以素数标签的顶点 tilt 打破所有权图同构而保留全部度概率 | 完整正权生成树，双胞公式旧有；不分类所有纤维 |
| TOOL-130 · [Følner 局部核与极点稀疏化](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/multi-lattice-tilings/QUESTION-3.md) | 以共同平移群的大 Følner 块比较变量数/周期方程，反证极端非负解的支撑体积过大；有限块给闭支撑逼近 | 任意有限满秩格，非一般连续 LP 最稀疏解保证 |
| TOOL-131 · [径向逆层支路计数与角矩门](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/near-sphere-helmholtz-angular-ambiguity/ZONAL-BRANCH-COUNT-ANGULAR-IDENTIFICATION-GATE.md) | 将真实 zonal 截面的逆支路及矩符号变化联系起来建立精确角度门槛，同时构造真实凸体碰撞 | 固定轴与原点、实际复 Fourier 频窗，非无注册散射 |
| TOOL-132 · [碰撞原子簇的区间 notch](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/near-sphere-helmholtz-angular-ambiguity/ZONAL-COLLIDING-PLATEAU-CLUSTERS-INTERVAL-NOTCH.md) | 不要求同体平台原子间隔，在双边 diffuse doubling 下以聚簇和 divided difference 构造同步真实矩 notch | 有限平台、质量下界；不与平台数稳定等同 |
| TOOL-133 · [解析纬度相位的低带精确纤维](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/near-sphere-helmholtz-angular-ambiguity/HELMHOLTZ-ANALYTIC-LATITUDE-PHASE-EXACT-LOW-BAND-FIBRE.md) | 在近球解析凸体的纬度方向设置相位，精确保持所有径向频率低角带且归一化后排除 Euclidean 同构 | 三维解析正曲率中心对称体、任意固定有限截止，不等于全角数据 |

## 第五轮补登记：精确编码、几何探针、复杂性及逆问题（21项）

| ID / 工具 | 可复用方法 | 适用范围与关联 |
|---|---|---|
| TOOL-134 · [积分 Hall 正规形与同签名网格修补](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/exact-grid-path-signatures/README.md) | 以 Hall 正规形、乘法封闭 CRT 及短整数交换子修补，将有理截断 signature 的网格可行性化为整除门槛 | 连续 BV、签名精确保持；已知幂零度量收敛非新 |
| TOOL-135 · [加权 simplex facet rounding](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/first-psd-phase-gaps/README.md) | PSD 相位松弛由加权面舍入控制全部目标，利用 Hopf-simplex 框架刻画锐例 | 首次复/四元数阶；与一般 Grothendieck 上界不同 |
| TOOL-136 · [随机仿射载体与内禀 Fourier–Laplace](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/gaussian-mixing-affine-carrier/README.md) | 从实际观测组直接恢复随机载体，再在载体内反演 Gaussian 混合，以微分消子给下界 | 秩有限混合，总体识别；非有限样本 |
| TOOL-137 · [主理想的符号一维压缩](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/distance-power-principal-ideal-all-order-rank-compression/README.md) | 真实解析凸曲面定义理想配合符号检验，把不定距离核秩精确化为 Hilbert 函数；[首次秩降](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/distance-power-algebraic-radial-rank-departure/README.md)为基础 | 足够小非零超越 ε 的指定代数径向曲面；非任意曲面或谱隙 |
| TOOL-138 · [真实多 Ewald 球壳矩理想](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/ewald-multishell-exact-moment-ideal/README.md) | 真实源反射补全物理球并取球多项式积，区分过原点因子，给出矩可辨识的精确消失理想 | 实紧支撑可积密度、已注册复 Fourier 开片；非强度/noisy |
| TOOL-139 · [有界未知法向词典的单 Ewald 轨迹](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/ewald-trajectory-bounded-face-normals/README.md) | 利用法向极点结构构造物理球上非平面有理轨迹，消除任意多胞元的复 Fourier 观测别名 | 三维分片常密度，联合无向法向线数有界；不同未知词典 |
| TOOL-140 · [指数卵形面多项式接触 jet 闸门](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/exponential-ovaloid-polynomial-contact-explicit-jet-bound/README.md) | 通过指数限制与局部接触阶精确/定量界，提供深度矩隐藏的有限 jet 截止 | 指定 S=|x|²+ηe^x₁=1；非任意解析体 |
| TOOL-141 · [多低维观测的共同微分消子](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/finite-low-dimensional-sensors-quasigaussian-aliases/README.md) | 有限 polynomial sensors 的共同有限 jet 消子，作更快衰减 Gaussian 的伴随扰动使真实概率密度精确别名 | d 维多项式到低维；保持强对数凹与有限矩，非任意光滑映射 |
| TOOL-142 · [圆锥曲线阻点伪森林归约](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/generic-conic-blockers-pseudoforest/README.md) | 真实 chord involutions 的非可见图变成伪森林，配合团划分和固定阻点计数 | 泛型阻点，圆/椭圆；古典 involution 归前作 |
| TOOL-143 · [热质量 singleton/pair 的三阶对比](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/grounded-graph-total-mass-tomography/README.md) | 用单点和对点 grounding 可控实验，低阶抵消后以注入三次项恢复加权 Laplacian | 固定初态/grounding；定时版需谱范数界 |
| TOOL-144 · [同位覆盖的 Cartesian 分数容量](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/homothetic-cartesian-fractional-capacity/README.md) | 一因子最优分数概率决定多次 Cartesian 幂的指数覆盖容量，结合半径约束检测多壳转变 | 多面体及半代数紧凸体精确；一般凸体仅左右极限界 |
| TOOL-145 · [五极帽伪圆盘 K5 障碍](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/illumination-twelve-vertex-polytope/README.md) | 共同内部目标正规化，pair-specific polar sections 产生真实球面 pseudodisks；排除无三重共同照明 | 三维真实凸顶点照明，非任意球面集合 |
| TOOL-146 · [四色膨胀负载的双标签消去](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/inflated-four-color-load-decoding/README.md) | 从一次特化分离颜色负载，再用双标签消去恢复带权核树边 | 不同正整数叶权、高膨胀；全色对称函数已有 |
| TOOL-147 · [分层精度最小割纠错](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/layered-difference-codes/README.md) | 把异模循环差分码按活跃精度层解码，从最小割与边互斥路径投票获得全误差擦除半径，不需分解整数 | 仅循环模结构；四状态 XOR 扩展 NP 完全 |
| TOOL-148 · [非可逆链双点 killing 循环符号纤维](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/markov-cycle-space-pair-killing-path-calibration/README.md) | 有限标量 killing 实验将符号不确定性转到循环空间，诱导路径同步进一步校准 | 指定有限观测；完整占据律及泛型时间反转归 Pemmasani |
| TOOL-149 · [Turán 层单排除修复](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/mds-stopping-redundancy-turan-repair/README.md) | 把给定 Turán layer 确定性可寻址扩展为 single-exclusion，中央秩只添低阶块，再形成 MDS 校验行列表 | 非未知 Turán 最优的多项式求解 |
| TOOL-150 · [单面混合体积线性支撑探针](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/single-facet-mixed-volume-support-probe/README.md) | 真实凸探针只有一个正面积面，余面积测度平衡散布，第一混合体积系数线性反演支撑值至平移 | 旋转已知探针；有限无原子探针不提供统一 Lipschitz |
| TOOL-151 · [单非线性对角 knob 主子式全编码](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/single-scalar-diagonal-sweep-principal-minor-tomography/README.md) | 以不同成长度标签分离代数特征支；高阶迹恢复整个谱曲线，再用二进制加载恢复全部主子式 | 任意实对称 A 至对角符号合同；经典等价判据已知；与自适应幅度 TOOL-103 不同 |
| TOOL-152 · [静态消元亏损的 join 法与真 fill 证书](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/static-elimination-deficit-and-minimum-fill/README.md) | 用可高效计算的顺序静态成本及精确 join law，为明确条件下持久 chordal fill 提供尺寸证书 | 不普遍比较静态与真实填充，不是精确补全算法 |
| TOOL-153 · [有界高度秩二 PSD 稀疏恒等测试](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/symmetric-rank-two-bounded-height-sparse-hitting-set/README.md) | cut rigidity 配合 Wronskian，O(n⁴) 多齐次或 O(n¹⁰) 任意≤4项多项式的有理 rank≤2 PSD hitting set，坐标高度绝对有界 | 经典 Wronskian 归前作，非稳定性或评价成本界 |
| TOOL-154 · [真实四格直方图的三元偶提升](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/ternary-parity-lift-four-cell-histogram-carry/README.md) | GF3 余项仿射码、最小非负偶代表和二项式 carry，处理实际角色分离的加权 mask 局部占用 | D9 真实加权物理卷积层；非整体可行证明 |

## 第六轮补登记：代数判定、盲反演、几何测量与离散编码（20项）

| ID / 工具 | 可复用方法 | 适用范围与关联 |
|---|---|---|
| TOOL-155 · [有限 Veronese 网格的正维子积判定](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/multivariate-schwartz-zippel-full-reducibility/README.md) | 以块多项式度数界及有限网格评价核生成正维代数集合，Bézout 排除有限零集 | 代数闭域、任意有限多项式系统；非多项式时间 |
| TOOL-156 · [隐式 S–T 路集合的 BFS 子树贪心 oracle](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/chordal-coarse-menger-sharp-radius/README.md) | 在 chordal 宿主上无需列举所有路径即可调用既有子树贪心，还以 terminal gadget 给固定门槛锐例 | 已有存在界及支架贪心归前作，新增隐式算法与锐性 |
| TOOL-157 · [真实前景端点数据的无缝椭圆兼容性](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/depth-endpoint-front-hemisphere-elliptic-sharp-stability/README.md) | 三张观测矩 T0,T1,T2 的兼容性消除半球边界外推损失，在任意固定光滑凸参考小邻域 H^−1/2 双 Lipschitz，C⁴先验 Hausdorff 8/11 锐 | 仅真实 front 注册开半球、3维正曲率、小邻域 |
| TOOL-158 · [弦两端二阶矩的余弦反卷积](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/depth-endpoint-second-moments-global-convex-reconstruction/README.md) | 从真实双面端点与 shadow 面积构造逐分量 cosine-deconvolved 数据；全方向全局恢复凸体 | 光滑正曲率、注册端点；不声称最少矩数或单影足够 |
| TOOL-159 · [尖锥分割与固定支撑的尖锐 Sobolev 反演](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/fixed-support-polytopal-aperture/README.md) | 真实多面体非简单顶点切锥分割配合频域局部化，得到反演损失恰 n 阶 | 固定有界源支撑、全平移卷积、数据域；非正向 H^n |
| TOOL-160 · [指数站轨双点协方差的代数环面差分门](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/gaussian-pair-covariance-torus-difference/README.md) | 清分母的速率指数 a_j 与 monomial torus difference 的支配性等价总体协方差识别 | 真实指数曲线的全精确 pair covariance，非有限节点或单轨 TOOL-057 同一模型 |
| TOOL-161 · [无特征间隙的成对谱 Hermite 矩逆](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/gaussian-radial-finite-moment-stability/README.md) | Gaussian quadratic MGF 与 confluent 实节点 Hermite 差商把有限径向矩转成配对谱稳定性；[更锐矩估计](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/gaussian-radial-moment-sharp-line-and-gap-stability/README.md)承接 | 固定谱盒及力菜单；区分有无零力观测，非有限样本 |
| TOOL-162 · [厚化直径切片的非凸稳定重建](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/noisy-nonconvex-ternary-reconstruction/README.md) | 完整有序三点位移数据抓取单个厚化 diameter slice，任意紧集至平移误差≤3ε+√(6Dε) | Hausdorff 数据误差；既有极值切片，非部分或未标记观测 |
| TOOL-163 · [可交换二元自旋链的一标签谱约化](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/one-tag-spectral-gap/README.md) | 按真实块计数纤维及单标记坐标的精确谱表示，降低有限谱隙计算规模 | 计数型同块等率可交换链；非一般 Glauber 或混合时间 |
| TOOL-164 · [切触 Ewald 壳的符号证书](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/one-tangent-ewald-fixed-ball/README.md) | 单注册切触球壳的实际复 Fourier 数据，借符号比较识别固定球与所有有界单位密度集 | 频率足够小，固定已知参考 ball，不依赖体积先验 |
| TOOL-165 · [自由二覆盖椭圆观测的 Schwarz genus 门槛](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/paired-elliptic-resolvent-genus/README.md) | 通过覆盖拓扑和 paired resolvent 设计把稳定实验数化为 genus+1，精确识别仅需两次 | 闭 Riemann 流形无固定点等距 involution，规定混合 Sobolev；非一般传感器 |
| TOOL-166 · [有理混合体积扇形重心与有限二次曲面](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/plane-mixed-surface-rational-feasibility-fan-quadric-classification/README.md) | 二维 cone barycentre 灵活性决定有理多边形实现，刚性界面转为有限有理二次方程 | 固定有理多面体探针及正有理目标面积，非高维 |
| TOOL-167 · [正矩反演商空间凸包的线性稳定判据](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/positive-moment-quotient-hull-sharp-stability/README.md) | 商去活跃列和 nuisance 后把其余 feature 按距离归一，零到闭凸包距离 D>0 iff 局部线性 leakage 控制，常数1/D | 正原子参考，完整稳定还需活跃列独立；非精确 alias 必然存在 |
| TOOL-168 · [轮廓边界矩的全局 Abel–Volterra 反演](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/projection-boundary-moment-global-zonal-abel-inverse/README.md) | 周长先恢复偶支撑，注册轴向的真实轮廓一阶矩给出奇支撑的显式 Volterra resolvent | 共同注册轴、C²正曲率旋转体；无需近球，非任意形状 |
| TOOL-169 · [有界随机单标量分离有限多项式纤维](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/random-finite-fibre-single-scalar-stable-sign-tomography/README.md) | 数据无关预随机加载高概率分离有限条件符号列表，给测量误差容限 | 固定有界矩阵及支撑间隙，非统一确定性单加载；补充 TOOL-103 |
| TOOL-170 · [双非平行平移的累计 Radon 盲增益消除](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/two-translation-cumulative-radon-blind-gain/README.md) | 三次真实曝光共享未知像素增益，由饱和带及已知双平移建立恢复和绝对噪声校准 | 正紧支撑平面概率密度，增益一致且有下界；非实际器材验证 |
| TOOL-171 · [整函数零点重数的未知无限可分噪声分解](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/unknown-entire-id-noise-compact-signal/README.md) | 以整特征/Laplace 函数的零点重数剥离无零点 infinitely divisible 因子，识别至反向平移并区分逆稳定性 | 紧支撑信号、独立噪声全指数矩；非任意噪声或均匀稳定 |
| TOOL-172 · [已知随机时钟全场逆律的谱轨与弱 resolvent](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/unmarked-random-clock-inverse/README.md) | 非负自伴热生成元的已知有限随机时钟、一般连续 semigroup 的指数/gamma 时钟分别用谱轨及弱 resolvent 恢复先验 | 全注册场总体分布已知，不是单次样本；吸收流有额外零时刻条件 |
| TOOL-173 · [单调电路到真实弱 Schur 扩展的编译](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/weak-schur-sparse-parity-projection/README.md) | 从下降封闭 existential-CNF 构造多项式跨度的五色稀疏整数实例，把 witness 约束放在奇层 | 只限诱导稀疏弱 Schur；非全连续域 |
| TOOL-174 · [奇足迹卷积的 parity-adjoint 负载证书](https://github.com/Destopirow/open-math-notes/blob/83fd7c3867664db515c8d630785ce17fbece5a00/davenport-fourier-dimension-eight-exact-thirty/README.md) | 奇 A 在 F₂[H] 自逆，混合卷积 R 为奇值位，给 |B|≤Σ_R A*B；cap2 得尖锐 support 下界 | 有限初等二群、同一真实 footprint；关联 ν(8) 证明，不作独立 D9 解决 |

## 维护

- 公共来源须能定位具体证明、算法、归约或构造，不按发表文件数、一次运行或一次参数改进重复计数。编号稳定，扩展与应用在相关条目内维护。
- 先检查已知来源、机制独立性、假设、可复用输出和失效例；需要独立审计或原创性核对时明确标注。可复现计算归 E，未证的工具推广归 F 或 C，不提高 D 的认证级别。
- 历史 T 编号是一条长程研究线索，不是与本表一一对应的 256 个独立工具。可将新核验的独立机制补入此表。
