# 复核接口

在独立副本操作。作者环境为 Windows、PowerShell 7.6、Python 3.15 标准库和本机 .NET SDK 10。全程单进程枚举，不需要参赛程序、网络或第三方 Python 包。不要用 python -O。输入 basis/ 仅放 B5 的原始两份数据和完整原清单，清单中其他文件不属于本包输入。source.py 先核固定的清单摘要，再核两份文件的摘要。

## 快速重算和全面重算

在本包根目录的 PowerShell 中，以下只读命令可直接核清单、逐名证书、前沿以及上界账表。字面计数检查耗时较长。

~~~powershell
python verify.py
python audit6.py trees inputs parents red1 core alpha beta gamma delta
python frontier.py
python ledger6.py alpha beta gamma delta finalG lateR wideExact report
~~~

如需重新写出三张总表，在副本中把最后一行的 report 删掉，再运行 python verify.py。完整从源枚举在干净副本内执行 ./replay.ps1。该脚本在本地编译包内作者的数学程序，顺序生成各表，最后重跑检查。本次已按阶段执行枚举和独立核验，未在另一台电脑从头执行整个脚本。不同系统的 CRLF、重定向和编译器版本可能影响文件字节。对跨平台结果请按解析后的行、词和整数比较。脚本不写公版，不修改外部项目。旧检查点的 README 已整理为 LEADERS.md，运行顺序以 replay.ps1 为准。

## 表格索引

- basis/ledger.jsonl 给出已审 B5 每个 F 的末态。basis/roots.txt 第 17 列起为原规范名字。band、wide、red1 的 txt 前八列依次为 J、计算门槛、旧上界和 F/Y/L/R/G。接着为两层付费秩、三种便宜宽度的全体秩及重名秩。red1 的门槛特意为原下界减一。J1020 有 129 名，Wide 与 WidePivot 用任意精度整数，其他根由 128 位集合表示。
- deck 的 J 行为汇总，S 为格号与名册下标，V 为格号、已用宽度减一、格上界、便宜实得、付费上界、两个宽序实得与停止实得，P 为宽度减一、问词、粗上界、精化上界及各格号。首问同宽同划分只保留一个代表。
- Joint 的 out 为编号、门槛、搜索结果与门槛的最大值、见证或短横线、状态数、过筛数、挑战数、可达数、检查格数、缓存数、便宜划分数、供给谱数、最大 Q。q 为编号、轻名步长、重名数、供给谱数、逐人数价格。supply 为编号、词数、供给谱数、设计数、保留记录数、价格项数。
- Fold、Seal、Pivot、Finish 的 r 文件前十一列为编号、最终上界、门槛及未展开余项的最大值、已展开最佳记录、词、总投影数、过筛数、非满长过筛数、区间改善数、字面拼接检查数、保留的字面或压缩组合数。Pivot 和 Finish 后四列为计入限额的组合数、生成间隙表时省下的填法数、超过筛选价的候选次数、最终见证的筛选价。等权末问若最后上界比保底数低一份，原因见 PROOF.md 的单例禁值。cohort.r 第四列为 Q 价，literal.txt 的第三列才是相应真实成绩。
- core 与 pool 的 map 行为 J、格号、规范子集编号、从规范子集到该入口的十位置换。alpha、beta 复用 pool 编号。gamma 重新独立编号并有自己的 map。sub 第 17 列起为子集原名，禁止把数字串按整数解析。g 为编号、占位、实际价格、G 见证、枚举数。yl 为编号及 Y、L 上界。已算 G 由 carry 继承。floor 是保守停止门槛。每次后续计算只会取小旧界或取大实得。
- ledger.jsonl 为全部 335 条互异 F 角色，before、after 各列依次 F/Y/L/R/G，low、high 是本轮入口，lower、upper 是本轮出口。ct 是本次计账重数，exact 指重数是否已知，closed 指本地条件值是否已闭。site=F 的 address 仅为 F 号。policies.jsonl 每个严格改善的 J 一棵树，signed 逐名列出名字、原质量、实得。重放需在真实历史中核对 F、库存、整份名册的同一数字置换，不能只凭 J 或分数拼接。
- 路径不唯一时，没有承诺最短问词或词典序最小。zero 是合法保零续程的简写。G 后的数字为切点，G0 用于宽一。R 回复按问词长度到二递减的各长度命中数排列。


独立审计复现：先执行本目录 `python reconstruct.py`，再运行本目录 `python root-ledger.py`、`python root-upper-math.py`、`python root-gap-projection.py`、`python root-green-projection.py`。完整冷复算在 `frozen` 的独立副本执行；`root-stage.py` 比较后半段，需使执行目录的同级 `frozen` 为不变基线。
