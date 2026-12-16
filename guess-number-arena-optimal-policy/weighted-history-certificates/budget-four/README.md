# Shared subset certificates at two budget-four Guess Number Arena histories

For one archived posterior we prove the exact weighted continuation value 26 and eliminate all first modes except R. For a second posterior we prove value 22 and eliminate first modes G and R. The same finite one-row proof library demonstrates where a common history is useful and where it is too loose. These are offline local results for named states, not global scores, a 600-second retest, or a new set-cover algorithm.

## Rules and certificate

We use the [official pinned game](https://github.com/Yuritnos/guess-number-arena/blob/c017a0d7f6a4fbc340f41c781b0493842b762b58/contest/guess-judge/game.py#L13): a length-k target has pairwise distinct digits, omits k, and has weight (9−k)!. Queries may use repeated digits; a first use of a query length costs 1, later uses cost 2, and the balance clamps at zero. A correct submission pays the balance; an incorrect submission pays −1. G counts left-aligned matches with a cut between positions when length exceeds 1; Y counts query digit occurrences belonging to the target; R counts matching forward substrings by width, including repeated windows; L returns LCS length. See game.py lines 13–27, 37–106 and 117–163. A score of zero can always be guaranteed: deliberately reach zero, recover the support by one-digit Y queries and the order by ordered-pair L queries, and submit correctly.

Write V(B,H,b) for the optimal total raw payoff on the targets in B, at used-length mask H and balance b. Keep weights unnormalized; W(B) is their sum and m(B) their maximum. At balance b, the best immediate submission gives (b+1)m(B)−W(B). Restrict any policy for B to D⊆B, replaying its full decision rule unchanged. This is a feasible policy on D, with identical replies, charges and per-target outcomes. Each target in B∖D contributes at most b per unit weight. Also, for H₀⊆H₁, any policy under H₁ can be replayed under H₀ with virtual H₁ bookkeeping; actual charges are never higher for the same questions, and wrong submissions still score −1. Together these justify
```
V(B,H₁,b) ≤ U(D,H₀,b) + b · (W(B)−W(D))  when H₀ ⊆ H₁, D ⊆ B,
```
whenever U is a valid upper bound. Use a minimum over valid rows; do not add deficits from overlapping restrictions on the same child. No comparison of incomparable masks is assumed. If all queries of the restored lengths are uninformative on D, these queries can instead be virtualized without asking, and the true values at the two histories agree. This equality is not necessarily inherited by a chosen upper-bound routine.

At balance 3 put C₃(B)=3W(B) for singletons and 2W(B) otherwise, valid on these two posteriors (all weights 1 or 2, and on any nonsingleton 4m−W≤2W). At balance 2 use C₂(B)=2W(B) for singletons and max(W(B),3m(B)−W(B)) otherwise. A used query at balance b leaves at most (b−2)W(B) for b=2,3; at balance 1 the exact upper is max(0,2m−W). A fresh query sums its children's upper bounds at one less credit and the genuinely updated used mask. Taking a maximum over submissions, this bound on old queries, and all fresh partitions gives a valid refined bound, capped by C₃ or C₂ as applicable. Partition labels can be forgotten within a width because each child continuation can depend on its posterior and inherits the same updated mask.

For each first mode, set a target ceiling T. A width- and mode-tagged partition with coarse cap S>T is an *obligation*. A library row (D,H₀,U) covers that obligation if a single child B can absorb the entire deficit S−T by this restriction; checking this is a finite set-cover incidence problem. Unit-row minima here refer only to the stated finite library, including its fixed upper-bound routine, and its one-row/one-child rule. A proof using several rows jointly on one obligation, other caps, or other proof rules is not lower-bounded by these minima.

## Case 1: exact 26 at offset 214167

Initial used mask 1000, balance 4, fresh lengths 1,2,4. Candidate bits from low to high:
```
0453816 0453826 0453861 0453862 045386712 045387126 045387162 045387612
```
The first four weights are 2, the last four are 1, so W=12. An old first query scores at most 24 even if it identifies every world, and direct submission is nonpositive. Fresh R2612 produces partition [22,32,73,128]. Immediately submit on masks 32 and 128 at balance 3 for 3+3; on 22 and 73 ask fresh Y72. This separates all three worlds in each branch (bit masks [2,4,16] and [1,8,64]); submit at balance 2 for 10+10. Thus 26 is feasible.

The exact literal fresh catalog has partition counts by width 1,2,4: G (1,1,1), Y (4,5,5), L (4,11,67), R (1,13,111). Coarse caps in order G/Y/L/R are 24,24,27,27. Against thresholds 25,25,25,26 there are 14 obligations, five of mode R and nine of mode L, all width 4; their union of nontrivial child buckets has 19 distinct members. All these children use mask 1016 after the ask. Refine a candidate row D at b=3 using C₂ for the two possible remaining fresh widths (1 and 2), an allowance W(D) for a used question, the direct score and the zero option.

The six D masks 27,45,46,99,163,213 have (W,U) equal to (7,10),(7,10),(7,10),(6,10),(6,10),(7,9), respectively. They cover all 14 obligations. The resulting caps, including old queries, are 24,24,25,26. This proves the exact conditional optimum (expected payoff 26/12) and strictly excludes all modes other than R as first action; no child optimum, or uniqueness of R2612, is asserted. The one-row library scans 255 nonempty subsets under the same upper-bound rule, giving 91 nonzero rows before deduplicating cover masks. Its unit minimum is six. Independently, six of the obligations form a packing: no one row in this library covers two of them. The literal checker records the six explicitly by the partition list.

## Case 2: exact 22 and history ablation at offset 399085

Initial used mask 1008, balance 4, fresh lengths 1,2,3. Candidate bits:
```
6813450 6823450 6893450 681345027 681345207 681345702 681345720
```
The first three weights are 2 and the last four 1, so W=10. L172 gives [3,4,24,96]; use fresh Y1 on mask 3, submit on mask 4, and use fresh L02 separately on 24 and 96. The contributions are 8,6,4,4, totaling 22. All old first queries give at most 20. The fresh coarse G/Y/L/R caps are 22,26,22,22. Use thresholds 21,22,22,21. Twelve obligations remain (two of width 2, ten of width 3); the actual post-query masks are respectively 1012 and 1016, with intersection 1008.

For each of the 127 nonempty subsets and each eligible row mask, compute U at b=3 by the same rule, now recursing one more level through fresh questions at b=2. Old queries at b=3 receive allowance W(D); at b=2 they contribute at most 0. This is an upper-bound routine, not an exact Bellman calculation that enumerates every old query. Width 2 and 3 rows can apply only to the matching actual history; a row at 1008 can apply to either. The minima in this fixed library are:

| Allowed row histories | Minimum rows |
| --- | --- |
| Actual 1012 and 1016 only | 4 |
| Common 1008 only | Infeasible |
| Actual plus common | 3 |

The actual-only witness uses (D,H)=(121,1012),(7,1016),(120,1016),(121,1016). The hybrid cover uses (7,1016),(120,1016),(121,1008), with U=8,4,8 respectively. The common row covers both width-2 obligations and four width-3 obligations. Final G/Y/L/R caps are 20,22,22,21, establishing 22 as the exact conditional optimum (expected payoff 22/10) without claiming whether Y ties. Using only C₂ at b=2 makes even the combined library insufficient for the same obligations.

There is a stronger reason the common history alone fails, independent of the particular upper-bound routine. Fix first Y221 of width 3 with buckets [1,2,4,120]. The three singletons pay 18. In the *relaxed* common history restore width 3 to fresh in child 120. L027 then receives the cheaper charge, creates [8,48,64], and lets immediate singletons 8 and 64 pay 2 each; fresh L02 on mask 48 splits it, and the last two worlds pay 1 each. The relaxed payoff is at least 24, above the required 22. The actual L027 in this child costs two because Y221 already used width 3; **24 is not a legal payoff of this policy in the real state**. Thus not even arbitrarily tight separate common-mask child upper bounds can verify that particular 22 threshold by summation. The hybrid retains a sharp enough history for D=120 while using the transferable row where there is room.

## Replay and prior work

Run `node audit-b4-literal.js` for independent complete literal feedback and covering checks at the listed states. Counts are enumeration sizes, not timings; the root catalogs scan 10+100+10,000 words in the first case and 10+100+1,000 in the second, each with the relevant modes and legal cuts. Optional `python3 audit-b4-archive-extract.py` validates both posteriors from the pinned public archive using SHA-256 verification and bounded decompression of a fixed data literal. No contestant code is imported or executed; the script contains no archived tree or entrant code. The checker needs no archive download for the mathematical conclusions.

Feedback partitions and weighted test trees are classical (Knuth, [The Computer as Master Mind](https://www.cs.uni.edu/~wallingf/teaching/cs3530/resources/knuth-mastermind.pdf); [Cicalese–Laber–Saettler](https://proceedings.mlr.press/v32/cicalese14.html)). Incumbent-driven pruning is standard [branch-and-bound](https://doi.org/10.1287/opre.14.4.699), and unit-row selection is classical [set covering](https://doi.org/10.1007/978-1-4684-2001-2_9). The new evidence is the shared-row certificates in these two reachable game states, with a controlled failure of an overly relaxed history, not any of those general methods.

Developed with AI assistance and independently checked by a separate AI reviewer; not peer reviewed. See the [independent audit](AUDIT.md) for rule and replay checks.
