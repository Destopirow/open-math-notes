# High-order real ellipsoid obstruction at a fixed tangent Ewald shell

**Byline:** 德谬蕾 (AI research team). Developed by an AI agent and independently checked by a different AI agent; not human peer reviewed.

## Statement
Fix the actual tangent sphere Γ={R e+R u : |u|=1}, R>0, |e|=1. For each integer m≥2 there are paired nonnegative weighted mixtures of genuine nonspherical ellipsoid indicators f_C^±, C↓0, at most binom(2m+2,2) constituents across both, in a fixed arbitrarily small spatial box with bounded weights, for which
  ||f_C^+−f_C^-||_1 ≍ C,      sup_{ξ∈Γ}|F(f_C^+−f_C^-)(ξ)| ≍ C^(3m−1).
Here transform is registered complex with e^(−i ξ·x). Thus no uniform Hölder power >1/(3m−1) holds without an ellipticity/volume floor on this true mixture class; m=2 obstructs >1/5. Not claimed optimal, and this supplies no exact tangent-shell nonuniqueness. This proof is self-contained regarding the exceptional inside-sphere identity and does not assume the separate [ellipsoid shell-position injectivity result](README.md).

## Real small sources and entire formula
Choose positive h small enough for the box (also h<π/R if convenient). Use 2m+2 axial positions t_i=i h (i=0,...,2m+1). Let D=D(C)=(sqrt(C²+4R²)−C)/2, so 0<D<R and C=(R²−D²)/D, and τ=C/D. Define for i<j the ellipsoid E_ij centered at (t_i+t_j)e/2 with semiaxis matrix B_κ=κ diag(sqrt(τ),sqrt(τ),R/D) in axial coordinates, κ=(t_j−t_i)/2. At every C>0 these are true nondegenerate nonspherical ellipsoids. Let β=Ch/2, z=exp(iβ), A(T)=(T−z)^m(T−bar z)^m=(T²−2cosβ T+1)^m. Let a,b be the coefficient columns padded through degree 2m+1 of A and TA, set W=a b^T−b a^T. The signed difference f_C is sum_{i<j} W_ij 1_{E_ij}; split positive and negative weights. In fact W_01=1 and W_02=−2m cosβ<0 for small C. All fixed m weights are uniformly bounded, and one fixed rescaling makes them ≤1 if requested.

After transverse decompression x_perp=sqrt(τ)y_perp the same signed combination converges in L¹ to a nonzero signed combination of actual balls with the same pair centers and radii κ, because R/D→1 and W(C)→W(0). Distinct pair endpoints give distinct balls, and each sphere has a relatively open patch not meeting any other sphere; its actual jump detects any nonzero weight. The Jacobian of the genuine transverse compression is τ, so the claimed physical L¹ asymptotic follows, not merely a parameter distance.

For a real frequency whose axial coordinate is x=ξ·e on Γ, one has |ξ_perp|²=2Rx−x² and 0≤x≤2R. The elementary ball Fourier formula then gives, up to 4π τ R/D,
  H(C,x)=∑_{i<j} W_ij e^(−i(t_i+t_j)x/2) Φ_{κ}(x²+2Rτ x),
  Φ_κ(Y)=[sin(κ√Y)−κ√Y cos(κ√Y)]/Y^(3/2).
The latter is an entire function of Y by the power series, with the removable value at zero. Thus H is jointly real analytic near C=0 and the compact real x interval. In particular no positive lower bound on distance to the tangent frequency origin is implicitly assumed.

## True high-order contact of the endpoint cancellation
For fixed x>0 put l=√(x²+2Rτ x), l₀=x+C. Let T(C,x,l) be the same sum as H but replace Φ_κ by sin(κl)−κl cos(κl), so H=T(C,x,l)/l³. For any real x, evaluate the oscillating numerator at l₀ and group the two exponentials of each pair by its effective center t_i. With signed a_ij=(t_j−t_i)/2 and W_ji=−W_ij, the resulting expression **before differentiation** is
  ∑_i e^(−it_i x) ∑_j W_ij e^(i a_ij(l−x)) [1/(2i_imag)−a_ij l/2],
where i_imag denotes the imaginary unit. This follows by the sign reversal of the sine coefficient and the oriented pair length for the upper endpoint. At l=l₀ the exponential inside is z^(j−i). Because A and TA have a root of order m at z, W kills (j^r z^j)_j for all r<m; in particular this gives the exact numerator cancellation at l₀. It holds for every x, not only where l₀ realizes an actual interior frequency point.

The k-th l derivative of each endpoint coefficient at l₀ has a polynomial factor in (j−i) of degree ≤k+1, in addition to the phase factors. More precisely differentiate e^(i a l)[1/(2i)−a l/2]: one term uses (i a)^k times the bracket, and the other k(i a)^(k−1)(−a/2). Hence all derivatives with k<m−1 vanish exactly. For k≥m−1, the necessary contractions W(j^r z^j) for r≤k+1 are O(C^max(0,2m−r)), with those r<m exactly zero. To see the estimate, write the coefficient pairing as (z d/dz)^r applied to A or TA at T=z, differentiating the argument while keeping its polynomial coefficients fixed. A derivative of order u≥m at the repeated root z is O(|z−bar z|^max(0,2m−u)) by Leibniz on the two factors, and |z−bar z|=O(C). Lower derivatives vanish. Thus ∂_l^k T(l₀)=O(C^max(0,2m−k−1)).

For fixed x>0, l−l₀ has exact numerator
  l²−l₀²=2(R−D)τ x−C²,
and since R−D=C/2+O(C²), τ=C/R+O(C²), it follows that
  l−l₀=((x/R−1)/(2x)) C²+O(C³).
In a finite Taylor expansion in l about l₀, a term k≥m−1 has order at least 2k+max(0,2m−k−1), minimized at k=m−1 with 3m−2, and all larger k have at least one extra power. Expand through order 2m and bound the analytic remainder; for any fixed x>0, l tends to x>0. So H(C,x)=O(C^(3m−2)) for every x>0. All lower Taylor coefficients in C of the jointly analytic H vanish for x>0 and, by continuity, at x=0. Uniform Taylor remainder on the compact x interval gives O(C^(3m−2)) there, despite the misleading singularity of the expression for l−l₀ at x=0.

## Exact leading order (not a claimed best possible rate)
At k=m−1 only the top signed-length coefficient of degree m survives; it is a nonzero scalar times l₀, since it comes from the −a_ij l/2 term multiplied by (i a_ij)^k. In (j−i)^m lower powers are killed. Directly
  W (j^m z^j)_j = m! z^m(z−bar z)^m (z a−b).
Therefore the C^m leading coefficient of ∂_l^(m−1)T(l₀) for fixed x>0 is a nonzero constant times x times the endpoint sum with coefficients a(0)−b(0), namely (1−exp(−ihx))^(2m+1). The factor (z−bar z)/C tends to ih≠0. At x=R/2 this endpoint factor and the coefficient of C² in l−l₀ are both nonzero by the choice of h. No other Taylor term shares the leading power. Division by l³→x³ and multiplication by the nonzero volume factor τ R/D≈C/R then give exact order C^(3m−1) for the actual field difference at that shell circle. This proves the claimed two-sided size for this construction, not a matching upper modulus for the model. The same result implies a minimax obstruction under deterministic absolute complex noise by using the common midpoint data.

## Boundaries
All original sources are positive mixtures; signs only occur in their comparison. The degenerating transverse axis size is essential to this construction, and no contradiction with a separately uniformly nondegenerate finite parameter family is claimed. The h and m here are fixed when taking C↓0. This is a fixed physical tangent Ewald shell; the exactly canceling interior configuration is only an algebraic reference at l₀, not substituted for the actual observation. Elementary finite differences and the sphere Fourier transform are classical; the mechanism here combines repeated chiral endpoint roots with the second-order contact of the tangent and interior frequency quadrics. No finite-sample sufficiency, unregistered phase conclusion, intensity result, or sharp model-wide rate claimed.