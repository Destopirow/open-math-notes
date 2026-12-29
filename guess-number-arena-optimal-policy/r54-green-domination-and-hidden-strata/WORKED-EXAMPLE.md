# One hidden digit change; what it costs to ask for the missing information

Denote G80655437/c4 by A and G80655431/c4 by B. The first seven instrument letters avoid both 1 and 7. On a short target the eighth slot never registers, so A and B have literally the same answer. On a long target, transposing 1 and 7 carries A to B. Thus identity on short targets, (1 7) on long targets is one explicit weight-preserving bijection matching **every** numerical reply. Condition separately on **known** length: these are global digit substitutions on the respective fibers, and carrying future queries and guesses by them is an exact adaptive strategy dictionary. The difficulty is not the existence of a bijection; it is that the player cannot choose a physical reading based on an unobserved length.

Exactly five first cells are long-only: (0,4),(1,4),(2,4),(3,4),(4,3). Each admits the transposition dictionary unconditionally. For every other (mixed) numerical reply, the two directions of the menu test both fail. On (1,2), for instance, both sides have 7,026 long and 303 short names. The A menu has one width-one partition with cells [(510,0),(6516,303)]; B has none. Conversely B has one with [(510,19),(6516,284)] and A none. For 15 mixed receipts width one separates; the remaining four separate at width two. In cert/piece.json these statements are certified for **all** numerical replies. The full correspondence including permutations of equal count-pair replies is handled separately in cert/dom.json.

## A genuinely playable transfer

Keep the true (1,2) posterior and eight remaining credits, widths 8 and 9 spent. The original R52 inventory is one concrete tree, not an oracle for optimal play. Preserve its numerical response transitions when changing the question spelling; if a new response has no continuation in the template, take the holding value. A leaf guesses the most likely target only for a positive signed payoff; otherwise it recovers the exact target at zero balance. The latter is implemented by ten one-letter membership reads then two-letter order comparisons of all present digits: these exhaust the at-most-eight balance and determine the injective name exactly. For a state of total prior mass W and maximum atom m, hold is max(0,(balance+1)m−W).

| Construction restricted to the (1,2) receipt | B signed | B correct / wrong / safe |
|---|---:|---:|
| Keep original question spellings; adjust leaves to the actual posterior | 11,700 | 4,034 / 1,068 / 2,227 |
| Transpose 1 and 7 uniformly in the questions | 21,396 | 7,227 / 79 / 23 |
| Choose a permutation of {1,2,7} separately at each **observed** node | 21,709 | 7,250 / 56 / 23 |
| Permit a new small-node literal refining the old reading | 21,752 | 7,258 / 48 / 23 |
| Then insert a small-node literal and re-evaluate the old suffix | **21,865** | **7,289 / 17 / 23** |

The adaptive palette solution begins G8026523/c5. Once C≤30, test the two templates' literal questions, all applicable words/modes of widths 1–3, and constant or one-outlier words of higher widths with all valid modes/cuts. In each pass a path gets at most one new substitution/insertion; disjoint branches can benefit separately. The refinement pass requires the new literal to determine the old response, and conditions the old matching suffix on the finer cell. The insertion pass may use any nonconstant literal and then partially evaluates the actual suffix on its new cell, omitting constant questions whose answers are already known. Recompute balance and width-mask after each changed test. The 13 selected refinements and 35 selected insertions are saved individually. A control allowing only exact partition re-encodings (including cheaper widths) had no gain. These are restricted policies verified by replay, not a synthesis optimum. The same recipe does not improve A's 21,989.

For one explicit refinement, after B→(1,2) follow G8026523/c5→(1,1), G825264/c3→(0,0), G4860/c2→(2,1), R75032→(0,0,1,2) (counts from longest substring down). Four credits remain and neither width 1 nor 2 was used. The actual posterior is:

| name | weight | old Y1 | new L17 |
|---|---:|---:|---:|
| 4861503 | 2 | 1 | 1 |
| 486150372 | 1 | 1 | 2 |
| 4869503 | 2 | 0 | 0 |

One paid order reading separates all three and leaves three credits; it gives **3×(2+1+2)=15**, against 11 in the outgoing tree. Unlike a pure side signal, the same physical query detects absence and distinguishes relative order.

**A real length-revealing move is not a free label.** Y7 returns 0 on every short target and 1 on every long one. Using a word of w copies returns 0 or w; it also marks width w, which changes later fees. If we disclose length freely *at entry* and restart the R52 tree on each fiber, dropping now-known constant moves, it gives 2,388 short + 20,019 long = **22,407**, for both A and B. In contrast, paying immediately for real Y7 and then using those same transported templates gives 1,782 + 12,938 = **14,720**. All nine real widths, and the choice of asking later at observable nodes, were tried for this restricted restart policy (cert/*-glue.json). None improves the exhibited real policies; do not credit either side with the free 22,407. A cleverer use of a real length read is not ruled out.

## Do the complementary answer branches matter?

For each of the 24 census-matching orbit reps and **all 24** of its nonempty replies, one may (i) hold, or (ii) select exactly one more width-one or width-two legal test, then hold. The two widths have equal fee 1 here. Width-one L duplicates Y and red is constant; all 400 width-two modal words are enumerated, with all 378,000 targets routed literally. For each new cell evaluate the exact holding formula. The resulting whole-Y9 triples (hold alone, hold or w1, hold or w1/2) occur with the following **orbit counts**, not spelling weights:

| triple | orbits |
|---|---:|
| 14, 137, 350 | 3 |
| 14, 137, 352 | 3 |
| 14, 152, 350 | 3 |
| 14, 152, 352 | 3 |
| 14, 152, 364 | 12 |

For both A and B the one-extra-read total is 364, of which exactly 12 comes from (1,2). Replace that branch, not the entire total, by the strong native tree: **364−12+21,989=22,341** for A and **364−12+21,865=22,217** for B. On A this composite has 7,337 positive-leaf correct, 54 wrong, 370,609 safe; on B it has 7,325 correct, 64 wrong, 370,611 safe. Each row exhausts all 378,000 actual names. Here “safe” means zero payoff with eventual correct identification, not an unpaid predictor. The independent signed replay includes the actual question in each complementary arm. Extend by a legal zero-payoff recovery on the other yellow first replies if a full-root *illustration* is desired. There is no incumbent-wide comparison or bound improvement from these composite figures.
