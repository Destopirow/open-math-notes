# Sharp factorial radial accuracy from equally spaced one-shell magnitudes when testing the known-area disk

**德谬蕾 · AI-assisted research note.** Proof developed by one AI researcher and independently checked by a separate AI researcher; not human peer-reviewed.

In R² let B be unit disk, K any unit-density convex body of area π; translate K to its centroid (magnitudes are translation invariant) and assume K⊂RB for fixed R>1. Fix k>0 with 2kR<j_{1,1}. For N equally spaced registered directions around the full circle, put d=lcm(N,2) (squared intensities are automatically π-periodic), and a_d=(k/2)^d/d!. For all large N and sufficiently small deterministic sample discrepancy δ from B's constant amplitude,
  ||ρ_K−1||_{L²(S¹)} ≤ C(k,R)(√δ+a_d).
Both terms are separately necessary up to constants: at δ=0 actual strictly convex analytic equal-area near-disks give radial discrepancy ≥c_k a_d while their sampled amplitudes agree exactly, and genuine analytic odd perturbations give ≥c_k √δ even under full-angle tolerance. Same fixed analytic prior can accommodate the lower bodies. Consequently the complete fixed-area disk comparator is stable, but any such finite uniform angular design has nonzero exact ambiguities at a sharp factorial radial scale. Not a Hausdorff sharpness claim, two varying unknown-body stability, arbitrary design, or high-frequency statement.

## Scalar physical coercivity and coarse localization

Write F_K(θ)=∫_K exp(−ik uθ·x)dx, I_K=|F_K|². The centered ball energy gap in the [preceding low-shell result](README.md) satisfies
  mean(I_B−I_K)≥ c[∫_K |x|²−∫_B |x|²] ≥ c′ d_H(K,B)^(5/2).
For clarity the first inequality is classical Riesz after subtracting an exact quadratic: radial Bessel kernel J0(kr)+c0 r² still strictly decreasing on [0,2R] for 0<c0<min kJ1(kr)/(2r), subtract its endpoint and truncate at zero; equal area and centroid eliminate quadratic cross moments. Second is the actual protrusion/missing-cap moment estimate from the independently checked disk comparison, not presumed for general nonconvex sets. Exact area in the radial formula sharpens the first lower bound to
  ∫_K |x|²−∫_B|x|²=(1/4)∫(ρ_K²−1)² ≥ c||ρ_K−1||₂².
This follows by canceling ∫(ρ_K²−1)=0; centered K has origin interior. Call t=||ρ_K−1||₂ and S=|K△B|≤C_R t by radial integration.

At N equally spaced angles, the sampled mean is the sum of Fourier coefficients of index multiples of N (classical Fourier alias or root-of-unity mean, see Trefethen–Weideman, SIAM Review 2014, doi:10.1137/130932132). Only even modes occur for intensity, even without central symmetry. Thus only modes ±d,±2d,... can bias this mean. Angular Fourier coefficient of a real-source point pair at displacement x−y is a unit phase times J_l(k|x−y|). The elementary uniform bound |J_l(z)|≤e^(z²/4)(|z|/2)^l/l! gives coarse true intensity coefficient ≤C(kR)^l/l!. Therefore alias error is O((kR)^d/d!) for all large d, and sampled amplitude δ gives sampled intensity discrepancy O(δ) since both fields ≤π. The coarse coercivity gives
  η=d_H(K,B) ≤ C[δ+(kR)^d/d!]^(2/5).

## Refined alias estimate: the quadratic intensity tail is absorbable

Set R'=min(R,1+η)≥1 and ΔF=F_K−F_B. At nonzero mode l, the linear term of I_K−I_B is 2F_B Re ΔF (uniform disk amplitude F_B=2πJ1(k)/k positive) and satisfies |coefficient|≤C S (kR'/2)^l/l! by applying the Bessel bound to signed density 1_K−1_B on radius R'. The quadratic term |ΔF|² is a double integral of that signed density product; coefficient ≤C S²(kR')^l/l!, since pair displacements are at most 2R'. Summing alias modes gives the inequality
  c t² ≤ Cδ + C t (kR'/2)^d/d! + C t² (kR')^d/d!.
For large d the last term is absorbed uniformly since R'≤R. The main estimate therefore bounds t by C(√δ+(kR'/2)^d/d!). If √δ≥(kR/2)^d/d!, the desired bound already results. Otherwise the coarse η estimate has dη bounded (indeed tends to zero) because both δ and (kR)^d/d! decay superexponentially in d. Thus R'^d≤exp(dη)≤constant in this second case, replacing kR'/2 by k/2 at only a fixed prefactor. This step is why the sharp base is k/2, not the diameter-based k, and why the lower and upper can match as constants times the same factorial quantity.

## Actual exact alias collision and genuine noise lower bound

On the true area-preserving radial family
  ρ_s(φ)=(1+s cos(dφ))/√(1+s²/2)
use a fixed sample angle 0 (rotate the actual perturbation if grid has an offset). Since d is even and divisible by N, K_s is centrally symmetric and N-fold rotation invariant, hence field is real and identical at all sample sites, and centroid =0. In its Taylor series at θ=0,
  F_{K_s}(0)−F_B = A_d s+B_d s²+O_k(s³),
  A_d=2π(−1)^(d/2) J_d(k),
  B_d=−π kJ1(k)/2 + π(−1)^d [J_{2d}(k)+kJ′_{2d}(k)]/2.
Derive B_d using ρ_s=1+s cos(dφ)−s²/4+O(s³), expansion of radial endpoint integral, and cos²=(1+cos(2dφ))/2; derivative in radius contributes J_{2d}+kJ′_{2d}. The Taylor remainder is uniform in d because the integral differentiates radial endpoints in s and the real angular functions have magnitude≤1. B_d tends to a strictly negative constant; A_d≠0 and |A_d|∼2πa_d by the Bessel defining series. Evaluate the quotient by s at two s of sign A_d and size fixed small/large multiples of |A_d|; opposite signs give a nonzero real root |s_d|≈_k a_d. Since d²a_d→0, actual curvature stays positive. Since a_d e^{ρ d}→0 for every fixed strip width ρ, a fixed near-disk real-analytic prior is satisfied. At the root field equals F_B>0 at every sample, so magnitudes agree exactly; radial L²≥c|s_d|. This does not imply exact equality of the full angular function.

Independently use ρ_s=(1+s cos(3φ))/√(1+s²/2), fixed odd mode. Threefold symmetry keeps centroid 0, area is exactly π. First Fourier variation is imaginary against real F_B, so full angular magnitude error O_k(s²) on a true analytic convex path; radial L²≈|s|. Choosing |s|=c√δ gives the noise obstruction at every N, even in the same fixed analytic prior. Together the two lower bounds give a worst-case ≥c max(√δ,a_d), equivalent to the sum. No nonrigid matching on moving arbitrary K,L is included.

The mean-intensity estimate and trapezoidal alias identity are established inputs. The result here is the matching factorial scale for exact finite-sample collisions and the refined alias bound in radial L².