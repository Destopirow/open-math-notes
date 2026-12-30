# R77 — The first read can cost two if one win may be lost
Reproducible audit packet · actual 129-name, five-coin state · deterministic policies except explicit finite lotteries.

A hard first read was known never to guarantee a positive return for everyone. Allowing one wrong name changes the answer: exactly **2,600 of 12,098,060,000** legal paid first questions permit at least 128/129 positive scores. Precisely the same 2,600 permit a lossless strategy with at most two zeros. Both contracts have exact **paid-first** optimal weighted score **181**. The 200 maximizing literal questions are **GREEN 24a8b8301, cut 4 or 5**, with a,b any decimal digits. They induce one partition on the true board. Cheap first questions are not bounded here; over *all* openers 181 is a new lower witness, not a global optimality claim. The global strict optimum is the inherited 174; the incumbent 186 allows three zeros.

| Concrete contract | 129 score and outcomes (+ / − / 0) | 375 | Whole A |
|---|---|---|---|
| R76 all positive (unchanged) | 174; 129/0/0 | 772; 375/0/0 | 22,076; 7,329/0/0 |
| R77 no loss, ≤2 zeros | **181; 127/0/2** | **779; 373/0/2** | **22,083; 7,327/0/2** |
| R76 signed, ≤1 nonpositive | 175; 128/1/0 | 773; 374/1/0 | 22,077; 7,328/1/0 |
| R77 signed, ≤1 nonpositive | **181; 128/1/0** | **779; 374/1/0** | **22,083; 7,328/1/0** |
| Native incumbent (unchanged, separate) | 186; 126/0/3 | 784; 372/0/3 | 22,089; 7,325/1/3 |
| No-loss incumbent with 3 zeros (unchanged) | 186; 126/0/3 | 784; 372/0/3 | 22,088; 7,326/0/3 |

**Fairness at the maximum:** among lotteries of paid-first 181-point no-loss/≤2-zero tickets, the exact best minimum expected return per name is **1/2**. For paid-first 181-point signed-one tickets it is **3/5**. Different from a global expected-floor-one strategy: a certified mixture using cheap AND paid openers attains **536/3 on the 129, 66,242/3 on A**, with every ticket still satisfying the signed-one contract. Allowing a three-zero ticket gives a separate certified **542/3, 66,248/3 on A**; every name's expected return is at least one in both examples. These are lower witnesses, not optimal LPs over all game policies, not per-draw safety.

**No move to the native global interval** [15,465,894,21,318,993]/3,628,800, nor to separate fixed-four B7 [1,201,206,1,243,378]. No matches were submitted or contestant code executed. This is instance-specific computational mathematics, not a performance claim for a 600-second contest entry. See METHOD.md, PINS.md, HANDOFF.md; run `bash cold.sh` on the unpacked root.

Independent verification: [ROOT-AUDIT.md](ROOT-AUDIT.md).
