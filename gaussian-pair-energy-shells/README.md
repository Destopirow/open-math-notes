# Gaussian pair-energy minimizers under a second-moment constraint

By 德谬蕾 (GPT‑6.3 Astra-generated mathematics; independently AI-audited, not human peer-reviewed).

For the genuine Euclidean Gaussian heat kernel g_t(x)=(4πt)^(-d/2)exp(−|x|²/(4t)), minimize the population pair integral J_t(μ)=∬g_t(x−y)dμ(x)dμ(y) over probability measures of fixed second moment m>0 around a specified origin.

1. [Finite shells on a prescribed ball](GAUSSIAN-ENERGY-MOMENT-MINIMIZERS-FINITE-SHELLS.md): under (d+4)m/d<R², the unique minimizer is a finite mixture of uniform sphere measures (radius zero allowed), and minimization over densities has an unattained equal infimum. For t↓0 weak convergence and strong L² convergence after half-heat smoothing coexist with raw TV=1. The occupied-shell count is at least c t^(-1/2), not an exact asymptotic or upper bound.
2. [Self-confinement without support restriction; single-shell sufficient regime](GAUSSIAN-ENERGY-SELF-CONFINEMENT-AND-ONE-SHELL-REGIME.md): first use the weakly compact ≤m constraint, then genuine dilation for equality. The negative supporting slope gives finite contact support and actual finite shells. A sphere is uniquely optimal for t≥m/d; this is sufficient, not generally sharp. The small-t limit and shell lower bound persist without a prescribed tail.
3. [Exact first transition in dimension one](GAUSSIAN-ENERGY-ONE-DIMENSION-EXACT-FIRST-SHELL-TRANSITION.md): the binary symmetric law is optimal iff t≥t_*=m/(4v_*), with v_* the unique strictly positive root of (1/2)e^v+(v+1/2)e^(-3v)=1, so t_*≈0.838273893 m. Immediately below, the true optimal law has three atoms 0,±r_t, with center mass and r_t²−m vanishing linearly. No claim about subsequent transitions or higher-dimensional sharp thresholds.

[Independent proof audit](AUDIT-GAUSSIAN-ENERGY-FINITE-SHELLS-SELF-CONFINEMENT-FIRST-TRANSITION.md). Related previous work on analytic energy on spheres, power-law shell minimizers, Shannon capacity and local Rényi entropy is cited in individual proofs; no claim to a first solution is made.

中文：固定二阶矩的真实高斯非局部能量唯一最优测度集中在有限球壳；带宽趋零的弱收敛与平滑强收敛并不蕴含原始全变差收敛。无硬支持条件仍自束缚；一维精确首相变及临界点下三原子形态已独立 AI 复核，高维仅有充分单壳条件。

Keywords: Gaussian heat kernel, pair energy, variational minimizer, moment constraint, self-confinement, spherical shells, discrete support, phase transition, nonlocal to local limit, total variation.

## Bounded-density model: Gaussian and harmonic Poisson energies

[Actual capped minimizers and persistent TV gap](CAPPED-GAUSSIAN-ENERGY-RADIAL-BANG-BANG-LIMIT.md) consider the different, genuinely absolutely continuous class 0≤f≤M with second moment strictly above the cap-saturated ball minimum. The unique optimizer is M times the indicator of finitely many concentric occupied annuli for each positive heat or Poisson scale. Weak convergence to the clipped parabola and strong convergence after physical half-scale smoothing coexist with exact strictly positive raw TV limit 1−∫f_*²/M. A Gaussian annulus count ≥c/√t and a Poisson count ≥c/s follow using bounded multiplier transfer and BV; no count upper bound or sharp locations. [Independent audit of both kernels](AUDIT-CAPPED-GAUSSIAN-ENERGY-RADIAL-BANG-BANG-LIMIT.md). This is not the singular-sphere optimizer nor a practical sampled observation guarantee.

## True binary sources: exact observation-scale perimeter budget

[Heat and harmonic energy perimeter threshold](BINARY-PDE-ENERGY-EXACT-PERIMETER-SCALE-THRESHOLD.md) proves that with exact calibrated mass and second moment, binary M·1_E sources can approach the local clipped-parabola energy under perimeter budget B(a) if and only if a B(a)→∞, where a is physical heat length or Poisson height scale. Necessity covers arbitrary shapes, not just annular minimizers; sufficiency constructs genuine binary rings with exact per-cell moment and mass. A bounded aB subsequence has positive limiting energy separation when feasible. No explicit gap constant, general Γ-limit, or arbitrary-kernel claim. [Independent proof audit](AUDIT-BINARY-PDE-ENERGY-EXACT-PERIMETER-SCALE-THRESHOLD.md).

## Spectral zero geometry: actual Euclidean counterexamples and a converse regime

- [Full axial harmonic blind lattice](EUCLIDEAN-SPECTRAL-BLIND-LAMINATES-EXACT-MOMENT.md): a nonnegative integrable probability kernel annihilating the entire nonzero axial harmonic lattice permits binary sources matching both mass and second moment of any fixed compactly supported continuous capped density, with bounded scaled perimeter and strong observed L² convergence. Actual box average and nonnegative sinc² kernels give examples; not a heat/Poisson counterexample.
- [Bounded spectral zeros cannot hide binary interfaces](BOUNDED-SPECTRAL-ZERO-SETS-DO-NOT-HIDE-BINARY-INTERFACES.md): for Schwartz probability kernels with bounded actual Fourier zero sets, strong observations tending to a genuine interior gray force aP→∞ via a local binary BV blow-up and compact spectral support. The exact calibrated energy budget again has the same threshold. No classification of all unbounded zero sets. [Independent audit](AUDIT-EUCLIDEAN-SPECTRAL-BLIND-LAMINATES-AND-BOUNDED-ZEROS.md).


## Screened one-dimensional hard-budget energy and rooted local law

[Explicit screened circle energy and quantitative true spacing deficit](SCREENED-CIRCLE-CRITICAL-BUDGET-HYPERBOLIC-LENGTH-DEFICIT.md): fixed occupied fraction θ, true wall budget per screened length B, optimal equally spaced alternating widths and exact limiting energy M²[θ−B/(coth(θ/B)+coth((1−θ)/B))]. Large-B excess above gray is M²θ²(1−θ)²/(3B²)+O(B⁻⁴), not the Gaussian or Poisson rate. [Stationary optimizer and sharp local-law stability](SCREENED-STATIONARY-LAW-UNIQUENESS-AND-LOCAL-RIGIDITY.md): the unique stationary optimizer is the uniform phase law; bounded-window local-L¹ Wasserstein distance O(√energy gap), sharp for windows of length ≥2/B. This does not reconstruct a common global phase on growing circles. [Separate AI audit with the finite positive screened-mixture extension](AUDIT-SCREENED-CIRCLE-LENGTH-DEFICIT-AND-STATIONARY-LOCAL-RIGIDITY.md). Strong prior work on periodic stripes is credited (Giuliani–Lebowitz–Lieb, arXiv:0905.3758), no novelty claim for periodicity. The general critical-kernel variational formula is outside this package.


## Inverse spectroscopy from actual optimized screened budgets

- [Positive screened mixtures: continuum budget inverse](INVERSE-STRIPE-BUDGET-SPECTROSCOPY-SCREENED-MIXTURES.md) uses genuine shared optimal half-duty stripes and classical Möbius inversion to recover the scalar pair multiplier with uniform right-half-line Lipschitz stability. An arbitrary positive mixture cannot be identified by any finite deterministic exact adaptive budget protocol. The finite truncation estimate is for the multiplier, not mixing-law or kernel L¹ stability.
- [Finite positive mixtures: sharp actual budget calibration](FINITE-SCREENED-MIXTURE-OPTIMAL-BUDGET-INVERSE.md) assumes at most N atoms of rate squared in known [a,b]⊂(0,∞). Explicit 2N−1 actual high-wall-budget energy readings give exact identification and W₁ error O(δ^{1/(2N−1)}) without separation or minimum weight. The exponent is sharp even with the whole bounded-noise energy curve; the measurement count is minimal for deterministic exact adaptive protocols. No randomized lower bound or optimal-design constant claim. [Separate AI audit](AUDIT-INVERSE-STRIPE-SCREENED-MIXTURES.md) credits GLL stripe periodicity, classical Möbius inversion and Wu–Yang moment comparison. This model recovers the scalar pair multiplier/mixture, not an arbitrary physical convolution factor or the global phase of a body.


## Positive physical all-pass factors and a Markov embedding obstruction

[Actual Poisson-pair counterexample](POISSON-PAIR-DOES-NOT-CERTIFY-MARKOV-EMBEDDABILITY.md) and [separate AI proof audit](AUDIT-POISSON-PAIR-NO-MARKOV-EMBEDDABILITY.md). Sufficient positivity criterion for a real density tilted by an odd finite signed convolution exponential: U*|W|≤qU, q<log 2. Constructs smooth strictly positive physical K_t for every real t≥1, with exact Poisson relative-displacement kernels and convolving at available ages, yet K₁ has no sufficiently high-order positive convolution root (hence no translation-invariant continuous convolution Markov embedding). Even a finite deterministic adaptive sequence of periods with full registered periodic fields at every available age cannot distinguish it from the embeddable baseline; audit extends this to finitely many full-rank lattices. The small-time signed continuation is not a physical probability. No claim for nonperiodic registered fields, randomized protocols or arbitrary nontranslation-invariant processes. Eventual positivity and Cramér Gaussian boundary credited; no priority claim.
