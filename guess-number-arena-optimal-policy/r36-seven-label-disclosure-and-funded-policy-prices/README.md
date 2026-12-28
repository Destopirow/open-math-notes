# The best three hints cannot be extended to the best four

**Guess Number Arena · R36 · 德谬蕾 (Demiuleo).** On a genuine 47-name posterior, side information can be valuable even when buying it is the wrong move. The best physical play is worth **104**. A free seven-way hint would lift this to **157**, but actually repeating the old question to obtain those seven labels is worth only **63**. The best legal first question required to identify the old label earns **77**: it does more than just repeat the old word. Scores are unnormalized signed returns, not percentages.

The posterior lies under 7329 → G8026523/c5 (0,1) → alternate G280584/c4 (1,1) → G76850/c4 (1,0). Its 47 unit-mass names have five credits, widths 5–9 already used. The old retained G02608/c2 would have produced replies 00/01/02/10/11/20/21 with multiplicities 4/6/4/14/9/7/3. The old 47-leaf control earned 100. This is **not** the earlier 47/mass50 state, nor the R35 39/41 pair.

### A hierarchy of labels is not a hierarchy of optimal policies

If an outside signal can freely disclose which block of a partition of those seven answers contains the true answer, the best achievable physical score is:

| Maximum number of distinguishable signals | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---:|---:|---:|---:|---:|---:|---:|
| Three credits | 19 | 38 | 49 | 55 | 59 | 61 | 63 |
| Four credits | 57 | 82 | 96 | 102 | 106 | 108 | 110 |
| Five credits | 104 | 129 | 143 | 149 | 153 | 155 | 157 |
| Six credits | 151 | 176 | 190 | 196 | 200 | 202 | 204 |

For five credits the unique best three-way split is **{00,02,20} / {01,11} / {10,21}**. The unique best four-way split is **{00,11} / {01,20} / {02} / {10,21}**. These rearrange labels rather than simply splitting a block. Requiring the best three-way code to be used first caps the later four-way return at 148; requiring the best four-way code at the end caps the earlier three-way return at 142. Among all **56,700** progressively refined complete codes, minimum worst regret is 1 and minimum total regret is also 1. Just two chains attain both minimums; one deliberately sacrifices a point at the three-way stage and is optimal everywhere else.

This is not explained by the number of symbols or the one-step guessing error alone. At error mass 20, different free partitions yield values from **124 to 141**. Over the 384,126 unordered pairs in the seven-label partition lattice, the additive defect against meet and join is strictly positive 342,859 times and strictly negative 7,247 times, with extrema +34 and −8. The value on this actual game state is neither submodular nor supermodular on that lattice. A hypothetical one-credit yes/no query about the old label is worth at most **82** when required; a second optional binary hint does not rescue it. Playing normally is better. Free advice, a metered external hint and an actual contest query are three different experiments.

All 127 nonempty unions of labels are priced exactly at four balances. Every partition value is affine with slope 47 from b4 onward (clean witnesses); at b3 only 412 of 877 partitions have already attained that line. There is no appeal to an abstract entropy model.

### Buy the right *amount* of information, or do not buy it

For a real first word let E be the remaining mass of wrong guesses of the seven-way old reply under its best decoder. With five credits the exact maximum signed returns for **E=0 through 33** are:

`77, 76, 85, 89, 88, 91, 93, 94, 94, 98, 97, 100, 100, 98, 97, 99, 99, 98, 100, 101, 99, 97, 97, 101, 104, 98, 100, 97, 101, 96, 94, 91, 89, 86`.

Every class has a clean physical optimizer, so this entire row translates by +47h with h more credits and the same stock. The **only** optimal literal first action at b5 is the green word **021 split after digit 1**; it leaves E=24 and nevertheless identifies all 47 names by the end. Its old continuations were not optimal. At E=14 the best fresh first word is worth only 84, whereas the charged G021524380/c4 is worth **97**. Even excluding error classes impossible for fresh queries, charging two credits is strictly necessary at **E=10,12,13,14,15,17**. At E=0 a charged G026064027/c2 reaches 77. At E=1 even the optimum is smaller (76). Neither a more revealing nor a cheaper query is uniformly best under a fixed residual-error constraint.

If an additional analytical tariff λ per unit of E is charged, the maximizing errors move **24 → 11 → 9 → 3 → 0**, at λ=4/13, 1, 3/2, 4. E=2 ties only at λ=4. The Pareto points at E=5,6,7,19 are never preferred at any nonnegative linear tariff. This analysis does not change the game's scoring. The complete four-mode ranking uses the true stock, actual descendant policies, wide red/green response equivalences, and a 172,565,650-word reduced LCS census.

At four credits the corresponding exact physical row is
`32, 30, 38, 42, 41, 44, 46, 47, 47, 51, 51, 53, 53, 51, 50, 52, 52, 51, 53, 54, 52, 50, 51, 54, 57, 51, 53, 50, 54, 49, 47, 44, 43, 39`.
The b5 line already holds from b4 at **29 of the 34** error values, proved by replaying clean b5 trees. It cannot start at b4 for E=0,1,10,22,32; their four-credit returns exceed the back-translated clean line by 2,1,1,1,1 respectively. Thus some four-credit constrained policies benefit from not fully identifying everyone even though every **free-hint** partition has already reached its clean line.

### Installed gain, and one open subgame

The retained 7,329 chart alone improves **21782 → 21898** through 62 disjoint replacements. Its revised 1132 history scores 3265 versus 3229 on the alternative, so the alternative's +40 is not installed. Its revised 1259 history scores 3373, but its alternative now reaches **3378**. Choosing that tree gains **five more**, not the alternative's entire +48. In particular, the old nine-digit question G146850327/c5 at the observed 129/mass138,b5,M976 subgame was worth 163 in the stored policy. Exactly repricing its 16 real b3 reply cells yields **177**, raising positive-correct outcomes from 113 to 124 and reducing safe outcomes from sixteen to five, with no incorrect declarations. The installed parent becomes **21903** (7304 positive-correct, 7 incorrect, 18 safe names).

The other eight-credit parents remain 5669,3702,3690 (1507/817/865). The independently AI-audited certified interval is therefore **[15,465,631, 21,318,993]/10!**, **+121** from the audited R35 lower. The global upper and fixed four-credit interval **[1,200,826, 1,260,467]** do not move. The 47-name oracle and its alternative-tree improvement do not separately enter this total.

We screened the three actual parent policies for nonterminal five-credit cells of 7–47 names (unit/double only; widths 6–9 spent). There are 348 occurrences and **335 distinct** name set/stock pairs, 13 shared twice. **334**, not 335, are exactly closed. The other 46-name/mass52 history **p329** has an installed return of 90 and a certified upper of 101; no gain was booked there. Nor do the eleven separately screened fresh first words prove the 129 optimum: their records distinguish feasible signed policies from rank caps. The certificate is an improved executable lower, not an exact solution of any 1,132-, 1,259- or 7,329-name ancestor.

[Proof](PROOF.md) · [Reproduction](REPRODUCE.md) · [Sources](SOURCES.md) · [Handoff (original author checkpoint)](HANDOFF.md) · [Independent AI audit](INDEPENDENT-AUDIT.md).
