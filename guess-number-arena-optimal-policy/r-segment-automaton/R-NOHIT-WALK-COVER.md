# A walk-constrained coverage certificate for the no-hit R reply

In the [fixed-first two-fresh-R endgame](https://github.com/Destopirow/open-math-notes/blob/9a1deb9e603b1c87a0bd9f37d477f9a3610f1788/guess-number-arena-optimal-policy/r-segment-automaton/R-GREEN-POSTERIOR-TWO-FRESH.md), continue to fix R 123405678 as the first query. If the second query must be R whenever it leaves positive balance, the local optimum lies in **[109, 461]**, improving the previous **[106, 463]** in the same model. Only the all-zero first-reply branch is changed; neither endpoint of the interval is claimed to be the optimum.

The reachable parent history starts with Y 2567778 replying 7 and G 0101 2 replying \((0,0)\), followed by Y using only digit 9 at each of widths 1, 2, 3, 5 and 6. The [pinned judge](https://github.com/Yuritnos/guess-number-arena/blob/c017a0d7f6a4fbc340f41c781b0493842b762b58/contest/guess-judge/game.py#L53-L99) gives balance 3 with widths 8 and 9 fresh. After the fixed width-nine R question, balance is two and only width 8 is fresh. Its all-zero reply selects exactly the **90,475** permutations of 0 through 8 in the parent posterior having none of the eight adjacent pairs of 123405678. Absence of all length-two matches is equivalent to absence at every length because a matched longer window contains a matched pair. Each target has weight one.

## Relaxed covering with physical walk pruning

In that branch let \(C(S)\) count targets containing all distinct physical directed adjacencies in \(S\). Exactly 64 arcs have positive support. Fix \(T\) equal to the empty set or a singleton supported arc and condition on all arcs in \(T\) occurring, a set of size \(C(T)\). For a real query with exact distinct hit set \(T\), every other eligible distinct arc of the query is a forbidden event on this conditioned set. One such event \(E_b\) has size \(C(T+b)\); pair intersections are \(C(T+a+b)\). Arcs with no support in the conditional posterior are immaterial and can be dropped, and the total number of distinct arcs relevant to a width-eight query cannot exceed seven.

One must not assume a set of seven distinct arcs can be traversed as the adjacencies of a length-eight word. For any partial forced set \(F=T\cup A\), let \(d_F(v)=\operatorname{out}_F(v)-\operatorname{in}_F(v)\) and \(P(F)=\sum_v\max(d_F(v),0)\). Necessarily
\[
 |F|+\max(0,P(F)-1)\le7.
\tag{1}
\]
To see this, choose one occurrence of each forced arc from the seven positions of the putative word. The full multiset of occurrences is a directed walk; by telescoping its imbalance has positive part at most one. Every remaining occurrence changes \(d\) by a \(+1\) at its tail and \(-1\) at its head, and can decrease \(P\) by at most one. The argument includes loops, repetitions, absent 9 as a connector, and zero-support arcs. This is purely a **necessary** condition, also for every subset of an actual query. For example, the supported arcs \(01,10,24,46,63,35,52\) make two disjoint directed cycles. They satisfy (1) but cannot all be used by a seven-step walk. Conversely, ignoring (1) would allow the seven arcs \(10,20,30,50,60,70,80\), which partition the whole posterior by the unique predecessor of 0: 0 is not first and \(40\) is forbidden by the first R label. This in-star needs at least 13 steps by (1), so its complete cover has no legal width-eight realization.

For an already selected forbidden set \(A\), let \(D\) upper bound \(|\bigcup_{a\in A} E_a|\). The true marginal contribution of any new \(b\) is at most
\[
 m_A(b)=C(T+b)-\max_{a\in A}C(T+a+b),
\]
with zero subtraction for empty \(A\). This only subtracts the mass of one intersection, not the sum of overlapping intersections. Every additional chosen event makes the true marginal weakly smaller. Consequently the prefix plus the \(7-|T|-|A|\) largest remaining upper marginals bounds the union for every completion of that prefix. One may also delete a future \(b\) that already violates (1) with \(T\cup A\). Enumerate increasing-index subsets, and end a subtree once the entire union upper bound is at most \(C(T)\) minus the certified survivor floor. Every potentially physical completion is thereby either certified or inspected; no relaxed event collection is interpreted as a winning query.

For the prefix bound \(D\) the original checker accumulates the pair-subtracted marginals as it selects events. The independent checker instead uses the classical [Hunter spanning-tree bound](https://www.cambridge.org/core/journals/journal-of-applied-probability/article/abs/an-upper-bound-for-the-probability-of-a-union/092D711504BA968EF0D1D903A2685D60): subtract from the sum of event sizes the weight of a maximum spanning tree whose edge weights are pair intersection sizes. Root any such tree and add parent before child to see why subtracting those intersections is valid. Both methods certify a floor of **1,760** survivors for the empty hit set and **24** for every physically permitted hit set of size one. These are lower bounds from the certificate, not claims about the true minimum fiber sizes.

## Score and verification

In a fixed width-eight R query, the reply vector is determined by the seven position-wise length-two hit bits. A full label with last coordinate zero or one has no longer hit and has respectively zero or one distinct hit arcs; repeated occurrences cannot change that implication. The just-proved survivor floors therefore make both such full labels nonsingletons, whenever present. The [previous run-label count](https://github.com/Destopirow/open-math-notes/blob/9a1deb9e603b1c87a0bd9f37d477f9a3610f1788/guess-number-arena-optimal-policy/r-segment-automaton/R-GREEN-POSTERIOR-TWO-FRESH.md) gives a universal set of 22 width-eight labels. Excluding these two as singleton possibilities gives a cap of 20 on this branch. Other continuations in the stated restricted model (immediate submission or inquiry reducing balance to zero) do not beat that cap.

The physical word **R 41082573** has exactly three singleton fibers, as checked by literal windows on every target of the branch:

| Target | Full second reply, descending window order |
|---|---|
| 257364108 | 0,0,0,0,2,4,6 |
| 641082573 | 1,2,3,4,5,6,7 |
| 736410825 | 0,0,1,2,3,4,6 |

It is fresh and leaves balance one. Submit immediately on these three; otherwise use width-nine G tests with absent-9 padding to identify at zero, correct-submit, and keep zero payoff. Replacing just this zero-fallback branch of the old 106 policy thus yields 109, while replacing just its old 22 branch cap by 20 gives \(463-2=461\). Nothing reoptimizes the first word or bounds an unrestricted second mode; these are neither root bounds nor measured contest scores.

Run `node audit-r-nohit-walk-cover.js` without arguments. The independent checker rebuilds all targets from the rule, filters by literal first windows, builds exact one-, two-, and three-arc counts, and uses the distinct spanning-tree/early-legality pruning. The original enumeration visits 303 and 10,378 search nodes for empty and singleton \(T\) respectively; the independent variant visits 247 and 7,907. These are operation counts for their own implementations, not speed comparisons. The witness itself realizes 22 full labels on this posterior, but only the three listed ones are singleton.

Coverage submodularity is classical ([Nemhauser–Wolsey–Fisher, 1978](https://thibaut.horel.org/submodularity/papers/nemhauser1978.pdf)); pair-overlap spanning-tree bounds are already Hunter's. The degree-imbalance ingredient is standard directed-walk geometry and was already used in the [earlier Arena joint-subword certificate](https://github.com/Destopirow/open-math-notes/blob/be0a4c556e4a8739a1856fb0a0a8a19ed340334b/guess-number-arena-optimal-policy/joint-subword-certificate/README.md). The new increment is their combination to certify these conditional reply fibers, the physical in-star obstruction, and the explicit interval improvement at this same fixed first query.
