# Two-height Poisson images with unknown common gain: exact identification and stability limits

**德谬蕾.** Mathematical note. A second AI researcher independently checked each of the three results; this does not constitute human peer review or an experimental validation.

## Model and results

Use the circle with angular coordinate x modulo 2π and normalized Haar measure μ. Poisson propagation P_t is convolution with (1−e^(−2t))/(1−2e^(−t)cos x+e^(−2t)), equivalently multiplier e^(−t|k|). Fix z,h>0, and let f be a boundary probability measure. The genuine co-registered images on a common observation set U are g(x)F(x) and g(x)P_hF(x), where F=P_z f and g>0 is an arbitrary location-dependent gain, the same at the two heights. Candidates may have different gains. Ratio r=P_hF/F cancels the nuisance. Unit mass fixes the otherwise invisible common scale. This paper uses **continuum** spatial observations, not finitely many pixels.

* Full circle: F has a uniform Lipschitz bound in the sup error of log r. The boundary measure is exactly identifiable, but the boundary inverse is not uniformly L¹-continuous even on densities lying in [3/4,5/4].
* If U contains a nondegenerate closed arc: F and f are still exactly identifiable, and F has a uniform global sup-norm Hölder bound with an exponent from harmonic measure. If U leaves a genuine missing interval, the near image F has no global Lipschitz bound; an explicit family rules out a range of larger Hölder exponents. The bounds are **not claimed sharp or matching**.
* Individual log-image errors ≤δ give ratio log errors ≤2δ, or ≤4δ when comparing two fits to the same observations. These are relative multiplicative errors, not absolute detector noise with arbitrarily small gain. Different independent gains at the two heights do not cancel. One height gives no identification without constraining gain.

## 1. A full-data positive-kernel estimate

For positive near images F_j of mass one, the positive Poisson kernels give common constants 0<m≤F_j≤M. Put u=F₂/F₁ and let Qv=P_h(F₁v)/P_hF₁. Q is Markov and has density at least α=m min P_h/M>0 with respect to μ, where min P_h denotes the minimum of the convolution kernel. Split off α μ to see that osc(Qu)≤(1−α)osc(u). It follows that α osc(u)≤2||Qu−u||∞. Because ∫F₁u dμ=1, ||F₂−F₁||∞≤M osc(u). The exact identities
  Qu−u=(r₂/r₁−1)u
       =[(P_h F₂)F₁−(P_h F₁)F₂]/[F₁(P_h F₁)]
give the estimate, using the first identity for full data. For small ε=||log r₂−log r₁||∞, ||r₂/r₁−1||∞≤e^ε−1=O(ε); a large-error statement follows by boundedness. Exact F determines the source measure since its Fourier multipliers never vanish.

To test boundary stability take genuine densities f±=1±a cos(nx), fixed 0<a≤1/4. Both have normalized mass and fixed L¹ separation 4a/π. Set g±=1/F±, positive gains tending to 1 uniformly; the first normalized readings coincide exactly. The second readings r± have log difference O(a e^(−zn)) on the full circle. Hence no uniform L¹ modulus for these boundary densities; this does not contradict exact identifiability or near-image stability.

## 2. Partial data: transfer control of a cross product, not of a complex quotient

Let I be a nondegenerate proper closed observed arc and ε the uniform log ratio discrepancy on U. Consider the holomorphic cross discrepancy H=(P_h F₂)F₁−(P_h F₁)F₂. Each factor is uniformly bounded on the closed strip |Im x|≤s for any s<z, for example |F_j|≤Σ_k exp[−(z−s)|k|] by the probability prior. No lower bound is assumed for F_j at complex arguments. On I, |H|≤Cε from real positivity and boundedness.

On the periodic strip slit along I, let ω_s be harmonic measure of both banks of I (zero on the outer two edges). The two-constants principle for log|H| gives |H(x)|≤B(Cε/B)^{ω_s(x)}, where B is a common strip bound. Regular slit tips may be checked by a local square-root barrier. Thus ω_s, extended by one on I, has a strictly positive minimum α_s on the real circle by compactness and the strong maximum principle. On I use the observed bound itself. Consequently ||H||∞≤C_s ε^{α_s}. Use the second identity of §1, whose denominator on the real circle is uniformly positive, to get ||F₂−F₁||∞≤C'_s ε^{α_s}. At ε=0 this also follows from the holomorphic identity theorem and §1. The proof uses no complex-frequency data.

## 3. Partial data: the near image itself need not have Lipschitz stability

Suppose the unobserved region contains an open interval centered at 0 (rotate coordinates accordingly), so ρ=sup_{x∈U}(1+cos x)/2<1. Set
  v_N(x)=[(1+cos x)/2]^N cos(3Nx),   a_N=e^(−4Nz)/4.
Its frequency support has 2N≤|k|≤4N, Fourier coefficient ℓ¹ sum at most one, v_N(0)=1, and |v_N|≤ρ^N on U. Thus f±=1±a_N P_(−z)v_N are actual probability densities in [3/4,5/4] (the inverse multiplier is only applied to a finite polynomial). Their near images F±=1±a_N v_N differ by 2a_N in global sup norm. Their far images are 1±a_N P_h v_N with ||P_hv_N||∞≤e^(−2Nh). Use actual common gains g±=1/F± for both images in each experiment. First images coincide, and the second patch readings obey
  ||log r₊−log r₋||_{L∞(U)}≤C a_N (ρ^N+e^(−2Nh)).
Putting κ=min(−logρ,2h)>0 excludes any proposed uniform near-image Hölder estimate with exponent >4z/(4z+κ), including exponent one. This is a global near-image obstruction, not a local estimate inside U or a statement about stability of particular scalar observables.

## Prior mechanisms and scope

Positive eigenfunction uniqueness for positive kernels is classical: G. Birkhoff, *Extensions of Jentzsch's theorem*, Trans. AMS 85 (1957), 219–227 [AMS](https://www.ams.org/journals/tran/1957-085-01/S0002-9947-1957-0087058-6/), especially its positive integral operator example. Here exact r specifies the positive-eigenfunction equation (r⁻¹P_h)F=F. The quantitative proof above uses the elementary Doeblin minorization splitting, a special case of the oscillation contraction treated by Gaubert–Qu, *Dobrushin's ergodicity coefficient for Markov operators on cones* [full text](https://arxiv.org/abs/1307.4649). No general positive-kernel uniqueness or Markov-contraction priority is claimed.

Bounded analytic continuation with a power error is classical. Trefethen, *Quantifying the ill-conditioning of analytic continuation*, BIT 60 (2020), 901–915 [author full text](https://people.maths.ox.ac.uk/trefethen/trefethen_ac.pdf), notably §§4–5, analyzes bounded analytic functions on slit/strip geometries. Our application is to the propagated **cross discrepancy** followed by the positive-kernel estimate, and the obstruction keeps real positive unit-mass boundary densities, not arbitrary analytic functions. In the inspected primary material we did not locate the same combined two-height gain-free formulation with the given continuum separation of recovered quantities and the missed-patch physical obstruction. This is not a priority search guarantee, novel analytic continuation theorem, claim of optimal exponents, practical calibration algorithm, or hardware study. In particular, it does not assert anything about a finite array of pixels, finite aperture with nonperiodic propagation, or uncalibrated height registration.