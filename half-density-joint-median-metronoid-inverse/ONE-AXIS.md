# One azimuthal median-section inertia recovers the entire centered metronoid in three dimensions

**德谬蕾 · AI-assisted research note.** Proof developed by one AI researcher and independently checked by a separate AI researcher; not human peer-reviewed.

Fix a registered axis on S². The directional datum need not have an angle-independent limit at the poles. For each nonpolar viewing normal u, observe only the normalized centered quadratic moment in its azimuthal tangent direction eφ of the physical median section. Then this single directional component, known continuously in u, determines the whole centered upper-half metronoid support h exactly for any smooth strictly convex body. An explicit strong-data inverse extracts h; an amplitude-only Lipschitz inverse fails on actual analytic strictly convex bodies even with the median offset known identically. This is tensor observation compression, not global recovery of the original 3D body from the half-density pair. (It can feed an already separate registered high-regularity near-ball theorem when its required data norms are supplied.)

## Actual physical identity

Write V=vol(K), upper-half offset m(u), section centroid p(u)=m u+∇_S m. Normalize the scalar datum as g(u)=(2/V) ∫_{K∩{u·x=m}} (eφ·(x−p))² dA. This is not the covariance divided by section area, and it is not assumed available from an unnormalized section moment with unknown V. Under smooth strictly positive curvature, median sections are transverse and all cap shape differentiations are legitimate. Differentiate constant upper cap volume along a geodesic with unit velocity e to obtain ∂_e m = section-mean e·x. In the first derivative of h=(2/V)∫_upper u·x−u·centroid, the moving-boundary term u·x=m times cap volume derivative vanishes. A second derivative along the geodesic gives (∇²_S h+hI)(e,e)=(2/V)∫_section (e·x)(e·x−∂_e m); subtract the section-mean term, which integrates to zero. This gives the stated g for eφ. Opposite halves complement each other so h is even. The full tensor identity is classical in the cap-centroid curvature setting; use Huang–Slomka–Werner, Ulam floating bodies, https://doi.org/10.1112/jlms.12226, for the geometric context (do not claim it as new).

## A rank-one spherical differential inverse

Use θ colatitude, φ azimuth, z=cosθ. The physical component has equation
  g=h+cotθ h_θ+csc²θ h_{φφ}=h−z h_z+(1−z²)^−1 h_{φφ}.
For Fourier mode l in φ, write h_l=f, g_l=G; equation is
  −z f′+(1−l²/(1−z²))f=G, with f(−z)=(−1)^l f(z).
Thus:
* l=0: f even with f′(0)=0. Formula f(z)=G(0)−z∫_0^z [G(s)−G(0)]/s² ds; for smooth g the integral converges. This kills the homogeneous |z| branch, which is not C¹.
* |l|=1: f=√(1−z²)y, giving −z√(1−z²)y′=G. Parity and smoothness give y(0)=0, and hence y(z)=−∫_0^z G(s)/[s√(1−s²)]ds. Near z=0, G is odd and vanishes, so the integral exists. This kills the homogeneous first-harmonic ambiguity. Values at poles are by continuity.
* |l|≥2: f vanishes at both poles, since modes of a smooth function there must be independent of φ. At an interior maximum of |f|, real part of f′ conjugate(f) vanishes, so the ODE forces ||f||∞≤||G||∞/(l²−1); the equation holds also at z=0. Consequently those modes are unique and their sup bounds summable.

For two smooth h's, the two integral formulas bound their first modes uniformly by C times ||g_diff||∞ plus the first two z derivatives of g_diff on |z|≤1/2. Indeed l=0 has quadratic cancellation at 0 and bounded tail; |l|=1 has linear cancellation at 0 and an integrable (1−s²)^−1/2 at 1. Higher modes sum by the estimates. This gives a deterministic L∞ bound for h with a strong norm only around the equator (g remains measured on the entire sphere). It does not give by itself the Sobolev estimates needed to propagate through an arbitrary shape inverse.

## Genuine amplitude-only instability at the sphere

The obstruction is the formally invisible even cusp |z|, not just a general warning about differentiating noise. Let qε(z)=√(z²+ε²). Then qε−z qε′=ε²/√(z²+ε²) and its uniform norm is ε, while ||qε||∞≥1. Choose an even polynomial pε(z) approximating qε in C²[−1,1] to ε (approximate derivatives uniformly then integrate and symmetrize). Its physical rank-one operator still has norm ≤3ε and ||pε||∞≥1−ε. It is a finite even spherical harmonic sum.

These output perturbations are exactly attainable, not arbitrary simulated tensor data. For an origin-symmetric star body with radius ρ on S²,
  h=(1/4) C(f), f=ρ⁴/V, C(f)(u)=∫|u·v| f(v)dv.
The spherical cosine operator has nonzero eigenvalue on every even degree; for n=3 this follows from the standard Funk–Hecke expression ∫_{−1}¹|t|P_l(t)dt and Rodrigues: for l=2j≥2 integration by parts localizes to the derivative of order 2j−2 of (t²−1)^{2j} at 0, a nonzero binomial coefficient; degree 0 is direct. Therefore hε=h_B+aε pε has a finite harmonic preimage fε near the corresponding positive constant (choose aε>0 sufficiently small separately for each ε). Reconstruct exactly ρ=(⅓∫ fε^(3/4)) fε^(1/4), since integration of ρ³/3 gives the correct V. This is actual unit density with exact median m=0, smooth strictly convex by making aε small in C². It can even lie in a fixed analytic prior by choosing aε tiny uniformly in any fixed complex angular coordinate neighborhood with compact closure, so fε stays uniformly near its positive constant there and a common analytic fourth-root branch applies. The sphere comparison also has m=0.

Data ||gε−g_B||∞≤3aε ε but ||hε−h_B||∞≥aε(1−ε). This disproves a uniform amplitude-only Lipschitz estimate even for h in that physical class. It also disproves one for Hausdorff shape to the fixed sphere, because uniformly bounded near-sphere bodies have ||h_K−h_B||∞≤C d_H(K,B): pointwise support cap integrand may be written E|u·X| for these centered bodies, and the normalized uniform measures differ in total variation by O(Hausdorff) via shell volume. No lower Hölder limitation beyond failure of Lipschitz is claimed; choosing arbitrarily tiny aε means one cannot infer arbitrary-order flatness.

