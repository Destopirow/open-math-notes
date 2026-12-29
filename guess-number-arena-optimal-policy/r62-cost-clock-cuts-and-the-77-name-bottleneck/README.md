# R62 · Cost-clock cuts and the missing 77-name reply

**Independently checked offline update.** See [independent audit](INDEPENDENT-AUDIT.md). Starting from certified R61 [15,465,843,21,318,993]/10!, fixed-four [1,200,826,1,250,922]. Certified updated interval [**15,465,847**,21,318,993]/10!, fixed-four unchanged. This is a finite offline game result, not a solved full-game value.

### One specific first question now has a necessary bottleneck

On the real 375-name B posterior with six credits, G4861/c2 is legal, costs one and splits the old 129-name fiber. The nine actual answers have five credits and spent widths {4,6,7,8,9}. For **each** answer independently allow unrestricted physical policies, including all legal repeat widths, changing early actions and stopping; these are not frozen-prefix last-three bounds:

| observed G reply | names / total weight | R61 real points | R62 real points | rigorous upper |
|---|---:|---:|---:|---:|
| (0,0) | 77 / 77 | 149 | 149 | 172 |
| (0,1) | 140 / 151 | 183 | 188 | 237 |
| (0,2) | 21 / 22 | 57 | 57 | 58 |
| (1,0) | 24 / 24 | 62 | 62 | 64 |
| (1,1) | 79 / 88 | 148 | 152 | 177 |
| (1,2) | 12 / 12 | 39 | 39 | **39** |
| (2,0) | 4 / 4 | 16 | 16 | **16** |
| (2,1) | 13 / 16 | 50 | 50 | **50** |
| (2,2) | 5 / 6 | 22 | 22 | **22** |

Thus the **full fixed-first** G4861/c2 value lies in **[735,835]** (formerly feasible 726); do not claim it cannot beat A outright. But if only the 77-name reply stays at its deployed 149, all eight others together can yield at most 663, hence parent ≤**812**. Even changing both biggest replies alone gives ≤**809** (seven other rows earn 395). To beat old A while holding the other B arms fixed requires B375≥814; to beat upgraded A requires B375≥818. A winning G4861/c2 policy must therefore reach **at least 155** on the 77-name reply for the latter target, *and may need more*: 663 is an upper bound, not an attainable common portfolio. 77-row upper 172 is not evidence that 155 is attainable. This turns an apparent need to improve the largest mixture into a specific necessary improvement on a smaller real reply.

### Physically changed early trees

* A incumbent true [4,0,1] at five credits changes G246850387/c4 → **G246850381/c4**; conditional value 182→**186**. A C12 22,038→**22,042**, changed 49 signed name outcomes. 7,312/3/14 positive/wrong/safe → 7,317/3/9.
* B incumbent [4,0,1] changes G746850381/c4 → **G746850382/c4**; 173→**183**. B C12 21,988→**21,998**, changed 51 signed outcomes. 7,309/6/14 → 7,316/4/9. Incumbent B375 763→773; other B arm totals held fixed still 21,225. Do **not** add B's +10 to A's +4.
* Alternative B375 after real G4861/c2: mixed 140 first changes G046850321/c4 → **G046858321/c4**, 183→**188**; mixed 79 changes G086451324/c4 → **G086451320/c4**, 148→**152**. Both top-level actions here are repeat width nine (cost two); true remaining E3 is recomputed, not transferred. Together they yield 735, not an installed additional gain. Physically different fresh-first choices costing one and consuming width 5 (instead of repeating nine) were also independently trained/signed as feasible baselines in .fit; e.g. G04080/c1 actual 171 on the 140 row. Heuristic bank ranks are never upper bounds.
* For six chosen changed early paid decisions the optimal score **conditional on exactly that first** is certified separately. All fresh firsts at three credits and exact named E2 behind each; paid upper W unless tight or all paid modes verified. Five residual roles use the literal all-used-width paid GREEN/RED and Y/LCS capacity tests from the prior round. On A/B the small counterpart changed tests were 140 instead of incumbent 141 and are not deployed.
* No new global upper, no fixed-four change, no claim B’s current strategy or the original first question is optimal.

### Why the exhaustive exclusion is affordable

The proof combines a credit- and stock-sensitive rank-capacity envelope, explicit redraw on real first/second fibers, and complete high-arity exception sets (not Monte Carlo). For the 140 row the 705,440 raw fresh actions have only 11/152/1,087/70,490 distinct named partitions by width 1/2/3/5. Paid-first cap is 230, and fresh-first caps are **208/236/237/234**. Among width-5 starters 635 representatives survived above or at 235 after the cheaper tests. Exact named E2 inside the next two levels leaves 20 starters needing the >12-color test. There are 228,786 physical candidate spellings/half representatives for a high-color paid second, 168,176 distinct named partitions. Their effect is tested on 106 actual projected cells, paid E2 only where its physical upper can matter. This does not grant a free selector. All four weak ends at 12,4,13,5 names close by matching a real action tree to a budget relaxation. See [METHOD](METHOD.md), [sources](SOURCES.md), [replay](REPRODUCE.md), [review handoff](HANDOFF.md).

**Limits.** A numeric cap is not necessarily sharp or attained, nor a blind guess made correct by side information. The result is conditioned on actual B375 G4861/c2, not every B375 first, and on fixed sibling arms when comparing against A. The rule/target and earlier baselines are the cited exact versions. Author recomputation is not an independent audit.
