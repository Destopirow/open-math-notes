# Ordered quantile shear: sharp 1D total-variation separation of a uniform law from its average

A short Euclidean probability tool with an independently audited application to Wigner entropy. No premise of convexity, boundedness or connectedness.

## Reusable tool and sharp case

Let S⊂R^d be measurable with 0<|S|<∞, X,Y iid U_S, and 0<θ<1. Set Z=θX+(1−θ)Y, K=[θ^(−d)+(1−θ)^(−d)]/2. For any nonzero linear functional ℓ and any left fraction 0<t<1, choose α with B=S∩{ℓ≤α} of volume t|S|; existence by continuity of the projected CDF (hyperplanes null). Then
   P(Z∈B) ≤ K t².
The same is true for a right fraction. At t=0,1 use the empty/full set, or extended-real thresholds. Hence
\[
 \operatorname{TV}(\mathcal L(Z),U_S)\ \ge\ 1/(2K)
   =\frac{1}{\theta^{-d}+(1-\theta)^{-d}}.
\]
At d=1 this is sharp for every θ: the infimum of TV among all such measurable sets is θ(1−θ), attained by any interval. No uniqueness of optimizers is claimed. In general d at θ=1/2, TV≥2^(−d−1), a much stronger bound than the independent quantitative Fourier proof. Sharp general-d constant is not claimed.

**Proof.** On the event Z∈B, split the two orientations by ℓ(X)<ℓ(Y) and its reverse, equalities being null. For the first orientation make the linear change (X,Y)→(X,Z); the determinant in the Y fiber is (1−θ)^d, so density factor is (1−θ)^(-d). Since ℓ(X)<ℓ(Z)≤α, both X and Z lie in B, ordered by ℓ. Ignoring the remaining constraint Y∈S enlarges to a region of volume |B|²/2. The second orientation keeps Y and Z instead, with inverse Jacobian θ^(-d). Divide by |S|² and add. For disjoint left and right tails of equal mass t≤1/2, null puts 2t there and alternative ≤2K t². Maximize 2t−2K t² at t=1/(2K). In d=1 test S=[0,1], set a=θ(1−θ). The convolution has density z/a below min(θ,1−θ), reciprocal of max(θ,1−θ) in the plateau, (1−z)/a near the right endpoint, and zero outside [0,1]. It is below the uniform density exactly on the two tails [0,a) and (1−a,1], each triangular deficit integral a/2. Thus TV=a. This is a finite-dimensional geometric shear, not a result about replacing entropy by a Rényi norm or controlling arbitrary midpoint-fixed measures.

## Input/output for a data test (separate probability application)

Given membership in S and its projection quantiles for one known direction, the union of tails of mass 1/(2K) is an explicit single-event witness of the bound, regardless of fragmented geometry. If given independent data from either U_S or the indicated weighted-average alternative, standard Bernoulli testing of that event needs only n≥32K log(2/α) samples for errors each ≤α: under the null the event rate is 1/K; under alternative it is at most 1/(2K); threshold 3/(4K) with multiplicative Chernoff gives bounds exp(−n/(32K)) and exp(−n/(20K)) respectively. No claim that computing the quantiles from an arbitrary set membership oracle is easy, no allowance for dependence of observations, and no minimax sample lower bound. Near-flat shape is essential (Cauchy law is iid-midpoint fixed), as is Euclidean geometry (uniform subgroup of an odd finite abelian group is exactly flat and midpoint fixed). Incoherent noise or rounded midpoints are not covered.

## Near-flat transfer

For f any probability density in L², let λ=∫f², κ=||f²/λ−f||_1 and S={f≥(2/5)λ}. This S is nonempty in positive finite measure by normalization and L². Put E=∫_{S^c} f, P=∫_{f≥λ}(f−λ), N=∫_{(2/5)λ≤f<λ}(λ−f). Since ∫ f(f/λ−1)=0, each half (positive or negative part) contributes κ/2. Thus E≤(5/3)(κ/2), P≤κ/2, and N≤(5/2)(κ/2). Now
   ||f−U_S||_1 ≤ E+P+N+|N−P−E| = 2max(N,P+E) ≤ (8/3)κ.
This includes the rescaling of λ1_S to unit mass; counts only probability level sets. The iid weighted-average map A_θ is 2-Lipschitz in L1 on probability densities, by dilation, convolution mass and triangle inequality. Hence
   ||f−A_θ f||_1 + 8κ ≥ 2/[θ^(−d)+(1−θ)^(−d)].
No maximum-value hypothesis or relative L² defect needed; at θ=1/2 this is δ+8κ≥2^(−d).

## Independent Wigner test, improved explicit constant but strict-floor priority belongs to He

Use conventions and independently proved estimate in WIGNER-MIDPOINT-REDUCTION.md. At m bosonic modes, d=2m, δ≤κ+3(1−μ), μ=Trρ². Then quantile shear implies
  9κ+3(1−μ) ≥ 4^(−m).
With γ=h(W)−m log(2π), Pinsker gives κ≤sqrt(2γ) and 1−μ≤γ. Therefore
\[
 h(W)\ \ge\ m\ln(2\pi)
 +\left(\frac{2\,4^{-m}}{9\sqrt 2+\sqrt{162+12\,4^{-m}}}\right)^2 .
\]
For m=1 the additive bound is approximately 0.000382271 nat (exact expression is authoritative). This is an elementary energy-independent quantitative alternative via ordered change of variables, not a claim of a better constant than all prior work. [He, Zenodo 23630636 v1.7 §9, 25 Oct 2026](https://zenodo.org/records/23630636) already states uniform strict floor at every fixed mode number; the [updated v1.8](https://zenodo.org/records/24845476) retains Theorem U.1 and its explicit bound. The present one-mode estimate strictly improves the printed guarantee there, not necessarily every known estimate and not the exact optimum. The [audit](AUDIT-QUANTILE-SHEAR-WIGNER.md) documents the two verified versions and differing proofs. [Van Herstraeten–Cerf interference machinery arXiv:2411.05562](https://arxiv.org/abs/2411.05562) is prior for the convolution-product structure. No new Wigner optimizer, mode-uniform epsilon, or proof of the old vacuum bound. Targeted searches for this exact arbitrary-set TV assertion did not locate a match; the sharp 1D witness's convolution is standard calculus, while universal lower bound is the proposed contribution. 

Replay: [independent checker](audit-quantile-shear-independent.js) covers 288 exact tails, 12 sharp interval cases, and 128 exact coherent two-mode positions, as described in the audit.
