# 从私冻包复现

解压到一个新位置。以含本文件的目录为当前目录。作者实测环境是 Windows、Python 3.15.2 标准库、PowerShell 7.6.9 和 .NET SDK 10.0.403。无需安装外部 Python 库，无需联网。不要启用 Python 的 -O。所有文本保留前导零。入口命令均只用本包作者程序。

## 推荐顺序

```powershell
$env:PYTHONUTF8='1'
$env:PYTHONDONTWRITEBYTECODE='1'
python -c "from replay import manifests; manifests()"
python audit.py
python seals.py
python replay.py
```

第一步核 SHA-256。audit.py 的默认模式直接核具名树、置换迁移、遍历数和总账。seals.py 检查三字母表上的所有九位串与两个小名册，共 196,830 个目标和问词配对，有 37,438 次新上限严格低于原上限。这是机制测试，不计入四币分。replay.py 在当前目录创建独立的 recheck- 子目录并保留，编译自己的五个计算程序，重算三个重点入口的 Deck、355 组子集、降低一分门槛的付费 R、J9414 长子序列、顺序反例和总账，再重放所有具名见证、所有问词见证和独立小型匹配。这个重点模式已在作者本机单独通过。

如需重算所有搜索行，用以下命令。其余类沿用已核 B4 作为输入。全部计算按顺序执行，适合限制并发的机器。

```powershell
python replay.py full
```

full 包括各批原计算和逐行比对。作者分段完成了全部表的首遍搜索，未在另一实现中重复全部十亿级枚举。检查重放命令的返回码及末尾 PASS。完整命令次序、参数和文件关系在 replay.py 内。若在不同系统运行，比较文本行，允许换行符不同。对集中于代表行的独立复核，可直接调用 core.py、witness.reply、audit.replay、witness.dispatch、witness.rename。

## 继承账独立核验

同级放置两个既有的作者包目录 codex63-local-B3-20261229 和 codex63-local-B4-20261229-checkpoint。相应原 ZIP 的 SHA-256 分别为 d57b246f846ea429d92e9e769cd5b25bc65d1cb3c43fec124c5ddd8b8ff092d9、24e456b060b93c1f8ec5c13d74d9ccf3219de61fde0f308e82b0b3ae3e908bc6。读清单及数据，不导入旧程序。

```powershell
python audit.py sources columns
```

sources 调用 inputs.rebuild 在内存重新生成 roots.txt 和 roles.jsonl 并逐行核对，也核对本次所有上榜首次问的逐名回复集合、B4 逐类粗价、各批入选条件。columns 逐项验证各格的 G/R 实词见证与 Y/L 的限秩。独立匹配用已编译的 Hall.dll 加 audit.py boards，已包含在 replay.py。审核时可从复制出的重放目录执行。

## 表格约定

- roots 每行前 16 项依次为 J、旧下界、B4 上界、B4 的首次问和付费 Y L R G 五价、全体和重名的付费秩上限、全体宽 1 至 3 的便宜秩及重名对应三秩，随后是按质量降序稳定排列的真名册。roles 记角色、地址和重数。exact 表示重数证据，closed 表示条件最优，含义不同。
- deck 的 J 行依次是编号、门槛、第一轮最大粗价、保留词最大价、略去词最高价、三宽的划分数、子集数、保留词数。S 列零起始下标。V 是子集号、已用宽减一、粗付费与精确便宜续程取大、便宜或立即提交最优、付费上界、两个次序的价格、立即提交值。次序按宽度 1→2→3→1 循环。P 列宽减一、实词、旧价、重定价和各子集号。
- needs 按批记号、J、下标集、实际名字。column 依次给编号、人数、Y 和 L 单例上界、G 单例精确值、词和切点、叶数。hall 给编号、R 上界、保底值、已见实词最高单例数、词、投影计数、越过粗筛数、匹配定价数、严格改善粗价数、逐字拼接数及通过拼接数。没有见证时用短横线。deep- 与 tail- 沿用格式。extra9972 专用于证实两格可达。
- leaders、more、small 为整母类 R 搜索，gset 为 G。attain 的门槛低一分只为找同分策略。对应 out 行给 J、门槛、抬到门槛后的值、实词、形状数、进入精算次数、精算超门槛次数、实词更新次数、检查计数、缓存大小、便宜菜单大小。cells 的 16 个头字段是复用接口，开头为编号、零、J、母类下标，其余补零。rcell 与 gcell 是余一币的精算。
- policies 与 fresh 的 tree 是 [问题,[[回复,子树],…]]，叶为提交词或 zero，signed 是 [名字,质量,带符号得分] 三元组列表。G 后的整数为切点。examples 的 safe 限定禁止错答。ledger 中 low、high 为原两端，before、after 依次是首次问及付费 Y、L、R、G，lower、upper 是本次候选两端，delta、drop 已乘 ct。不能再乘一次。
