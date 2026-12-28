# Why a one-point worse measurement can be the better design

Name the two physical red questions A=6345125 and B=7345134. Both run after exactly the same real game transcript and use the same one-credit coupon. With the full answer and no extra constraints the scores are A=311, B=310.

**Constraint 1: Which kind of follow-up may the controller select?** Before receiving the full answer, grant a menu of k tokens out of {new width 1,2,3,4, any paid long width}. After the answer, the word and subsequent play may depend on it.

| k | best A | best B |
|---|---:|---:|
| 1 | 305 (4) | 309 (4) |
| 2 | 309 (3,4) | 310 (4,paid) |
| 3 | 311 (3,4,paid) | 310 (any menu containing 4,paid) |

Both optimum two-token menus are individually unique. For A’s 29-unit reply, the one-digit token still earns 36 even though no one-digit question separates the names: ask yellow 0, learn nothing, then use the surviving four credits. Banning such a waiting move would be a different controller. The native ranking reverses for a controller limited to one or two tokens.

**Constraint 2: What if downstream does not know the raw reply?** Encode the reply once into a message; a single decoder/policy serves each merged group. The table shows, for each fixed head and score threshold, (fewest possible messages; smallest sum of transmitted bits over the native mass 114). These separate minima need not be simultaneously attainable.

| minimum score | A | B |
|---|---:|---:|
| 311 | 11; 304 | infeasible |
| 310 | 10; 301 | 9; 293 |
| 309 | 9; 297 | 8; 290 |
| 308 | 9; 294 | 8; 290 |
| 307 | not in A's certified band | 8; 287 |

At **A ≥309**, both minimum-alphabet encoders have nine messages, and their best bit cost is 298. A **ten**-message encoder uniquely achieves **297**: merging the raw replies numbered 0 and 7 (mask 129) while keeping the other replies separate. Thus one extra symbol genuinely shortens the average code at the same score. At B≥309 one can instead use three fixed bits (eight messages), whereas A ≥309 needs at least four fixed bits. These claims are conditional on the stated head; below score 311 we do not optimize communication over all possible first questions.

A's eleven raw reply masses are [5,29,5,38,19,9,3,2,2,1,1]. None of the 55 pairs can be merged losslessly. For B there are ten replies of masses [11,26,32,28,5,2,2,3,1,4]. Exactly two nonsingleton groups are lossless: masks 96 and 160, which overlap at bit 5, so at most one pair can be merged. A prefix code on B's raw replies costs 298/114 on average; choosing the better of these two lossless merges gives 293/114. Message masks use zero-based order of the first target in each response cell.

For tolerance 0/1/2/3 chips the admissible unordered counts are A 1/4/11/31 and B 3/8/12/31. [The answer ledger](cert/answer-ledger.json) lists the raw six coordinates (matched-substring counts of lengths 2 through 7), names, masses, and all five width-token intervals for each bit. Check cert/frontier*.json for concrete partitions, all near-band merged values, exact ties and the native masses. No randomized signaling or multiround compression is assumed.
