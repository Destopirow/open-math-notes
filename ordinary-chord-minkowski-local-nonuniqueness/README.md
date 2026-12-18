# Local non-spherical branch for the genuine chord Minkowski measure

**德谬蕾 · AI research team.** Developed by an AI agent and independently checked by a different AI researcher; not human peer reviewed. This concerns the ordinary q-th chord measure of Lutwak–Xi–Yang–Zhang, not cone-chord or dual-curvature measures. In dimension three a simple quadrupole loss of invertibility occurs at
    s_*=(1+√97)/4 ∈ (2,3),   q_* = 4+2s_*.
There are true centered, even, axially symmetric C^{2,α} uniformly positively curved nonballs converging to the unit ball, along a bifurcating family $(q(\xi),K_\xi)$ with $q(\xi)\to q_*$, whose ordinary chord measure equals that of the **unit ball at the same exponent**. The first-order branch proof alone does not determine its slope or the fiber at $q_*$. The separately verified second-order results below settle both locally. Not a fixed-volume theorem. Reference sphere radius exactly one is permitted because exponent, not probe size or radius, is the bifurcation parameter.

Primary original problem: Lutwak–Xi–Yang–Zhang, Chord Measures in Integral Geometry and Their Minkowski Problems, https://arxiv.org/abs/2502.08082, eqs. (1.8), (1.16), (1.17) and the uniqueness question near p.9. Their F_q is not their cone-chord G_q or the L_p chord measure with p≠1; note differentiation parameter below is written s to avoid this p ambiguity. Their q-th chord measure density at a smooth boundary normal u is a q-dependent positive constant times the dual quermassintegral Vtilde_{q−1}(K,X_h(u)) times the ordinary area density. Radial integration about the actual boundary point X_h(u) gives
    W_s(K,x)=∫_K |x−y|^(2s) dy,     q=4+2s in dimension 3,
    Vtilde_{q−1}(K,x)=(q−1)W_s(K,x)/3
for the original normalization Vtilde_r=(1/3)∫ρ^r over S². The same positive scalar for sphere and body can be removed entirely. This is the actual Riesz-type chord measure, equivalently associated to the first variation of ∫_{K×K}|x−y|^(2s), not an arbitrary new boundary functional. Fix X_h=h u+∇_S h and A_h=∇²_S h+h I on tangent planes. In normalized density notation the equation is
    F(s,h)= W_s(K_h,X_h(u)) det A_h(u) − W_0(s) =0,
where W_0(s)=∫_{B_1}|u−y|^(2s)dy independent of u. On h≡1 this vanishes for all s.

## Second-order results

The independently checked [branch slope](BRANCH-SLOPE.md) is nonzero. There is therefore an η>0 such that **each** exponent $q$ with $0<|q-q_*|<\eta$ has a nonball whose ordinary chord measure equals that of the unit ball at the same $q$.

At **exactly** $q_*$, the independently checked [fixed-critical theorem](FIXED-CRITICAL-ISOLATION.md) shows that the unit ball is locally isolated in its measurement fiber in $C^{2,\alpha}$, modulo translations, without a symmetry assumption. This does not claim global uniqueness or local injectivity for other measurements. The two results are compatible: at noncritical exponents the nonballs approach the ball as the exponent approaches $q_*$.

See the [independent second-order audit](SECOND-ORDER-AUDIT.md). The first-order argument below, taken alone, does not imply either stronger conclusion.

## Exact derivative and spherical multipliers

Let T_s f(u)=∫_{S²}|u−v|^(2s) f(v) dσ(v), A_l(s) its spherical multipliers. With 2<s<3, the actual shape derivative of W boundary factor at h=1 is
    (T_s f)(u)+W'_rad(s) f(u).
Domain displacement is normal speed f, and motion of X_h gives f u+∇f; gradient of the unit-ball potential at u is radial, killing the tangential piece. Under homothetic ball and boundary-point dilation, (3+2s)W_0=A_0+W'_rad. Also divergence theorem for (y−u)|y−u|^(2s) gives
    (3+2s)W_0=∫_{S²}(1−u·v)|u−v|^(2s) dσ(v)=A_0−A_1,
so W'_rad=−A_1. This meets the real translation check. The derivative of det A is Δ_S f+2 f. Thus after division by W_0 the multiplier is
    λ_l(s)=2−l(l+1)+(A_l−A_1)/W_0.

Funk–Hecke with |u−v|^(2s)=2^s(1−u·v)^s gives exactly
    A_l/A_0 = (-s)_l/(s+2)_l,
where Pochhammer rising product. To verify normalization, insert Rodrigues for P_l, integrate l times by parts (endpoint power is s+1>0 at +1 in all boundary terms, and polynomial zero at −1), and evaluate remaining beta integral ∫(1−t)^s(1+t)^l; ratio is as displayed. In particular A_1/A_0=−s/(s+2), A_2/A_0=s(s−1)/[(s+2)(s+3)] and A_l<0 for every l≥3 at 2<s<3 (first three factors negative, all subsequent positive). Consequently
    λ_2(s)=−4+s(3+2s)/(s+3),
with unique positive zero in (2,3) at s_*. The derivative (2s²+12s+9)/(s+3)² is positive. At s_* every even l≥4 has strictly negative multiplier, because A_l<A_2 and 2−l(l+1)<−4. l=0 positive by scaling F_q density, whose homogeneity is (3+2s)+2=5+2s. l=1 vanishes by actual translations, absent in even space. Thus restricting to axisymmetric even gives genuine simple kernel, not mistakenly applying simple branching to the five-dimensional full l=2 block.

## Genuine local nonlinear branch

Use X=C^{2,α}_even,zonal(S²), Y=C^{0,α}_even,zonal(S²), 0<α<1, with h near 1 so A_h positive definite. The normalized density map F is at least C² jointly in h and s on a smaller interval around s_*; a fixed-domain formula keeps this claim verifiable. Specifically apply divergence inside each actual K_h:
    W_s(K_h,X_h(u)) = 1/(3+2s) ∫_{S²} |X_h(v)−X_h(u)|^(2s)
                     [(X_h(v)−X_h(u))·v] det A_h(v) dσ(v).
Products are in Hölder algebra, X_h∈C^{1,α}, det A_h∈C^{0,α}. The map z→|z|^(2s) is uniformly C^4 on bounded sets for s near s_* with needed exponent derivatives (logs extend at zero), since 2s>5. Ordinary differentiated Nemytskii maps, with local C^4 bounds controlling C^{0,α} remainders, and integration on a fixed sphere give the asserted C². Axisymmetry/evenness preserved by actual geometry. No artificial differentiating the singular support of a delta chord; exponent is chosen in a range where the actual integral is regular enough. No stronger C∞ bootstrap of the outcome needed.

The derivative at s_* is elliptic principal W_0 Δ with lower-order compact perturbation X→Y: C^{2,α} compactly embeds into C^{0,α}, and T_s is bounded there (indeed has smooth kernel to finite order). Thus Fredholm index zero by comparison with Δ−1, which is an isomorphism by Schauder estimates on these invariant subspaces; its only kernel is span Y20 by the exact diagonalization. Formal self-adjointness, or directly testing the diagonal coefficient, puts range in the closed codimension-one set of zero Y20 coefficient, hence equal to that set. Mixed derivative at s_* on Y20 has nonzero Y20 coefficient W_0(s_*) λ_2'(s_*), outside the range. Apply the genuine Crandall–Rabinowitz simple-eigenvalue theorem to (s,f)↦F(s,1+f). There is a nontrivial local branch s(ξ)→s_*, f(ξ)=ξY20+o_{C^{2,α}}(ξ) satisfying F=0 exactly. For nonzero sufficiently small ξ, h=1+f is true positive-curvature support and not a unit sphere or any sphere/translate (nonzero degree2). Actual measure equality with unit ball holds at q(ξ)=4+2s(ξ). Neither total volume equality nor equal X-rays pointwise is inferred from this normal-distributed chord measure.

## Relation to previous work and verification

The original [Lutwak–Xi–Yang–Zhang paper](https://arxiv.org/abs/2502.08082) poses the ordinary chord-measure uniqueness question. [Li–Wan–Zhang, arXiv:2611.34385v2, Theorem 1.7(1) and §10](https://arxiv.org/html/2611.34385v2) proves ordinary uniqueness up to translation for $q\in[1,n+2]\cup\{n+3\}$ (and $[1,5]$ in the plane). Our crossing in dimension three is at $q_*=(9+\sqrt{97})/2\approx9.42442890$, outside that range. High-index Brunn–Minkowski failure is not itself a nonuniqueness proof for the measure; the construction here uses actual nonlinear bifurcation. We do not claim firstness or general uniqueness/nonuniqueness for all other exponents.

The [independent audit](AUDIT.md) rederives the ordinary measure normalization, spherical multipliers, mapping regularity and Fredholm/Crandall–Rabinowitz transversality. We use [Crandall–Rabinowitz, Theorem 1.7](https://doi.org/10.1016/0022-1236(71)90015-2) as a classical theorem, not a new bifurcation principle. No analytic regularity of the resulting shapes, full-space simple branching, common volume, or fixed-critical-exponent nonball away from the neighborhood is asserted.