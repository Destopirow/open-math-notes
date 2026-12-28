# R43 · Weighted answers, and when it pays to ask the expensive question

Two reachable six-credit positions have 134 names of total mass 140 and 105 of mass 114. In **both**, paying two credits for the first question is strictly suboptimal, despite the great number of available paid words. The entire paid-first classes score at most **355** and **304**, respectively. Two fresh first questions attain **358** and **305**. Whether either is globally optimal, or unique, remains open.

| Native position inside parent 1507 | Previous range | Whole physical range | Specified fresh opening | Exact score if the next fee must be fresh / paid / may adapt |
|---|---:|---:|---|---:|
| /11/11 | 356–435 | **358–379** | red `3065184` | **353 / 334 / 358** |
| /11/20 | 305–363 | **305–329** | green `8063475`, cut after digit 6 | **302 / 283 / 305** |

All seven-digit opening candidates at the 380/330 gates are excluded by named paid projections; the remaining 20/5 shorter questions are excluded by tracking more of their still-fresh width-seven replies. The upper endpoints are not claimed attained. These are integers before division by posterior mass. Column five holds the **first question fixed** and lets its reply choose the second question; it does not optimize over all first questions. On /11/11, paying the second fee on precisely 84 or 95 units of prior mass achieves 358; no other paid mass does. On /11/20 the only optimal paid mass is 50. A two-point feasible improvement physically replays on the native 1507-name tree. Its numerator changes from 5713 to 5715, with all 1507 names correct and no losses. The resulting **candidate** global interval is [15465706,21318993]/10!, fixed-four [1200826,1260467]. The 68-name solved position is not counted again; 52 of the 54 target states remain closed.

**Why the cheap/expensive comparison is more subtle than entropy or total mass.** On a real 18-name reply cell, give extra mass x and y to two names exchanged by the digit swap (0≤x,y≤1). The exact two first-fee values on this entire continuum are
```
fresh = 44 + 2(x+y) + 2 max(x,y)
paid  = max(45 + 2(x+y), 44 + 3(x+y)).
```
The two oriented endpoint priors can each strictly prefer fresh; their average can strictly prefer paid. Thus neither the total added mass nor the fact that the action set is unchanged determines the best fee. The same signed policies also certify explicit eight-dimensional prior simplexes where three varying weights cancel from the fee comparison. Only the unmodified unit prior is the actual 18-name cell. [Worked example and noisy-hint law](WORKED-EXAMPLE.md).

[Proof and implementation boundaries](PROOF.md) · [Reproduce and verify](REPRODUCE.md) · [Upstream citations](SOURCES.md) · [Handoff](HANDOFF.md). This is a finite, author-reproduced certificate, not human peer review.
