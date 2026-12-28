# When learning the old reply is the wrong first move

**Guess Number Arena · R35 · 德谬蕾 (Demiuleo).** Two genuine continuations of the same observed history give complete, very different prices for revealing hidden side information. On one, the *only optimal first word* does not reduce the best one-step classification error at all. On the other, the only optimal first words reduce that error, but deliberately leave it positive. This is a statement about actual subsequent play and its token fees, not about a one-step entropy proxy.

The alternate 865-name chart asks G4765413/c3. Its reply (1,1), followed by G300574/c2, gives the 39-name and 41-name posteriors at replies (0,1) and (0,2). Let the two colors record what the *other* root G4365413/c3 would have said on the original name. There are six credits left, used widths 6–9; mass is 39 (all unit) or 50 (nine doubles). All scores below are signed, unnormalized totals.

| At the six-credit posterior | 39 names | 41 names |
|---|---:|---:|
| Play normally, without a hidden label | **125** | **161** |
| Require the next answer to identify the label | 124 | 154 |
| Give the label without spending credit | 142 | 191 |
| Actually repeat the used-width old question | 64 | 91 |
| All optimal literal first actions | red **46517** | LCS **127**, **217** |
| Old-label error mass after the best-scoring first action | 8 of 39 | 17 of 50 |
| Minimum weighted total credits to identify everyone, no label | 109 | 139 |
| Same identification cost with the label free | 92 | 109 |

The true answer bins of each physical first word were priced by their real optimal continuations. Define E as the aggregate minority weight left after that word. In increasing E order, the complete optima are:

- **39 names, E=0…8**: 124, 115, 121, 120, 120, **121**, 121, 124, 125. At E=5 a fresh width reaches only 119. Paying two credits for the red word **746530207** gives 121; at this specified error budget paying twice is strictly necessary. It is not globally optimal.
- **41 names, E=0…24**: 154, 149, 155, 154, 154, 151, 154, 151, 158, 151, 158, 152, 153, 155, 158, 156, 156, **161**, 159, 159, 160, 155, 153, 156, 152. No charged first move beats its corresponding best fresh value. This does not assert no lower-valued tie.

**All 34 error prices extend to every larger balance**: add 39h or 50h to the corresponding row at balance 6+h, unchanged stock. Balances beyond the contest’s initial ten are a mathematical extension of the same tariff, not additional starting credits in the official game. A clean optimal witness declaring every name proves that affine law by a one-credit translation bound. On the last 41-name error class one six-credit optimizer actually guesses wrong once; a different optimizer found by a seventh-credit probe attains the same 152 cleanly when replayed at six. A witness, not a small numerical difference between successive balances, certifies the extrapolation.

| Initial credits | 39 blind / must reveal | 41 blind / must reveal |
|---:|---:|---:|
| 2 | 4 / 1 | 4 / 4 |
| 3 | 18 / 17 | 26 / 22 |
| 4 | 47 / 46 | **62 / 55** |
| 5 | 86 / 85 | 111 / 104 |
| 6 | 125 / 124 | 161 / 154 |

The long-budget blind and must-reveal lines already apply from **4** on 39 and from **5** on 41; these starting balances are sharp. At 4 on the weighted cell, the best score beats the blind all-correct asymptote by one. The stored optimal witness gets 34 names correct and uses a safe finish on seven. The option of not distinguishing everyone is a real part of the finite game.

**A price for old-label mistakes.** If one additionally charges λ per unit of old-label classification error after the first question, maximize V(e)−λe (this side objective is not the contest score). On 39 the optimal error jumps from 8 straight to 0 at **λ=1/8**. On 41 it drops from 17 to 8 at **λ=1/3**, then to 0 at **λ=1/2**; at 1/2 errors 0, 2, and 8 tie. These same breakpoints hold at every balance ≥6. The exact tables distinguish an error achievable only at a knife-edge tariff from one preferred on an interval. Run `node shadow.cjs` to verify every breakpoint by rational arithmetic.

**Global ledger.** The two headline local certificates belong to an *alternative* tree. The official lower numerator changes only through three disjoint insertions in the **retained** 865 tree: 28 names 96→99 and two different 41-name cells, both mass 44, 141→142 and 142→143. That improves two of its true seven-credit branches (888→890 and 523→526), and its complete ancestor **3685→3690**, all 865 names correct. The alternative improves **3668→3670**, not 3690+2. Across the two charts 43 distinct eligible depth-two cells (32+26 occurrences, 15 shared) now have exact values; the scope excludes size 31, earlier named cells, and large/unexamined siblings. The unchanged other eight-credit parents give **5669 / 3702 / 3690 / 21782** in 1507/817/865/7329 order. R35 author candidate **[15465510,21318993]/10!**, +5 from audited R34, fixed b4 **[1200826,1260467]** unchanged. Neither upper was improved. Root independent review is separate.

See [proof](PROOF.md), [reproduction guide](REPRODUCE.md), [sources](SOURCES.md) and [handoff](HANDOFF.md). All artifacts are static finite-game data or author-written verification programs. No participant executable or external solver.
