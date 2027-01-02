# 输入来源及信任边界

公版基准为 Destopirow/open-math-notes 的 f109c89b6868416e8424aedee58f91c9902abd19，以下相对路径位于 [guess-number-arena-optimal-policy](https://github.com/Destopirow/open-math-notes/tree/f109c89b6868416e8424aedee58f91c9902abd19/guess-number-arena-optimal-policy)。CURRENT-BOUND.md 的 Git blob 为 acc177f129b50e31d338e19aa9f488910f36dabc。采用该版对竞赛规则 c017a0d7f6a4fbc340f41c781b0493842b762b58 的离线计分定义。

| 目录或文件 | 定位 |
|---|---|
| upstream-four-coin-price-exchange-15458743 | results10.json 对应结果 blob 022a109d9a1f2cb8f62cfacbe9a014a0b5845ee8。verify.cjs 静态定义 2450661af8db2d127ff01945997e3d538761279a，核查 runAll、save4、donorAudit、upstream、priceAudit、priceModel |
| known-support-sorter-portfolio/PLAN.json | a8523c30177d1df89300fee2571e0efcbf968247 |
| actual-four-coin-response-risk-frontier-15459223 | results11.json 对应结果 blob b768074f7017fcff323b4412b38630b27faf8d96。verify.cjs 的 spectrum、rankCost 静态定义 febef04bf87c04ddb8a93943a9d965043c15216e |
| r26-seven-coin-residuals-and-reserved-width/ROOT-BARE-FOUR-PROOFS.json | root26.json 对应 91ddf610bb70770074afc846ac0030e1764b41ea |
| codex63-window1-four-coin-support-and-collision/ROOT-FIXED-AGGREGATE.json | root1.json 对应 3896cc19160ab1a90886f0b96480d578d1eead7e |
| codex63-window2-physical-policy-lower/README.md | 四处增量 d02f2aa1f6b90963027146437562c5beae3bcddd |

data/local.json 按文件给出 B3–B9 原私冻相对路径和字节 SHA256。B8 表取 B9 保留版本。R10–17 的 *-meta-*.json 还给公版目录、原文件名与 Git blob。仅用表中选出的数据分片，缺省分片不参与。Git 文本按 LF 和标注的尾行规范核对，压缩分片先校验再解码为 JSON 行。MANIFEST.sha256 则对包内实际字节核对。gather.py 是原工作区选取本地父表的记录，无需再运行。build.ps1 为沿用的本地 .NET 构建器，SHA256 b8939815e97fb50fa4e1529122cc86ceb752a22cde9c5a5abb04f9d3703cedab。

依赖已审的父表语义、四币互斥性、旧证书可移植性及历轮改动范围。独立复核应先按以上静态定义核对列义、顺序和库存，再复算新增有限证明。未执行或导入任何参赛程序。包中未附参赛树程序，无须联网。
