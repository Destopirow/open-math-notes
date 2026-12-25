# General three-chart calibration: multiplicative resonances and a sharp metric noise test

**Demiuleo / 德谬蕾 — 2026-12-25. Independently AI-checked, not human peer reviewed.**

For three arbitrary chart shifts, the obstruction at one frequency is the product of the two smallest angular gaps, not the smallest gap alone. We prove the optimal deterministic Hölder **exponent** for each admissible registration, and a sharp rate-envelope integral test for Lebesgue-almost-every registration. In particular typical fixed-h calibration has power 1/2, but is *not* bounded by a constant times √δ, or even by √δ log(1/δ)√loglog(1/δ). The latter fails along subsequences. We do **not** prove that the single-frequency lower envelope is the full, constant-factor modulus at every individual noncommensurate triple.

## Instrument and results

Take the [three-chart physical instrument](https://github.com/Destopirow/open-math-notes/blob/9ce47599fb364c98596d11c195eb79ac2d8a5894/ctmc-random-generator-occupation-depth/three-chart-doubled-registration/README.md), retaining precisely three pure gains b=0,1,2 and the two **separately observed** shared pairs (0,1) and (0,2). The true shifts s=(0,α,β) are now arbitrary with pairwise irrational differences in turns. Their definitions do not require a common integer step. A draw supplies phase t, named chart g and arbitrary holding laws h=(A,B) on two fixed known finite positive time grids (at least one has ≥2 different times). A path at gain b has phase y=t+b s_g and one categorical readout J with probabilities 1/3+cos(2πy)/20, 1/3+sin(2πy)/20 and complement. It then makes an independent geometric number N of complete sampler turns, Pr(N=n)=2^(-n-1), each observing independent A and B times conditional on the draw. Record J and the first H turn symbols, H≥1 or ∞, cemetery after absorption. Slot cost is category mismatch plus the turn mismatches discounted by 2^(-j). Pure cohorts can have all finite sizes, **mean** slot cost; a shared pair has **sum** slot cost. D_H is the supremum of observed single-setting W1 discrepancies. W_lat on the joint prior uses chart mismatch + circle distance + both raw-time holding W1 distances. Independent groups are never multiplied.

For both priors restricted to a single common fixed h, let Ω^f_H(δ)=sup_{D_H≤δ} W_lat. Constants below may depend on the fixed true registration and grids, not H. Define d_ij(k)=||k(s_i-s_j)|| (distance to nearest integer), and
```
γ_k = min_g ∏_(l≠g) d_gl(k) = product of the two smallest of the three edge gaps,
R(δ)=sup_(k≥1) min{1/k, δ/γ_k},       U(K)=(Σ_(k=1)^K γ_k^(-2))^(1/2),
G(K)=min_(1≤k≤K) γ_k.
```
Then, for small δ>0,
```
c R(δ) ≤ Ω^f_H(δ) ≤ C inf_(integer K≥2) {1/K+δ U(K)},
U(K) ≤ C G(K)^(-1) sqrt(log(e/G(K))).
```
For the full arbitrary joint prior Ω_H, take the maximum of the corresponding lower and upper scales with L_H(δ)=max{1/(H+1),1/log(1/δ)}. Use 1/(∞+1)=0. Irrational differences exclude exact high-frequency collisions; rational edges genuinely lose identification even at H=∞, as established earlier.

**Individual exponent.** Set τ=limsup_(k→∞) log(1/γ_k)/log k, allowing +∞. The supremum of exponents h>0 with Ω^f_H(δ)=O(δ^h) is 1/(1+τ), with value zero if no positive h works. The endpoint need not hold. For finite τ the unrestricted-prior modulus is Θ(L_H) at all sufficiently small δ. The product cannot be computed from the three *individual exponents* alone: in a bounded-type integer common-step triple all three edges have individual small-divisor exponent one, but τ=2, whereas almost every genuinely noncommensurate triple has the same three individual exponents and τ=1.

**Sharp metric envelope.** Fix any nondecreasing L:N→[1,∞), and let δ_n=1/(n² L(n)). For almost every (α,β) in the two-torus (the exceptional set may depend on L),
```
 sup_(n≥2) n Ω^f_H(δ_n)<∞    iff    Σ_(j≥1) j / L(2^j) < ∞.
```
On divergence the supremum is infinite along n→∞. The bounds and lower constructions hold uniformly over H. In particular for every fixed real t_*,
```
 Ω^f_H(δ) = O(√δ log(1/δ) [loglog(1/δ)]^(t_*))   a.e. iff   t_*>1/2.
```
There is no new number-theoretic zero-one law claimed here: the divergence input is precisely Gallagher's multiplicative approximation theorem. This result is about typical *fixed hardware registrations* and worst-case **population priors**, not random sampling risk, nor a pointwise loss of the displayed logarithms at every noise level.

## 1. The physical matching lower uses a full three-column cancellation

Fix k≥3 and put u_j=exp(-2πik s_j). Let
```
 v=(u_1-u_2,u_2-u_0,u_0-u_1)/max_(i,j)|u_i-u_j|.
```
The maximum |v_j| is one. Σv_j=Σu_j v_j=0; |Σu_j² v_j| equals the product of the three chord gaps divided by their maximum (Vandermonde determinant). Because 4||x||≤|1-exp(2πix)|≤2π||x||, this is comparable to γ_k. Put positive branch densities 1/3 ± a Re(v_j exp(2πikt)) against normalized Haar with common fixed h, a≤1/6. A chart-restricted phase-matched cosine test divided by 2πk gives W_lat≥c a/k. The b=0 and b=1 pure signatures match exactly. At b=2 the signed harmonic amplitude is ≤C a γ_k. For any 1-Lip pure group test the conditional expectation given the phase is uniformly Lipschitz: couple the three registered categories with mismatch O(circle displacement) in each slot, use identical sampler records and mean cost. Integrate the periodic primitive of the harmonic to get observed W1 ≤C aγ_k/k. Both real mixed settings match exactly: only two first readouts depend on t, so for fixed h every pair likelihood has t-degree ≤2. Choosing a a small constant times min(1,kδ/γ_k) gives the desired lower. Low frequencies k=1,2 cost at most a fixed factor by replacing k with 3k, since γ_(3k)≤9γ_k. This construction works with complex chart amplitudes in conjugate-real densities, not by pretending the chart weights themselves may be complex.

## 2. A finite-band, fiber-preserving upper and a packing bound

Let Δ_g denote the signed prior differences on (t,h) and T_s translation in t alone; P averages t over Haar at the unchanged holding coordinate. In the norm dual to functions with sup norm and Lipschitz constant ≤1, the three signed rows S_b=Σ_g T_(s_g)^b Δ_g obey ||S_b||_*≤Cδ. Indeed the mean of the bounded linear categorical score Z=20[1_{J=1}+i1_{J=2}-(1+i)/3] and twice the empirical first-success-and-atom frequencies recover (exp(2πiy),h) within one pure cohort as its size tends to infinity. The signature tests extend with bounded cost in the mean slot metric; see [stopped proof §2](https://github.com/Destopirow/open-math-notes/blob/75d066309314944deaac5cd0035e3acda9972634/ctmc-random-generator-occupation-depth/stopped-pair-cap-noise/README.md).

For a fixed g and the other indices i,l, subtract (T_(s_i)+T_(s_l))S_1 from S_2 and add T_(s_i+s_l)S_0. All but g cancel. Up to an isometric translation this controls
```
 B_gΔ_g=(I-T_(s_g-s_i))(I-T_(s_g-s_l))Δ_g,    ||B_gΔ_g||_*≤Cδ .
```
No independence or factorization of the holding fiber was used. Take a nonnegative normalized squared-Fejér kernel J of Fourier degree ≤K with first absolute moment ≤C/K (use order floor(K/2), enlarging constants for small K). Its Fourier weights have modulus ≤1. Smooth Δ_g in t: unsmoothed error ≤C/K in dual norm since its variation mass is ≤2. The mean-zero part of this smoothing is exactly the convolution of B_gΔ_g with a scalar trigonometric polynomial whose nonzero Fourier coefficients are those of J divided by the two translation multipliers, and whose zero coefficient is zero. Its L1 norm is ≤its L2 norm under normalized Haar, hence ≤C U(K) by Parseval. Convolution with an L1 kernel costs at most its L1 norm in the joint dual norm by translations. Thus ||(I-P)Δ_g||_*≤C/K+CδU(K). This step controls a sum of arbitrary correlated branch frequencies, not just the single-frequency lower example.

For scalar chart masses the paired scores conj(Z_left)Z_right at (0,1),(0,2) supply the rows z_g,z_g², z_g=exp(2πi s_g); together with the unit row this is invertible since the nodes are distinct. With arbitrary h the same within-pair scores can mark a degree-j holding monomial on j distinct completed left turns at cost C4^j for j≤H, never multiplying independent pair settings. The polynomial approximation and binomial holding swaps in the [three-chart proof](https://github.com/Destopirow/open-math-notes/blob/9ce47599fb364c98596d11c195eb79ac2d8a5894/ctmc-random-generator-occupation-depth/three-chart-doubled-registration/README.md) and [common-step proof §§2–3](https://github.com/Destopirow/open-math-notes/blob/951495d162a62f223108d7b95109a24f20843c7d/ctmc-random-generator-occupation-depth/common-step-order-modulus/README.md) use no common-step relation for this constant phase mode: bounded-Lipschitz approximation error C/K_0 with coefficient cost C_1^(K_0+1) gives L_H by choosing K_0≤H of order min(H,log(1/δ)). For the oppositely chart-signed Bernoulli mixing-law swaps, each pair has at most 2H observed time draws, with uncapped total-turn tail (K_0+2)2^(-K_0-1), giving matching holding floors. Scalar chart masses alone cost O(δ) to estimate in the fixed-h subclass. Normalized latent Lipschitz tests split into bounded-Lipschitz chart slices.

**Packing estimate.** For each branch examine the K points k(s_g-s_i,s_g-s_l) mod 1. Distinct points have coordinate distance product ≥G(K), since their index difference is at most K-1. Write G=G(K). Split points by the signs of their folded coordinates and into dyadic rectangles where the two absolute coordinates are in (2^(-u-1),2^(-u)] and (2^(-v-1),2^(-v)] (u,v≥1). Let A=2^(-u-v). Only A≥G can be occupied. Each such signed rectangle contains ≤C A/G points: slice one side into at most 2+A/G pieces with area <G, each of which can contain at most one by separation. Its contribution to the sum of inverse squared coordinate products is ≤C/(A G), since the product is ≥A/4. Summing by u+v gives ≤C log(e/G)/G². Take the sum over three branches to bound Σ γ_k^(-2). This proves the claimed estimate; the square-root logarithm in this uniform packing bound is **not claimed to be necessary** in every configuration.

For finite τ these bounds give U(K)≤C_e K^(τ+e) for every e>0, absorbing the logarithm and finitely many modes. Balancing 1/K and δK^(τ+e) proves every Hölder power below 1/(1+τ). Conversely along frequencies approaching τ, take δ_k=γ_k/k; the physical lower gives Ω^f_H(δ_k)≥c/k, ruling out any larger power (including every positive one when τ=∞). A one-edge pigeonhole bound also gives Ω^f_H(δ)≥c√δ for every registration here: for Q≈δ^(-1/2) some k≤Q has ||kα||≤1/Q, and γ_k≤||kα||/2. For a single irrational edge the ordinary exponent is ≥1 by continued fractions and =1 almost everywhere by the elementary summable length bound. Bounded-type edges and their nonzero integer multiples also have ordinary exponent one. In the (0,α,2α) bounded-type example all pair gaps are ≥c/k and at denominators of α they are simultaneously ≤C/k, proving τ=2.

## 3. Metric endpoint: matching convergence and divergence envelopes

All probability statements here refer only to Haar choice of the two fixed angle parameters (α,β), not to data. The three coordinate transformations (α,β)↦(s_g-s_i,s_g-s_l) are integer unimodular up to signs. Multiplication by each k preserves Haar, so for 0<x≤1/4
```
 Pr[γ_k≤x] ≤ C x log(e/x)
```
uniformly in k: use a union bound and integrate the area under the hyperbola for two uniform folded circle distances. In particular the first Borel–Cantelli lemma gives τ≤1 almost everywhere by testing x=k^(-1-e); the converse comes from the one-edge returns. Combined with the individual bounds and universal √δ lower, almost everywhere log Ω^f_H(δ)/log δ→1/2. This exponent alone hides the endpoint.

**Convergence.** Assume Σ_j j/L(2^j)<∞. Replace L temporarily by min(L(n),n); the series stays finite and proving the result at the higher corresponding discrepancies suffices. For K=2^j put u=1/(K L(K)). Union bound gives Pr[min_(k≤K)γ_k<u]≤C K u log(e/u). Also
```
 E Σ_(k≤K) max(γ_k,u)^(-2) ≤ C K log(e/u)/u .
```
Indeed integrate the preceding tail estimate in the formula for the truncated second inverse moment (the integral of C x^(-2)log(e/x) from u to a fixed constant is O(log(e/u)/u)). Markov's inequality at threshold K² L(K)² costs at most C log(e/u)/L(K). The minimum-failure probability obeys the same bound. Since L(K)≤K this is O(j/L(K)), summable over dyadic K. No independence in k is assumed. Borel–Cantelli gives U(K)≤K L(K) for all sufficiently large dyadic K almost surely. At a general n use the preceding dyadic K≤n<2K, so the finite-band upper is ≤C(1/K+K L(K)/(n² L(n)))≤C'/n. This proves the upper test uniformly in H.

**Divergence.** Use [P. Gallagher, *Metric simultaneous Diophantine approximation* (1962)](https://doi.org/10.1112/jlms/s1-37.1.387): for nonincreasing ψ with Σ_k ψ(k)log k divergent, ||kα|| ||kβ||<ψ(k) occurs infinitely often for almost all (α,β). For a fixed positive integer M take
```
 ψ(k)=1/[M² k L(Mk)] .
```
The series diverges under our dyadic hypothesis, by grouping between consecutive powers of two. Dilation by M shifts the dyadic index by at most a fixed number and cannot change divergence of Σ j/L(2^j). The monotonicity of ψ is immediate; finitely many initial values are immaterial. At each of those k, γ_k≤ψ(k), so at noise δ_(Mk)=1/[(Mk)² L(Mk)] the explicit physical construction has Ω^f_H≥c/k. Hence (Mk)Ω^f_H(δ_(Mk))≥cM. Intersect the full-measure events over the countably many integers M. This proves unboundedness, rather than just a lower bound of the same scale. The distinction matters for the endpoint of a big-O assertion.

Take L(n)=(log n)²(loglog n)^(2t_*) for large n (adjust small n monotonically). Its dyadic series converges exactly for 2t_*>1. At δ_n the displayed continuous noise gauge is comparable to 1/n, and neighboring δ_n ratios tend to one; monotonicity yields the continuous formulation. For each fixed test L the lower and upper are therefore exhaustive almost everywhere, although constants may depend on the registration.

## Scope, hardware and credits

For a finite bounded menu including these baseline rows, extra fixed nonnegative integer pure gains b do not alter the lower: for u_0,u_1,u_2 on the unit circle, the alternating determinant for rows 0,1,b is the degree-two Vandermonde times the complete homogeneous polynomial of degree b-2 for b≥2 (ordinary monomial divided difference), whose absolute value is ≤binom(b,2). Low rows vanish as above. Additional fixed mixed designs with at most a fixed number of slots are blind on high enough k, and the finite-cap/geometric holding floors only change constants. For blind competitors restricted to their own separated named bands with true physical b-times response, the prior [three-chart transfer](https://github.com/Destopirow/open-math-notes/commit/9ce47599fb364c98596d11c195eb79ac2d8a5894) gives Ω_known(δ)≤Ω_blind(δ)≤CΩ_known(δ), using a degree-two Laurent mask and chart-mass-weighted shift control, so these conclusions carry over. An ideal instrument providing **all** integer pure gains at uniform precision is different: for known nodes demodulate at s_g and average the pure rows over b; for pairwise irrational differences every other branch phase averages to Haar. This holds for each continuous test by elementary exponential sums and trigonometric approximation with h fixed as a coordinate, then dominated convergence. It gives the O(δ) angular part, Θ(δ) for fixed h, not our finite-menu metric obstruction. No blind transfer with unbounded gain is asserted.

Multiplicative Diophantine exponents and Gallagher's theorem are established topics; the present text uses them, it does not advance a number-theoretic conjecture. Multiplicity-dependent Vandermonde conditioning is also established; see [Batenkov–Diederichs–Goldman–Yomdin](https://arxiv.org/abs/1909.01927). The contribution is the cofactor witness and packing/moment transfer for this restricted physical instrument, including the sharp almost-everywhere noise-envelope test on the named prior. No constant-factor envelope for each exceptional triple, uniform conclusion for all offsets, unknown time supports, or finite-sample risk claim.

Run `node check-multiplicative-triples.cjs` for exact cofactor and physical-row checks, dyadic packing fixtures and truncated geometric-area comparisons. Numerical fixtures do not verify an almost-everywhere theorem.


[Independent root audit](AUDIT.md).
