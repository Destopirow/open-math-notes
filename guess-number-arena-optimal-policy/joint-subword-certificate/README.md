# A joint subword-count certificate at a six-target arena state

Fix the [pinned guess-number judge](https://github.com/Yuritnos/guess-number-arena/blob/c017a0d7f6a4fbc340f41c781b0493842b762b58/contest/guess-judge/game.py), and the offline state
\[
 C=(30,50,057,067,705,706),\qquad b=7,\qquad M=\{3,8,9\}
\]
of named candidates, balance and used lengths. **The exact optimal raw score sum at this state is \(76{,}320\)**, equivalently \(53/9\) conditional expected score. This is a replacement certificate for the previously evaluated state, not a new strategy improvement. Offset 7126316 is the location reported in the earlier archived replay; reachability and the old archived continuation are not assumptions of this conditional theorem and are not independently replayed here.

## Joint \(R\) constraints

For a word \(Q\) of length \(m\), let \(N_Q(u)\) be its number of contiguous occurrences of pattern \(u\), at distinct starting positions. For a target \(s\), the width-\(k\) response is
\[
 R_k(Q,s)=\sum_{u\in\mathrm{Sub}_k(s)}N_Q(u),
\]
with \(\mathrm{Sub}_k(s)\) the set of **distinct** length-\(k\) substrings of \(s\). For any union of observed patterns, \(\sum_{|u|=k}N_Q(u)\le(m-k+1)_+\), because one starting position cannot have two different contents at the same width. For any relevant right/left extensions separately, \(\sum_xN_Q(ux)\le N_Q(u)\) and \(\sum_xN_Q(xu)\le N_Q(u)\): take the start of the matching prefix, or shift by one to the suffix. Each map is injective within the sum. These constraints must hold jointly across all targets; they are not sufficient for a word to exist.

The possible fresh lengths here are \(1,2,4,5,6,7\). All fresh \(R\) queries have at most six digram positions. The relevant digrams are \((30,50,05,57,06,67,70)\); write \(e\in\mathbb Z_{\ge0}^7\) for their counts, with \(\sum e_i\le6\). Using pairs \((R_2,R_3)\) (all above-width-3 counts are zero, and missing smaller components can be padded by zero), the two short targets have \((e_{30},0),(e_{50},0)\). The longer targets have digram contributions the sums over
\[
 (05,57),\ (06,67),\ (70,05),\ (70,06),
\]
respectively. For each pair \((a,b)\), allow its trigram count to be any integer from 0 through \(\min(e_a,e_b)\). These are supersets of the realizable counts: each trigram occurrence consumes a left occurrence of its first digram and a right occurrence of its second, injectively in either position. There is intentionally no compatibility requirement between the four chosen trigram values beyond the displayed necessary bounds.

The joint relaxation cannot separate the six responses. One exact finite certificate checks all \(\binom{13}{7}=1716\) arc vectors, including the slack variable for unused digram positions. With the 610 equal-short-reply vectors removed, the other 1106 have a total of 2152 choices of the four bounded trigram counts before checking response collisions. The independent replay instead matches each of the four long targets to one of its allowed response pairs, excluding the two fixed short pairs; Hall's condition fails on some subfamily for every allowable \(e\) with different short pairs. Thus even a superset of real \(R\) outputs is nondiscrete. The arc-vector counts and inner-choice counts identify finite populations, not timings or comparable elementary costs.

## Other modes and exact payoff

For \(G\), only the first three positions can match. At each position it suffices to consider the digits seen in that column and one representative nonmatch; the class counts are \(5,4,4\). Missing query positions can be assigned a nonmatch, and all actual cut positions give one of the effective cuts \(1,2,3\). Single-position \(G\) is represented by a cut after position 1 with a constant second component; cuts at or after position 3 have no relevant second matches. This gives 240 symbolic possibilities; none is discrete. \(Y\) cannot distinguish the identical-support pair \(057,705\) (also \(067,706\)). \(L\) can only take values \(0,1,2,3\).

The two short targets have weight \(7!=5040\) each and the four remaining targets weight \(6!=720\) each, so \(W=12{,}960\). The theoretical all-correct score after one fresh query is \(6W=77{,}760\). No fresh query separates all candidates, hence at least one bucket has weight at least \(2\cdot720=1440\) with more than one candidate. If the continuation on that bucket starts another query, balance drops by at least one, so it loses the entire bucket weight or more relative to scoring 6 per world. If it instead immediately submits, at least one world is wrong, losing at least \(7\cdot720=5040\) relative to that baseline. Every other bucket contributes at most 6 per world. Thus any policy starting fresh attains at most \(77{,}760-1440=76{,}320\). An old first query limits even universally correct score to \(5W=64{,}800\); best immediate submission is \(8\cdot5040-W=27{,}360\). This argument allows arbitrary later questions, explicit submissions, and randomized choices (averages of the same bounds), without treating zero balance as an automatic stop.

The fresh length-7 query **R 0506705** returns, in the displayed target order, \((R_2,R_3)=(0,0),(1,0),(2,0),(2,1),(3,1),(2,0)\). Submit immediately in the four singleton branches. For the sole two-target branch \(057/706\), use **Y 5** at the fresh length 1, which returns 1 and 0 respectively, then submit correctly. This earns 6 on weight \(W-1440\) and 5 on weight \(1440\), exactly the upper bound.

## A false signature and a trail condition

With the relaxed digram budget raised to 7, take
\[
 e=(0,1,1,1,2,0,2),\qquad (T_{057},T_{067},T_{705},T_{706})=(1,0,0,0).
\]
The six putative response pairs are \((0,0),(1,0),(2,1),(2,0),(3,0),(4,0)\), all distinct and obeying the stated count inequalities. But this is not a physical length-8 query. The prescribed seven relevant arc occurrences would fill all seven digram slots, so would have to form one directed trail. Their multigraph has two vertices with positive out-minus-in, each \(+1\) (digits 5 and 7), and one with \(-2\) (digit 6). A single trail cannot realize these imbalances.

More generally split the window stream into maximal consecutive runs of relevant digrams. Each is a trail in the occurrence multigraph, so in an active weak component there must be at least \(\max(1,\sum_v(d^+(v)-d^-(v))_+)\) runs. Indeed each run contributes its starting vertex with \(+1\), its ending vertex with \(-1\), and zero elsewhere (a closed trail contributes zero everywhere). Summing these lower bounds over weak components gives \(r_{\min}\). If there are \(E>0\) relevant digram slots, every intervening break costs at least one irrelevant slot, so \(m-1\ge E+r_{\min}-1\) is necessary. This condition is not a synthesis criterion; it ignores bridge compatibility and longer windows.

Full factor decks and their Euler/de Bruijn graph constraints are classical; see [de Bruijn (1946)](https://pure.tue.nl/ws/portalfiles/portal/4442708/597473.pdf), [van Aardenne-Ehrenfest–de Bruijn (1951)](https://research.tue.nl/en/publications/circuits-and-trees-in-oriented-linear-graphs-3/), and the [distinct-factor-count formulation and Euler realization in work on \(k\)-abelian equivalence](https://doi.org/10.1016/j.tcs.2016.06.010). The contribution here is the joint partial count certificate for this query-side response partition at this specific state. It is not a new Euler characterization, a full query-menu algorithm, a fresh global bound, or a contest speed measurement. AI-developed and independently checked by an AI reviewer; not peer reviewed.

Run `node audit-arc-count-independent.js` for the [independent exact replay and scope](AUDIT.md).
