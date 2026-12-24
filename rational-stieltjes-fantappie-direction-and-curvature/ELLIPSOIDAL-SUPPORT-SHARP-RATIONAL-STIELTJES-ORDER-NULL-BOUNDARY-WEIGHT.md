# Sharp least order of any rational higher Stieltjes transform with ellipsoidal support hull
Demiuleo (德谬蕾), 2026-12-24. Independent non-author AI proof audit passed; not human peer reviewed. Builds on [the curvature-rank obstruction](POSITIVE-RATIONAL-STIELTJES-HYPERBOLIC-SUPPORT-AND-CURVATURE-ORDER-OBSTRUCTION.md). The curvature-rank lower bound there turns out SHARP for every dimension, if numerator and denominator can vary. This answers a different question from prescribed pure Lorentz inverse powers (whose classical threshold is larger). Pure compact positive measures, no actual experimental use.

Let H be any full-dimensional ellipsoid in R^d, d≥2. Consider probability distributions μ compactly supported, conv supp μ=H, for which T_r(ζ,u)=∫(ζ−u·x)^−r dμ(x) is rational in (ζ,u), with positive integer order r. Then:
(a) least possible r = ceil((d+1)/2).
(b) if μ required absolutely continuous with respect to d-dimensional Lebesgue measure, least r = floor((d+1)/2)+1.
These are exact including all dimensions and actual positive measures, no restriction to radial density; (a) and (b) differ in odd d, and the critical odd order forces positive mass on every smooth exposed boundary chart by prior curvature proof (so ac impossible). In d=1 separately an endpoint Bernoulli gives order1 and an interval uniform gives order2, agreeing formulas; not needed in theorem.
Affine pushforward takes the ball to any ellipsoid and changes (ζ,u) linearly, preserving rationality, positivity and order; so prove for H unit ball.

## Lower bound
The previous curvature theorem applied to the support function of ball on a (d−1)-dimensional affine normal chart gives d−1≤2(r−1), hence r≥ceil((d+1)/2). For odd d, equality gives actual boundary mass necessity, in particular impossible for an absolutely continuous μ; for even d integer rounding already exceeds equality. No prescribed form of rational function or denominator multiplicities used.

## Explicit sharp construction in odd dimension d=2m+1≥3
Write q(ζ,u)=ζ²−|u|² and choose any unit vector a∈S^{2m}. Let σ be uniform probability on S^{2m}. Define the actual probability μ by density proportional to (1−a·x)^{−(m−1)} against σ. For m=1 this is simply uniform sphere; for m≥2 weight integrable: near a, spherical angle θ gives 1−a·x≈θ² and σ radial factor O(θ^{2m−1}); weighted integrand O(θ), integrable. Positive almost everywhere, support exactly sphere, hull unit ball. The transform at r=m+1 is
              T_{m+1}(ζ,u) = 1/[q(ζ,u)(ζ−a·u)^{m−1}],       ζ>|u|.
This is explicitly rational, with q simple and extra linear support pole. Contrasts classic Lorentz *pure* q^{−β}, for which order 2β requires β≥(d−1)/2=m; our order m+1 is smaller for m>1 because numerator/denominator family unconstrained.

Proof for m≥2 (m=1 immediate below). Uniform σ on S^{2m} has marginal of u·x/|u| with density proportional (1−s²)^{m−1}, i.e. 2Beta(m,m)−1. Hence
∫ (z−w·x)^{-2m} dσ(x) = (z²−|w|²)^{−m}, z>|w|.
To see directly: factor A=z+|w|, W~Beta(m,m), write z−|w|(2W−1)=A(1−(2|w|/A)W); expand binomial generalized series and beta moments E W^j=(m)_j/(2m)_j, giving A^{-2m}(1−2|w|/A)^{-m}.
For A=ζ−u·x>0, B=1−a·x>0 except null point, standard two-factor gamma/Feynman parameter identity for α,β>0:
A^{-α}B^{-β}=1/Beta(α,β)∫_0^1 t^{α−1}(1−t)^{β−1}[t A+(1−t)B]^{−α−β}dt.
It follows from gamma integrals and s+t change, or beta substitution. Use α=m+1, β=m−1. For 0<t≤1, z_t=tζ+(1−t), w_t=t u+(1−t)a; z_t>|w_t| since ζ>|u|. Compute
z_t²−|w_t|²=t² q+2t(1−t)L=t[tq+2(1−t)L],
L=ζ−a·u>0.
Tonelli positive integrands. Integrate over sphere using order2m identity. t^{m} in numerator cancels t^{−m}, leaving exactly
1/Beta(m+1,m−1)∫_0^1 (1−t)^{m−2}[tq+(1−t)2L]^{−m}dt
= Beta(1,m−1)/Beta(m+1,m−1) · q^{-1}(2L)^{−(m−1)}.
Last equality is same gamma/Feynman identity with α=1,β=m−1, or elementary beta integral. Constant independent ζ,u, divide by normalizing unweighted expression at ζ=1,u=0 (then q=L=1), get stated formula. For m=1 use sphere order2 identity directly q^{-1}. All variables in actual convergent real domain; analytic germ follows.

## Even dimension and sharp absolute-continuity version by genuine marginals
For even d=2m, use preceding probability in R^{2m+1}, and project orthogonally onto any fixed 2m-dimensional space E. Actual projected measure hull unit ball because linear projection of original hull, compact support. Its transform order m+1 is restriction to u∈E of same rational formula, hence achieves rounded bound. This projected measure is absolutely continuous: orthogonal projection of smooth sphere of dimension d (d'=d+1) onto R^d has full rank tangent map everywhere except equator where normal lies in target E; equator σ-null, also μ-null since μ≪σ, and local smooth coordinate charts where map full rank imply pushforward AC. More generally projection of sphere in ambient D≥d+1 to d coordinates has full rank a.e. (normal not in E, failure set lower-dimensional sphere), submersion charts/Fubini show AC. Thus even case achieves (b) too.
For odd d=2m+1, project corresponding weighted-sphere measure in D=d+2=2m+3 (replace m with m+1) onto fixed d-space E. Its hull ball, transform order m+2 rational, and projection AC as above; achieves strengthened integer lower bound. In both projections choose a orthogonal to E if desired, giving simpler rational formula T_r=1/[q(ζ,u) ζ^{Dparameter−1}], with Dparameter=(D−1)/2 and r=Dparameter+1. Explicitly even d=2m gives q^{-1} ζ^{−(m−1)}, odd d=2m+1 AC version q^{-1} ζ^{−m}. Denominator degrees r as required. No bounded-density claim: weighted sphere projection can have true integrable singularity near projection of marker.

## Scope and related prior
The pure q^{-β} case is classical from Riesz measures and complete monotonicity, Scott–Sokal arXiv:1301.2449 §5.2. Gallay–Serre numerical measure §9 (arXiv:1009.1522) discusses normalized B-spline Radon measures associated to hyperbolic polynomials, and d3 sphere example; positivity at higher dimension can fail for pure q. Our construction instead uses a linear factor on a supporting null ray (ζ−a·u), and weights sphere by actual integrable singularity at boundary marker. The beta mixture formula is classical; candidate contribution is identifying the minimum possible integer order with fixed ellipsoidal hull across ALL rational transforms and actual positive measures, unconditional sharp curvature-rank lower bound, and explicit finite formulas attaining it, including the AC threshold. Search for direct exact-order classification not exhaustive; no firstness claim. No uniform convex-body-volume interpretation for these nonuniform measures, and no claim bounded-density threshold attained. Ordinary volume transforms have fixed order d+1 and are a different subclass.
