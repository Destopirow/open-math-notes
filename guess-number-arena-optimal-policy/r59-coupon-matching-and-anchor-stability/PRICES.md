# Signed price table on changed inventory

All entries below are **unrestricted physical continuation optima**, net of actual later charges and excluding only the three common anchors. Tails contain 71 weight-one names. Add W for every width-five row and S for either width-four row; S−W≥5. This yields a complete strict ordering of the five weak-stock partitions without solving W or the 47-name residual.

| Actual first question | tail | individual child scores in real reply order, after anchors | fully trained feasible parent |
|---|---:|---|---:|
| G60823/c2 | **185** | 71,23,41,38,12 | 468 |
| G60823/c3 | **187** | 34,79,39,23,12 | 470 |
| G60824/c2 | **194** | 67,18,14,41,34,12,8 | 477 |
| G60824/c3 | **198** | 28,8,79,26,21,23,5,8 | 481 |
| G60825/c4 | **[154,166]** | [91,103],51,12 | 437 |
| G6082/c2 strong | **196** | 76,25,43,40,12 | 521 (previous) |
| G6082/c3 strong | **198** | 35,84,42,25,12 | 523 (installed) |

So the stock change on a neutral re-encoding costs exactly **11 + S−W** under *either* cut. A simple recut is +2 with neutral suffix and +4 with the informative suffix 4; the signed interaction is +2. Changing suffix at c2 is a +9 **policy value difference**, not pure information: G60824/c2 mixes some old c2 labels. At c3 it is a +11 *pure refinement* value at common stock. The informative c3 exactly cancels the 11-unit loss on the tail, but cannot refund the ≥5-unit loss on the anchors. The next best width-five class loses four, not a rounding artifact.

The 32-name weak optimum is 71 (all fresh ≤71 after tightening, all paid ≤70); the 30-name weak optimum is 67 (all fresh ≤67, all paid ≤67). For 36 see NUMERICS (79). In total 21 of 25 weak cell values are closed at their unrestricted real optimum; three anchors and the 47-name c4 tail remain intervals. cert/ranges.json gives all rows. These exact prices include native optimum lower trees anchored solely by incoming physical answers.
