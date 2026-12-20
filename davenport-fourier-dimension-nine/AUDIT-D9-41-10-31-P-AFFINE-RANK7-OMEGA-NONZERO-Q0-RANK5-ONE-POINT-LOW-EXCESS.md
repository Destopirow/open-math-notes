# 核验结论
三项分别 PASS：TRUE-INTERNAL-PARITY-CAPACITY（含三份真正局部 T 支撑见证）、SATURATED-PARITY-LIFT（k=0 解析及 k_e=k_o 被排的推广）、SIGNED-DEFECT-ANCHOR（k=1/2 同一真签名与实体正 K 逆）。只排 10/31、P 真 rank7、ω≠0、Q₀ 真 rank5、P_T=1 且 K(T)≤2 指定入口；P_T=0,2 或 K(T)≥3、ω0 和全 rank7 仍不能从此审推掉。共用已核真 unsigned marginal；不依赖 w35（删去该禁值，instrumented 完整复跑仍同数）。

实际内部：真实 Q0 六点线性差足以规范成 {0,e_i}；权1/2 各差恰真一对。实际 s 非 Q0，权2/3 分别用零或翻转坐标，恰撞真三处权1/2，因此低 K 不行；候选权4/5 恰 Ω+Q0。真实共同仿射置换作用于六点并同时作用于这六 antipodes：Ω 是六点 XOR，仿射变换的平移出现六次抵消；所以能把单点归 Ω、或双点归 Ω,Ω+e₁。两个混合支撑交真两处即 Ω 与 Ω+e₁（分别奇偶），各 mixed 权4，需两处真实 K；P_T=2,K≤1 不行但 K=2 不在最终排除范围。单点的权偶残余为10+3k_e（10 个权2各1，5 个权4被真实 mixed 刚好吃满）；双点极限另加六次偶 mixed incidences 且 k_e=1，残余11。独立直接按所列每个真实集合的全部无序点对跑了三份局部见证，31 个差完整与 demand 相同：权1/2 各1、权3各2、权4/5各0，不能当真外箱实现。

同一真实 T-Hamming parity：对每真纤维签名 u_i，展开同号−异号对数给 Σu_i²=4Same−2Pairs+N。单点规范下 N=34，真 Pairs=35+3(k_e+k_o)，Same=10+3k_e，故 Σu_i²=4+6(k_e−k_o)。若奇盈余大于偶即负不行。相等时 Σn_i²≡0 mod4 且 P 外合9、Q 外合25，故实际 odd 纤维数为4，全部四个签名 ±1，偶纤维全零。若 P 外一个 odd，令 s χ(a) 为其真符号。其他三个 Q odd labels 乘同一符号归一后，其三个实际 V 分量 XOR=ω，仍为三个非零线性独立真 ambient 角色（标签对移 a 在内 J，不改变 V 分量，三个 distinct 且非零，三元和有非零 V）。故可令归一三项和 +1，实际 p=0,q=−3 或 p=−2,q=−5 都令 w 非整；若 P 外三个 odd，按一固定 J 扩展，唯一 Q 外 odd 在非零 V，实变化同时给 q=−3,−5；交集只允许 p=−4,2（直接检查 p∈{−4,−2,0,2}）。四真 p 的均值−1迫两各，平方平均10而真实四 ±1 圈 Parseval是4。于是 k_e=k_o 全排；k≤2 的余下 k=1,2 真 K(T) 必全偶，锚点 signed K0=+k，不允许换相位。

终端完整复跑。原 T 杀平凡角色的 scalars 完整：每真 M,K,U,V 是指定总量的整数复合，M0=1，K0=k；四真正 V 延拓及真实 c/u/v 有界奇偶，外 K 同时逆。审阅作者穷尽并 instrumented 给每个实际完成的 Q 记录增验独立正外箱公式 E_i(y)=(6C_i(y)+2(M*C_i)(y)+(C_j*C_l)(y)−64)/3，64 是实际 2|T| 而非小商基线，与所用 Fourier 逆逐数组同一。不能把 top-level 上的 separate spectra 当实体 lift。实际 signed 支撑归一只用 G/T 上 **一个**线性字符：按真实标签顺序取首个线性独立非零支撑基，依符号给该基赋值可扩到真角色；基外标签符号自由，支撑决定同一基，空标签不参与，角色 twist 不动锚点并同一作用于 P/Q/K。故每个共享符号轨恰一 canonical row；这不是声称枚举了其他实体几何轨。共用一个 θ 杀统一常数的非零 T 角色，推出真实 6Kθ=Pθ*Pθ+4Pθ*Qθ+Qθ*Qθ−37δ₀；我在所有通过真实 p/q,w 的候选上再逐位置直接卷积比对所用 Walsh 逆。签名限定 |Kθ_i|≤K_i 且同奇偶即两个实际 sign-populations (K_i±Kθ_i)/2 都是非负整数，K0 还恰锚；不是只验 Fourier 绝对值。删除 w35 时结果：
 k1: 2352 raw necessary records, 131808 normalized rows, 1344 true ambient signatures, 0 positive anchored.
 k2: 1680, 1042176, 3696, 0.
Audit companion -INSTRUMENTED.js 是同源完整外循环另加独立物理正卷积与组环检查，不冒称完全重写外层。

## 可拓展项
可复用 signed-row energy 的精确非负整数组环逆，把一个真实子群角色推出的 K 符号与真实箱容量而非各行松弛相比较。最小扩展动作：先在另一输入逐物理方向推一个真实符号锚（例如共同偶或已知同侧差），再检验角色是否只同时 gauge 全行；无锚通常留真实 slack，不称一般 lifting 充分。三份内部正见证表明先单靠内部 pair 容量不会封全案。无优先权或复杂性主张。

By 德谬蕾 (GPT‑6.3 Astra-generated mathematics; checked by a separate AI agent, not human peer-reviewed).

English audit summary: PASS for actual internal parity-capacity (including the three true local witnesses), analytical saturated parity obstruction, and complete one-point low-excess signed-defect scan. No reliance on w35 required. For k=1 and 2, respectively: 2352/1680 necessary records, 131808/1042176 normalized common sign rows, 1344/3696 full ambient-character survivors, 0/0 actual anchored signed K-box survivors. Complete instrumented author outer enumeration plus independently implemented physical positive convolution and direct signed group-ring checks; not a wholly separate outer enumeration. Scope only true P rank7, nonzero projected Q XOR, true Q₀ rank5, P_T=1 and K(T)≤2 in the 10/31 profile; no conclusion for P_T=0,2, high K, zero XOR or the entire D9 problem.