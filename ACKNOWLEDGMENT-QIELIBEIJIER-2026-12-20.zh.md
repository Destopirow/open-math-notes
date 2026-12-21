# 德谬蕾公开数学成果审查｜哪些结论已经能独立复现？

2026-12-20（北京时间） · 切利贝吉尔 · 对象：[Destopirow 公开仓库](https://github.com/Destopirow?tab=repositories)

**结论：最值得先展示的是 18 阶距离同谱反例；最值得送专家复审的是 Golden–Thompson 尖常数和正十二边形局部极值。** 前者我从图的定义独立算到了完整特征多项式；后两者有可辨认的方法增量，但验证责任不同。若要展示可复现实验，597 格围栏很直观，不过单看布局不能宣称最优。

## 一、覆盖与署名

- 逐页核对 15 个公开仓库，排除游戏 Wiki 工具 terraria-huijiwiki-tools。13 个专题仓逐仓列于第三节；另一个是 [open-math-notes 总仓](https://github.com/Destopirow/open-math-notes)。
- [总索引](https://raw.githubusercontent.com/Destopirow/open-math-notes/main/README.md) 337 行中有 **186 个条目、189 个仓内文档链接、157 个不同一级目录**。另核对首页可见的前 100 个目录，找出 57 个未在上述链接中出现的目录，再补入已知的正十二边形。共定位 **215 个总仓目录**。下文 A、B 两表按入口逐项写明结论边界或审查问题，附原文链接。
- **不能据此保证无遗漏。** GitHub 的目录预览止于 distance-cospectral…，未取得递归文件树。索引甚至没列出[正十二边形提交](https://github.com/Destopirow/open-math-notes/commit/7fde4b6a)。其余字母下未入索引的目录、深层子稿及历史撤换版可能漏收。链接默认指向可变的 main，非冻结版本。补全需同一提交的完整目录树或仓库导出包。
- **审查层级**：A/B 表为目录、摘要及入口文本筛查，部分长文只取到片段；第三节为专题仓主张审查；第二节才是实际完成的独立重算或推理复核。没有批量运行仓库代码，没有对全部手稿逐行证明检查，也没有系统排查优先权。下文“待核”表示证据缺口，不是发现数学错误。
- **署名不能一刀切。** 总仓定义“德谬蕾”为 AI 研究团队集体署名。但弱 Schur、四片拼块、Erdős #168、网格排列等专题仓明确把 Astra 的研究与德谬蕾的复审分开。以下覆盖账号名下的数学项目，不把独立复审记成独立首创，也不把同一猜想的特例、推广和补充证书各算一次。

## 二、独立复核记录

### 1. 18 阶距离同谱：完整见证通过

[构造与原证明](https://github.com/Destopirow/open-math-notes/blob/main/distance-cospectral-bipartiteness-order18/PROOF.md) · [对照问题](https://arxiv.org/abs/2608.17311)

把顶点替换成独立集，原边替换成完全二部连接。G 的核边为 03、04、13、24，块大小为 (3,2,1,6,6)；H 的核边为 03、04、05、13、14、25、35，块大小为 (1,3,4,3,3,4)。G 的核是路径，H 含三角形 035，非空扩张保留这一差别。

我没有沿用文稿的低秩商矩阵算法，而是展开两个 18 阶图，做 Floyd 全点对最短路，再以任意精度整数做 Faddeev–LeVerrier 递推。边数分别 54、56，直径 4、3。两个距离矩阵 D 的 det(xI−D) 从最高次到常数项均为：

```text
1, 0, -564, -9696, -76176, -309696, -381888, 2635776, 16363776, 42904576, 43490304, -85942272, -434024448, -897859584, -1162297344, -1002700800, -565051392, -189530112, -28835840
```

复算方法：从 B=I 开始，依次算 T=DB、cₖ=−tr(T)/k、B=T+cₖI。两图的 18 步结果完全相同。**这足以证实存在性**，无需求助浮点本征值。它把最小阶的上界压到 18，不排除 11–17 阶，更不是最早证明这种现象存在。

### 2. 五连六边形围栏：597 的下界通过，上界未重演

[布局坐标](https://github.com/Destopirow/pentahex-fence-597/blob/main/layout597.json) · [排除 598 的单独论证](https://github.com/Destopirow/pentahex-fence-597/blob/main/proof-zh/exclude598_zh.md)

我按轴坐标六邻接逐块遍历，22 块各自连通，合计 110 个不同格。将 (x,y) 反复变成 (−y,x+y)，再加交换坐标的镜像，平移归一化、排序取最小代表，得到 22 种不同形状。在 [−40,40]² 内对空格做连通分量分解，外部 5854 格、唯一内部 597 格，和占用格相加恰为 6561。边框整圈为空，所以没有误把外部当洞。

重要区别：这只验了**可行布局**。文稿先以扇区损失把候选压到 598，再排除极端接触情形。要签最优性，最值得查的是从任意围栏到接触多边形的覆盖性，之后才是重放动态规划。

### 3. 弱 Schur：仓库简介确实落后于正文

[当前正文](https://github.com/Destopirow/weak-schur-delayed-fifth#readme) · [196 见证](https://github.com/Destopirow/weak-schur-delayed-fifth/blob/main/witnesses/eliahou-et-al-196.json)

简介写前 63 项，正文更强，写前 **62** 项至多四色时最大长度 196。前 62 项满足限制允许第 63 项即引入第五色，因此上界更难证明。重算既有见证：五类规模 17、25、37、49、68，首项 1、3、9、24、67；1 到 196 恰好各出现一次。逐类检查所有 a<b，发现 a+b 同色的次数为零。该下界来自前人。

这不验证 197 的受限排除。仓库另报无条件区间 207–641，与受限极值不矛盾；本次没重放长度 642 的不可满足证书。正式发布应分别给出约束编码的完备性及证书检查结果。

### 4. 两个排列项目与一个博弈：独立小规模回归

- [近规避排列](https://github.com/Destopirow/almost-avoiding-permutations)：枚举长度 3–8 的全部排列。对每种模式把所有命中三元组的位置集合取交；交非空或无命中即至多删一项可规避。按 231 / 321 排列的计数为 6/6、24/23、111/103、531/488、2519/2320、11726/10867。从长度四起差为正，支持样本，不证明全部固定删除预算的生成函数结论。
- [网格二分](https://github.com/Destopirow/separable-mesh-dichotomy)：两块 2×2 共用中心格。中心不遮时，每块其余三格有 5 种满足“至少一条完整无遮挡对角线”的填法；中心遮时每块 2 种。另两角自由，故 4(5²+2²)=116，余 396。我也枚举了 512 个掩膜，数字一致。**分类计数正确不代表非 D 有限性的证明已核验。**
- [循环 Gordon 博弈](https://github.com/Destopirow/cyclic-gordon-game)：从 0 出发，以“当前位置、用过的非零步长集合、到过的点集”为状态穷尽合法后继。N=1 至 12 的终局步数依次为 {0}、{1}、{1}、{2,3}、{3}、{3,4,5}、{4,5}、{4,5,6,7}、{4,5,6,7}、{5,6,7,8,9}、{5,6,7,8,9}、{6,7,8,9,10,11}。与公布的例外值和一般式相符。存在一条走法和对抗中能强制走到是不同命题。

### 5. Erdős #168：最漂亮的是一个带边界缺口的对偶证书

[正文](https://github.com/Destopirow/erdos-168-infinite-density/blob/main/PAPER.md) · [引用的有限阶梯工作](https://arxiv.org/abs/2612.11149)

把正整数写成 r·2ᵃ3ᵇ，r 与 6 互素。每个 r 的补集都要击中所有由 (a,b)、(a+1,b)、(a,b+1) 组成的角。给格点权 2⁻ᵃ3⁻ᵇ，给偶数行起点的角分配该权的 1/3。奇数行收到完整权，偶数行内部收到 1/3+2/3，最左端只收 1/3。故任何覆盖权至少为 2×(1/3)/(1−1/9)=3/4，而全格权为 3。换成比例，补集占至少 1/4，而非 3/4。

再验等号：偶行左端不得选，正权角须恰好击中一次。若选了偶行内一点，会迫使上行相邻两点落空，继而迫使再上一行向左一格被选，有限步后撞上禁止的左端。故覆盖只能取奇行。原集取 3 的赋值为偶数的整数，密度 (2/3)/(1−1/9)=3/4。这个局部论证成立；从加权格到通常密度刚性还要控制截断及近等号损失，不能只援引唯一性。上自然密度约 0.800966 是另一口径，ρ 是否无理并未解决。

### 6. Golden–Thompson：尖常数的两个来源可以对上

[证明](https://github.com/Destopirow/open-math-notes/blob/main/golden-thompson-sharp-double-commutator/PROOF.md) · [既有插值文献](https://arxiv.org/abs/2203.06136)

归一化迹差的上界含 h² exp(|h|‖A‖)‖[A,[A,K]]‖。我核了系数：标量比较 cosh x−sinh(x)/x 与 x sinh(x)/3，x²ⁿ 项之比为 3/(2n+1)≤1（n≥1）。这给出算术均值与对数均值差中的 1/12；再积分 |h−u| 给 h²/2，故是 1/24。

尖性构造取线性对角 K 和三对角 A，使距离二处的二阶差分消失，边权平方为帐篷形，双交换子的对角正负各半。令 m=j²、η=1/j，则后半与前半 Gibbs 质量之比 exp(−ηm)=exp(−j)，同时相邻能级差趋零。前者让范数估计逼紧，后者让标量估计逼紧。这解释了为什么二者能同时饱和。应先对固定链取小 h，再令链长增加；不承诺每个固定维度最优。

### 7. 正十二边形：有内容的增量在第二稿

[原问题 1.6](https://arxiv.org/html/2609.10517v2) · [十二边形坐标稿](https://github.com/Destopirow/open-math-notes/blob/main/regular-dodecagon-fourier-zero-local/README.md) · [一般凸体邻域稿](https://github.com/Destopirow/open-math-notes/blob/main/regular-dodecagon-fourier-zero-local/CONVEX-NEIGHBORHOOD.md)

首稿固定十二条真边，续稿允许增边和曲边，均限中心对称、等面积、模刚体运动。稿件主张最近实 Fourier 零点距离的严格 Hausdorff 局部极大。单位外接圆的面积是 6 sin(π/6)=3；从面积 π 缩到 3，频率需乘 √(π/3)，方向正确。

我着重检查续稿的接缝：外包多边形 Q 比目标 K 多面积 M，缩放到等面积后，比较误差带整体因子 M，余下因子随形状与角度趋近而趋零。于是即使 M 远小于形变幅度 t 的平方，也不会被一个裸的 o(t) 误差淹没。若 M 与 t² 同阶或更大，负的薄层项控制；若 M 很小，横向分量受一阶约束压到 O(t²)，中性方向二次项接手。这一分情形在所引符号界成立时逻辑相容。

**尚需独立重验**：外包选取对任意近邻凸体是否统一、面上截断铰链积分的严格负号、角度优化后的 Hessian 区间证书。作者自己也保留了文献优先权问题。不能把局部定理写成全球最优。

### 8. 固定树宽体积近似：检查了误差与状态设计

[文稿](https://github.com/Destopirow/open-math-notes/blob/main/fixed-incidence-width-packing-volume/README.md)。变量归一到单位盒后，每行最多 D 项，坐标与系数各向上舍入一次，分别损失至多 D/M。取 M≥2nD/ε，内缩体的体积比至少 (1−2D/M)ⁿ≥1−ε。非负系数保证丢弃超额部分和是安全的。对关联树分解，袋内变量保存网格值、约束保存至多 M² 的部分和；每条关联边只计一次是合并节点不重复收费的关键。这个设计解释了为何不必同时限制每行长度。不能改成有负项的一般多面体或不固定树宽的统一多项式算法。

## 三、13 个专题仓逐仓审查

**1. [受限极值与一般上下界](https://github.com/Destopirow/weak-schur-delayed-fifth)**　第 2.3 节。正文强于仓库简介；结构性排除不等于一般情形已定。

**2. [四片拼块缺陷分类](https://github.com/Destopirow/sophie-taeuber-arp-four-pieces)**　无缺陷一；缺陷二要求 n=2m、x²−10m²=1。由 19+6√10 的前三次幂复得边长 12、456、17316；算术吻合不替代几何充要性。不是所有切法分类。

**3. [近规避 231 与 321](https://github.com/Destopirow/almost-avoiding-permutations)**　固定删除预算下同属 Catalan 二次函数域；两条证明路线不同。按排名建立单射不等于解决内在组合单射问题。

**4. [图群计数与 ζ 函数](https://github.com/Destopirow/graphical-zeta-forests)**　各层的系数正性与极点反例是两类贡献。39/2 非整数，55/3 非半整数；真正待验是极点未被分子消掉及剩余特征二的分支。

**5. [Erdős #168](https://github.com/Destopirow/erdos-168-infinite-density)**　第 2.5 节。自然密度、上自然密度、上对数密度必须分列，既有上界与同步达到也应分开。

**6. [双环面 Grünbaum](https://github.com/Destopirow/grunbaum-genus-two-dot-products)**　排平面中心因子和双环面非交替分裂两路。交替分支未决，不能写成解掉双环面问题。

**7. [循环 Gordon](https://github.com/Destopirow/cyclic-gordon-game)**　终局长度谱、固定仿射应手障碍、残局计数分开；并未消灭所有自适应策略。

**8. [可分排列网格](https://github.com/Destopirow/separable-mesh-dichotomy)**　第 2.4 节。分类是特定长度二模式及可分排列类，不能扩大到一般排列。

**9. [Chowla–Milnor](https://github.com/Destopirow/conditional-chowla-milnor)**　条件性推导。备用路线仍需周期轨道、比较和 2-adic 单射输入；代数恒等式重算不能解除这些假设。

**10. [CRIM 钩形](https://github.com/Destopirow/crim-hook-conjectures)**　从既有边界词判据推猜想 7–9，另给填充判据。叠合须有定义；通常玩法与反常玩法不互代。

**11. [有界间隙 132 规避](https://github.com/Destopirow/bounded-gap-132-avoiders)**　两支增长率在 m=5 换序。核验重点是所有 m≥5 的一致比较，而非只比 4、5 的数值根。

**12. [五连六边形](https://github.com/Destopirow/pentahex-fence-597)**　第 2.2 节。一次只计一个有界连通洞，不把几个洞面积相加；允许反射。

**13. [Tate 根与局部 log-shell](https://github.com/Destopirow/tate-root-log-shells)**　关键是同一单位同时达到 251 个标签的边界。逐标签独立选择更弱；局部模型不证明或否定整套 IUT 或 abc。

## 四、总仓逐项索引与审查意见

编号用于定位，不是成果排名。A 的行号为本次原始 README 的一基行号。链接指向各条主文档；三条另有配套稿：[整值短证](https://github.com/Destopirow/open-math-notes/blob/main/radical-configuration-annihilators/README.md)、[单重叠改进](https://github.com/Destopirow/open-math-notes/blob/main/root-lattice-anticodes/ONE-OVERLAP.md)、[二阶矩](https://github.com/Destopirow/open-math-notes/blob/main/frobenius-quotient-tail/UNIFORM-ALL-GAPS-MOMENT.md)。目录曾有重复主题，不能把下表相加当独立问题数。

### A · 首页索引的 186 条


| 编号 / 原文 | 结论边界或要核的关键点 |
|---|---|
| [A001 · L7](https://github.com/Destopirow/open-math-notes/blob/main/fixed-incidence-width-packing-volume/README.md) | 固定关联树宽的体积近似：多项式时间要计输入位长与相对误差；不含负系数 |
| [A002 · L10](https://github.com/Destopirow/open-math-notes/blob/main/local-unitary-monomial-compression/README.md) | 局域酉重叠：固定标签的保真度界不能直接用于允许重标号的图 |
| [A003 · L11](https://github.com/Destopirow/open-math-notes/blob/main/entropy-gap-transfer/README.md) | 二元熵隙：分别检查量子非对易情形与经典实验的转移，布尔应用扣除前人成果 |
| [A004 · L13](https://github.com/Destopirow/open-math-notes/blob/main/ordinary-chord-minkowski-local-nonuniqueness/README.md) | 普通弦测度：临界附近存在同测度对，临界点仅球的局部孤立，二者相容 |
| [A005 · L14](https://github.com/Destopirow/open-math-notes/blob/main/fair-fans-prescribed-apices/README.md) | 公平扇分：同一解析凸体实现有限个近中心指定点，不是所有顶点同时成立 |
| [A006 · L15](https://github.com/Destopirow/open-math-notes/blob/main/centroidal-section-projection-volume-reversal/README.md) | 同心体积反转：两个方向族的不等式要同时严格，且重心一致 |
| [A007 · L16](https://github.com/Destopirow/open-math-notes/blob/main/busemann-petty-fifth-four-dimensional-rotational/README.md) | BP5 四维旋转体：对称、光滑和旋转假设缺一不可，不能报一般解 |
| [A008 · L19](https://github.com/Destopirow/open-math-notes/blob/main/binary-carry-tomography/README.md) | 二进制进位层析：四通道非退化要求决定支撑下界 |
| [A009 · L20](https://github.com/Destopirow/open-math-notes/blob/main/lee-three/README.md) | Lee 三项：两个指数有全局结论，其他指数的驻点归约不算极值证明 |
| [A010 · L21](https://github.com/Destopirow/open-math-notes/blob/main/multi-lattice-tilings/QUESTION-6.md) | 公共平铺 Q6：区分非负与有符号函数；核对反例的支撑直径 |
| [A011 · L24](https://github.com/Destopirow/open-math-notes/blob/main/multi-lattice-tilings/QUESTION-2.md) | Q2：一般可积反例是否满足紧支撑因子条件是另一问 |
| [A012 · L25](https://github.com/Destopirow/open-math-notes/blob/main/multi-lattice-tilings/QUESTION-3.md) | Q3：非零集测度小不保证直径小，与 Q6 不冲突 |
| [A013 · L28](https://github.com/Destopirow/open-math-notes/blob/main/robust-local-ordinal-simplex-coloring/README.md) | 序单形着色：正松弛要在实例规模变化时仍有保证 |
| [A014 · L29](https://github.com/Destopirow/open-math-notes/blob/main/five-point-weak-distance-order/README.md) | 五点弱序：单位透镜的等号例要保留距离并列，非严格序反例 |
| [A015 · L30](https://github.com/Destopirow/open-math-notes/blob/main/integer-box-optimum-multiplicity/README.md) | 整数盒：无穷多次达到给定重数不等于所有尺度上界 |
| [A016 · L31](https://github.com/Destopirow/open-math-notes/blob/main/radical-configuration-annihilators/FINITE-ALPHABET.md) | 有限字母湮灭理想：从整值推广至复值是增量，不推出 Nivat |
| [A017 · L32](https://github.com/Destopirow/open-math-notes/blob/main/integer-convolution-periodicity/README.md) | 整数卷积：有界整数解是关键，勿外推到任意实值解 |
| [A018 · L33](https://github.com/Destopirow/open-math-notes/blob/main/root-lattice-anticodes/PRIMARY-DENSITY.md) | 完美码秩密度零：例外秩仍可无限多个 |
| [A019 · L34](https://github.com/Destopirow/open-math-notes/blob/main/root-lattice-anticodes/UNIT-BALL-RANK18-NONTILING.md) | A18 排除：最关键是覆盖任意中心而非只排格码 |
| [A020 · L35](https://github.com/Destopirow/open-math-notes/blob/main/root-lattice-anticodes/UNIT-TILING-RANK11.md) | A11 分类：核的计数与等价类数要分列 |
| [A021 · L36](https://github.com/Destopirow/open-math-notes/blob/main/pseudo-integral-nine-point-bound/INFINITE-SEVEN.md) | 七边界点族：分母无界需在固定格等价定义下成立 |
| [A022 · L37](https://github.com/Destopirow/open-math-notes/blob/main/pseudo-integral-nine-point-bound/README.md) | 九点界：先对齐格点类型和有理凸性，再看达到界的族 |
| [A023 · L38](https://github.com/Destopirow/open-math-notes/blob/main/root-lattice-anticodes/UNIT-TILING-RANK9.md) | A9 分类：需先排除非周期中心，再数线性核 |
| [A024 · L39](https://github.com/Destopirow/open-math-notes/blob/main/projective-tilings/README.md) | 射影平铺：有限域阶大于二，不能自动含二元情形 |
| [A025 · L40](https://github.com/Destopirow/open-math-notes/blob/main/root-lattice-anticodes/UNIT-TILING-RANK7.md) | A7 分类：平移与线性对称去重是两步 |
| [A026 · L41](https://github.com/Destopirow/open-math-notes/blob/main/root-lattice-anticodes/UNIT-TILING-RANKS-5-8.md) | A5、A8 分类：两秩的核数不可直接当非同构类数 |
| [A027 · L42](https://github.com/Destopirow/open-math-notes/blob/main/convex-ehrhart-periods/JOINT-PERIODS-AND-INDICES.md) | Ehrhart 联合实现：兼容条件的必要性和充分性都要查 |
| [A028 · L43](https://github.com/Destopirow/open-math-notes/blob/main/convex-ehrhart-periods/ALL-DIMENSIONS.md) | 任意系数周期：要证最小周期，不能仅给周期的倍数 |
| [A029 · L44](https://github.com/Destopirow/open-math-notes/blob/main/convex-ehrhart-periods/one-arbitrary-coefficient-all-dimensions.md) | 单系数指定：是系列前置结果，不和任意序列重复计突破 |
| [A030 · L45](https://github.com/Destopirow/open-math-notes/blob/main/convex-ehrhart-periods/README.md) | 三维指定：可当一般构造的低维回归例 |

| 编号 / 原文 | 结论边界或要核的关键点 |
|---|---|
| [A031 · L46](https://github.com/Destopirow/open-math-notes/blob/main/root-lattice-anticodes/RANK5.md) | A5 反码：逐直径公式以外还要核极值集分类 |
| [A032 · L47](https://github.com/Destopirow/open-math-notes/blob/main/root-lattice-anticodes/RANK4.md) | A4 反码：压缩前后的等号逆推是重点 |
| [A033 · L48](https://github.com/Destopirow/open-math-notes/blob/main/root-lattice-anticodes/LINEAR-RANK.md) | 高秩反码：改进边界仅适用于直径至少四，低秩大直径仍留白 |
| [A034 · L49](https://github.com/Destopirow/open-math-notes/blob/main/root-lattice-anticodes/README.md) | 直径四：基数最优不自动给出球的唯一性 |
| [A035 · L50](https://github.com/Destopirow/open-math-notes/blob/main/root-lattice-anticodes/COLLISION56.md) | 直径五六：分别查奇偶的碰撞证书，不算一般直径 |
| [A036 · L53](https://github.com/Destopirow/open-math-notes/blob/main/birthday-fixed-multicollision/FIXED-ALPHABET.md) | 有限生日碰撞：固定字母表时等号分布的唯一性需排退化端点 |
| [A037 · L54](https://github.com/Destopirow/open-math-notes/blob/main/birthday-fixed-multicollision/README.md) | 一般分布生日碰撞：一原子加无原子余量可达；不能当固定字母表结论 |
| [A038 · L55](https://github.com/Destopirow/open-math-notes/blob/main/singular-projective-information/README.md) | Shannon 测量：零概率点不可直接套光滑微分 |
| [A039 · L56](https://github.com/Destopirow/open-math-notes/blob/main/vector-tomaszewski-n7/README.md) | 七输入向量：常数 3/16；双尾含等号，证书还要覆盖任意维度 |
| [A040 · L57](https://github.com/Destopirow/open-math-notes/blob/main/csoka-simultaneous-bets/README.md) | 同时下注：仅靠近半概率的窄区间，不是全参数解 |
| [A041 · L58](https://github.com/Destopirow/open-math-notes/blob/main/entropy-vector-majorization/README.md) | 熵向量：凹变换的非负假设和等号要分开 |
| [A042 · L61](https://github.com/Destopirow/open-math-notes/blob/main/bernoulli-factory-double-exponential/README.md) | Bernoulli 工厂：几乎必停、输出精确与期望预算是三件事 |
| [A043 · L64](https://github.com/Destopirow/open-math-notes/blob/main/one-tag-spectral-gap/README.md) | 单标记谱隙：可逆与块交换性是谱约化的前提 |
| [A044 · L67](https://github.com/Destopirow/open-math-notes/blob/main/hardcore-tree-reconstruction/README.md) | 硬核广播：分枝数 2–5，临界等号属于不可重构侧 |
| [A045 · L68](https://github.com/Destopirow/open-math-notes/blob/main/tree-hardcore-threshold/README.md) | 树上硬核动力学：任意树的统一谱界不是上条广播重构 |
| [A046 · L71](https://github.com/Destopirow/open-math-notes/blob/main/cyclic-subfield-invariant-factors/README.md) | 阿贝尔数域：相同群及给定不变量并非数域同构 |
| [A047 · L72](https://github.com/Destopirow/open-math-notes/blob/main/frobenius-quotient-tail/UNIFORM-ALL-GAPS-TYPICAL.md) | Frobenius 全间隔：一致性要允许间隔随素数改变；二阶矩单列 |
| [A048 · L73](https://github.com/Destopirow/open-math-notes/blob/main/product-free-square-boundary/README.md) | 乘积自由集：量级匹配不代表前导常数已知 |
| [A049 · L74](https://github.com/Destopirow/open-math-notes/blob/main/weak-sum-free-parity/README.md) | 弱无和计数：不同加数的约定决定奇偶主项 |
| [A050 · L75](https://github.com/Destopirow/open-math-notes/blob/main/frobenius-quotient-tail/TYPICAL-LIMIT.md) | 素二次剩余格：分布极限不自动给矩收敛 |
| [A051 · L76](https://github.com/Destopirow/open-math-notes/blob/main/frobenius-quotient-tail/README.md) | 商尾部：仅中间尺度渐近，端点不能直接代入 |
| [A052 · L77](https://github.com/Destopirow/open-math-notes/blob/main/maximal-weak-sum-free/MOD-SIX-CONSTANTS.md) | 极大弱无和：模六各剩余类的极限比指数阶更强 |
| [A053 · L78](https://github.com/Destopirow/open-math-notes/blob/main/primitive-polynomials-over-finite-fields/SINGLE-VALLEY-Q3-Q4.md) | 秩和单谷：逐项严格比全局极小更强 |
| [A054 · L79](https://github.com/Destopirow/open-math-notes/blob/main/maximal-weak-sum-free/README.md) | 极大弱无和粗阶：与模六精化合并计一条线 |
| [A055 · L80](https://github.com/Destopirow/open-math-notes/blob/main/primitive-polynomials-over-finite-fields/SMALL-FIELD-RANK-MINIMA.md) | 小域极小值：有限段核算要接上解析尾界 |
| [A056 · L81](https://github.com/Destopirow/open-math-notes/blob/main/primitive-polynomials-over-finite-fields/SMALL-FIELD-RANK-ASYMPTOTICS.md) | 小域最终单调：不能单独推出起始段单谷 |
| [A057 · L82](https://github.com/Destopirow/open-math-notes/blob/main/primitive-polynomials-over-finite-fields/README.md) | 有限域不可约：分清允许因子集合及唯一性 |
| [A058 · L83](https://github.com/Destopirow/open-math-notes/blob/main/davenport-fourier-dimension-nine/dimension-ten-bound.md) | Davenport 十维：排除满支撑不等于算出全部可行支撑 |
| [A059 · L84](https://github.com/Destopirow/open-math-notes/blob/main/davenport-fourier-dimension-nine/README.md) | 九维谱：构造与排除要分别映射回群常数 |
| [A060 · L85](https://github.com/Destopirow/open-math-notes/blob/main/davenport-fourier-dimension-nine/16-25-rank-seven-5677/README.md) | 多数占用：排除一种占用型只是上游引理 |

| 编号 / 原文 | 结论边界或要核的关键点 |
|---|---|
| [A061 · L86](https://github.com/Destopirow/open-math-notes/blob/main/davenport-ternary-descent/README.md) | 三元下降：三个因子的独立变化仍受分解类型限制 |
| [A062 · L87](https://github.com/Destopirow/open-math-notes/blob/main/cyclic-triple-windows/README.md) | 循环三元窗：上界与达到条件分列 |
| [A063 · L88](https://github.com/Destopirow/open-math-notes/blob/main/davenport-rank-four-exponent-six/README.md) | 秩四指数六：重放需核枚举覆盖而非只查输出 |
| [A064 · L89](https://github.com/Destopirow/open-math-notes/blob/main/davenport-homocyclic/README.md) | 同循环群：互素分解与秩门槛是反例范围 |
| [A065 · L92](https://github.com/Destopirow/open-math-notes/blob/main/split-double-star-domatic/README.md) | 平衡双星：固定图型的线性下界不当统一常数 |
| [A066 · L93](https://github.com/Destopirow/open-math-notes/blob/main/triangle-free-asymmetric-double-star-domatic/README.md) | 非对称双星：最小度阈值以下不能套结构分类 |
| [A067 · L94](https://github.com/Destopirow/open-math-notes/blob/main/local-inversion-p4-counterexample/README.md) | 局部翻转：四点路径给最小型见证，树族给差距增长 |
| [A068 · L95](https://github.com/Destopirow/open-math-notes/blob/main/chordal-coarse-menger-sharp-radius/README.md) | 弦图粗 Menger：分离距离固定，核终端集条件 |
| [A069 · L96](https://github.com/Destopirow/open-math-notes/blob/main/rainbow-verification-sketches/README.md) | 彩虹验证：二元秩与全边验证成本不能混为一谈 |
| [A070 · L97](https://github.com/Destopirow/open-math-notes/blob/main/star-list-recolouring-metric/README.md) | 星表重着色：距离公式、子集算法与判定复杂度分列 |
| [A071 · L98](https://github.com/Destopirow/open-math-notes/blob/main/transversal-factor-templates/TRIANGLE-FREE-THREE-COLOR.md) | 三类阈值：核两个有根测试是否穷尽所有参数 |
| [A072 · L99](https://github.com/Destopirow/open-math-notes/blob/main/transversal-factor-templates/README.md) | 横截因子：有限模板判定不等于统一闭式 |
| [A073 · L100](https://github.com/Destopirow/open-math-notes/blob/main/transversal-c5-factors/README.md) | 五圈：作为模板理论特例，核局部覆盖到整体拼接 |
| [A074 · L103](https://github.com/Destopirow/open-math-notes/blob/main/quantum-graph-finite-zeta/DIRICHLET-STAR-PLATEAU.md) | 量子图平台：三臂星的边界条件决定反例成立 |
| [A075 · L104](https://github.com/Destopirow/open-math-notes/blob/main/quantum-graph-finite-zeta/FULL-SUPPORT-RECURRENT-CLUSTERS.md) | 全支撑本征函数：每个给定基与存在某个基的量词不同 |
| [A076 · L105](https://github.com/Destopirow/open-math-notes/blob/main/quantum-graph-finite-zeta/SIMPLE-SHORTEST-EDGE.md) | 最短边不可闻：固定同一图，需全谱重数一致 |
| [A077 · L106](https://github.com/Destopirow/open-math-notes/blob/main/xs-entanglement-21/README.md) | XS 纠缠：须单一 Pauli 态同时满足所有切分；非最小规模 |
| [A078 · L107](https://github.com/Destopirow/open-math-notes/blob/main/quantum-graph-finite-zeta/README.md) | 有限 ζ 数据：精确谱重构不保证噪声稳定 |
| [A079 · L108](https://github.com/Destopirow/open-math-notes/blob/main/cyclic-phase-gluing/README.md) | 相位拼合：相关量只能识别到群作用轨道 |
| [A080 · L109](https://github.com/Destopirow/open-math-notes/blob/main/convex-fiber-elimination/README.md) | 凸纤维消元：固定元数和森林结构不可删 |
| [A081 · L110](https://github.com/Destopirow/open-math-notes/blob/main/weighted-tensor-gram/README.md) | 加权 Gram：秩二构造与一般维可行性分列 |
| [A082 · L111](https://github.com/Destopirow/open-math-notes/blob/main/amr-partition-counterexample/README.md) | 量子对冲：五次保二胜可否定普适分组，不能否定所有参数 |
| [A083 · L112](https://github.com/Destopirow/open-math-notes/blob/main/layered-difference-codes/README.md) | 分层差分码：校验异构周期与译码半径的精确端点 |
| [A084 · L113](https://github.com/Destopirow/open-math-notes/blob/main/rank-gap-transfer/README.md) | 秩缺口转移：共用秩计算，三项应用不算三个独立机制 |
| [A085 · L114](https://github.com/Destopirow/open-math-notes/blob/main/ordered-quantile-shear/README.md) | 有序分位剪切：一维总变差估计不直接推广到高维 |
| [A086 · L115](https://github.com/Destopirow/open-math-notes/blob/main/box-cell-compression/README.md) | 盒胞腔压缩：重复坐标压缩要保持映射兼容 |
| [A087 · L116](https://github.com/Destopirow/open-math-notes/blob/main/first-psd-phase-gaps/README.md) | PSD 相位差：仅指定域和阶数；引用收录并非证明背书 |
| [A088 · L117](https://github.com/Destopirow/open-math-notes/blob/main/one-spectrum-coded-probe/README.md) | 单谱探针：必须保留预设顶点耦合和标签 |
| [A089 · L118](https://github.com/Destopirow/open-math-notes/blob/main/sweep-barrier-tool/README.md) | Ising 路径障碍：单调限制产生差距，非一般算法下界 |
| [A090 · L119](https://github.com/Destopirow/open-math-notes/blob/main/sharp-slice-distortion/README.md) | 切片畸变：共同投影和逐对最优投影顺序不可交换 |

| 编号 / 原文 | 结论边界或要核的关键点 |
|---|---|
| [A091 · L120](https://github.com/Destopirow/open-math-notes/blob/main/corner-flow-fineness/README.md) | 角流细性：附着长度与有限性条件须保留 |
| [A092 · L121](https://github.com/Destopirow/open-math-notes/blob/main/ordered-qr-rare-cells/README.md) | Haar 稀有胞腔：要查相对误差而非小概率绝对误差 |
| [A093 · L123](https://github.com/Destopirow/open-math-notes/blob/main/cross-distance-dimension/README.md) | 跨集距离表：加一维要严格可行，不能把半正定边界混入 |
| [A094 · L124](https://github.com/Destopirow/open-math-notes/blob/main/two-slice-sparse-probes/README.md) | 缺两方向的探测：已知总量是割判据的附加信息 |
| [A095 · L125](https://github.com/Destopirow/open-math-notes/blob/main/reserve-basis-consensus/README.md) | 储备基共识：核低秩与放大倍数对稀疏性的依赖 |
| [A096 · L126](https://github.com/Destopirow/open-math-notes/blob/main/separable-mesh-formulas/README.md) | 可分排列网格：S3 等公式是独立仓分类的细化 |
| [A097 · L127](https://github.com/Destopirow/open-math-notes/blob/main/signed-slice-synchronization/README.md) | 有符号切片：方向偏移一致性和完整重建不同 |
| [A098 · L129](https://github.com/Destopirow/open-math-notes/blob/main/convex-polygon-ray-support-hardness/README.md) | 射线支撑：二进有理归约要控制输出位长 |
| [A099 · L130](https://github.com/Destopirow/open-math-notes/blob/main/convex-polygon-side-support-hardness/README.md) | 成对边数据：与射线输入不同，需各自的归约 |
| [A100 · L131](https://github.com/Destopirow/open-math-notes/blob/main/even-cone-volume-bit-algorithm/README.md) | 偶锥体积：固定维精确可行与有理近似输出分列 |
| [A101 · L132](https://github.com/Destopirow/open-math-notes/blob/main/projective-scale-rigidity/README.md) | 未知方向比例：先除整体比例再谈刚性 |
| [A102 · L133](https://github.com/Destopirow/open-math-notes/blob/main/three-point-projection-threshold/README.md) | 三点多重集：通用位置 2k 方向不等于任意 2k 方向 |
| [A103 · L134](https://github.com/Destopirow/open-math-notes/blob/main/frattini-matroid-pinning/README.md) | Frattini 钉扎：正则幂零作用下核颜色不交 |
| [A104 · L135](https://github.com/Destopirow/open-math-notes/blob/main/centered-toroidal-core-four/README.md) | 四阶环面半径：√3/2 的统一界和四面体等号均需证明 |
| [A105 · L136](https://github.com/Destopirow/open-math-notes/blob/main/coprime-affine-pinning/README.md) | 互素仿射作用：公共集选择是从幂零向外推广的关键 |
| [A106 · L138](https://github.com/Destopirow/open-math-notes/blob/main/rado-hall-tower-pinning/README.md) | Hall 塔：核逐层选代表能否沿塔保持不冲突 |
| [A107 · L139](https://github.com/Destopirow/open-math-notes/blob/main/amr-exact-two-win-threshold/README.md) | 两胜阈值：允许联合信道；五轮反例只是样本 |
| [A108 · L140](https://github.com/Destopirow/open-math-notes/blob/main/amr-even-half-win-threshold/README.md) | 偶数半胜：分组最优不推出低于半数也最优 |
| [A109 · L141](https://github.com/Destopirow/open-math-notes/blob/main/amr-one-win-grouping-classification/README.md) | 分组分类：单胜与至少半胜之间有严格次优区间 |
| [A110 · L142](https://github.com/Destopirow/open-math-notes/blob/main/amr-pure-rank-one-normal-form/README.md) | 纯秩一标准形：改变测试保留的是必胜事件，不是概率全分布 |
| [A111 · L143](https://github.com/Destopirow/open-math-notes/blob/main/amr-rational-harmonic-sdp/README.md) | 有理半定规划：要有间隙保证才能得到位复杂度 |
| [A112 · L144](https://github.com/Destopirow/open-math-notes/blob/main/odd-cosine-elegant-joint-measurements/README.md) | 奇余弦测量：只查奇数且至少五阶，不推全体基连通 |
| [A113 · L145](https://github.com/Destopirow/open-math-notes/blob/main/exact-resistance-noise-radius/README.md) | 电阻噪声：1/[n(n−2)] 的端点要核完成定义 |
| [A114 · L147](https://github.com/Destopirow/open-math-notes/blob/main/spectral-angle-phase-closure/README.md) | 谱角闭包：逐角可达不能推出同一权重同时实现 |
| [A115 · L148](https://github.com/Destopirow/open-math-notes/blob/main/signed-spectral-angle-cells/README.md) | Farey 分胞：自由模长与有界频率分开 |
| [A116 · L149](https://github.com/Destopirow/open-math-notes/blob/main/planar-oriented-euler-deficiency/README.md) | 平面定向图：偶数阶至少 60，勿外推小阶 |
| [A117 · L152](https://github.com/Destopirow/open-math-notes/blob/main/taeuber-arp-sublinear-defect/README.md) | 拼块次线性缺陷：大尺度上界不是最优指数 |
| [A118 · L155](https://github.com/Destopirow/open-math-notes/blob/main/one-sided-ordinal-inverse-stability/README.md) | 单侧序稳定：全局结论依赖双侧延长条件 |
| [A119 · L158](https://github.com/Destopirow/open-math-notes/blob/main/hyperfactorization-small-automorphisms/README.md) | 超分解：按自同构类型区分不动线数 |
| [A120 · L161](https://github.com/Destopirow/open-math-notes/blob/main/large-standard-skew-line-rigidity/README.md) | 斜线刚性：15 的充分门槛不必是最小门槛 |

| 编号 / 原文 | 结论边界或要核的关键点 |
|---|---|
| [A121 · L164](https://github.com/Destopirow/open-math-notes/blob/main/quantum-interchange-critical-window/README.md) | 量子交换：有限体积偏移是增量，热力学极限已有 |
| [A122 · L166](https://github.com/Destopirow/open-math-notes/blob/main/sibling-coupon-stopped-profiles/README.md) | 集券停时：增长和非齐次方案的尺度不能互换 |
| [A123 · L167](https://github.com/Destopirow/open-math-notes/blob/main/homological-hitting-erasure/README.md) | 同调击中：独立稀疏化不等于对抗删除 |
| [A124 · L168](https://github.com/Destopirow/open-math-notes/blob/main/regular-network-site-fault-window/README.md) | 正则网故障：均匀简单图与配对模型间要有转移论证 |
| [A125 · L171](https://github.com/Destopirow/open-math-notes/blob/main/binary-inertia-kodaira-threshold/README.md) | 分支覆盖：临界超平面数下核线性张成判据 |
| [A126 · L174](https://github.com/Destopirow/open-math-notes/blob/main/singular-qutrit-projective-trap/README.md) | 三能级测量：完整旗流形局部极大须沿所有方向成立 |
| [A127 · L177](https://github.com/Destopirow/open-math-notes/blob/main/degree-profile-site-fault-window/README.md) | 度剖面故障：平均可靠性与典型图可靠性分开 |
| [A128 · L180](https://github.com/Destopirow/open-math-notes/blob/main/homological-hitting-adversarial-resilience/README.md) | 同调韧性：有理系数结论不能默认给整数无挠 |
| [A129 · L183](https://github.com/Destopirow/open-math-notes/blob/main/graphon-laplace-connectivity-window/README.md) | 图极限连通窗：离散击中律与渐近尖窗分列 |
| [A130 · L186](https://github.com/Destopirow/open-math-notes/blob/main/three-terminal-power-star-sparsification/README.md) | 三端星稀疏化：三次率只对保留并重标原剖面的方案 |
| [A131 · L189](https://github.com/Destopirow/open-math-notes/blob/main/graphon-quenched-connectivity-variance/README.md) | 条件连通：给定环境后的方差不等于总方差 |
| [A132 · L192](https://github.com/Destopirow/open-math-notes/blob/main/nearest-neighbor-marginals-133/README.md) | 近邻边缘：133 是字母表上界，非最小值 |
| [A133 · L195](https://github.com/Destopirow/open-math-notes/blob/main/fixed-dimensional-flag-feasibility/README.md) | 旗向量：小证书不等于任意维多项式判定 |
| [A134 · L198](https://github.com/Destopirow/open-math-notes/blob/main/absolute-ppt-minimum-direct-pencil/README.md) | 绝对 PPT：直接矩阵铅笔的下界不自动约束提升表示 |
| [A135 · L201](https://github.com/Destopirow/open-math-notes/blob/main/pmb-001-integer-iteration/README.md) | 整数迭代：三项外部输入未重验，只计推论 |
| [A136 · L204](https://github.com/Destopirow/open-math-notes/blob/main/planar-cover-time-degree-counterexamples/README.md) | 平面覆盖时间：逐个最大度比较原常数，不报最优值 |
| [A137 · L207](https://github.com/Destopirow/open-math-notes/blob/main/balanced-transit-polytope/README.md) | 平衡通行多面体：固定步长及宿主连通条件影响边界 |
| [A138 · L210](https://github.com/Destopirow/open-math-notes/blob/main/ternary-hamming-unit-crossing-order/README.md) | 三元 Hamming 绘图：严格忠实与一般单位距离绘图不同 |
| [A139 · L213](https://github.com/Destopirow/open-math-notes/blob/main/gvd-degenerate-condition-redundancy/README.md) | 几何顶点分解：递归无混杂条件仍保留 |
| [A140 · L216](https://github.com/Destopirow/open-math-notes/blob/main/gaussian-minor-cone-real-nonsemialgebraic/README.md) | 主子式锥：实系数非半代数性比有理系数版本强 |
| [A141 · L219](https://github.com/Destopirow/open-math-notes/blob/main/square-magnitude-first-variation/README.md) | 正方形 magnitude：方向二阶矩不兼容制造斜率缺口 |
| [A142 · L222](https://github.com/Destopirow/open-math-notes/blob/main/lev-random-partial-sums/README.md) | 随机部分和：期望一致性不推出一致 Poisson 极限 |
| [A143 · L225](https://github.com/Destopirow/open-math-notes/blob/main/kantor-ovoid-characteristic-two-equivalence/README.md) | Kantor 卵形体：核特征二的特定方程与同构 |
| [A144 · L226](https://github.com/Destopirow/open-math-notes/blob/main/nonabelian-random-prefix-products/README.md) | 非交换前缀积：占用与末项混合是两个统计量 |
| [A145 · L227](https://github.com/Destopirow/open-math-notes/blob/main/thas-kantor-ovoid-characteristic-three/README.md) | Thas–Kantor：特征三的指定族，不是任意卵形体 |
| [A146 · L230](https://github.com/Destopirow/open-math-notes/blob/main/addressable-insertion-covering-sequences/README.md) | 可寻址覆盖：最优量级已有，增量在定位和随机访问 |
| [A147 · L233](https://github.com/Destopirow/open-math-notes/blob/main/zero-forcing-complement-degree/README.md) | 零强迫：75 起的连通反例不判定最小阶 |
| [A148 · L236](https://github.com/Destopirow/open-math-notes/blob/main/qutrit-avn-39-contexts/README.md) | 三能级 AVN：39 顶点 57 边须符合指定测量模型 |
| [A149 · L239](https://github.com/Destopirow/open-math-notes/blob/main/golden-thompson-sharp-double-commutator/README.md) | Golden–Thompson：1/24 是跨维最优，非逐维等号 |
| [A150 · L242](https://github.com/Destopirow/open-math-notes/blob/main/distance-cospectral-bipartiteness-order18/README.md) | 距离同谱：18 是见证上界，要比距离谱而非邻接谱 |

| 编号 / 原文 | 结论边界或要核的关键点 |
|---|---|
| [A151 · L245](https://github.com/Destopirow/open-math-notes/blob/main/spherical-spindle-critical-intrinsic-volumes/README.md) | 球面随机几何：固定维且固定偏移，不能直接取联合极限 |
| [A152 · L248](https://github.com/Destopirow/open-math-notes/blob/main/dense-edge-once-transposition-shuffle/README.md) | 逐边洗牌：总变差上界不直接推出精确混合时间 |
| [A153 · L251](https://github.com/Destopirow/open-math-notes/blob/main/slab-nerves-congruent-oblate-ellipsoids/README.md) | 板条神经：检查任意子族交，不仅两两相交 |
| [A154 · L254](https://github.com/Destopirow/open-math-notes/blob/main/addressable-growing-rank-turan/README.md) | 增长秩 Turán：预处理与逐次查询成本分列 |
| [A155 · L257](https://github.com/Destopirow/open-math-notes/blob/main/centrally-symmetric-translate-suspension/README.md) | 平移并的悬挂：多用一维是实质代价 |
| [A156 · L260](https://github.com/Destopirow/open-math-notes/blob/main/mds-stopping-redundancy-turan-repair/README.md) | MDS 停止冗余：中央秩渐近修补不是逐长度等式 |
| [A157 · L263](https://github.com/Destopirow/open-math-notes/blob/main/barcode-signature-bridge-components/README.md) | 条形码签名：带标号连续模型中桥和圈边的分量不同 |
| [A158 · L266](https://github.com/Destopirow/open-math-notes/blob/main/tree-even-cycle-rainbow-progressions/README.md) | 彩虹等差：树至少两点，偶直径条件须保留 |
| [A159 · L269](https://github.com/Destopirow/open-math-notes/blob/main/ternary-translate-hausdorff-inverse/README.md) | 三元平移逆界：常数无维数依赖不等于最优 |
| [A160 · L272](https://github.com/Destopirow/open-math-notes/blob/main/elliptic-student-posterior-tails/README.md) | Student 后验：单侧主常数与条件极限分列 |
| [A161 · L273](https://github.com/Destopirow/open-math-notes/blob/main/product-prior-log-chain-posterior-tails/README.md) | 乘积先验：对数链深度影响渐近，不并入椭圆情形 |
| [A162 · L276](https://github.com/Destopirow/open-math-notes/blob/main/connected-spanning-nonsperner-q22/README.md) | 非 Sperner：46 顶点见证需直接比较反链与最大层 |
| [A163 · L279](https://github.com/Destopirow/open-math-notes/blob/main/probability-difference-deck-instability/README.md) | 差分分布：有限光滑度下不稳定不等于完全不可辨识 |
| [A164 · L280](https://github.com/Destopirow/open-math-notes/blob/main/higher-order-offset-stability/README.md) | 高阶偏移：平面四点有序数据不可改为无序抽样 |
| [A165 · L281](https://github.com/Destopirow/open-math-notes/blob/main/noisy-nonconvex-ternary-reconstruction/README.md) | 含噪三元重构：完整切片数据是上界前提 |
| [A166 · L284](https://github.com/Destopirow/open-math-notes/blob/main/extensible-circle-deterministic-prefix/README.md) | 圆上避格：按 n 的值多项式，不是按其位数 |
| [A167 · L287](https://github.com/Destopirow/open-math-notes/blob/main/generic-p-torus-equilateral-subgroups/README.md) | 环面等边子群：可数例外集不能删 |
| [A168 · L290](https://github.com/Destopirow/open-math-notes/blob/main/malliavin-terminal-covariance-counterexample/README.md) | Malliavin：只反驳所引版本的必要性 |
| [A169 · L293](https://github.com/Destopirow/open-math-notes/blob/main/monochromatic-box-trace-second-order/README.md) | 单色盒：构造给出次阶改善，非最优系数 |
| [A170 · L296](https://github.com/Destopirow/open-math-notes/blob/main/parallel-strip-dtn-coordinate-calibration/README.md) | 平行条带：只识别到共同相似，重合深度合并 |
| [A171 · L299](https://github.com/Destopirow/open-math-notes/blob/main/generic-conic-blockers-pseudoforest/README.md) | 圆锥曲线阻挡：一般位置下再对所有有限边界集量化 |
| [A172 · L302](https://github.com/Destopirow/open-math-notes/blob/main/specified-singular-adjacency-factor/README.md) | 奇异邻接因子：指定因子与存在任意分解不同 |
| [A173 · L305](https://github.com/Destopirow/open-math-notes/blob/main/exponential-puiseux-bf-atomicity/README.md) | Puiseux：有界分解限于指数本原元 |
| [A174 · L308](https://github.com/Destopirow/open-math-notes/blob/main/van-der-corput-trace-spectral-limit/README.md) | 谱连续极限：固定低指标，须保留重边 |
| [A175 · L311](https://github.com/Destopirow/open-math-notes/blob/main/geodesic-gw-crosspolytope-hemisphere-bound/README.md) | 球面 GW：四点取等，六点以上严格但未定量 |
| [A176 · L314](https://github.com/Destopirow/open-math-notes/blob/main/finite-lag-original-affinity-s38/README.md) | Markov 互相关：核原生成元亲和力而非粗粒化替代 |
| [A177 · L317](https://github.com/Destopirow/open-math-notes/blob/main/capped-schrodinger-global-lipschitz/README.md) | 截断 Schrödinger：联合优化器稳定不推出零边缘条件律 |
| [A178 · L320](https://github.com/Destopirow/open-math-notes/blob/main/fixed-affinity-odd-markov-ring-slope/README.md) | 奇环斜率：固定亲和力的左端局部，不是整域 |
| [A179 · L323](https://github.com/Destopirow/open-math-notes/blob/main/bopp-lattice-critical-window/README.md) | Bopp 格：固定低指标双拷贝极限，非全谱一致 |
| [A180 · L326](https://github.com/Destopirow/open-math-notes/blob/main/three-braid-hz-classification/README.md) | 三股辫：闭包限单分量，非一般链环 |

| 编号 / 原文 | 结论边界或要核的关键点 |
|---|---|
| [A181 · L329](https://github.com/Destopirow/open-math-notes/blob/main/connected-three-block-threshold/README.md) | 连通三块：极值边数需同时核上界与既有构造 |
| [A182 · L330](https://github.com/Destopirow/open-math-notes/blob/main/minimum-degree-four-block/README.md) | 四块：最小度四，不要求见证诱导连通 |
| [A183 · L333](https://github.com/Destopirow/open-math-notes/blob/main/passive-group-commutativity/README.md) | 被动群检验：交换性固定误差，不是群同构识别 |
| [A184 · L334](https://github.com/Destopirow/open-math-notes/blob/main/safe-quotient-block-extension/README.md) | 安全商块：阶至少五的延拓，四阶反例单列 |
| [A185 · L336](https://github.com/Destopirow/open-math-notes/blob/main/guess-number-arena-optimal-policy/README.md) | 猜数：分母 10! 算术吻合，仅界非最优 |
| [A186 · L337](https://github.com/Destopirow/open-math-notes/blob/main/fixed-prefix-support-tilting-or-calibration/README.md) | 二元池：28 和 20 来自不同费用规则，不是硬件报价 |
### B · 索引外补查的 58 个目录


| 编号 / 原文 | 结论边界或要核的关键点 |
|---|---|
| [B001](https://github.com/Destopirow/open-math-notes/blob/main/adjoint-reversal-zeta-polar-prefactor/README.md) | 伴随反演：最近极点和首项系数需排相消 |
| [B002](https://github.com/Destopirow/open-math-notes/blob/main/affine-mask-blind-gain-binomial-collision/README.md) | 单倾斜盲增益：频率相关增益下的碰撞不等于已知增益 |
| [B003](https://github.com/Destopirow/open-math-notes/blob/main/algebraic-fourier-aperture-density-threshold/README.md) | 代数孔径：非有理卵形线的消失理想需单查 |
| [B004](https://github.com/Destopirow/open-math-notes/blob/main/analytic-silhouette-exact-tube-exponent-adaptive-kernel/README.md) | 随机自适应轮廓：核概率与最坏对象的量词次序 |
| [B005](https://github.com/Destopirow/open-math-notes/blob/main/analytic-silhouette-meridian-exact-noise-transition/README.md) | 等距经线：完整视线前提下的对抗噪声阈值 |
| [B006](https://github.com/Destopirow/open-math-notes/blob/main/angle-calibrated-width-radial-homometry/README.md) | 宽度与径向：角度校准后仍同测，不是同一凸体 |
| [B007](https://github.com/Destopirow/open-math-notes/blob/main/arithmetic-gaussian-cut-decoders/README.md) | 图张量：双端可靠度的编码关系不代表高效求值 |
| [B008](https://github.com/Destopirow/open-math-notes/blob/main/arithmetic-multicut-local-real-nonlift/README.md) | 固定模二的部分切割：非提升结论保留所选秩条件 |
| [B009](https://github.com/Destopirow/open-math-notes/blob/main/atg-modular-cut-rank-and-integral-gaps/README.md) | 图相位：固定计算基，系列内多项结果不作单定理 |
| [B010](https://github.com/Destopirow/open-math-notes/blob/main/atg-path-graph-state-gaussian-cut/README.md) | 路径图态：平面放置的可行域影响最优值 |
| [B011](https://github.com/Destopirow/open-math-notes/blob/main/atg-perfect-tensor-fermat-placement/README.md) | 完美张量：自由点 Fermat 放置与固定点情形分开 |
| [B012](https://github.com/Destopirow/open-math-notes/blob/main/atg-signed-cycle-bouquet-placement/README.md) | 带符号圈束：限制在线上，不能推高维 |
| [B013](https://github.com/Destopirow/open-math-notes/blob/main/ball-aperture-growing-support-conditioning/README.md) | 球孔径：支撑半径增长与噪声放大分开 |
| [B014](https://github.com/Destopirow/open-math-notes/blob/main/ball-aperture-strict-center-threshold/README.md) | 截断球：严格阈值要单列临界等号 |
| [B015](https://github.com/Destopirow/open-math-notes/blob/main/blind-diffusion-short-line-array/README.md) | 短线热快照：核源与各向异性参数的共同可辨识性 |
| [B016](https://github.com/Destopirow/open-math-notes/blob/main/block-graph-property-p/README.md) | 块图性质 P：割点归属不能跨块重复计 |
| [B017](https://github.com/Destopirow/open-math-notes/blob/main/boolean-disk-void-radius-stability/README.md) | 随机圆盘：两点空集概率恢复的是半径分布 |
| [B018](https://github.com/Destopirow/open-math-notes/blob/main/boolean-grain-pair-laws-and-triple-switch/README.md) | 同测颗粒：二点律相同，三点试验可分 |
| [B019](https://github.com/Destopirow/open-math-notes/blob/main/bp5-complex-polarity-rigidity/README.md) | BP5：有限球谱不是一般光滑性 |
| [B020](https://github.com/Destopirow/open-math-notes/blob/main/brightness-uniform-nonperturbative-symmetric-sharp-two-thirds/README.md) | 亮度：2/3 指数要固定曲率类 |
| [B021](https://github.com/Destopirow/open-math-notes/blob/main/busemann-petty-fifth-brunn-local-patch/README.md) | BP5：局部截面正曲率向整体正则的传递 |
| [B022](https://github.com/Destopirow/open-math-notes/blob/main/busemann-petty-fifth-contact-orders/README.md) | BP5：赤道与极点接触阶仅为必要关系 |
| [B023](https://github.com/Destopirow/open-math-notes/blob/main/busemann-petty-fifth-dimension-three-regularity/README.md) | BP5：三维从 C¹,¹ 提升，不是直接分类 |
| [B024](https://github.com/Destopirow/open-math-notes/blob/main/busemann-petty-fifth-polar-regularity/README.md) | BP5：正则门槛不是唯一性 |
| [B025](https://github.com/Destopirow/open-math-notes/blob/main/busemann-petty-fifth-single-exceptional-equator/README.md) | BP5：单一例外赤道，不能任意增多 |
| [B026](https://github.com/Destopirow/open-math-notes/blob/main/busemann-petty-fifth-split-gauge/README.md) | BP5：正交分裂限制要保留 |
| [B027](https://github.com/Destopirow/open-math-notes/blob/main/central-graph-avd-total-coloring/README.md) | 中心图全染色：区分邻点可辨与全点可辨 |
| [B028](https://github.com/Destopirow/open-math-notes/blob/main/compact-phase-retrieval-totally-disconnected-cantor-fibers/README.md) | 衍射纤维：全不连通不代表离散，Cantor 族正说明这一点 |
| [B029](https://github.com/Destopirow/open-math-notes/blob/main/complementary-weighted-joins-small-block-rigidity/README.md) | 互补加权连接：极限密度与小块刚性分开 |
| [B030](https://github.com/Destopirow/open-math-notes/blob/main/constant-width-brightness-oscillation-obstruction/README.md) | 等宽亮度振荡：障碍是对稳定率的限制 |

| 编号 / 原文 | 结论边界或要核的关键点 |
|---|---|
| [B031](https://github.com/Destopirow/open-math-notes/blob/main/constant-width-powder-homometry-radial-contrasts/README.md) | 等宽粉末同测：径向平均仍丢失角信息 |
| [B032](https://github.com/Destopirow/open-math-notes/blob/main/convex-planar-tilted-fourier-lines/README.md) | 两条倾斜线：严格凸与平行测线的前提 |
| [B033](https://github.com/Destopirow/open-math-notes/blob/main/covariogram-cubic-jet-sharp-stability/README.md) | 协变图三阶项：近 Lipschitz 不写成 Lipschitz |
| [B034](https://github.com/Destopirow/open-math-notes/blob/main/covariogram-random-ray-profile-collisions/README.md) | 随机射线：完整剖面分布不含方向配准 |
| [B035](https://github.com/Destopirow/open-math-notes/blob/main/d9-physical-inner-rank-six/README.md) | 九维内载体：秩六分支排除不是全局分类 |
| [B036](https://github.com/Destopirow/open-math-notes/blob/main/davenport-binary-eight-bent-obstruction/README.md) | 八维符号导数：核符号约束能否放宽 |
| [B037](https://github.com/Destopirow/open-math-notes/blob/main/davenport-split-generator-p-local/README.md) | Davenport 局部障碍：限高重数分裂构造 |
| [B038](https://github.com/Destopirow/open-math-notes/blob/main/davenport-wang-rank-four-image-obstruction/README.md) | Wang 序列：排四秩商，不是排所有构造 |
| [B039](https://github.com/Destopirow/open-math-notes/blob/main/depth-endpoint-adaptive-baseline-exact-moment-hiding/README.md) | 自适应深度：确定性有限基线可被隐藏 |
| [B040](https://github.com/Destopirow/open-math-notes/blob/main/depth-endpoint-arbitrary-front-selector-uniform-stability/README.md) | 逐轴选前端：选择器与校准前提需对照 |
| [B041](https://github.com/Destopirow/open-math-notes/blob/main/depth-endpoint-first-moment-global-asymmetry-diagnostic/README.md) | 端点均值：测出不对称不等于重构整个物体 |
| [B042](https://github.com/Destopirow/open-math-notes/blob/main/depth-endpoint-first-moment-near-symmetric-class-uniform/README.md) | 一阶矩：近中心对称类统一估计 |
| [B043](https://github.com/Destopirow/open-math-notes/blob/main/depth-endpoint-front-hemisphere-elliptic-sharp-stability/README.md) | 正面半球：局部估计要控制拼缝损失 |
| [B044](https://github.com/Destopirow/open-math-notes/blob/main/depth-endpoint-limited-angle-volume-moment-collapse/README.md) | 缺掠射视角：任一固定矩阶与所有阶不同 |
| [B045](https://github.com/Destopirow/open-math-notes/blob/main/depth-endpoint-one-hemisphere-front-moment-calibration/README.md) | 单侧半球：检查校准步骤是否依赖额外数据 |
| [B046](https://github.com/Destopirow/open-math-notes/blob/main/depth-endpoint-randomized-baseline-hiding-normalized-graphs/README.md) | 随机隐藏：例子不能事后依赖随机种子 |
| [B047](https://github.com/Destopirow/open-math-notes/blob/main/depth-endpoint-second-moments-global-convex-reconstruction/README.md) | 二阶矩：针对真实弦端点，不等于任意深度代理 |
| [B048](https://github.com/Destopirow/open-math-notes/blob/main/depth-endpoint-unlabeled-front-side-joint-recovery/README.md) | 无侧标记：联合识别要除整体翻转歧义 |
| [B049](https://github.com/Destopirow/open-math-notes/blob/main/diameter-deficit-mixed-odd-cycle-coverage/README.md) | 短奇圈：覆盖率不是最短奇圈长度 |
| [B050](https://github.com/Destopirow/open-math-notes/blob/main/diffraction-affine-mask-real-window-sharp-transport/README.md) | 仿射掩膜：有界观测窗下的输运稳定 |
| [B051](https://github.com/Destopirow/open-math-notes/blob/main/diffraction-affine-positive-mask-minimal-count-mgf-comparison/README.md) | 正掩膜 p+1：必要性与充分性应在相同源类 |
| [B052](https://github.com/Destopirow/open-math-notes/blob/main/diffraction-angular-variance-compact-symmetry-rigidity/README.md) | 连通对称：先定中心，离散对称另论 |
| [B053](https://github.com/Destopirow/open-math-notes/blob/main/diffraction-blind-gain-three-tilt-pole-calibration/README.md) | 三倾斜：独立曝光增益需可校准 |
| [B054](https://github.com/Destopirow/open-math-notes/blob/main/diffraction-known-center-shear-aperture-triple-versus-lattice/README.md) | 已知重心：固定剪切的窗宽门槛 |
| [B055](https://github.com/Destopirow/open-math-notes/blob/main/diffraction-single-shear-registered-slab-nyquist-gate/README.md) | 逐方向剪切：有配准的层板与盲观测不同 |
| [B056](https://github.com/Destopirow/open-math-notes/blob/main/directed-arc-girth-sequences/README.md) | 有向弧围长：固定弧数需先可实现 |
| [B057](https://github.com/Destopirow/open-math-notes/blob/main/dissipative-outer-area-billiards-period-three/README.md) | 椭圆外台球：三周期零测度不等于不存在 |
| [B058](https://github.com/Destopirow/open-math-notes/blob/main/regular-dodecagon-fourier-zero-local/README.md) | 正十二边形：主页面仅同边数，后续稿扩到凸体；仍限局部 |

## 五、对下一次公开发布的建议

1. **先修索引。** 在每个提交生成目录清单，附研究者、复核者、原问题链接、依赖和取代关系。弱 Schur 的 62/63 和十二边形两稿是两个实际会让读者误报的例子。
2. **按原问题而非文件计数。** Ehrhart 周期、根格极值、量子对冲等系列，各选一份覆盖最强范围的主稿；旧稿列出未被新稿包含的方法或例子。条件性推导、外部定理应用及独立见证分栏。
3. **让验证者从定义重建。** 同谱图提供核和块大小就足够；围栏还要给从一般布局到有限候选的证明；Schur 要把命题到布尔公式的映射与不可满足性证书分别验证；连续极值要让外部复核者可重算严格余量。
4. **优先送审顺序**：先发距离同谱短稿，争取最低核验成本；再发尖常数稿，请矩阵分析同行核对既有最佳常数；正十二边形两稿合并后交凸几何同行复查。此顺序衡量的是审查成本和可解释性，不是声称其他作品数学价值较低。
