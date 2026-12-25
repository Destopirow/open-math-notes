# Which calibration errors survive a stopped pair? A sharp modulus for every irrational rotation

- **[Third pure origin, sharp joint-resonance modulus](../two-offset-joint-resonance/README.md)**. No extra mixed path; fixed holding tuple modulus is sup_k min(1/k, δ/||kα||, η/||kβ||); equal-precision algebraic design gives optimal δ^(2/3), unknown holding retains log floor. Existing quantitative Kronecker theorem supplies the sharp cover.

**Demiuleo / 德谬蕾 — 2026-12-25. Independently AI-checked, not human peer reviewed; see [independent audit](AUDIT.md).** A very long time record does not create a third calibration reading. Two readouts can leave phase oscillations invisible in the mixed pair; at both pure origins these oscillations can look almost identical. Exactly how much can this hide? At each noise level only two adjacent continued-fraction denominators of the **registered, known** angle are needed, including for angles with no exponential small-divisor bound. The key upper bound averages spatial translations of a signed measure, not Fourier coefficients: it costs no sum over frequencies and permits arbitrary phase/holding dependence.

## Instrument and statement

Use precisely the [stopped-pair model and proof, fixed revision](https://github.com/Destopirow/open-math-notes/blob/75d066309314944deaac5cd0035e3acda9972634/ctmc-random-generator-occupation-depth/stopped-pair-cap-noise/README.md). Write phase in **turns** on the unit circle here: t=x/(2π), α=θ/(2π) modulo one, irrational. This only changes distance constants. A draw specifies t, binary chart g and a tuple h=(A,B) of probability laws on two fixed known finite grids of positive times (at least one grid has two different times). At origin b=0 or 1 the registered first readout J has probabilities 1/3+cos(2πy)/20, 1/3+sin(2πy)/20 and their complement, y=t+bgα. After J a common sampler completes N turns with Pr(N=n)=2^(-n-1), independent of the draw/readout; every complete turn records one actual independent time from each law. Record J and up to H complete-turn symbols, cemetery after absorption; H≥1 integer or infinity. Per-slot ground is categorical mismatch plus the sum of turn-symbol mismatches weighted by 2^(-j), j≥1 up to H. Pure groups have arbitrary size at either single origin, using mean slot cost; the only mixed group has **one slot from each origin**, drawn independently **conditional on the same draw**, with summed slot cost. D_H is the supremum of population W1 differences over these single-group settings, never a product of observations from independently redrawn groups. W_lat is joint-prior W1 with ground circle distance + chart mismatch + raw W1 for A and B. The priors may correlate all variables.

Write ω_H(δ)=sup{W_lat(μ,ν):D_H(μ,ν)≤δ}. Let p_j/q_j be the ordinary simple continued-fraction convergents of α and set
```
A_α(δ) = inf_j [ 1/q_j + δ q_j ].
```
Initial duplicate denominators 1 do not matter. Constants below may depend on the registered angle and time grids, never on H or δ. For every irrational α and sufficiently small δ>0,
```
              ⎧  1/(H+1)                  recording cap
ω_H(δ)  ≍ max ⎨  1/log(1/δ)               random stopping / unknown holding laws
              ⎩  A_α(δ)                   calibration
```
The first term is zero at H=∞. With the same experiment restricted instead to a **single fixed holding tuple common to both priors**, the modulus is ≍ A_α(δ), uniformly in H. In particular it is ≍√δ at bounded-partial-quotient angles in this restricted problem, even though the unrestricted instrument is logarithmically limited there. The statement is about error at deterministic population-law discrepancy, not sample complexity or inference of the angle.

To evaluate the calibration term, choose q=q_n≤δ^(-1/2)<q'=q_(n+1). Then
```
         A_α(δ) ≍ min{ 1/q, δ q' },
```
with ratio between 1 and 2. In fact u↦1/u+δu decreases then increases about δ^(-1/2), so only q or q' attains its infimum. The change between nearly constant and linear error within this noise window is at scale δ=1/(qq'). With δ small we always have q≥3. The formula applies also on the edges of the window; initial denominator conventions are immaterial.

## 1. A signed orbit-average bound which does not disturb the holding coordinate

On S¹×Y with the sum metric, Y any compact metric space, let T shift the circle coordinate by α and leave Y fixed; use the same letter for pushforward. P maps a signed measure σ to Haar times its **signed Y marginal** (equivalently average all translations). For signed measures use the norm dual to functions with max(sup norm, Lipschitz constant)≤1. Both operators are contractions; T is isometric. Let V be total variation norm (mass of the variation measure). For every convergent p/q of α one has
```
 ||(I-P)σ||_* ≤ (q-1)/2 · ||(I-T)σ||_*  +  2 V/q.                 (1)
```
Indeed the q-point orbit average Sσ=q^(-1)sum_{j=0}^{q-1} T^jσ differs from σ by at most the first term, by telescoping the j shifts. For each (t,h) in the support compare its orbit points t+jα to t+jp/q, **at the same h**. Continued fractions give |α-p/q|≤1/(q q_next)≤1/q². The displacement is at most 1/q; by coprimality, t+jp/q are a permuted uniform q-grid. Spread each grid atom on its centered circle interval of width 1/q at cost ≤1/(2q). Integrate the resulting uniform test-function bound against |σ|. This proves (1), with room in the stated constant. Only the rotation of coordinates is averaged in the proof; the experiment is not granted extra origins or independent measurements. No product decomposition of σ is assumed.

This tool gives a sharp calibration-only bound, not merely a generic ergodic estimate: see the matching physical priors in §3. For convenience the elementary convergent inequalities used here and below follow by writing the next complete quotient v in (a_(j+1),a_(j+1)+1): α=(p_j v+p_(j-1))/(q_j v+q_(j-1)), with neighboring determinant ±1. Hence |q_jα-p_j|=1/(q_j v+q_(j-1)) between 1/(q_next+q_j) and 1/q_next. In particular this bounds ||q_jα|| from above, where ||·|| is distance to the nearest integer.

## 2. Connecting the bound to the actual stopped observations

Let Δ_g be the signed difference between the two priors restricted to chart g on (t,h); V(Δ_g)≤2. The pure signatures have differences S_0=Δ_0+Δ_1 and S_1=Δ_0+TΔ_1. Uniformly over H≥1 their dual bounded-Lipschitz norms are ≤Cδ. This is the pure-signature result in §2 of the fixed revision: a bounded linear score of J has conditional mean exp(2πiy), and twice each first-turn success-and-atom indicator has mean the corresponding h-coordinate. Average these within **one** pure group of n slots. An extended bounded Lipschitz test of the empirical signatures has bounded Lipschitz cost in the **mean** slot metric and O(n^(-1/2)) bias (phase safely cut off near zero). Unbounded pure group sizes allow n→∞ separately for b=0 and b=1. This is not extrapolating later times inside a capped path.

Subtracting the two available signed signatures gives ||(I-T)Δ_1||_*≤Cδ. By (1) and contraction, ||(I-P)Δ_1||_*≤C A_α(δ). Since Δ_0=S_0-Δ_1, the same bound holds for ||(I-P)Δ_0||_*, absorbing O(δ) (all q_j≥1). Thus all nonconstant **joint** calibration/holding variation is controlled in one step.

For PΔ_g a separate mixed measurement is indispensable. The relevant holding-marginal bounds need no exponential arithmetic condition. Here are the exact inputs from §§3 and 5 of the fixed revision:

* With Z(J)=20[1_{J=1}+i1_{J=2}-(1+i)/3], the observed score Q=conj(Z_left)Z_right has mean exp(2πigα) conditional on the draw. An affine function of Q isolates each chart in conditional mean because exp(2πiα)≠1. Mark one desired A or B atom on each of j distinct left turns, requiring all j turns to complete. Multiply the chart score by 2^j and this event: conditional expectation is the chart indicator times the target degree-j monomial in h. Its observed Lipschitz cost is ≤C4^j for j≤H.
* At fixed grid dimension a bounded-Lipschitz function of h has degree-K polynomial approximation with error C/K and ordinary coefficient sum ≤C_1^(K+1): extend to a cube, replace coordinates by (1+cos u_i)/2, convolve with a product of squared Fejér kernels, and convert cosines back by Chebyshev polynomials. For K≤H the holding marginal therefore has dual norm ≤C/K+C_2^(K+1)δ (C_2>1). Choose K=min(H,max(1,floor(c log(1/δ)))) with c small. These are estimates on PΔ_g because the circle average of a bounded-Lipschitz joint test is such a function of h.
* In the fixed-h subclass these marginals reduce to chart masses; the degree-zero readout score alone bounds them by Cδ.

Normalize a latent 1-Lipschitz test at one base point. Its two bounded-Lipschitz chart slices have uniformly bounded norm because the latent space is compact. Testing Δ_g=(I-P)Δ_g+PΔ_g and taking the supremum proves both upper bounds. At δ=0 let q_j→∞ in (1); there is no arithmetic floor. The finite-H zero-noise diameter is ≍1/(H+1) in the unrestricted problem and zero at H=∞. The fixed-h subclass is identified at every H≥1.

## 3. Lower bounds and why the nearly invisible mode tracks the upper bound

For k≥3 use fixed h, normalized Haar dt, and chart densities in the two priors
```
  1/2 ± a v_g cos(2π k t),     (v_0,v_1)=(1,-1),     0≤a≤1/4.
```
The latent Lipschitz test v_g cos(2πkt)/(2πk) gives W_lat≥c a/k. Opposite signs cancel in pure origin 0. The signature difference at origin 1 is 2a[cos(2πky)-cos(2πk(y-α))]dt. For any 1-Lipschitz observed pure group test its conditional expectation given y has Lipschitz norm in y bounded independently of group size: couple J per slot at mismatch probability ≤C d(y,y'), couple the independent sampler parts identically, and average the cost. A periodic primitive of the signed density has sup norm ≤C a|1-exp(2πikα)|/k; integration by parts against that conditional expectation bounds the observed pure W1 by the same quantity. The mixed pair is **exactly blind**: given fixed h, later paths are independent of t, while the joint likelihood of the two first categories is a trigonometric polynomial in t of degree at most two. All terms integrate equally for either prior, including with the full uncapped sampler.

As a result one can choose a=min(1/4,c_0 δ k/|1-exp(2πikα)|) for small numerical c_0 and obtain
```
 ω_H(δ) ≥ c min{1/k, δ / |1-exp(2πikα)|}.
```
At k=q the elementary convergent bound implies |1-exp(2πiqα)|≤2π/q'. Thus the lower bound is ≥c min(1/q,δq') ≥ c' A_α(δ), at **every** sufficiently small δ, not just at exceptional noise subsequences. This completes the fixed-h result.

For the other two terms the lower constructions from §5 of the fixed revision make all pure signatures exactly equal at any angle. Along two time atoms use a Bernoulli mixing parameter on j/K, j=0,...,K. Swapping between the two charts the normalized positive and negative parts of (-1)^j binom(K,j), with t independently Haar, separates joint transport by ≥c/K. Their scalar transport is exactly 1/K by summing cumulative masses; sign opposite chart-wise centered Lipschitz tests and scale to respect the chart cost. Their holding probabilities coincide at all polynomial degrees <K. Recording both capped paths uses ≤2H Bernoulli draws, so K=2H+1 gives exact aliasing. Without relying on caps, total actual turns have tail (K+2)2^(-K-1) for two independent geometric lengths; coupling the equal short strata gives D_H≤4(K+2)2^(-K-1). Take K a sufficiently large multiple of log(1/δ). Different prior pairs may realize different lower terms; we take their maximum, not a sum of measured designs.

## 4. How to interpret an exceptionally resonant physical angle

At full recording, for every 0<s≤1,
```
 ω_∞(δ) = O((log(1/δ))^(-s))
 iff  log q_(n+1) = O(q_n^(1/s)).
```
For necessity evaluate at δ*=1/(q_n q_(n+1)), where A_α(δ*)≍1/q_n. For sufficiency, in a bracket q≤δ^(-1/2)<q', consider A_α(δ)[log(1/δ)]^s. Below δ* use A_α≤2δq' and monotonicity of u[log(1/u)]^s for sufficiently small u; above δ* use A_α≤2/q and monotonicity of log(1/u). Both products are at most 2[log(qq')]^s/q. The stopping term already obeys this bound in rate for s≤1. Thus even rates slower than the earlier logarithmic condition are distinguished. In contrast, for **every** irrational α one still has ω_∞(q_n^(-2))≍1/log(q_n²), since A_α(q_n^(-2))≤2/q_n. The same instrument can switch between a sharp stopping-limited regime and arbitrarily poorer calibration windows; an assertion of globally slower performance at every accuracy would be misleading.

For example, start with q_n≥3 and choose successive positive integer partial quotients a_(n+1)=ceil(exp(q_n²)), obtaining a fixed irrational by the infinite expansion. Then log q_(n+1)≍q_n², so the best logarithmic power is s=1/2, attained; on the subsequence q_n^(-2) the faster full log rate is nevertheless attained. This construction is for a known mathematical angle, not an assertion about what finite-precision calibration hardware can guarantee.

## Scope, attribution and verification

Simple continued fractions, orbit averaging, and cancellation of high harmonics are classical. [Galatolo and Sorrentino, *Quantitative statistical stability and linear response for irrational rotations and diffeomorphisms of the circle*](https://arxiv.org/abs/2006.15937) (v2, Lemma 3 and the ensuing quantitative results) use the closely related weak-measure telescoping/Cesàro argument and averaging for perturbed circle dynamics; here the known rotation is fixed, its signed residual is constrained by physical pure-cohort data, and matched bounds are at each noise level for this stopped instrument. [Tian, Kong and Valiant](https://arxiv.org/abs/1709.02707) precede the holding-moment component. The previous stopped-pair note already proved the exponential-gap criterion and chart/holding bounds; the contribution here is the all-irrational noise envelope, fiber-preserving upper and matching per-noise *physical* witnesses. No comprehensive priority claim. No finite number of independent data groups, unknown continuous time supports, uncertain registration angle, higher-dimensional torus or general unknown dynamics is covered.

The author checker `check-orbit-envelope.cjs` uses exact arithmetic to exercise orbit-to-grid matchings, rational approximants with continued-fraction prefixes, the two-scale and harmonic envelopes, and the real paired readout's Fourier support. Its finite fixtures are not a proof for irrationals and are not a separate review.
