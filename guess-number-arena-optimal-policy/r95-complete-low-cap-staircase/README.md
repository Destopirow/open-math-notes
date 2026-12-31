# R95 — the complete low-cap fairness staircase (585–610)

On the R86 conditional Guess Number Arena board, require signal/pair diagnosis and maximize the smallest of the 375 named targets' probabilities of a positive award. Draw one full policy independently of the hidden name. Each policy in the support, not just its average, must have first-clean diagnostic cost at most B. Then:

| individual cap B (inclusive) | exact maximum guaranteed probability | tickets in one witness |
|---|---:|---:|
| 585–592 | 12682/17563 | 39 |
| 593–595 | 2593/3579 | 40 |
| 596 | 40659/55417 | 43 |
| 597 | 8196/11155 | 41 |
| 598–600 | 1027/1353 | 42 |
| 601–602 | 3304/4327 | 42 |
| 603–606 | 18129/23729 | 44 |
| 607–608 | 1009/1249 | 42 |
| 609–610 | 115/139 | 38 |

There is no feasible ticket below 585 (R86). R91 had determined 585–590; R94 had determined 607–610 but not 603–606. R95 closes every intervening cap. All nine fractions strictly increase at the stated boundaries. The witness ticket counts are sufficient, not claimed minimal.

**A forced probability, not merely a sample frequency.** For *every* optimal lottery on *each* of caps 603,604,605,606, the probability of the third query's width/partition type L781 is exactly **2056/23729**. The upper/lower certificates for this structural result are independent of the choice of the displayed optimal mixture. At cap 603 every such ticket has actual cost 603; at 604–606 one may only infer cost at least 603. Each of the eight jumps additionally has a quantitative necessary bridge-type constraint (cert/r95-bridges.json).

The proof works with physical actions, query-width inventory, shared diagnostic budget among siblings, named winners, and independent initial lottery weights. There are 289 distinct complete policy trees (1705 DAG nodes) and 108375 ticket/name action-response paths in the certificate. The integer upper covers arbitrary legal policies; the discovery search need not cover them. See METHOD.md and REPRODUCE.md. Some old values and witnesses are included to make the interval and checks self-contained.

**Scope.** This is neither the native signed-score optimum, the fixed-four problem, nor the R93 mean-ticket-cost fairness face. No conclusion for individual caps beyond 610 or about the exact minimum number of tickets in these mixes.

## Independent audit

See [ROOT-AUDIT.md](ROOT-AUDIT.md) and the scripts in root-audit/. This is AI-assisted research and independent AI checking, not human peer review.
