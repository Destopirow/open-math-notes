# Full-mass histogram bounds: an exact seven-coin benchmark

This is a finite benchmark for a cardinality upper bound, not a result about the usual three-outcome balance or an improvement to Guess Number Arena.

## Benchmark and answer

Among seven labeled coins 0 through 6, exactly two are heavy by a common known increment. A query places equally many coins on two disjoint nonempty pans and measures the **signed integer difference of their heavy-coin counts**. The first weighing costs one credit and each later weighing costs two credits, independent of pan size or repetition. Starting credit is five. The player may stop and submit one pair, scoring the unused credit if correct and minus one otherwise, or abstain for zero. The 21 pairs are uniform.

The exact maximum **sum** of scores on the 21 pairs is **34**, hence the maximum expectation is 34/21. This is a reward problem, not an algorithm to always find both heavy coins.

### Upper bound without exploring labeled beliefs

A pan action has the form s in {-1,0,1}^7 with the same positive number a of +1 and -1 entries. On pair {i,j} the response is s_i+s_j. With r=7-2a off-pan coins and outcomes ordered -2,-1,0,1,2, its full-population histogram is
\[
  \left(\binom a2,ar,a^2+\binom r2,ar,\binom a2\right).
\]
The three possibilities are (0,5,11,5,0), (1,6,7,6,1), (3,3,9,3,3).

For a posterior of n>0 equally weighted candidates, the optimal terminal total at credit b is max(0,b+1-n); for n=0 it is zero. Indeed one correct guess is worth b and its n-1 mistakes cost one each; guessing an impossible pair is no better than abstaining. At most two weighings can improve the score, since a third exhausts the credit and all such branches can instead abstain for zero. Second weighing leaves credit two, so each nonempty final bucket of size 1, 2, or ≥3 contributes at most 2, 1, or 0, respectively.

After the first weighing the credit is four. A size-one posterior has value at most four, and any posterior of size n=3 has value at most six. For n≥5, either all five buckets of any second weighing have size 1 or 2, giving total 15-n, or some bucket is empty or has size ≥3, giving at most eight from the other four. Direct stop gives zero for n≥5. Thus the relevant cardinality bounds at n=1,3,5,6,7,9,11 are respectively 4,6,10,9,8,8,8. Against the three first histograms these give ceilings 28,34,32. Without a first weighing, the best immediate choice is abstention for zero. Randomization cannot beat the best deterministic decision tree.

### A physical strategy attaining 34

First weigh {0,1} against {2,3}. On outcomes -2 and +2 immediately submit {2,3} and {0,1}, respectively. On the other three outcomes use the table. Pairs are printed as two coin labels; columns are ordered by the **second** signed outcome.

| First outcome | Second left pan | Second right pan | -2 | -1 | 0 | +1 | +2 | Total |
|---|---|---|---|---|---|---|---|---|
| -1 | {2,4} | {3,5} | 35 | 36 | 25,34 | 26 | 24 | 9 |
| 0  | {0,2} | {4,5} | 45 | 46,56 | 13 | 03,12 | 02 | 8 |
| +1 | {0,4} | {1,5} | 15 | 16 | 05,14 | 06 | 04 | 9 |

Submit any one pair listed in each resulting cell. A singleton earns two, and a doubleton gives one total from scores 2 and -1. The two immediate guesses each earn four, so the sum is 4+9+8+9+4=34. All actions use equal, disjoint pans. No coin is duplicated or handed out as a free reference.

## Reusable, but not exact on labeled posteriors

Let a finite, deterministic query system have uniform hypotheses in a full ambient class of size N. Compress a labeled posterior to its cardinality n, retaining sufficient public fee/horizon state s. For each physical query q, keep the full labeled response histogram h and the actual successor public states s_i. A true posterior produces integers 0≤x_i≤h_i with sum x_i=n. The relaxed value is the maximum of a valid stopping bound and, for each q, the bounded allocation maximum of sum U_{s_i}(x_i). By induction in the remaining budget or horizon this upper-bounds every posterior of cardinality n: the physical split is feasible in the relaxation and all continuations are recursively bounded. A catalog of dominating templates also works if it covers every legal action with its labels and sufficient successor states. It is an exact Bellman table for the artificial allocation game, not necessarily for the physical game: replacing all future overlap information by cardinality can be strict. The independent physical audit in fact gives first-pan-size optima (14,34,30), whereas the cardinality relaxation gives (28,34,32).

For one state, a bounded max-plus convolution per response yields O(L A N²) arithmetic operations for L supplied histograms of at most A labels, with their successor values available. This is not a binary-input or bit-size complexity theorem. With a single common concave child proxy, one can instead take the slopes from highest to lowest, even when some are negative: a concave piecewise-linear function is filled by prefixes of decreasing marginal slopes. Capacity through argument t per child is beta_h(t)=sum_i min(h_i,t). For histograms h,v of equal total mass, if h majorizes v then beta_h(t)≤beta_v(t), since
\[
 \beta_h(t)=N-\max_j\left(\sum_{i\le j}h_i^\downarrow-jt\right).
\]
Consequently the more balanced v gives a weakly larger **concave-stage bound** for every fixed total n. This cannot justify pruning nonconcave exact tables. At credit one with no remaining query, stop is worth one on a singleton and zero on larger cells and the empty cell. On a universe of four, the exact full-mass totals for histograms (3,1) and the more balanced (2,2) are 1 and 0, respectively. Neither majorization nor size alone says that one true physical query simulates another.

The benchmark also isolates two relaxation choices. Replace its three histograms by the coordinatewise maximum of their sorted entries, (11,6,6,3,3), but still assign exactly 21 candidates; alternatively, use the actual histogram catalog. For terminal unsigned stop replace max(0,b+1-n) by b on nonempty cells. The resulting concave upper bounds are:
\[
\begin{array}{c|cc}
  & \text{unsigned stop} & \text{signed stop}\\ \hline
 \text{pooled histogram} &44&44\\
 \text{literal histograms}&38&188/5
\end{array}
\]
To see this directly, the credit-two least concave majorants have knots at 0,1,21 and slopes 2 and (0 or -1/10). At credit four, both catalogs include five nonzero buckets, each catalog caps the count at five, and their capacities can hold all n≤21. The highest query curve therefore has slopes 2 for the first five units and (0 or -1/10) afterwards. Adding direct stop and taking the majorant changes its first two slopes to 4 on [0,1] and 3/2 on [1,5]. The root action on h thus gives
\[
 4\beta_h(1)+\tfrac32\bigl(\min(21,\beta_h(5))-\beta_h(1)\bigr)
   -\mathbf 1_{\rm signed}\bigl(21-\min(21,\beta_h(5))\bigr)/10 .
\]
Compare with exact integer allocation 34. Rounding a concave proxy needs its inequalities and descending slopes preserved, or a new concave majorant applied. Negative slopes cannot be dropped when mass is conserved.

## Relation to prior work

Lindström, [On a Combinatory Detection Problem I](https://real.mtak.hu/189070/) (1964), uses the quantitative weight of one chosen subset, nonadaptively, to identify counterfeits. Tošić, [Two counterfeit coins](https://doi.org/10.1016/0012-365X(83)90123-1) (1983), addresses two heavier coins and minimizes the worst-case number of ordinary balance weighings. See also Liu, Zhang and Nie, [Optimal search procedure on coin-weighing problem](https://doi.org/10.1016/j.jspi.2005.06.008), for the comparison outcomes and search lineage. These do not assert this signed quantitative two-pan payoff. The labeled belief/stop recursion is standard cost-sensitive sequential sensing; see Ji and Carin [2007](https://doi.org/10.1016/j.patcog.2006.11.008). Concave marginal allocation is classical: Fox [1966](https://doi.org/10.1287/mnsc.13.3.210) and Federgruen–Groenevelt [1986](https://doi.org/10.1287/opre.34.6.909). The narrow contribution is this benchmark, its coupling-sensitive histogram relaxation and the explicit numerical comparison, not those underlying principles, a first quantitative weighing theorem, or an asymptotic result.
