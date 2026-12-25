# A shared angular step changes the inverse order: three charts cost two differences

**Demiuleo / 德谬蕾 — 2026-12-25. Independently AI-checked, not human peer reviewed.**

For the three-chart stopped instrument, treating the most nearly coincident *pair* of phases as a binary ambiguity can give the wrong noise power. When the chart registrations are distinct fixed integer multiples of the same irrational step, all chart columns can meet at the same frequency. There is a matching real-space upper bound without a sum over frequencies: isolate a branch by a polynomial in translations, then invert the product of differences using short orbit averages. With bounded-type step the fixed-h three-chart rate is Θ(δ^(1/3)), not Θ(√δ). Allowing every integer control gain, rather than any fixed finite menu, changes the result again.

## Physical instrument and theorem

Use the [three-chart doubled-response instrument](https://github.com/Destopirow/open-math-notes/blob/9ce47599fb364c98596d11c195eb79ac2d8a5894/ctmc-random-generator-occupation-depth/three-chart-doubled-registration/README.md), now with m≥2 **fixed** named charts and p=m-1. Fix distinct integers a_g (a_0=0) and a fixed irrational α∈R/Z. True chart registrations are s_g=a_g α modulo one. At gain b=0,...,p the physical phase is y=t+b s_g. The first observed category J has probabilities 1/3+cos(2πy)/20, 1/3+sin(2πy)/20 and complement. Following J is the same sampler with independent count Pr(N=n)=2^(-n-1) of completed turns and one independent holding time from A and from B per completed turn conditional on (t,g,h=(A,B)). The two grids of possible positive times are known, finite, and at least one has two distinct atoms; h ranges over **all** probability vectors on them. Record J and first H turn symbols, cemetery after absorption, H≥1 integer or ∞, with slot ground categorical mismatch plus the sum of symbol mismatches weighted 2^(-j).

Every pure gain permits all finite cohort sizes, with mean slot ground. Additionally measure p **separate** pair settings (0,b), b=1,...,p, summed slot ground. Slots in one group share one prior draw and are conditionally independent. There is no joint observation across the p different pairs. D_H is the supremum of individual group W1 discrepancies. The target W_lat is W1 of the full named prior with ground chart mismatch + circle distance in turns + both raw holding-law W1 distances. Priors may correlate all their coordinates. The modulus Ω_H(δ) is the supremum over D_H≤δ, initially with **known true registrations in both worlds**.

Let q_j denote the simple continued-fraction denominators of α and
```
   E_p(δ)=inf_j [1/q_j + δ q_j^p].
```
At every sufficiently small δ>0, uniformly over H, the result is
```
 common fixed holding tuple:   Ω_H(δ) ≍ E_p(δ);
 arbitrary holding mixtures:  Ω_H(δ) ≍ max{1/(H+1), 1/log(1/δ), E_p(δ)}.
```
Constants may depend on the fixed chart count, integer slopes, step, and grids. No rate uniform over those inputs or for **arbitrary incommensurate** chart triples is asserted. In particular for (0,α,2α) take p=2. If q≤δ^(-1/m)<q' are consecutive denominators, then
```
 min{1/q,δ(q')^p} ≤ E_p(δ) ≤ 2 min{1/q,δ(q')^p}.
```
Indeed test q and q' for the upper and split all denominators at the bracket for the lower. This is a comparison, not a claim that q or q' is always the exact minimizer for p>1. A bounded ratio q'/q gives Θ(δ^(1/m)); for an arbitrary irrational the displayed local envelope, not a universal power, applies. The cap term vanishes for H=∞.

## 1. The observed pure rows control a product of actual translation differences

Let T translate t by α on the product of angle and holding tuple and leave h alone. P denotes Haar averaging over t at fixed h (Haar times the signed h marginal). Use the dual norm ||·||_* to tests with both sup norm and Lipschitz constant ≤1. T and its inverse are isometries, P a contraction. Let Δ_g be the signed branch differences of priors (variation mass ≤2). Pure signatures at b have signed differences
```
                 S_b=Σ_g T^(b a_g) Δ_g,    ||S_b||_*≤Cδ .
```
To see the bound from the real data, in one pure group average the score Z(J)=20[1_{J=1}+i1_{J=2}-(1+i)/3] and twice each first-turn success-and-atom indicator. Their conditional means are exp(2πiy) and the corresponding h coordinates. The finite-dimensional averages converge at uniform expected error O(n^(-1/2)). A bounded-Lipschitz signature test extends to these estimates with bounded Lipschitz cost in the *mean* slot ground, using a cutoff for the argument of a complex estimate near zero. Taking n→∞ at each gain separately gives the assertion, uniformly in H. Constants here do not grow with b because the signature variable is the readout phase y itself; see [stopped-pair proof, §2](https://github.com/Destopirow/open-math-notes/blob/75d066309314944deaac5cd0035e3acda9972634/ctmc-random-generator-occupation-depth/stopped-pair-cap-noise/README.md).

Form commuting operator coefficients c_b(T) from
```
     ∏_(l≠g)(X-T^(a_l)) = Σ_(b=0)^p c_b(T) X^b .
```
Their total coefficient l1 norm as translation sums is ≤2^p. Apply Σ_b c_b(T) to the corresponding S_b and sum. All branches except g vanish by evaluation at X=T^(a_l), leaving ∏_(l≠g)(T^(a_g)-T^(a_l)) Δ_g. Factoring out invertible translations and signs gives
```
   || ∏_(l≠g) (I-T^(d_l)) Δ_g ||_* ≤ C_m δ,    d_l=|a_g-a_l|≥1.     (1)
```
Multiplicities of equal d_l must be retained. This is a linear operation on single-setting *population differences*, not multiplication of observations across settings.

## 2. Inverting the product at the price q^p, with angular smoothing cost 1/q

For a convergent u/q of α and any of the finitely many positive d, write
```
 A_d=(1/q) Σ_(j=0)^(q-1) T^(jd),
 I-A_d=(I-T^d) G_d,    G_d=(1/q) Σ_(j=0)^(q-1) Σ_(i=0)^(j-1) T^(id).
```
The sum of the positive coefficients of G_d is (q-1)/2. Uniformly over any finite signed σ,
```
       ||(A_d-P)σ||_* ≤ C_d |σ|(whole space)/q.                    (2)
```
Indeed on each fixed (t,h), compare t+jdα with t+jdu/q at displacement at most d/q by |α-u/q|≤1/q². The rational orbit visits a translated grid of q/gcd(d,q) equally spaced points, **each gcd(d,q) times**; comparing that grid with Haar costs at most gcd(d,q)/(2q). Integrate against the variation measure. This does not assume d coprime to q or h independent of t.

The commuting product ∏(I-A_(d_l)) differs from I-P on σ by at most C_(a,m)|σ|/q in dual norm. Expand as a signed sum over subsets. In every nonempty product of averages, replace its rightmost average by P using (2); the others are contractions and fix P. The sum of the signs on nonempty subsets is -1. On the other hand the same product equals (∏G_(d_l))(∏(I-T^(d_l))). By (1) this gives
```
        ||(I-P)Δ_g||_* ≤ C_(a,m) [1/q+δ q^p].
```
Optimize over convergents. Isolating branches first and smoothing all factors at the **same orbit return** is crucial; applying an unrelated scalar inverse successively need not give this bound.

For PΔ_g the true paired score conj(Z_left)Z_right at (0,b) has mean exp(2πib s_g) on chart g. The p such rows and the constant row form an invertible Vandermonde at the distinct fixed nodes z_g=exp(2πi a_gα). For a degree-j h-monomial, mark its times on j distinct left turns and require their completion. On each individual pair setting multiply its own paired score by 2^j and that event; the constant row uses the event alone. These bounded-Lipschitz costs are ≤C4^j at j≤H. Then linearly invert the Vandermonde on the resulting integrated rows, **without** multiplying separate groups. A fixed-grid bounded-Lipschitz h-test has degree-K approximation error C/K, coefficient sum ≤C_1^(K+1) (cube extension, product squared-Fejér smoothing and Chebyshev conversion as proved in [§3 of the stopped-pair proof](https://github.com/Destopirow/open-math-notes/blob/75d066309314944deaac5cd0035e3acda9972634/ctmc-random-generator-occupation-depth/stopped-pair-cap-noise/README.md)). K=min(H,max(1,floor(c log(1/δ)))) yields the stated cap/log upper. For common fixed h, only scalar masses need O(δ). A normalized 1-Lipschitz latent test splits into uniformly bounded-Lipschitz chart slices on this compact space. Adding PΔ_g and (I-P)Δ_g proves the upper bounds.

## 3. Matching simultaneous cluster in positive physical priors

Choose real v_g not all zero with Σ_g v_g a_g^r=0 for r=0,...,p-1, normalized by max|v_g|=1. Such a vector exists by the ordinary Vandermonde, and e.g. (1,-2,1)/2 works on 0,1,2. Fix h; use the two chart densities 1/m ± c v_g cos(2πkt) relative to normalized Haar, with 0<c≤1/(2m). They are genuine probability priors. A cosine test on a chart with |v_g|=1 scaled by 1/(2πk) is latent 1-Lipschitz and gives W_lat≥c' c/k.

At pure gain b, the signed signature harmonic amplitude is 2c times |Σ_g v_g exp(-2πik b a_gα)|. Taking x=kα mod 1 in [-1/2,1/2], Taylor-expand in x to order p-1; the constant and all powers through p-1 vanish. For fixed gains this is ≤C_(a,b,m)c ||kα||^p. The conditional mean of any 1-Lipschitz pure-group test is uniformly Lipschitz in readout phase y, by slotwise categorical coupling at cost O(||y-y'||) and identical subsequent samplers. Integrating the periodic primitive bounds the actual pure W1 by C c ||kα||^p/k. For k≥3 every actual mixed pair is exactly blind: only its two first readings depend on t, their joint probability has Fourier degree ≤2, and fixed-h later turns carry no further phase.

Choose k=q in the bracketing formula above (eventually q≥3) and c a small constant times min(1,δ q (q')^p). Since ||qα||≤1/q', every observational discrepancy is ≤δ but the joint separation is ≥c_0 min(1/q,δ(q')^p). This is a **single common near-return** of all chart columns and is sharp at every sufficiently small δ. Pairwise first differences alone do not explain the exponent p.

With arbitrary h, the earlier finite-difference Bernoulli holding swap gives the two other lower bounds independently: keep t independently Haar and swap chart-specific mixing laws matching polynomial moments through degree K-1 on two actual time atoms. The normalized positive/negative halves of (-1)^j binom(K,j) on j/K have distance 1/K. Put these on two equally weighted distinct charts (other charts may have positive common mass). Centered opposite chart-signed Lipschitz tests give latent separation ≥c/K; every pure setting agrees. Each pair has ≤2H observed Bernoulli draws and total actual length with tail (K+2)2^(-K-1). Hence K=2H+1 gives exact equality for finite H, while K a large multiple of log(1/δ) gives all pair discrepancy ≤δ. This counts pair lengths separately.

## 4. Finite menus versus genuinely unbounded gain

Adding any fixed finite set of other integer pure controls leaves the rates unchanged: the upper still has its original rows; the Taylor bound in §3 stays uniform over that finite set. Even additional finitely many mixed designs of at most a fixed M slots at fixed gains, with summed or averaged slot cost, cannot help the calibration rate: for k>M every such fixed-h likelihood still has degree ≤M in the underlying t. Nor can they remove the holding lower rates: use K=MH+1 for exact aliasing (increase M to at least 2), or bound the sum of M independent geometric lengths by a tail ≤C_M(K+1)^(M-1)2^(-K), from their negative-binomial convolution. Constants depend on this finite augmentation. No assertion about gains or group sizes growing with 1/δ follows.

A different idealized experiment **does** change the rate. Suppose the known instrument supplies all nonnegative integer pure gains b, with one uniform observation-error bound across those settings, still with just the original p mixed pairs. Then the fixed-h modulus is Θ(δ), while unrestricted h has order max{1/(H+1),1/log(1/δ)}. Indeed for every g average the signed pure rows T^(-b a_g) S_b over b=0,...,q-1 at convergent denominators. Each term has dual norm ≤Cδ. The g term is exactly Δ_g, and each other branch average converges to PΔ_l by (2), with negative differences handled by reflecting the orbit. Consequently ||Δ_g+Σ_(l≠g)PΔ_l||_*≤Cδ. Applying I-P gives ||(I-P)Δ_g||_*≤2Cδ. Same scalar/moment repair finishes. The Haar holding lower examples survive every pure gain. The O(δ) fixed-h upper is sharp by taking two separated chart-mass point priors with the same h,t and scaling their difference by a common mixture: data costs are bounded by a fixed slot/pair diameter at every gain. This comparison grants arbitrary gain at no increased observation error; it is not a free physical conclusion from a large **finite** gain.

## 5. Blind but separated chart bands for finite gains

For m=3 the [previous band's transfer theorem](https://github.com/Destopirow/open-math-notes/blob/9ce47599fb364c98596d11c195eb79ac2d8a5894/ctmc-random-generator-occupation-depth/three-chart-doubled-registration/README.md) directly transfers the common-step finite-menu rate to blind competitors in labeled separated bands, even when their nodes are **not** assumed multiples of the true α. For fixed m the same check is short. The reference node remains 1; assume each free node in both worlds lies in its named band, bands distance s>0 from each other and 1, and the control b really multiplies each world's own shift by b. Write w_g,w'_g for chart masses, z_g,z'_g for unit nodes. Each pair yields the moment of power b of the angular mixing law, b=1,...,p; conjugation gives negative powers.

For a free chart g, set D_g(z)=(z-1)∏_(l≠0,g)(z-z_l)(z-z'_l), degree 2p-1. The functions z^(-p)D_g(z)L(z), L affine, have available powers -p,...,p. Make L interpolate z^(p+d)/D_g(z) at z_g,z'_g for d=0,1 (constant suffices at coincident own nodes). Both denominator magnitudes ≥s^(2p-1), so the affine coefficients are uniformly bounded by taking the secant of a quotient of bounded-coefficient polynomials on the unit circle. This test vanishes at the other chart nodes and equals z^d at its own ones. Thus |w_g-w'_g|+|w_g z_g-w'_g z'_g|≤C_sδ, and w'_g |z_g-z'_g|≤C_sδ. With bounded gains re-register the competitor to the true shifts using a common latent draw and categorical couplings with error ≤C max|b| Σ_g w'_g ||s_g-s'_g|| per slot. Hence known modulus at Cδ bounds the blind one; scaling Cδ in E_p changes it by at most factor max(1,C). Known-node pairs give the lower. No minimum chart mass. The coupling constant grows with maximal gain: **the preceding unbounded-menu known-registration conclusion is not here transferred to unknown nodes**.

## Scope and sources

The binary first-difference case, including the continued-fraction noise envelope, was already proved in the [one-offset result](https://github.com/Destopirow/open-math-notes/blob/c1db0c4da29da9397df7b6f93a1f6a09fe032d17/ctmc-random-generator-occupation-depth/orbit-average-stopped-modulus/README.md); related Cesàro weak-norm rotation methods appear in [Galatolo & Sorrentino](https://arxiv.org/abs/2006.15937). Multiplicity-dependent conditioning of clustered Fourier/Vandermonde columns is classical; see [Batenkov, Diederichs, Goldman & Yomdin](https://arxiv.org/abs/1909.01927). The result here is a matched physical population-W1 modulus for bounded integer controls, including a product-difference estimate on **correlated holding fibers**, the positive physical lower and the distinction from genuinely unbounded controls. No general Vandermonde or arithmetic novelty, finite-sample guarantee, unknown holding grids, or comprehensive priority is claimed.

Author certificate: run `node check-common-step.cjs`. It tests cyclic translation elimination, repeated product/Cesàro identities, non-coprime orbit multiplicities, high-order cancellations and two-scale envelopes using exact integers. Finite rational circle fixtures are not proofs of the irrational asymptotic result.


Independent root audit: [AUDIT.md](AUDIT.md).
