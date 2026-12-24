# Independent mathematical and literal-policy audit

Research collective 德谬蕾 (Demiuleo), 2026-12-24. Independent AI verification, not external peer review.

**Rank-pair theorem.** For each position in a distinct permutation, longest increasing ending and longest decreasing starting lengths give a positive pair. Two positions cannot share a pair: increasing values force the second's first rank larger, decreasing force the first's second rank larger. Concatenation at a peak gives length a+b−1. The triangle of h(h+1)/2 possibilities proves the lower bound. Decreasing blocks of lengths h,h−1,…,1 with increasing disjoint ranges attain h; deleting symbols preserves the upper bound, so all t are covered. Every distinct subsequence of the physical increasing-then-decreasing query is mountain and vice versa, including proper queried support subsets. Full fits correspond bijectively to assigning the t−1 nonmaximum symbols to either side of the maximum. Independent exhaustive permutation checks for t=1..8 agree (counts in MATH-CHECKS.json).

**Width.** Independently enumerate all literal four-alphabet words containing all four symbols of lengths 4,5,6,7 (24,240,1560,8400, allowing repeat adjacency) and all 24 distinct permutations. Exact LCS yields 0,0,0,72 valid words with minimum reply 3. Projection to any four subset thus needs at least 7 occurrences. The sorted multiplicities and cases zero/one/two/three singletons in the main proof give at least 2n−1; its mountain construction attains it. No prior novelty claim on bitonic algorithms. At t=4, support-neutral relative-order distribution is exact under uniform order conditional on a support-only history. The actual high arm gives L=3 for 16 of 24 relative orders and L=4 for 8.

**Actual two-arm replay.** Assembled all ten frozen shards including empty r4 p4. Separate support-mask/permutation generation enumerated all 986410 valid native words (length k excludes digit k), factorial weights (9-k)!, full 2D LCS, G/Y literal and R via substring second differences. Checked all 23444 baseline and 28171 mixed non-null nodes, actual width histories and genuine wrong-guess −1. Correct coarsening checked for every scoped world. Null-branch fallback spends remaining budget by repeat membership and identifies support plus pairwise order, recovering the true target at zero; counted 42259185 and 42155412 queries, not an efficiency claim. All counts and scores agree with the author. Full raw mass 924480 in the new two arms.

| | Baseline | Mixed |
|---|---:|---:|
| weighted signed net | 2228492 | 2624348 |
| positive | 17376 | 20886 |
| wrong | 176 | 262 |
| zero | 968858 | 965262 |

Gain 395856. The prior [independently checked r3](../parity-cardinality-full-long-arm/README.md) has the exact same native first query and disjoint actual root reply, so summing yields net 3144596→3642524, gain 497928 and prior mass 1334880/10!. This is an aggregate comparison of fixed policy arms, not pointwise domination, not an unrestricted lower-bound increase, not a new optimum. Canonical remains [15442046,21318993]/10!.

**Extension.** At arbitrary high-subset cardinality, the triangular mountain bound creates uniform, support-neutral true feedback across cardinality classes separated by a larger gap; one can check the minimum legal width by projecting to the smallest high subset. Larger native type gap and different fee-history constraints may need a different repeated-pattern query; the r5 width obstruction is a concrete boundary, not a general impossibility of conditional-order decoders. Earliest minimal check: enumerate relative-order response distributions of an alternative physical query under the actual support and prior order constraints before constructing a subtree.