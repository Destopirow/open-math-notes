# Two exact budget-three certificates for Guess Number Arena

These are two particular archived histories in the [pinned offline game](https://github.com/Yuritnos/guess-number-arena/blob/c017a0d7f6a4fbc340f41c781b0493842b762b58/contest/guess-judge/game.py#L13). The first has exact conditional optimum 12 raw points and witnesses a strict difference between tracking the paid length and resetting it. The second has a feasible 15-point continuation, and one child certificate proves every R-first continuation scores at most 14. We do not claim a global score improvement or a timed implementation, nor a node optimum in the second example.

## Rules and bounds

A hidden string of length k has distinct digits and omits digit k; its unnormalized weight is (9−k)!. Requests G, Y, R, L can use any 1–9 ASCII digits, with repetitions, and G has all splits between two positions (no split for length one). G counts exact left-aligned matches in each segment; Y counts query occurrences belonging to the target; R counts forward contiguous windows, each occurrence separately, of widths from query length down to 2; L gives LCS length. A fresh query length costs 1, a used length 2, and balance is clamped at zero. The only terminal action is submission: correct pays the balance, incorrect pays −1. See pinned game.py, lines 13–27, 37–106 and 117–163.

Write W(B) for the total weight of a posterior bucket and m(B) for its largest weight. Best immediate submission at balance b gives (b+1)m(B)−W(B). Zero is always feasible: ask one-digit Y queries to recover membership, then two-digit L queries to recover the relative order of each pair of present digits, and submit correctly at zero balance. To ensure balance has reached zero before this routine, one can first repeat a one-digit query enough times. Thus at balance 1 the optimal value on B is
`h(B)=max(0, 2m(B)−W(B))`.
At balance 2 a used-length question yields no positive score; a fresh length f has exact continuation score given by summing h over its reply buckets. One can identify a policy on (B,b,used lengths) without retaining names of past labels: subsequent replies and fees have exactly these dependencies, and choices on each disjoint reply history can be made independently.

## 1. Tracking the first length changes the decision at offset 208459

The balance is 3, mask 1012 (only lengths 1 and 3 are fresh). In bit order from least significant upward, the candidates are
`4653801,4653802,4653809,465380127,465380217,465380712,465380721`;
weights are (2,2,2,1,1,1,1). An old first query leaves no more than one point per unit weight, hence has upper bound 10. Immediate submission gives −2 (or one can instead guarantee zero).

For a fresh first length l, let M={1,3}∖{l}. On each first-reply bucket B use the larger of zero, 3m(B)−W(B), and the maximum of the h-sums of every query at lengths in M. For comparison use the deliberately relaxed M={1,3}; this allows using the first-query length again at cost one. The independent literal enumeration gives the following maximum first-action scores. Columns “1,3” show the two possible first-query lengths separately.

| Mode | Correct 1,3 | Reset 1,3 |
| --- | --- | --- |
| G | 6, 2 | 6, 6 |
| Y | 8, 12 | 8, 14 |
| R | 6, 7 | 6, 11 |
| L | 8, 10 | 8, 13 |

In particular the correct L cap 10 is below a feasible 12, while the reset L cap 13 cannot prune it. The exact optimum is 12 (conditional expected payoff 12/10), attained by Y122 providing replies 1, 2, 0 on the three weight-two singletons and reply 3 on all four remaining targets. Submit the singletons at balance 2 and use the zero-score recovery routine on the others.

The script checks all 5,040 literal action words/cuts at lengths 1 and 3. An alternative representative format has 2 G, 40 Y, 284 R and 166 L evaluations (492 total), giving the same partition catalogs. This number counts representative evaluations, not raw words visited or measured speed. The common prefix 465380 is disjoint from the tail alphabet {1,2,7,9}. G is constant at these lengths. For Y, permuting the word and replacing all prefix digits by one prefix digit preserves reply partitions. For L, replace used prefix digits by the first equally many digits in prefix order. A longest common subsequence against prefix+tail splits into a prefix match and a tail match at some index of the query, and this change preserves the optimum for each split. For R3 the two successful-adjacency flags determine the reply: width 2 is their count and width 3 is 1 precisely when both flags are 1. The all-dead R3 words give the one-block partition, also supplied by the retained R465. The length-specific G/Y/R/L partition counts are (1,5,1,5) and (1,14,21,29).

## 2. One child upper bound eliminates all R roots at offset 365944

The balance is 3, mask 992 (fresh lengths 1,2,3,4). Use this candidate bit order:
`5608431,5608432,5608439,560841723,560841732,560842731,560843127,560847213`;
weights are (2,2,2,1,1,1,1,1). W=11.

**Feasible 15.** Y122 (cost 1) singles out the three weight-two words, each correctly submitted at balance 2 for four raw points. Its reply-3 residual has **five** unit-weight words, at mask 248. On it, R7217 (different fresh length, cost 1) has masks 8, 16, 96 and 128 after restriction. In judge width order (4,3,2), their replies are respectively (0,0,2), (0,0,1), (0,0,0), (0,1,2). Submit the three singletons at balance 1 and identify then submit correctly at zero on mask 96. The total is 12+3=15.

**Initial upper bounds.** An old R root leaves balance 1 and contributes at most W=11. A fresh R root leaves balance 2 in each bucket B, with coarse upper score 2W(B) for singletons and max(W(B),3m(B)−W(B)) otherwise. Indeed, a next paid question leaves balance at most 1; remaining credit 2 is possible only by direct submission. Literal enumeration over R1–R4 gives 182 distinct length-tagged partitions and the following histogram by summed coarse cap:

| length | 11 | 12 | 13 | 14 | 15 |
| --- | --- | --- | --- | --- | --- |
| 1 | 1 | 0 | 0 | 0 | 0 |
| 2 | 8 | 4 | 1 | 0 | 0 |
| 3 | 26 | 10 | 5 | 0 | 0 |
| 4 | 56 | 49 | 15 | 6 | 1 |

The unique partition at or above 15 is produced by R3127. Its masks are 1,32,64,158, with coarse contributions 4,2,2,7. For a smaller replay than literal enumeration, mark each of a short word's adjacent ordered pairs by its actual pair if it occurs in any target, or by a single zero symbol otherwise. There are 19 possible positive pairs. Consecutive positive pairs must concatenate. In a word of width at most 4 the only interior gap is one forced zero between two positives; the pair of forced endpoints must be absent from all targets. For a leading or trailing gap repeat the nearest specified endpoint; if all pairs are zero use repeated digits. These conditions are also sufficient. They give (1,20,85,511) physical patterns by width, 617 total; treating distinct concrete pairs as their support masks afterwards yields (1,13,41,127) reply partitions. This use of distinct concrete pairs before projection is essential for exact coverage. The reason R replies follow from adjacent flags is that each target digit has just one position.

**One refinement.** After R3127 the size-five bucket B=158 has weights (2,2,1,1,1), W(B)=7, and only lengths 1–3 fresh at balance 2. None of these queries separates all five words: G sees the same prefix 560, Y cannot distinguish the three length-nine words with support {0,1,2,3,4,5,6,7,8}, L has at most four answers, and R at most three (width 3 is encoded by the number of positive adjacent flags). A next fresh query therefore leaves a nonsingleton bucket D at balance 1. Correctly submitting just one member loses its other weight once for absence of a correct reward and again for the wrong penalty; under zero-score fallback the loss is its total weight. Thus D loses at least two relative to the perfect score W(D), and the child cap drops from 7 to 5. Direct submission in B is nonpositive and old queries yield no positive score. The unique coarse-cap-15 partition now has cap 13; all others had cap at most 14, and old lengths at most 11. Thus every R-first strategy is strictly beaten by the exhibited 15-point strategy. This exclusion does not prove the exact R optimum or the overall node optimum.

This is an application of incumbent-based branch-and-bound: for a fixed valid initial family of cheap caps, upper bounds on a child keyed by its posterior, balance and spent lengths can be reused to reduce every relevant partition containing that child. Here, relative to these specific initial caps and the fixed incumbent, zero child refinements do not certify strict exclusion, and one suffices. This is not a general certificate-minimality or greedy claim.

## Reproduction and prior work

Run `node audit-b3-literal.js` for independent literal feedback, lookahead and catalog assertions. No external data are needed for the conditional mathematical claims. Optional `python3 audit-b3-archive-extract.py` independently confirms the two posteriors by reading a fixed public archived entrant file as data only, verifying byte size and SHA-256 before extracting and boundedly decompressing a specific literal. No entrant Python is imported or executed. It outputs only the two states and the row counts along their ancestor filters. There is no 600-second experiment.

Adaptive feedback partitions in ordinary Mastermind are established (Knuth, [The Computer as Master Mind](https://www.cs.uni.edu/~wallingf/teaching/cs3530/resources/knuth-mastermind.pdf)); see also [Cicalese–Laber–Saettler](https://proceedings.mlr.press/v32/cicalese14.html) on decision trees with fixed test costs and [Lawler–Wood](https://doi.org/10.1287/opre.14.4.699) for branch-and-bound. Distinct-digit adjacency-window encoding is already used in the archived entry and earlier arena certificates. The contribution here is the two exact game-specific certificates, including a concrete failed history relaxation and a verified strict mode exclusion; no general branch-and-bound or window-counting priority claim.

Developed with AI assistance and independently checked by a separate AI reviewer; not peer reviewed. See the [audit log](AUDIT.md) for rule and replay checks.
