# Certified offline interval [103,106] for archived arena node 417735

AI-assisted research with an independent mathematical verification and a runnable certificate. Not human peer reviewed.

At the reachable Guess Number Arena node 417735, the optimal offline score, over **every permissible first action and subsequent strategy at this node**, lies between **103 and 106 raw weighted points**. The earlier legal fixed-first policy R65418 attains 103, and the upper here covers every width and mode. These are conditional on reaching this node, not bounds on the overall game, and not a new realized gain beyond the previously established 103. The conditional normalized interval at this node is \([103/30,106/30]\).

The source is the [pinned official judge](https://github.com/Yuritnos/guess-number-arena/blob/c017a0d7f6a4fbc340f41c781b0493842b762b58/contest/guess-judge/game.py). The previously verified archive state (see the [fixed-first 417735 certificate](https://github.com/Destopirow/open-math-notes/tree/dc0ca19527323458eb70cccafe82dbf3a997cc8b/guess-number-arena-optimal-policy/fixed-first-417735), its inert extraction script and the exact source fingerprint) has balance 6 and spent widths \(6,7,8,9\), encoding \(960\) in the official mask with width \(m\) at bit \(2^m\). In the roster order embedded in the verifier, the first six targets have weight 2 and the other eighteen weight 1; their total weight is 30. The archived original value is 101. The archive uses original source SHA-256 fd722769bd86239414cf1026b20a2ae0a39762a548e9c3f6cbb9db6043506c9c and half-open byte interval [417735,417930); no contestant code is imported or executed.

## Complete fee and response cover

Repeated widths cost 2 and fresh widths cost 1, regardless of the feedback mode. A correct submit at balance \(c\) scores \(c\) per unit weight in its world; incorrect submit scores \(-1\). For a nonempty posterior block \(B\), write \(W(B)\) for total weight and \(M(B)\) for its largest individual weight. Its maximum immediate-submit payoff is \((c+1)M(B)-W(B)\). An arbitrary continuation at a nonsingleton is at most \(\max\{0,(c-1)W(B),(c+1)M(B)-W(B)\}\), since one more query costs at least 1. On a singleton the exact best payoff is \(cW(B)\). In the cases below, granting full knowledge immediately **after paying** for a repeated width bounds its entire real continuation, regardless of which modes or later lengths that continuation uses.

Immediate submission at the root is negative. If the first query repeats a width (6–9), its branches have balance 4, a singleton gets at most \(4W\), and a nonsingleton at most \(3W\); the latter uses \(M\le2,\ W\ge M+1\). Thus any actual first reply partition gives upper \(90+\) its total singleton weight.

- **G:** for a fixed width, keep all actual symbols at each variable position and one symbol absent from that position when available. Positions giving every target the same indicator can be fixed. The 6–9 length–cut enumerations have respectively \(30,216,1008,5760\) representatives, with largest singleton weights \(2,4,4,6\). The G upper is 96.
- **Y:** digit supports have group sizes \(2,2,2,18\), hence no singleton response even for a query repeating digits. The Y upper is 90.
- **L:** every target contains the designated subsequence 80365. The LCS with any fixed query lies between the LCS with 80365 and that number plus 4, deleting from a matching subsequence the positions outside 80365. There are at most five responses, so at most four singletons among 24 worlds and singleton weight at most 8. The L upper is 98.
- **R:** since every target has distinct digits, a forward query window matches iff each consecutive ordered pair in it occurs in the target. Give each digit pair its vector of membership bits across the 24 targets. To read a proposed sequence of such vectors, keep the set of possible last digits; for a new vector take the union of all true destinations over allowed last digits and pairs carrying that vector. This enumerates exactly every realizable vector sequence, and avoids selecting an invalid pair representative when different pairs have the same vector. Count all successful adjacent-pair runs to recover the actual R counts, including repeated windows. The exact width 6–9 maxima of singleton mass are \(5,6,7,9\), from \(31\,216,195\,677,1\,227\,139,7\,695\,981\) distinct vector sequences. Thus R is at most 99.

Consequently **every repeated-width first action is at most 99**. This does not claim 99 is attainable by a repeated-width first action.

## All fresh first questions, with exact third-query singleton optimization

Enumerate each literal word at widths 1–5, all modes and all legal G cuts. Identical partitions may be merged **within a width** because the cost and new spent mask coincide. At a child retain the intersections of the partition cells with the actual posterior. Width-wise catalog sizes are \((10,48,203,898,3676)\), total 4,835. For any \(B,k\), define \(\mu_k(B)\) as the largest total singleton weight in an actual width-\(k\) partition restricted to \(B\). The verifier computes this exactly: intersect, for each target, the bitsets of queries separating it from every other target in \(B\), then add its weight to those query indexes. All pair conditions thus refer to **the same** query.

After a first fresh width \(r\), balance is 5. On a nonsingleton old actions or immediate submit give at most \(3W(B)\). Any fresh next inquiry of width \(m\ne r\) gives the shallow upper \(3W(B)+\mu_m(B)\) for its best choice, because at balance 4 each nonsingleton can earn at most \(3\) per unit weight. Use \(5W(B)\) on singletons. Summing these upper values independently over replies bounds each first partition. Of the 4,835 first partitions, 171 have this shallow bound greater than 106: 95 at 107, 68 at 108 and 8 at 109. Compute the following sharper bound on **all** those 171:

For a second-query reply \(D\), balance is 4 and both fresh widths \(r,m\) are now old. Use \(4W(D)\) on singletons; on other \(D\), take
\[
 U_4(D;\{r,m\})=
 \max\Big\{2W(D),\;5M(D)-W(D),\;\max_{k\notin\{r,m\},\,1\le k\le5}
                                            (2W(D)+\mu_k(D))\Big\}.
\]
The first two terms cover an old question or immediate submission. A fresh third inquiry leaves balance 3, where the nonsingleton cap is \(2W\), using \(M\le2,\ W\ge M+1\); its singleton gets \(3W\). In particular immediate submit \(5M-W\) is not incorrectly reduced by a forced collision (for weights 2 and 1 it is 7). At balance 5 maximize the sum of these child caps over **all actual fresh second partitions** with width \(m\ne r\), or allow \(3W\) if submitting or using a repeated width; for a singleton use \(5W\). After a first partition sum these best continuation upper values, independently over its real replies. This imposes consistency inside each query and does not force one continuation across different reply branches.

The independent replay gives the following numbers of first partitions by replacement cap, separated by initial shallow cap:
    
| Initial cap | 99 | 100 | 101 | 102 | 103 | 104 | 105 | 106 |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 107 | 0 | 12 | 52 | 21 | 6 | 2 | 0 | 2 |
| 108 | 2 | 12 | 6 | 27 | 15 | 2 | 2 | 2 |
| 109 | 0 | 0 | 0 | 0 | 8 | 0 | 0 | 0 |

In particular none of them has upper above 106. The other first partitions have already been checked against the shallow cutoff; all first alternatives are accounted for. The legal witness R65418 separately verifies the lower 103 by independently checking actual replies, fees and correct submissions. No relaxed upper is presented as a realizable value.

## Reproduction and distinction from the earlier draft

Run **node audit-b6-417735-all-first.js**, with optional **--rows** for a per-first-partition record of all 171 cases. It takes no data inputs and uses only Node's standard library. It embeds only the 24-target roster and the small legal policy, neither the entrant source nor its tree. The earlier independently verified **audit-b6-archive-417735.py** extracts that roster and mask from the pinned archive as inert data. The first-width and second-width history mask is essential. In particular some of the dangerous partitions start with width 3 or 4; it would be wrong to universally omit the still-fresh width 5 or to treat the already used shorter width as still fresh. The checked proof deliberately avoids the previous sharing table and layered subset. The prior atom/fanout envelope and digit-conjugacy methods are valid ideas but are not needed for this 106 verification. No upper refinements at the whole-game level, timed results, or a gain beyond this node's earlier certified 103 are claimed.

Adaptive feedback trees, first-use query catalogs, weighted singleton caps and granting perfect knowledge after paying a repeated query are already used in the prior fixed-first and archived 417932 work. The new checked result here is the concrete upper for **all first actions** at 417735, via an exact history-aware third-query singleton bound applied only where the shallow bound requires it.
