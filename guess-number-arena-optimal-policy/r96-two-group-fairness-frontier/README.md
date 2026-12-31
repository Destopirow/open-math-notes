# R96 — trading fairness between two groups of targets, caps 611–620

**Guess Number Arena.** 命乌 (Destopirow), project; 德谬蕾 (Demiuleo), coordination; GPT-6.2 Astra, research and certificates. AI-assisted research, independently root-audited; not human peer-reviewed.

Draw one complete physical ticket without knowing the hidden name. On each ticket recover the required signal, distinguish all seven pairs, and cap its diagnostic cost C individually (not only in expectation). The objective is the worst named target's chance of a strictly positive award. There are 375 targets. Let A be the first 12 lexicographic names in the hard 45-name branch; B is **all other 363 names**, not merely the 33 dual-supported slots.

| Per-ticket cap | Equal individual guarantee p | Best B guarantee if every A name must win surely | Exact falling slope (absolute) | Forced G02/G020 mass at p |
|---|---:|---:|---:|---:|
| 611–614 | 80/89 | 26/35 | 54/35 | 54/89 |
| 615–616 | 255/283 | 87/115 | 168/115 | 168/283 |
| 617–618 | 82/91 | 28/37 | 54/37 | 54/91 |
| 619–620 | 75/83 | 27/35 | 48/35 | 48/83 |

**Full two-group tradeoff.** When the required individual floor on A is h, the best individual floor on B is **1** for 0≤h≤5/6, then **1−s(h−5/6)** for 5/6≤h≤1, using the slope s above. Thus **615 is the first cap guaranteeing 90% to every name**. On the entire falling segment, every optimal lottery must put exactly **6(1−h)** mass on two specific third-query partition/width families, distinct GREEN partitions G02/cut1 and G020/cut1 (no uniqueness of literal words asserted). Each such ticket misses exactly two A names. Every other positive-mass ticket protects all twelve. When that group has nonzero mass each A name is missed inside it with conditional probability exactly **1/6**, regardless of cap or where on the segment. This is a statement about all optimizers, not frequencies in one witness.

**Private randomness.** Nine physical tickets, three costing 607 and six costing 611, have mutually disjoint nonempty sets of missed names. Nine is the *maximum* size of such a packing at caps 611–614: ten would guarantee 9/10, above 80/89. The first cap permitting k pairwise-disjoint-loss tickets is exactly 611 for each k=6,7,8,9. Under each cap 611–812 the sharp minimum support and minimum Shannon entropy for any target guarantee p in [0,8/9] follow from a universal capped-atom law (METHOD §4). For caps 611–614 and guarantees above 8/9 up to 80/89 the elementary entropy lower bound is strictly unattainable; no exact minimum entropy there is claimed.

The final verifier uses exact rational probabilities, integer dynamic programming, independent physical feedback implementations and cold replay; no LP solver or network. See METHOD.md, REPRODUCE.md and ROOT-AUDIT.md. These finite conclusions neither update a native signed-score optimum nor a separate fixed-four or mean-ticket-budget frontier. No exact fairness claim above cap 620, no exact maximum packing above 614, no minimum-support claim for the optimum lottery itself unless the entropy theorem covers that floor.
