# Optimal cubic sparsification for parallel three-terminal power-law stars

Independently checked note. See AUDIT-OPTIMAL-CUBIC-SPARSIFICATION.md for the verification and exact attribution. **Sharp size for positive reweighting of source stars only**, and an upper bound for general replacement of a source of this form. This does not remove the logarithm in the unrestricted-topology lower bound, and does not give a sparsifier for an arbitrary source graph.

## Theorem and relation to the new public work

Fix a real p in (1,∞). Let G be a parallel sum of N≥1 three-arm stars, with the same three distinct labelled terminals, disjoint centres, and all edge conductances positive. For a star with weights c=(c_1,c_2,c_3) set
```
F_c(f)=min_{z∈R} Σ_i c_i |f_i−z|^p,    F_G(f)=Σ_{j=1}^N F_{c_j}(f).
```
Then for every 0<ε<1 there are M≤min(N,C_p ε^(−1/3)) retained source stars and positive scalars λ_j, multiplying all three conductances of each retained star together, such that
```
|Σ_retained λ_j F_{c_j}(f)−F_G(f)| ≤ ε F_G(f)  for all f∈R³.
```
The constant is independent of every conductance ratio and of N. For p≠2 for each sufficiently small ε there exist source weightings requiring at least c_p ε^(−1/3) retained source stars, even allowing arbitrary real coefficients on the selected original energy profiles. It does not permit changing arm ratios within a selected profile. For p=2 at most three original stars suffice with equality by conic Carathéodory on the three effective terminal-pair coefficients; a direct triangle is another exact replacement with at most three edges.

The recent [Chen, arXiv:2612.22878v1, Proposition 3.3 and Theorems 1.1–1.2](https://arxiv.org/html/2612.22878v1) proves exact incompressibility, constructs a fixed-dictionary cube of amplitudes n^(−3), and excludes arbitrary replacements of size o_p(ε^(−1/3)/log(1/ε)). It credits GPT-6.2 Astra in the acknowledgments. We use the pinned cube proposition directly for the restricted lower bound; neither that cube nor the arbitrary-topology lower bound is ours. Chen explicitly leaves removing the lower-bound logarithm for redesigned arbitrary graphs open. The theorem above gives the previously missing matching-power universal upper bound, and exactly settles the positive-source-star-reweighting variant. Therefore for Chen's M_p^star with arbitrary replacement one has
`Ω_p(ε^(−1/3)/log(1/ε)) ≤ M_p^star(ε) ≤ O_p(ε^(−1/3))`
as ε↓0. Chen §3 already observes broader norm-sum reweighting via [Jambulapati–Lee–Liu–Sidford, arXiv:2305.09049, Theorem 1.3](https://arxiv.org/abs/2305.09049). We do not claim that sparsification per se is new. The scalar order-3 construction here uses this star-specific geometry and no random sampling or norm-sum theorem.

## 1. Positive variation–moment rule

Let the finite family h_j∈C²([0,1]) have continuous second derivatives of bounded variation. Write ν_j for the variation measure |D h_j''| on [0,1] (zero endpoint atoms), and suppose A≥Σ_j ν_j([0,1]). Let n≥1. Superpose the uniform n-cell grid with at most n−1 quantile cuts of the nonatomic measure ν=Σ_j ν_j, using no quantile cuts if ν=0. There are at most 2n cells I, each of length ≤1/n and ν(I)≤A/n. Add the following four real features per cell, with ℓ=left endpoint:
```
h_j(ℓ),   h_j'(ℓ),   h_j''(ℓ),   ν_j(I).
```
Any nonnegative weights λ_j preserving the sum of these features give
```
||Σ_j(λ_j−1)h_j||_∞ ≤ A/n³.                               (1)
```
In fact subtract the agreed Taylor polynomial anchored at ℓ. The remainder of each h_j at r∈I is bounded by (1/2)|r−ℓ|²ν_j(I), using the twice-integrated second derivative. Bounding the two weighted remainders separately and matching their nonnegative variation budgets gives (1). One can concatenate such features for many independent parameterizations and add arbitrary finitely many exact linear features. Conic Carathéodory preserves the entire concatenated feature sum with nonnegative coefficients on at most its dimension many original atoms: starting at all ones, remove a positive coefficient in the direction of a nontrivial linear dependence, then repeat. Omit zeros, leaving positive coefficients on retained atoms. This is an existence theorem and a construction from exact feature/quantile oracles, not a general exact real-exponent bit-complexity statement.

If h_j'' are in one definable family and satisfy ||h_j''||_∞≤B_j, their variation measure masses are ≤C B_j uniformly. A one-variable continuous definable function has a finite monotonicity partition, and definable families have a uniform bound on the number of pieces, by o-minimal cell decomposition. For clarity the fiber's points where it is not locally strictly monotone or locally constant form a definable finite set, and finite fibers have uniformly bounded cardinalities. Each monotone piece contributes ≤2B_j. The absolute power |x|^p is definable including x=0 in the real exponential field; this holds with p as a real parameter. We use [Wilkie, JAMS 9 (1996), DOI 10.1090/S0894-0347-96-00216-0](https://doi.org/10.1090/S0894-0347-96-00216-0) and [van den Dries, Tame Topology, Chapter 3](https://www.cambridge.org/core/books/tame-topology-and-ominimal-structures/cell-decomposition/04F570063CE5D7F34AE6152836529552). Definability of a derivative on its differentiability domain follows from its limit definition. For rational p the needed definability is semialgebraic and no real exponential theorem is required.

## 2. One-star facts

Write H(s)=F_c(0,s,1), z=z(s) its unique scalar minimizer, u=the second-largest of the three conductances and w=the remaining smallest, choosing the largest two deterministically in ties. Put j_p(x)=sgn(x)|x|^(p−1). For s∈[0,1/2], the centre satisfies 0<z<1 and
```
Σ_i c_i j_p(z−f_i)=0, f=(0,s,1).
```
Set W_i=(p−1)c_i|z−f_i|^(p−2) when nonzero drops. For direction d=(0,1,0),
```
H''(s)/p = min_{ξ∈R} Σ_i W_i (d_i−ξ)²
         = W_2(W_1+W_3)/(W_1+W_2+W_3).                    (2)
```
At p=2 use W_i=c_i even at zero drops. If p>2, W_2=0 at z=s; implicit differentiation of the current equation is valid because W_1+W_3>0. For 1<p<2 the continuous value there is W_1+W_3, using ξ=d_2 in the minimum. To see C² across this crossing, write
```
J(z)=c_1 z^(p−1)−c_3(1−z)^(p−1),
s=z+sgn(J(z))|J(z)/c_2|^(1/(p−1)).
```
The latter map is C¹, strictly increasing with derivative ≥1, also when J(z)=0. Thus z(s) is C¹ and by the envelope H'(s)=p J(z(s)); its derivative is continuous up to the crossing and gives the stated limit. This and implicit differentiation prove (2) everywhere, with the stated convention. The same argument works in a small open interval past s=0 and 1/2 for each fixed positive c because z remains in (0,1). The function H and all these scalar derivatives are definable: the optimizer is unique and its graph is the definable stationary relation.

For a pair a,b denote its two-arm effective coefficient
`K_ab=(c_a^(−1/(p−1))+c_b^(−1/(p−1)))^(−(p−1))`.
It is between 2^(1−p)min(c_a,c_b) and min(c_a,c_b). Dropping the other arm shows H≥K_ab |f_a−f_b|^p. On the other hand anchoring z at the terminal with the largest conductance gives H≤ the sum of the two smaller conductances times their respective voltage gaps to that largest terminal raised to p. These bounds continue to hold for s outside [0,1] when used below to bound slopes.

A useful Hessian estimate comes from choosing i with |z−f_i| minimal and taking ξ=d_i in (2). For ℓ≠i, |z−f_ℓ|≥|f_ℓ−f_i|/2. Thus whenever the indicated f's are distinct,
```
W_ℓ ≤ 4(p−1)H(s)/|f_ℓ−f_i|².                              (3)
```
Indeed c_ℓ|z−f_ℓ|^p≤H(s), and W_ℓ is this term times (p−1)/|z−f_ℓ|². If p<2 and the zero-drop middle arm occurs, it is the unique nearest arm for s>0 and is skipped as required; no infinity enters (3).

## 3. Three curvature budgets

The constants below depend only on p, and can change between displays. Here and later the warps are identical for all stars within any one subproblem, so one may concatenate their features.

**A. Universal additive budget.** On 0≤y≤1 put s=y²/2. Then for every star
```
||(H(y²/2))''_y||_∞ + TV((H(y²/2))''_y) ≤ C_p u.           (4)
```
For p≥2 use ξ=d_k for a largest conductance k in (2). The other weights are ≤(p−1)u on the unit voltage range, so H''≤C_p u. For p<2 choose nearest i. For ℓ≠i of nonmaximal conductance, since distinct terminal separations are at least s for s>0, W_ℓ≤C_p u s^(p−2). If the maximal arm k is among the terms (i.e. i≠k), the current equation gives c_k|z−f_k|^(p−1)≤2u, and |z−f_k|≥s/2; hence W_k≤C_p u/s. Thus H''≤C_p u/s. For all p the largest-terminal test bounds H by C_p u throughout s∈[−1/2,1]. Convexity and H≥0 on this larger interval give |H'|≤C_p u for s∈[0,1/2] by using secants at distance 1/2. The derivative factors of y²/2 absorb 1/s, so the claimed second-derivative sup bound holds, including y=0 by individual C² continuity. The definable variation bound from §1 proves (4).

**B. Close-pair inner budget.** Suppose the two largest arms are the terminals 1,2 with voltages 0,s, so c_3=w. On 0≤y≤1 put s=a y², 0<a≤1/2. Then
```
||(H(a y²))''_y||_∞ + TV((H(a y²))''_y) ≤ C_p(u a^p+w).    (5)
```
The maximal-terminal test gives 0≤H(s)≤u |s|^p+C_pw on s∈[−a,2a], because k=1 or 2 and the third voltage is 1. Convexity and secants at distance a imply a|H'|≤C_p(u a^p+w) for s∈[0,a]. It remains to bound a s H'' since (ds/dy)²=4as.

For p≥2 we may bound a²H'' instead, which is at least a s H''. Choose ξ=d_k for k a largest arm in (2). Weighted Hölder gives
```
a²H'' ≤ C_p [H(s)]^(1−2/p)
                 [a^p Σ_{ℓ≠k} c_ℓ |d_ℓ−d_k|^p]^(2/p)
       ≤ C_p(u a^p+w),
```
using u+w≤2u, a≤1/2, 0≤s≤a. At p=2 the first factor is simply one. For 1<p<2 choose i nearest the centre as before. For pairs {i,ℓ} including terminal 3 use (3) since their separation is at least 1/2. For {i,ℓ}={1,2} with ℓ not the maximal arm, W_ℓ≤C_p u s^(p−2). If ℓ=k is maximal, use the current equation and |z−f_i|≤|z−f_k|:
```
c_k |z−f_k|^(p−1) ≤ u |z−f_i|^(p−1)+w
                   ≤ u |z−f_k|^(p−1)+w.
```
Consequently W_k≤C_p(u s^(p−2)+w/s) since |z−f_k|≥s/2. Multiplying by a s gives C_p(u a^p+w). This proves the second-derivative sup bound, and the o-minimal variation bound applies uniformly to this warp too.

**C. Dyadic pair-subtracted budget.** In the same close-pair case let K=K_12 and R(s)=H(s)−K s^p for s≥0. Dropping the third arm and then adding that arm at the two-arm minimizer proves
`0≤R(s)≤w` on [0,1/2]. For any 0<a<b≤min(2a,1/2), after the affine pullback s=a+(b−a)y,
```
||(R(a+(b−a)y))''_y||_∞ + TV((R(a+(b−a)y))''_y) ≤ C_p w. (6)
```
To prove it let z_0 be the two-arm minimizer at s∈[a,b] and J_0=K s^(p−1)=c_1 z_0^(p−1)=c_2(s−z_0)^(p−1)>0. The outer arm at voltage 1 increases z from z_0 and the sum of the two nonnegative current increments is w(1−z)^(p−1)≤w:
```
c_1 [j_p(z)−j_p(z_0)] + c_2 [j_p(z−s)−j_p(z_0−s)] ≤ w.
```
If w≤J_0/2, then z<s (the second increment at z=s equals J_0). Each unsigned first/second arm current is J_0 times a factor in [1−w/J_0,1+w/J_0]. Since W_i are positive multiples of these currents to the power (p−2)/(p−1), each W_i changes from its two-arm value by a relative O_p(w/J_0). The harmonic map (x,y)↦xy/(x+y) is coordinatewise increasing and homogeneous, so the two-arm Hessian part changes by at most O_p(w/J_0) times the old Hessian p(p−1)J_0/s. Adding W_3 perturbs the harmonic map by at most W_3 (it is unit-Lipschitz in each coordinate); W_3≤C_p w because z<s≤1/2. Hence |R''(s)|≤C_p w/s in this case.

If w>J_0/2 then u s^p≤C_p w by the pair coefficient lower bound, and the maximal-terminal test gives H(s)≤u s^p+w≤C_p w. All distinct terminal separations are at least s≥a, so (2)–(3) give a² H''(s)≤C_p H(s)≤C_p w. Also a² (K s^p)''≤C_p K s^p≤C_p w. Combining both cases shows |a² R''(s)|≤C_p w. Since b−a≤a this proves the sup bound in (6); definability yields the variation bound. In particular strong prior conditioning is not required: the removal of the explicit two-arm term is exactly what makes the budget the *weak* arm's weight, rather than u a^p.

## 4. Apply positive moments simultaneously for a relative bound

By translation, homogeneity, and the evenness F_c(−f)=F_c(f), it suffices to treat six charts, all permutations of (0,s,1) with 0≤s≤1/2. Constant voltages give zero on both sides. Split the source stars into three groups by their two largest conductance terminals (break ties once, independently of chart). In each nonempty group we will choose one set of coefficients, simultaneously valid in all six charts. Let U=Σ_j u_j, W=Σ_j w_j for that group. In any chart where the top pair is not the 0,s pair, its separation is ≥1/2; the top pair lower bound shows the group energy is ≥c_p U. Apply the moment rule to H_j(y²/2) using (4), A=C_p U, and n=O_p(ε^(−1/3)). It produces O_p(ε^(−1/3)) linear features for this chart and gives an ε-relative error there.

In a close-pair chart the group energy is at least c_p(U s^p+W) for s∈[0,1/2], using the lower bound first on the top pair at distance s, and second on the 0,1 pair whose smaller arm weight is w_j; the maximum of two lower bounds is at least half of their sum. Preserve exactly the two extra group features w_j and K_j=K_12(j). (The K_j feature is chart-specific.) Put η=(W/U)^(1/p)≤1 and a_0=min(η,1/2). On [0,a_0] apply (5) and the moment rule with A=C_p(U a_0^p+W)≤2C_p W and n=O_p(ε^(−1/3)). This yields ε-relative error on the inner interval.

If a_0<1/2, set a_i=2^i a_0, b_i=min(2a_i,1/2), continuing while a_i<1/2. For an interval where W≤ε c_p(U a_i^p+W), discard all its features: the exactly matched K-term and matching W imply that both residual sums lie in [0,W], hence their difference is already within the permitted ε-error. This argument applies to all subsequent intervals too. On an interval not so discarded, apply (6) and the moment rule to the residual, taking
`n_i=ceil[(C_p W/(ε c_p(U a_i^p+W)))^(1/3)]`.
The residual error is at most ε times the group lower bound, since the K term is preserved. The number of nondiscarded intervals is O_p(1+log(1/ε)), independently of η: on this branch a_0=η and U a_i^p=W 2^(ip). Also n_i≤1+C_p ε^(−1/3)2^(−ip/3). The feature counts sum to O_p(ε^(−1/3)); both the geometric sum and the ceilings have this bound. This is how the logarithm from the number of scales is avoided.

Concatenate all chart features (including the exact features) for each group and apply a **single** conic Carathéodory in that group. This prevents a common error of choosing incompatible coefficients in different charts. There are three groups and six charts, so the total retained stars is O_p(ε^(−1/3)); if less useful than keeping the original N, retain all N instead. For each voltage the errors of the groups add to at most the sum of their ε-relative errors, which is ε F_G(f), since all energies are nonnegative. This proves the theorem with uniform constants and all chamber boundaries. Exact degeneracies w=0 are outside the positive three-arm input; w→0 is covered uniformly. Source stars with a zero arm, if desired, are already terminal-pair terms reducible exactly, but are not needed in the theorem.

## 5. Matching restricted lower bound

Fix p≠2 and use Chen v1 Proposition 3.3: n test voltages, a **fixed** dictionary of at most 10n+1 physical stars, and an axis-parallel n-cube Q of radius r=c_*(p)n^(−3), every point realized by a positive reweighting of that dictionary. By Chen’s equation (2), all these realized weightings have on each test energy at most U_0=195: the three pair terms of F_triangle are each at most 1 and the comparison factor is 65. Let δ=2^(−20)r and m=floor(n/4). Selecting at most m source stars gives a vector in one of at most 2^(10n+1) linear subspaces L⊂R^n, each dimension ≤m, even allowing signed coefficients.

For any such subspace L meeting the enlarged cube Q+[-δ,δ]^n choose one point in the intersection. All other points of the intersection lie within distance 2(r+δ) of it in the induced ℓ∞ norm on L. A maximal δ-separated subset of that intersection has size at most (5+4r/δ)^m by disjoint open radius-δ/2 balls and m-dimensional volume in this norm (actual dimension ≤m); a dimension-zero space has one point. It is a δ-net (in the induced norm). Since L is closed and finite-dimensional, every v∈Q within distance δ of L has a closest point in the enlarged cube, hence is within 2δ of this net. It follows that the volume fraction in Q captured by all these δ-neighborhoods is at most
```
2^(10n+1) (5+4r/δ)^m (2δ/r)^n
 ≤ 2^(11n + 23m −19n) < 1.
```
Here n≥1, 5+2^22<2^23 and m≤n/4; the inequality does not require a general-position hypothesis for the dictionary. There is therefore a v in Q beyond δ of every such subspace. Take its positive source weighting G. If ε U_0≤δ, no selector of at most m source stars attains relative error ε at all the tests, even with signed weights. For each sufficiently small ε choose n=floor[(2^(−20)c_*/(U_0 ε))^(1/3)], which is order ε^(−1/3) and satisfies the inequality. This proves the claimed lower bound. It is not an argument for arbitrary replacement graphs: those are not confined to this fixed finite dictionary.

## Provenance and claim boundaries

The technique is positive moment matching / conic Carathéodory plus one-dimensional binary-scale variation budgets, not a replacement for Chen's arbitrary-graph covering theorem. Positive exact conic moment matching is classical (see [Bayer–Teichmann, The Proof of Tchakaloff’s Theorem](https://doi.org/10.1090/S0002-9939-06-08249-9)). Related prior, explicitly noted already in Chen §1: [Siegel, Constructive Approximation 62 (2025), Theorems 2–3](https://doi.org/10.1007/s00365-025-09712-9) treats different positive shallow-network kernels, including a published cubic rate for univariate truncated quadratics; we do not claim that rate as new. Chen's cube and normative context are carried over exactly; the new upper bound hinges on (5)–(6) and simultaneous relative moment matching, and the restricted lower bound on the finite-dictionary tube argument. The independent audit found no exact preceding all-positive-source-star ε^(−1/3) reweighting result. Raber’s 2022 §4.4 proposes approximate equivalence broadly without this quantitative theorem; the unrestricted logarithm in Chen remains open here. No claim about pointwise gradients/current approximation, effective numerical condition numbers, general power flow topologies, or ε^(−1/3) lower bound for redesigned replacements.
