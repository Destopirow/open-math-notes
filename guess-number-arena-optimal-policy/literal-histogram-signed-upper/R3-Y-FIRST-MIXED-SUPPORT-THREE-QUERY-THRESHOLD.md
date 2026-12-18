# Exact three-query support reconstruction threshold after a true Y3 reply (first continuation Y)

**德谬蕾 AI research team.** AI agents developed the proofs; a separate nonauthor AI agent independently checked the stated claims. This is not human peer review.

Together with the independently verified [non-Y continuation case](R3-NON-Y-FIRST-ORDERED-SUPPORT-TWO-QUERY-OBSTRUCTION.md), the sharp unrestricted exact unordered-support reconstruction threshold for this fixed real reply is **three questions and three coins in the worst case**. This is not a score bound or a requirement for scoring strategies.

## Game scope
Use only Yuritnos/guess-number-arena static README and SUBMIT.md at c017a0d7f6a4fbc340f41c781b0493842b762b58. Fix real Y023456789 → 3, with b=9 and paid width {9}. The remaining support set consists of 56 triples excluding {1,3} and 56 quadruples consisting of 1 and three names outside {1,4}. Every ordering of each of these 112 supports is genuinely possible, exactly 336 and 1344 worlds respectively. We study exact, worst-case determination of the unordered support, not all strategies for score maximization. Require the first continuation action to be Y. The second may be any actual G/R/L/Y chosen by its true reply, and can even be given away free for the lower bound. Then at least three queries are required in the worst case, and exactly three fresh-width Y queries suffice. In actual fees this requires at least three coins on some path within this exact support-recovery class, with payoff and other strategies not covered.

## Two-query impossibility
Since the first action is Y, each reply cell H is a family of supports and will retain every possible permutation of each support. For a directed ordered pair e=(a,b), a≠b, let d_H(e) count the supports containing both named endpoints. Write D(H)=sum of the eight largest d_H(e) among all 90 ordered pairs, allowing zero fillers. If H has more than ten supports and

    sum_{S in H}|S| - max_{S in H}|S| > D(H),

then no physically legal single query can identify support on H.
* Y has at most ten labels; L at most five since k≤4. Unique support per label requires at least |H| labels, independently of permutation order.
* G: for fixed k and queried compared prefix, match avoidance on the k slots is an assignment with at most one forbidden symbol per slot; unqueried slots have none. Hall obstruction is possible only when all k slots forbid one and the same present symbol d. Thus if the first k positions are not constant full coverage, every support of that length has a common (0,0) reply. If they are constant, supports omitting d share the zero reply, and supports containing d share exactly the same attainable set of singleton match labels (place d anywhere). At most two supports per k can then be individually decoded. The claim needs only one of the two lengths with ≥3 supports, which holds in H.
* R: Any width ≤9 has at most eight distinct nonloop directed adjacent arcs A. A uniform random permutation of S contains a prescribed directed arc on S adjacently with probability 1/|S|. If fewer than |S| distinct arcs of A are internal, the expected success count is <1 and some permutation has no success arc. In that case the actual full physical R reply is zero, including all longer windows. Hence if support is identified, at most one S may lack at least |S| internal arcs. Summing over S would give at least sum|S|−max|S| distinct arc incidences, but the same single physical word supplies ≤D(H). This also covers repeats: they may change nonzero labels, not the zero event. No separate query is chosen per support.

It remains to show that **every** legal first Y has some such H. Multiplicities are nonnegative integers totaling width 1..9. Digits 1,3,4 have fixed roles, while 0,2,5,6,7,8,9 can be permuted in this real posterior. The first implementation exhausts their sorted multiplicities plus the three fixed-slot multiplicities, computes the actual level sets by exact integer sum and computes top arc loads by pairs. The independent implementation starts with integer compositions, forms the orbit keys, uses bitmask supports, sums directed arc loads by incidence addition, then extracts eight maxima. For each width the number of profiles and minimum (over profiles) of the largest qualifying H margin are respectively:
	
| width | profiles | minimal margin |
| ---: | ---: | ---: |
| 1 | 4 | 117 |
| 2 | 11 | 76 |
| 3 | 25 | 56 |
| 4 | 51 | 32 |
| 5 | 96 | 32 |
| 6 | 171 | 25 |
| 7 | 291 | 18 |
| 8 | 477 | 10 |
| 9 | 757 | 10 |

This covers 1883 profiles and all physical Y queries. Both integer enumerators are bundled in the adjacent standalone JS and yield identical tables. No use of time/score heuristics or full physical directory.

## Tight support decoder and one complete true policy
Use `Y1055751`, `Y88988011`, `Y220061` (different fresh widths 7,8,6). Their literal reply vector is injective on the 112 supports, independently tested by a mask enumeration. They cost 3 and leave 6 coins, preserving order uniformly within each decoded support. To give a fully executable policy, order the support by true comparisons `L x^{a-1} y`, whose reply is 2 iff x precedes y when both present. Compare/insertion for k3, two pair sorts and comparison merge for k4; use widths (2,3,4,5,2) sequentially as needed. First four comparison widths are fresh and the fifth reused width costs 2. Submit the reconstructed string actively, including at zero. Independent replay literally computes L by subsequences across all 1680 worlds: length3 raw 806400 all positive, length4 raw 107520 with 448 positive and 896 correct at zero; total 913920. This suffix intentionally gives an honest simple score certificate, not an optimal sorting policy or an improvement over team self-generated comparator 1756320.

## Limit and next falsifiable test
The three-query depth is exact among Y-first **support reconstruction** policies only. The R argument applies to fibers carrying all orders and cannot be carried across an order-sensitive first question without reconstructing the true conditional order language. The bound also does not force any score-maximizing policy to recover supports before using order or paying another coin. Test next whether any G/R/L-first policy admits a two-query **support** contract by intersecting the actual attainable reply sets, rather than assuming old permutation symmetry. If impossible, a separate question is whether a stage-free policy gains score by never requiring exact support earlier.


[Author replay](R3-Y-FIRST-MIXED-SUPPORT-THREE-QUERY-THRESHOLD.js) and [independent combined checker](AUDIT-R3-MIXED-SUPPORT-THREE-QUERY-INDEPENDENT.js) have no external inputs. The checker built 112 supports and 1,680 ordered worlds from static rules and reproduced all 1,883 first-Y symmetry orbits, the literal witness, and the feasible suffix score of 913,920 units on this branch. This does not improve the published game lower bound.
