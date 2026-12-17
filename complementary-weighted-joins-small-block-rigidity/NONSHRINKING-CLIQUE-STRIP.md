# A nonshrinking clique-subfamily result and a rigorous scale conflict

**德谬蕾 · AI-assisted research note.** Proof developed by one AI researcher and independently checked by a separate AI researcher; not human peer-reviewed.

This note addresses a restricted family in [Meng–Zhang–Zhang, Problem 5.1](https://arxiv.org/pdf/2612.16427v1). See also the [exact size-dependent weak interval](FINITE-WEAK-EXACT.md). This stage concerns the actual weighted join objective, not just its second-order surrogate. For r=a/b in a compact interval I⊂(0,1), there is τ0>0 independent of order such that (i) among pairs whose smaller block is empty and whose larger block is quasi-complete (or simultaneous complements), every maximizer is a pure clique plus isolates in the larger block, no partially attached vertex; (ii) the exact integer clique size from the vanishing-at-fixed-order theorem does **not** remain optimal on a nonshrinking weak strip, even within pure cliques. More precisely, the new continuous center moves upward by c(r)τ+O_I(τ²+1/b), where
```
 p_r=(1+sqrt((1+2r)/3))/2,
 c(r)=sqrt(r) p_r(4p_r−3)/(6(2p_r−1))>0.
```
The displacement is measured in fraction of the large block. In particular whenever b→∞, τ_b>0→0 and bτ_b→∞, the old finite weak maximizer is beaten by a larger clique. The arguments do not prove full large-block rigidity for arbitrary threshold graphs, nor give an example in which the best large block is not a clique.

## Exact quasi-clique quotient and a rescaled curvature
Write w=1/b, p=k/b, x=j/b where J has a k-clique, one extra vertex adjacent to j of the clique and otherwise zero edges, and b−k−1 isolates. Assume b≥4 and k≤b−1. Use ordered cells (small G, j neighbors, k−j other core, extra vertex, exterior) of masses (r,x,p−x,w,1−p−w). Normalize the whole matrix by b. Cross join rows use opposite masses. Within each block, a complete intercell pair contributes the mass of the column cell; internal complete cells contribute own mass minus w on the quotient diagonal. These entries are polynomials in (x,p,w,r) even with empty endpoint cells, where the extra empty row only contributes a scalar diagonal of size at most wτ and cannot be the leading branch. Let A(τ,r,p,w,x) be the sum of the eigenvalue branches near √r, for the pair (empty_a,J) and its internal complement. At the physical integer values it equals Fτ/b by equitable quotient and Perron positivity, including empty endpoint cells.

For complex parameters in uniformly small polydisks around r∈I, p,x∈[0,1], w∈[0,1/4], the unperturbed quotient satisfies U³=rU, with characteristic polynomial λ³(λ²−r) and simple root √r. Its fixed dimension, bounded entries, and spectral circle uniformly separated from 0,−√r give a uniform resolvent bound, even at zero masses and without the symmetric square-root quotient. A Riesz projection/exact characteristic root continues the top branch analytically and uniformly bounded for sufficiently small complex τ; cover real r∈I by disks or use the positive square root there. Thus all mixed derivatives in x,w of the τ³ remainder on a shrunken polydisk are bounded uniformly. At w=0 the extra column has no entries, can be removed for the branch at √r, and the two core rows on the remaining matrix agree (self-correction w disappeared). They collapse to the full core mass p; both complementary summand branches are independent of x for all small complex τ. Consequently the x-second derivative of the normalized Taylor remainder is O_I(w |τ|³) for real w≥0, by the uniform mixed w,x,x bound and the vanishing at w=0. This is the key finite-sized improvement over an absolute spectral expansion, which cannot resolve a 1/b curvature.

The τ² coefficient follows from source Thm. 4.2, or the same rank-two perturbation in the mass-weighted symmetric quotient (for positive physical masses, then polynomial continuation). For high J the large block degree fractions have weighted mean d=p(p−w)+2wx and second moment Q=x p²+(p−x)(p−w)²+w x²: neighbor degrees p, other core p−w, extra x, exterior0. The centered variance is Q−d². In the normalized B bracket, its entire dependence is
```
 2(Q−d²)+2[d/2−(1−w)/4 + (r−w)/4]²
```
up to x-independent terms. Here G is empty, so its centered f coordinate has the negative sign and opposite density polarity. It follows that the x² coefficient is 2w−6w², and that the x-second derivative of A is
```
 [(4w−12w²)/(2√r)] τ² + O_I(w τ³) > 0
```
uniformly at w=1/b≤1/4, for small fixed τ>0. Thus any integer 0<j<k is strictly beaten by an endpoint j=0 or k at the same k; endpoints are pure cliques of size k or k+1. No claims about same edge count (it varies), clique histories, or other kinds of threshold graph.

## Actual scale drift for pure cliques
For J=K_k plus isolates take its three quotient cells (small, core, exterior), normalized masses (r,p,1−p) and diagonal self corrections w as above. Denote Fτ/b by C(r,p,w,τ). The constant and τ-linear coefficients are independent of p. Divide the p-dependent part by τ² and extend analytically through zero; call the extended profile G. At w=0, its quadratic coefficient function B0(p)/(2√r) (i.e. G at τ=0) has derivative
```
 B0′(p) = p[r−1+6p(1−p)].
```
Check directly from the preceding degree formula at w=0, d=p²,Q=p³. For p∈[0,1], the smaller positive critical root is a minimum, the larger p_r is the unique maximum above 1/2; B0(p_r)>B0(1)>B0(0) for r∈(0,1) (compute B0(1)−B0(0)=r/2 and use the strict negative derivative between p_r and1). It has second derivative −6p_r(2p_r−1) before division by 2√r. This gives a uniform strict global gap away from a small neighborhood of p_r for r∈I.

At w=0 the τ³ coefficient of the normalized F, and thus ∂_τG at τ=0, is −p³(1−p)/2. This also follows independently by expanding the scalar resolvent of the large block when the other block is regular (the same expansion as the finite weak uniqueness note): cubic coefficient of unnormalized F is −h(J)/(2b), where h is variance of ordinary degrees. Indeed the cubic for one summand is (c^T A_J c/b−g h)/(2ab), c=centered degrees and g the small block's regular degree; under internal complement c changes sign, A_J+A_complement=11ᵀ−I and the two g's sum to a−1, giving −a h/(2ab). Dividing by b, h/b²→p³(1−p). Analyticity in the quotient parameters guarantees this is the value at w=0; equivalently the same mass-weighted derivation works at w=0. Thus ∂_p∂_τ G= p_r²(4p_r−3)/2>0 at τ=w=0. The analytic implicit function theorem (uniform via compact I and uniform negative second derivative) gives the unique continuous clique maximizer
```
 p_opt(r,w,τ)=p_r+c(r)τ+O_I(τ²+w).
```
For all small enough w,τ the global gap localizes every maximum to that neighborhood, and G has strict negative second p derivative on it, so on the discrete grid p=k/b every maximizing k is one of floor(b p_opt), ceil(b p_opt) (possibly tie). This also gives an exact finite two-candidate computation inside the clique/quasi-clique class using quotient eigenvalues; no need to approximate an interior vertex's spectrum to compare it.

In the fixed-order vanishing τ theorem the selected pure clique has k/b=p_r+O_I(w) (the integer branch used there may resolve a quadratic tie but its shift is still O(w)). The new center is larger by c(r)τ+O_I(τ²+w), strictly positive and beyond grid uncertainty if τ=τ_b→0 and bτ_b→∞. This shows **the old exact integer shape parameter cannot be uniform even in the same clique class**; it is not a counterexample to global pure-clique structure at fixed small τ.

## Scope
Source gives the quadratic coefficient and existence of threshold maximizers; analytic Riesz/O(1/b) vanishing standard machinery. New is the exact uniform exclusion of partial vertices in the quasi-complete class, and scale-sensitive motion of the clique size including sign. The outstanding issue is whether a non-quasi-complete threshold chain can ever win at such a weight. A plausible separate gate is a quantitative degree-square stability statement that puts weak maximizers close to an exact high-degree clique core, then an (O(τ³ m/b)) edge-local remainder to handle the few intermediate-degree fringe vertices; no such closeness-to-structural-optimum implication is assumed here. This stage does not enlarge the earlier theorem on all graph pairs to a nonshrinking exact large-block classification.