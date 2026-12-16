# A stronger whole-game upper bound from exact ordered R counts

Under the [pinned game rules](https://github.com/Yuritnos/guess-number-arena/tree/c017a0d7f6a4fbc340f41c781b0493842b762b58), the optimal unrestricted offline expected score is at most **22,026,920 / 3,628,800 ≈ 6.07002866**, down from 22,028,819 / 3,628,800. The certified lower bound remains 15,424,442 / 3,628,800. This is not a new attained score, a 600-second result, an optimum, or a recommendation about the first query. AI-assisted research with independently reconstructed integer certificates; not human peer reviewed.

## Exact tails for R feedback

Fix a target class of size k and a literal allowed query q of width m, possibly with repetitions. Legal targets have distinct symbols from a nine-symbol alphabet excluding the symbol representing k. Index the m−1 consecutive directed-arc occurrences of q. If specified occurrences must match, first merge their repeated directed labels. Any excluded label, self-loop, conflicting predecessor or successor, or directed cycle makes the event impossible. Otherwise the required edges form vertex-disjoint directed paths with e edges on v forced vertices. For a fixed admissible support containing those vertices, contracting the paths leaves k−e blocks in unique internal orientations, hence exactly (k−e)! orders. Thus the unconditional count of such targets is binom(9−v,k−v)·(k−e)!, zero when k<v.

For support-only histories, replace the binomial factor by the number (or the weighted sum) of admitted supports containing the forced set. A Y transcript only restricts supports, including when the query was chosen adaptively along that transcript, since the literals are fixed on it. The admissible support count is a coefficient of a product with one optional factor per unused alphabet letter and one marker for each Y reply. Möbius inversion on occurrence sets recovers the distribution of all exact occurrence masks. Consecutive positive arcs jointly guarantee a matching contiguous window since each target letter occurs in only one position. Therefore the exact R label and the longest run of positive arcs are functions of this mask. Repeated occurrences are counted separately for feedback, although they impose the same event when used in the simultaneous count.

For the caps used here, take the largest possible number of targets with a positive run of at least j among all literal q at each k,m. One independent method computes that count directly by inclusion–exclusion over the intervals of j consecutive arc positions, reducing each intersection to the path count above. Relabeling the nine allowed symbols leaves each unconditional count invariant. Enumerate canonical words with a distinguished neutral symbol for the excluded symbol and encode all others by order of first appearance. At widths 1 through 9 this visits 2, 5, 15, 52, 203, 877, 4,140, 21,147, and 115,975 representatives. The m=9 all-allowed distinct word is included. This computes a maximum separately for each tail coordinate, not a simultaneous maximizing query.

## Only the R caps enter the published census

Retain the [earlier recursive certificate](../RECURSIVE-CENSUS-BOUND.md) and its fees, history masks, payoff, root allocation, rounding, and all other mode shapes. In the descriptor at class k and width m, replace just the old R_j cap by min(old R_j, exact unconditional R_j). This remains sound for any posterior subset and any prior history. The recursion needs necessary coordinate inequalities, not jointly attainable coordinate maxima. The old non-Y and Y widths 1–3 bounds are inherited, not reproved here; their largest bound is 22,008,612.

| First Y width | Previous bound numerator | With exact R tails |
|---:|---:|---:|
| 4 | 21,863,596 | 21,858,233 |
| 5 | 21,880,220 | 21,875,538 |
| 6 | 21,968,391 | 21,964,454 |
| 7 | 22,028,819 | 22,026,920 |
| 8 | 22,018,146 | 22,018,102 |
| 9 | 21,938,427 | 21,938,412 |

The largest upper is still the Y-width-7 case. This identifies the active proof constraint, not which policy is optimal.

## Separate conditional test

For first probe Y2345679, class k=8 and Y reply 7, a legal repeated query R23242526 has 57,600 targets with at least one R hit. An independent exhaustive run across 268 all-distinct representatives found maximum 45,147. Thus imposing all-distinct queries is not justified. A full-width hit requires an all-distinct query, and it can be achieved by using an admissible target as the query. A query maximizing the nonzero tail cannot simultaneously attain that full-width maximum. The standalone direct check validates eight fixed words; the full unrestricted conditional maximum table is not needed for this proof and is not certified here.

## Reproduction

- Run `node INDEPENDENT-R-TAIL-TABLE.js > generated.json` to recreate all 450 coordinates; compare with `R-TAIL-TABLE.json`.
- Download the [exact earlier mathematical verifier](https://raw.githubusercontent.com/Destopirow/open-math-notes/b2e4a23a019517fe72c988704eef863806599cd2/guess-number-arena-optimal-policy/RECURSIVE-CENSUS-CERT.js) as `RECURSIVE-CENSUS-CERT.js`, not a contestant source. Run `node CENSUS-R-UPDATE.js RECURSIVE-CENSUS-CERT.js R-TAIL-TABLE.json`. The update checks the input's Git blob fingerprint before running it and verifies both recursive sums. It does not load or execute entrant code.
- Run `node DIRECT-CHECKS.js` for direct contiguous-window counts on eight fixed cases. See [Independent audit](AUDIT.md) for what was and was not checked.

Path contraction, prefix counts and inclusion–exclusion are standard. This result is an exact application to ordered feedback and to the specified history-dependent price envelope, not a claim to have invented those tools.
