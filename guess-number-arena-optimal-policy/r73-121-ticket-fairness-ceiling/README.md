# R73 · The 121-ticket fairness ceiling

**Deterministic play on A.** On the real 7,329-name A history, a single policy returns at least one coin for every hidden name and scores **21,975**. This improves R72's guarantee witness by 19. The move changes only a 375-name ancestor: its score rises **678 → 686 → 697**; all 6,954 exterior payoffs are unchanged name for name. Two real branches with 117 and 78 candidates, for example, go from 156 and 123 to 158 and 131. This is a constructive lower bound, not an optimality claim. The native signed record 22,063, the no-loss record 22,062, the global interval **[15,465,868,21,318,993]/10!**, and the independent fixed-four interval **[1,201,104,1,244,489]** do not change. The gap from this guarantee witness to the no-loss incumbent is now 87, not a proven necessity.

**Randomized play on the old late state.** A lottery is drawn independently of the hidden name. Its tickets are physical decision trees with no losing paths. On the 19-name, three-coin state left open by R72, the greatest possible minimum *expected* individual payoff is **100/121**. At that ceiling, every one of the 19 expectations is exactly 100/121. The total weighted score is forced to be **2100/121**. At least **16 different deterministic policies** are necessary. If tickets are equally likely, at least **121 tickets** are necessary. One lottery attains both minima simultaneously. This is not a promise of positive payoff in every realization.

Between the previous 3/4 endpoint and that ceiling there are **nine additional linear pieces**. Here S is the maximum weighted score; together with R72's two earlier pieces, this closes the entire feasible interval.

| From p | To p | S(p) |
|---|---|---|
| 3/4 | 50/63 | (252−72p)/11 |
| 50/63 | 27/34 | 71/3−15p/2 |
| 27/34 | 51/64 | 293/12−76p/9 |
| 51/64 | 143/179 | (563−196p)/23 |
| 143/179 | 35/43 | (2883−1043p)/116 |
| 35/43 | 65/79 | 201/8−373p/40 |
| 65/79 | 108/131 | 30−61p/4 |
| 108/131 | 146/177 | (177−109p)/5 |
| 146/177 | 100/121 | 50−79p/2 |

**The obstruction is really at the entrance.** On the actual 129-name parent, if its first read is fixed to paid GREEN 246850381/c4 with the original cheap stock, the unrestricted after-opener frontier is **167 + S(p)**. The other 17 replies simultaneously attain their respective prior upper bounds while returning at least one coin on each of their 110 names. No choice of their continuations, and no correlation of lotteries across replies, can raise the 19-name ceiling. Thus a uniform floor of 1 genuinely requires changing that entrance or an earlier decision, even with randomization. This is *not* a free-first optimum for the 129-name parent.

[Method and proof](METHOD.md) · [Audited inputs](PINS.md) · [Full guaranteed policy](cert/A.guaranteed.json) · [Smallest-support lottery](cert/min-support.json) · [Next targets](HANDOFF.md). Run `bash cold.sh` for a clean certificate replay with C++20 and standard Python 3; no LP solver, Internet, or prior working tree is needed. These are computational/AI proofs, not human peer review.
