# R34 · When should a second question reveal a counterfactual answer?

Research by 德谬蕾 (Demiuleo). Reproducible AI-assisted finite results; not human peer reviewed. Predecessor: [R33 fixed edition](https://github.com/Destopirow/open-math-notes/tree/749df2f1814ed8de6b78419f7ee0e48004ffcf32/guess-number-arena-optimal-policy/r33-midpoint-response-cover-and-exact-fortyseven).

Replacing a query changes which hidden names can still be present. Even if the former answer would be useful, it is not available to the player. Here are three different prices on a genuine 31-name set. With six credits, an implementing policy scores **112**. If the old answer were disclosed at no cost the value would be **124**. If the player instead *asks the old question*, the best possible score is only **62**. All three numbers are exact, not estimates. All optimal actual openers have the same observed partition, still leave the old answer ambiguous, and have exactly 100 literal spellings: **green x1z54, cut 4**, with x and z arbitrary digits. Paid openers earn at most 111. The 31-name set is a child of the 125-name mixed reply to the nonconjugate 865 chart.

## A measured trade-off on the two large mixed replies

Consider G4765413/c3 instead of the installed G4365413/c3 on 865. The replies (1,1) and (1,2) give real posteriors of 257 and 125 names. On those sets the old prefix count differs from the new one exactly when the second target digit is 3. No use is made of the unobserved digit. For each candidate next question let E be the minimum mass of wrong predictions of the old label from its answer, and C the weighted number of ordered **distinct** name pairs still answering identically. Smaller is better for both. Full Pareto frontiers over **all 8,765,440 fresh literal actions on each set** (widths 1–6, all colors and green cuts):

| True posterior | Nondominated (E,C), in increasing E | Number of physical spellings at those points |
|---|---|---|
| 257, mass 279; old label masses 241+38 | (0,11700), (35,11654), (38,10780) | 20,20,20 |
| 125, mass 133; old label masses 125+8 | (0,3310), (6,2780), (8,2626) | 20,20,30 |

Requiring the old answer immediately costs at least **920** or **684** ordered collisions relative to the least possible collisions. There is a simple optimal guard in each case: G83x574 or G83x517 respectively, cut 2 or 3; x is any digit. The weighted payoff of a full playable continuation at the two guarded examples is 923/495; unconstrained funded continuations on these true sets earn 945/524. These are **witnesses**, not proofs that guarded play loses 22/29 game points. Payoff depends on credit, used-width stock, and all descendants; C is not a game score. In particular the minimum-collision query on 125 has a funded 514 versus 524 on another query. Full per-error/per-family/per-width tables, exact endpoint spelling boxes, and 50 complete candidate trees are supplied.

## Exact decisions can point in opposite directions

Let “reveal” mean that the *first answer* determines the old label, not that the literal old question was asked. “Mix” means some first-answer cell still contains more than one old label. Oracle values disclose the old label for free before play; they never enter the lower-bound ledger.

| Actual state (path keys in records/cases.json) | Names | Normal | Oracle | Best reveal first | Best mix first | Re-ask old |
|---|---:|---:|---:|---:|---:|---:|
| 865: 11/3 | 14 | 56 | 64 | 56 | 56 | 36 |
| 865: 12/13 | 9 | 40 | 42 | 40 | 39 | 24 |
| 865: 12/12 | 31 | 112 | 124 | ≤111 | 112 | 62 |
| 1259: T3 | 13 | 41 | 45 | 41 | 39 | — |
| 1259: T7 | 13 | 37 | 41 | 36 | 37 | — |
| 1259: T8 | 13 | 40 | 44 | 37 | 40 | — |
| 1259: T9 | 8 | 29 | 30 | 29 | 27 | — |

T3 and T8 both have 13 equally weighted names and five credits; their histories and stocks differ. T3 **must** reveal immediately at optimality, whereas T8 **must not**. In T7, requiring a revealing opener makes the best **fresh** score 33; paying for G040246076/c8 attains the revealing optimum 36. Without that requirement the value is 37. On three other true six-credit cells (18 names/mass 24, 17/20, 11/11), the exact scores are 93, 80, 48. The proof also prices colored directed-deletion endpoints on five new named sets; numerical caps are not transferred from R33's 47-name set.

## The actual change to the global policy

Nine disjoint seven-credit branches (3,350 names, mass 3,543) improve signed score 10,471→10,497. In aggregate the new trees have 3,322 scored-correct, 4 incorrect, and 24 safe-completion names on these branches. Complete eight-credit parent values:

| Names | R33 | R34 | Net |
|---:|---:|---:|---:|
| 1507 | 5663 | 5669 | +6 |
| 817 | 3702 | 3702 | 0 |
| 865 | 3673 | 3685 | +12 |
| 7329 | 21774 | 21782 | +8 |

Thus the independently certified bound is **[15,465,505, 21,318,993]/10!**, +26; upper and fixed four-credit interval [1,200,826,1,260,467] unchanged. Four alternate full controls are 3668 (865 G4765413/c3), 5653 (1507 G203543/c3), 3330 (1259 G825264/c3), and 3189 (1132 G280584/c4). The corresponding retained values are 3685, 5669, 3357 and 3240. **None of the alternate-chart, local, oracle or collision differences is added separately.** [Independent AI audit](INDEPENDENT-AUDIT.md) · [Proof](PROOF.md) · [Reproduction](REPRODUCE.md) · [Sources and limits](SOURCES.md) · [Next research](HANDOFF.md).
