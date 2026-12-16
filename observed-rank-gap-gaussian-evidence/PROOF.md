# Exact leading power and logarithmic exponent

Let \(A_i\in\mathbb R^{k_i\times n}\), \(i\in[m]\), be fixed row blocks. Independently sample \(g_i\in(0,1)\) with density \(\beta_i g_i^{\beta_i-1}\), where \(\beta_i>0\). Conditional on this same draw of \(g\), let \(\ell\ge1\) observations be independent centered Gaussian vectors with covariance
\[
 C_\varepsilon=\varepsilon I+\sum_i g_i A_i^{\mathsf T}A_i.
\]
Write \(p_\varepsilon(Y)\) for their integrated joint density at the fixed tuple \(Y=(y_1,\ldots,y_\ell)\), \(U=\operatorname{span}(Y)\), \(h=\ell/2\), \(V_S=\operatorname{span}\{\text{rows in blocks }i\in S\}\), and \(r(S)=\dim V_S\).

Assume \(U\subset V_{[m]}\) (allow equality). Put
\[
 D(S)=h\,r(S)+\sum_{i\notin S}\beta_i,\qquad
 D_U=\min_{S:\,U\subset V_S}D(S).
\]
Here and below, the subset symbol allows equality. Let \(q_U\) be the largest number of sets in a strictly increasing chain of minimizers among those spanning \(U\). Then
\[
 p_\varepsilon(Y)\sim c(Y)\,\varepsilon^{D_U-hn}
       \bigl(\log(1/\varepsilon)\bigr)^{q_U-1},
 \qquad 0<c(Y)<\infty .
\]
For observations with nonzero projection outside \(V=V_{[m]}\), apply the result in \(V\) to the projections onto \(V\); multiply by the independent orthogonal factor
\[
 (2\pi\varepsilon)^{-h(n-\dim V)}
 \exp\!\left(-\frac{\sum_j\|\operatorname{proj}_{V^\perp}y_j\|^2}{2\varepsilon}\right).
\]
The case \(V=\{0\}\) is entirely Gaussian. Fixed prior densities comparable above and below to these power-law densities give the same order, but comparability alone does not give the positive limiting ratio.

## Ordered gaps and the observed subspace

Let \(L=\log(1/\varepsilon)\), \(s_i=-\log g_i\). Split the domain into finitely many sectors by the set \(H=\{i:s_i\ge L\}\) and the ordering of the \(s_i<L\). Ties have zero measure. Inside a sector let \(d_j\) be the successive nonnegative gaps from \(0\) through the ordered \(s_i<L\) to \(L\), and \(S_j\) the corresponding prefixes of unsaturated blocks, beginning with the empty prefix. Their gaps sum to \(L\). For \(i\in H\), write \(u_i=s_i-L\ge0\). The transformation has unit Jacobian when one gap is eliminated.

Put \(P=C_\varepsilon/\varepsilon\) and \(F=\sum_j d_j r(S_j)\). By Cauchy–Binet,
\[
 R=\exp(-F)\det P
\]
is a sum of finitely many positive constants times monomials \(\exp(-\sum_j a_j d_j-\sum_{i\in H}b_i u_i)\), with \(a_j,b_i\ge0\). Indeed, an independent row set contributes the count of selected rows from \(S_j\) against \(r(S_j)\) in the \(j\)-th gap, and its saturated rows contribute the overshoot terms. Greedily taking unsaturated rows in order and extending a basis at each prefix gives one term with every exponent zero. Consequently \(R\) is bounded above and away from zero, uniformly in the gaps and overshoots, within each sector. There are finitely many sectors. The prior and the determinant factor together, up to positive constants, give
\[
 \varepsilon^{-hn}\exp\!\left(-\sum_j D(S_j)d_j\right) R^{-h}
 \prod_{i\in H}e^{-\beta_i u_i}.
\]

For each nonzero \(y\in Y\), insert one extra row \(y^{\mathsf T}\) at log variance zero. The same argument for the augmented matrix yields a bounded positive normalizer \(R'_y\); its prefix rank increases by one exactly when \(y\notin V_{S_j}\). The determinant lemma gives the exact identity
\[
 1+y^{\mathsf T}C_\varepsilon^{-1}y
 =\exp(Z_y)R'_y/R,\qquad
 Z_y=\sum_{j:y\notin V_{S_j}}d_j.
\]
If \(U\ne\{0\}\), the indices failing to span \(U\) are the union of the initial intervals failing to span each observation. Therefore \(Z=\sum_{j:U\not\subset V_{S_j}} d_j=\max_{y\in Y}Z_y\). The Gaussian likelihood factor is bounded by \(C\exp(-c\exp Z)\), for fixed \(C,c>0\). Use likelihood factor one when \(U=\{0\}\). If no prefix spans \(U\), then \(Z=L\) and the sector is negligible on every power-log scale.

## Leading term

Factor out \(\varepsilon^{D_U-hn}\) from the remaining sectors. A gap at an admissible prefix with \(D(S_j)>D_U\) now has a strictly positive exponential decay rate. Inadmissible gaps cost at most an exponential in \(Z\), absorbed by the bound just proved. The overshoot densities are integrable. If a sector has no admissible minimizer, there is a uniform (within that sector) rate \(\eta>0\) on all admissible gaps. Its residual bound is \(C e^{-\eta L}e^{(C'+\eta) Z-c\exp Z}\) times a polynomial simplex volume, hence negligible. The \(U=0\) version uses \(Z=0\) and no inappropriate likelihood penalty.

For a sector with \(t\ge1\) admissible minimizing prefixes, retain the noncritical gaps as variables \(z\) and rescale the critical ones to sum to \(L-\sum z\), with proportions \(w\) in the standard \((t-1)\)-simplex. The Jacobian contributes \((L-\sum z)^{t-1}\). Divide by \(L^{t-1}\), and extend the integrand by zero outside \(\sum z\le L\). For fixed noncritical variables and almost every \(w\), each critical gap tends to infinity. In \(R,R'_y\) only the zero-deficit monomials for those gaps survive. The constant greedy monomials ensure their limits are positive, and each \(Z_y\) stays fixed. The resulting limit integrand is positive. Its integrable majorant follows from the strict decays and superexponential cutoff on \(Z\); the rescaled simplex volume factor is at most one. Dominated convergence gives a finite positive coefficient for this sector's \(L^{t-1}\). Prefixes of a sector form a chain, and every increasing chain can be embedded in the prefixes of an unsaturated ordering. The largest \(t\) is \(q_U\). Sector contributions are nonnegative, so there is no cancellation.

## Examples and complexity

1. Orthogonal singleton blocks \(e_1,e_2,e_3\) and one observation, \(\beta_i=1/2\): every subset has \(D(S)=3/2\); starting from the support of \(y\) gives the longest admissible chain and logarithmic exponent \(3-|\operatorname{supp}y|\). Directly, the one-dimensional zero-observation factors have the integral \(\tfrac12\int_0^1 g^{-1/2}(\varepsilon+g)^{-1/2}\,dg=\tfrac12\log(1/\varepsilon)+O(1)\). A nonzero observation contributes a positive finite limiting factor, by the Gaussian exponential bound.
2. Singleton rows \(e_1,e_1+e_3,e_2,e_2+e_3\), \(\beta_i=1/16\), one observation: for \(y=e_3\), only the two same-bank two-row sets minimize; \(D_U=9/8\), giving power \(-3/8\). For \(y=e_1\) the first singleton minimizes; \(D_U=11/16\), giving power \(-13/16\). Both log exponents are zero. For \(e_3\) the two minimizers have a nonadmissible intersection and a strictly worse union. Hence the unconstrained minimizer lattice cannot be used directly.
3. Exact recovery of the power is NP-hard in binary input, even for one nonzero observation and full combined row rank. Use singleton blocks, \(h=1/2\), \(\beta_i=1/(4m)\), and a vector of ones as data. The floor of \(2D_U\) is the smallest admissible rank: the prior contribution is in \([0,1/4]\). Extract a basis to identify that smallest rank with the fewest rows spanning the data. Reduce exact cover by 3-sets on \(3q\) points via incidence rows, and add standard basis rows to guarantee full rank. Covering all coordinates with at most \(q\) rows requires \(q\) disjoint triples; conversely a cover sums to the data. This is the classical sparse-representation reduction mechanism, applied here to the asymptotic power.

## Sources and scope

The ordered rank-gap mechanism is adapted from [the fixed version of Rank-gap transfer, §4](https://github.com/Destopirow/open-math-notes/blob/b0bc8735bb8dbf9cb647bd498a84ab058f88f7ed/rank-gap-transfer/RANK-GAP-TRANSFER.md). The covariance model is standard in [Tipping, JMLR 1 (2001), Eq. (15)](https://www.jmlr.org/papers/volume1/tipping01a/tipping01a.pdf) and [Wipf and Rao, IEEE TSP 52 (2004), §III](https://www.microsoft.com/en-us/research/publication/sparse-bayesian-learning-basis-selection/). The displayed result integrates over independent proper Beta priors rather than optimizing the variances. See [Natarajan, SIAM J. Comput. 24 (1995)](https://doi.org/10.1137/S0097539792240406) for the sparse linear-system hardness mechanism. We do not settle the earlier variance optimization, assert novelty for sparse-representation hardness, or claim a result uniform over drifting data, general covariance laws, or nonproduct priors.
