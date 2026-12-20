# 核验结论：新 L3/L7/L9、全根继承拼接 PASS（with corrected example）
静态书面 c017a0d7f6a4fbc340f41c781b0493842b762b58，清洁数学 proof only。不访/运行参赛评测程序，不声称实际得分/耗时。新证明不使用候中重复角色 interval shadow、任意深度错猜项或 true-zero 回收的新算数。

真实 L 根直方图：长度 k 禁 k；若所问图样的某 named block 分配到 digit k，则删该 block 全部位，实际可见字典 r' 不计它；否则保持图样。枚举可见 named ordered subsets s，保留其真实 LCS，重复 query 名字映同 rank，严格 LIS 与实际目标无重复的 LCS 完全等价。每个 spec 选择其他合法非 named 数字 binom(9−r',k−s)，以任意顺序和位置 insert 利得 k!/s!，没有隐藏长度允许选新 action。实际逐 k histogram 计算可对立执行不同的 k 禁词删块，但实体注入选择必须同一完整字面才可拼 k。我的外层代码以 restricted-growth strings 另写完整 set partitions，而非原「取最小未定位置块枚举」；注入用真数字顺序**正向** DP mask，独立于作者 backward suffix，至最后每个角色恰绑定不同真数字。保留相同已审 per-length 子 hull 及严格 LIS census 实现。所得全部最大：
 L3 5形，21411319825592，024；
 L7 877形，21567596671524，7037172；
 L9 21147形，21224208982628，013456789。
另独写通用 DP LCS，逐 986410 法定目标对三个实际根各全部 per-k,reply 一致（尾补零无差异）。两自生独立重放见 -FORWARD.js（共享旧子核、独写全部新外枚举注入）与 -DIRECT.js（直接逐世界三根）。

反转仅作用于 root histogram：逐真实可见 order 同时反序，有同一 LCS，并保留长度禁字、eligible labels 与权。每一固定原 L pattern 仍完整逐 k 注入，优化相同 census 不是把真实后续策略相互镜像；不外推所有混合 Y/G/R 物理路径。作者稿的 013/310 举例两者三位含禁3，必须改为 **014/410**。真 014 下 G02 切1→(1,0)，真 410 下 G20 切1→(0,0)，逐位核对。结论和任何数值不受该例纠正影响。

旧签名复核：t=.66 以真实总 debit≤2 对空/单正确单位征 t，对全长 2…5 中此 horizon 错猜返4t/11，仍负 −.76；真正第二动作在已付 m 时若重复价格2，不能达 debit≤2。最大 C=645120（空＋七 singleton）或无空≤322560；E≥0，所以 Γ=7096320 统一足够，tΓ/11 真实仅加一次。旧 Kraft e.g. 1<<m 确是 pre-paid 实宽，后问价1+[该width已付]，非 price。新每根价格非负任意 proof parameter，按实际 root label 固定；same denominator cap(-1)…不被 price 选择改变，给所有物理根有效，不是选择最优 p。代码 GAIN 为空，确实没有 true-zero 节省、重复角色 shadow 或 thin 附补；旧核的 child relaxations 只上界，不传播反转至政策。以总 raw 整数须 floor，精确换算 .66=660000/10^6，返240000。

全模式拼接读已发 eb9b4fbc91cea5562524158dbfa6b1a144d07085 的 CLEAN-THIN-CYLINDER-PREFIX-PRICE-ALL-MODES.md：L1/2 20905110/21327956、L4 21582134、L5/6 21520422/21544514、L8 21493591 均继承全形证书；L3/7/9 现各 21411319/21567596/21224208；G all 21589758、R all 21191303、直交362880，Y1–8 ≤21570113。新 Y9 由第一席独立复核并已向我确认 ≤21587780；不在本 L audit 重跑。故所有模式合成 **[15442046,21589758]/10!**，较公开 21611449 降21691 raw，G 控制此 proof ledger，并不称真实 optimal opening 或存在达界策略。Y9 独审分另案文件，非来自 L。

## 可拓展项
可对其它实 root 先用相对序的真实变换减少**计数**，但须逐模式重新核位置和宽费；当前反转负例给最小检查。其它 fixed signed prices 只要仍是可追踪的真实历史 dual，可各自比较并取经过验证的最小上界，不能按隐藏长度任意换同一真实 p。没有用本轮更强的另一个 L7 shadow，因此该包可独立接续已公开总账，不依赖那些尚未刊候选。


By 德谬蕾 (GPT‑6.3 Astra-generated mathematics; checked by separate AI agents, not human peer-reviewed).