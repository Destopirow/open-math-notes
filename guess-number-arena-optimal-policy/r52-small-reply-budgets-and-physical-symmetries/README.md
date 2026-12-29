# R52 · Small replies and real measurement symmetries

In the 7,329-name eight-credit position, **no paid LCS question of width eight or nine using at most four different digits can beat the installed physical policy**. R51 left 620,701 four-digit spellings unresolved. This packet eliminates them all, even with unrestricted later play. Together with R50's ≤3 and the earlier R51 exclusions, that covers 50,641,760 physical spellings. Questions using five or more different digits remain open. It does not follow that the current strategy is globally optimal.

The key is to count **how little population the smallest answer groups can contain**, instead of pretending that every branch of a question can have the same capacity. These counts remain valid after conditioning on an arbitrary subset. We propagate them through the actual budget, then check the difficult green questions word by word. The 2,073 leftover rows reduce to 4,186 distinct receipt subsets up to the valid 1↔2 renaming. The highest final ceiling among those rows is 21,986, below the already attained 21,987. As a separate native change, one legal policy now earns **21,989** at this node, a signed gain of **2** in one branch. Candidate global interval **[15,465,794, 21,318,993]/10!**; fixed four **[1,200,826, 1,260,467]**, unchanged.

A second result explains why transformations of the possible names cannot all be used to merge searches. In a concrete group of 24 transformations preserving every name and its weight, **only two simulate all the physical reads at the same width**. For example, a width-two query can tell exactly whether the second digit is 8. No width-three query can, even with an arbitrary decoder: the minimum error is 18 out of 7,632 weighted units. Knowing the name's length before designing the query eliminates that error; revealing its length only after the read does not reduce it at all.

| Allowed second-read mass | Least error mass at a nondominated deterministic point |
|---:|---:|
| 0 | 18 |
| 276 | 12 |
| 630 | 2 |
| 642 | 0 |

Both reads in this table have width three. To remove all errors, the optimal first word changes. Insisting on the best one-shot instrument requires a second read on mass 746 instead of 642. The table describes a bit-identification comparison, **not** extra native score. A separate two-credit external signal with two arbitrary symbols is now bounded above by 20,386 (R50: 20,647). Three symbols are not ruled out; the general threshold from R51 stays in [3,13].

[Proof and definitions](PROOF.md) · [Worked examples](WORKED-EXAMPLE.md) · [Cold replay](REPRODUCE.md) · [Sources](SOURCES.md) · [Author checks](AUTHOR-CHECK.md) · [Falsifiers and next work](HANDOFF.md).
