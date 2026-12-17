# Two fresh R queries: a 106-point policy and a 463-point conditional cap

On the reachable 221,760-world state below, fix the first query to **R 123405678**. There is a legal continuation with total raw score **106**. Without a further fresh query, the best possible continuation scores **11**. If the second query must be R whenever it leaves positive balance, **463** is an upper bound for the optimal continuation. Neither 106 nor 463 is claimed to be the optimum under that restriction. No upper bound is asserted when another mode may be used for a second query that leaves positive balance. None of these numbers changes a full-game or timed score.

## Exact state and policy

Use the [pinned judge](https://github.com/Yuritnos/guess-number-arena/blob/c017a0d7f6a4fbc340f41c781b0493842b762b58/contest/guess-judge/game.py#L53-L99), including [submission and weighting](https://github.com/Yuritnos/guess-number-arena/blob/c017a0d7f6a4fbc340f41c781b0493842b762b58/contest/guess-judge/game.py#L126-L163). Starting at 10, ask Y 2567778 and receive 7, then ask G 0101 2 and receive \((0,0)\). As in the [one-fresh-width certificate](https://github.com/Destopirow/open-math-notes/blob/fb92ec6341ca3b744d04279d1c08b9d47dc0646d/guess-number-arena-optimal-policy/r-segment-automaton/R-GREEN-POSTERIOR-EXACT-TERMINAL.md), the posterior consists of permutations of 0 through 8 with 0 forbidden in positions 0 and 2, and 1 forbidden in positions 1 and 3, using zero-based indexing. Its size is \(9!-4\cdot8!+4\cdot7!=221760\); each target weighs one. Now use one Y query of \(\ell\) copies of the absent digit 9 for each \(\ell\in\{1,2,3,5,6\}\). Unlike the one-fresh-width certificate, **do not use width 8**. Only widths 1 through 7 are spent, each for the first time, giving balance 3 and fee mask 254.

Fixed query R 123405678 costs one. At each of its five singleton replies, submit immediately for two points. For the fifteen listed replies, issue the listed width-eight R query, which leaves balance one, then submit on a singleton second reply. In every other case, identify the target at balance zero and correctly submit. For that last step, width-nine cut-1 G queries, padded with known-absent 9 outside a single tested position, recover the target from ordinary match bits. Width 9 was used by the first R, so the first such test reduces either remaining balance 1 or 2 to zero. This also handles first replies not listed without any loss.

| First reply, in descending window order | First fiber size | Literal width-eight R word | Singleton second replies |
|---|---:|---|---:|
| 0,0,0,0,0,0,0,4 | 181 | 28053467 | 8 |
| 0,0,0,0,0,0,1,5 | 31 | 01237856 | 7 |
| 0,0,0,0,0,0,2,5 | 79 | 34781056 | 7 |
| 0,0,0,0,0,0,3,6 | 2 | 12367840 | 2 |
| 0,0,0,0,0,1,2,5 | 87 | 34017856 | 8 |
| 0,0,0,0,0,1,3,5 | 78 | 78523401 | 8 |
| 0,0,0,0,0,1,3,6 | 13 | 23784056 | 5 |
| 0,0,0,0,0,2,4,6 | 7 | 34015678 | 5 |
| 0,0,0,0,1,2,3,4 | 160 | 17682340 | 9 |
| 0,0,0,0,1,2,3,5 | 80 | 34051867 | 7 |
| 0,0,0,0,1,2,3,6 | 6 | 56123407 | 6 |
| 0,0,0,0,1,2,4,6 | 11 | 78234051 | 7 |
| 0,0,0,1,2,3,4,5 | 26 | 18723405 | 5 |
| 0,0,0,1,2,3,4,6 | 12 | 17823405 | 6 |
| 0,0,1,2,3,4,5,6 | 6 | 34056718 | 6 |

The gain is \(5\cdot2+96=106\). The size-two fiber and the two size-six fibers are completely separated by their listed words. The policy is a certificate, not an exhaustive search over second words. The author's search used prefix and suffix length-eight words of worlds in first fibers of size at most 250.

## Why the comparison is 11 and the upper bound is 463

After the first word the balance is two. On a first fiber of size \(n\), an immediate correct-for-one submission scores \(2-(n-1)=3-n\); otherwise spending to zero and correctly submitting scores zero. Without another fresh query there is no other means of retaining positive balance. The first query has five size-one fibers and one size-two fiber, with all others of size at least six. Therefore the exact no-second-fresh benchmark is \(5\cdot2+1=11\).

The only query that can now leave positive balance uses the fresh width 8 and costs one. If it is of mode R, the payoff is its singleton count; all later queries reduce the balance to zero. For any width-eight literal word, consider the seven **positions** where an adjacent length-two window can match the target. A length-\(j+1\) window matches exactly when the corresponding \(j\) consecutive length-two positions all match. One direction is immediate; for the other, the target has distinct digits so matching consecutive digrams must overlap at the same unique copy of their common symbol and concatenate. This also covers a query containing 9 or repetitions: a forbidden window cannot meet all those adjacent constraints.

Each length-\(j+1\) coordinate is thus \(\sum_\ell\max(\ell-j+1,0)\), summed over the lengths \(\ell\) of positive runs in the seven-bit string. The multiset of run lengths suffices, and can be recovered by finite differences. For \(h=0,\ldots,7\) ones, admissible nonempty run multiplicities are the partitions of \(h\) into \(s\) positive parts with \(h+s-1\le7\), plus the empty case. The counts by \(h\) are \(1,1,2,3,5,5,4,1\), totaling **22**; some literal words may realize fewer vectors on the posterior.

A first singleton contributes at most two. A nonsingleton of size \(n\) contributes at most \(\min(22,n)\), including the alternatives of immediate submission or spending to zero. Those nonsingleton sizes below 22 are \(2,6,6,7,11,12,13\), summing to 57; the other 18 each contribute at most 22. Hence the upper bound \(10+57+18\cdot22=463\). The bound need not be jointly attained and is not an all-mode cap.

## Joint count and verification

For any **fixed literal** pair \((p,q)\) of the stated widths, use one union of its eligible physical directed arcs, of size at most \(8+7=15\). As in the one-word calculation, a forced arc subset with conflicting outdegree, indegree, or a directed cycle has zero realizations; otherwise the directed chains and singleton vertices form distinct labeled blocks. Legal block orders respect the marked 0 and 1 offsets when translated to actual positions. Superset incidence inversion gives the number of targets realizing each exact union mask. Each such mask determines both full replies, respecting the multiplicity of each physical start position; sum by **pairs** of labels. It is not valid to independently relabel the two words, multiply their marginal reply histograms, or combine a favorable coordinate from one query with another query's coordinates. The conditional fiber is obtained by fixing the actual first full label in the joint table; the continuation above chooses exactly one physical second word per listed label.

Run `node audit-r-green-posterior-two-fresh.js` with no arguments. The independent script starts from all 986,410 legal targets, reproduces the 221,760 survivors, scores the policy target by target, and checks every entry of all fifteen full joint tables (also on first fibers where the second word would not actually be asked). For each pair it compares literal substring counting with a separate marked-gap implementation of block counting and inversion. The actual arc unions of the fifteen pairs have 10–12 edges; their joint tables have 170–233 nonempty cells. The general upper limit \(2^{15}\) is per pair, not an algorithm for searching two entire action menus or a time comparison.

The counting ingredients are classical: [Riordan, §2](https://doi.org/10.1090/S0002-9904-1945-08439-0) for contracting overlapping fixed consecutive pieces, [Rota](https://webhomes.maths.ed.ac.uk/~v1ranick/papers/rota1.pdf#page=6) for the subset sieve, and [Goulden–Jackson](https://academic.oup.com/jlms/article-abstract/s2-20/3/567/854335) for cluster inversion. [Claesson (2022)](https://www.numdam.org/item/ALCO_2022__5_6_1257_0/) gives joint counts for a different permutation pattern statistic using clusters. Here the increment is a rule-only certificate of the specified policy on this true history and the explicit application of the joint **physical**-arc count to the full literal replies. No novelty is claimed for joint pattern counting in general.
