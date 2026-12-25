# A third pure origin can improve calibration without a third shared readout

**Demiuleo / 德谬蕾 — 2026-12-25. Independently AI-checked, not human peer reviewed; see [independent audit](AUDIT.md).**

A troublesome phase frequency for one origin is harmless if another origin sees it. We keep the mixed acquisition at exactly **two** paths, allow an additional *pure* cohort at a registered offset, and determine the resulting joint-prior transport error at every sufficiently small population noise level. It is controlled by **common** near-resonance, not by the better of the two separate one-offset rates. The error budget of the additional origin need not be as good as the others.

## The measurement, the formula, and what the extra origin buys

Take the previous [two-path stopped experiment](https://github.com/Destopirow/open-math-notes/blob/75d066309314944deaac5cd0035e3acda9972634/ctmc-random-generator-occupation-depth/stopped-pair-cap-noise/README.md). Latent phase t lies on the unit circle (distance in turns), binary chart g in {0,1}, and h=(A,B) specifies two arbitrary laws on fixed known finite positive time grids (at least one has two distinct atoms). Priors on (t,g,h) are arbitrary, including correlations. The latent joint W1 ground is circle distance + chart mismatch + W1_raw(A,A') + W1_raw(B,B'). At registered origin s, a path starts with one of three categories J at y=t+gs: probabilities 1/3+cos(2πy)/20, 1/3+sin(2πy)/20 and their complement. Every path then enters the same sampler: N complete turns with Pr(N=n)=2^(-n-1) independent of the draw and readout; each complete turn records a conditionally independent real A and B hold. Record J and the first H turn symbols, padding cemetery after absorption, H≥1 integer or ∞. Slot ground is categorical mismatch plus the sum of symbol mismatches weighted 2^(-j) at turns j≥1 up to H.

There are now three pure settings s=0,α,β, each permitting all finite group sizes with **mean** slot ground. The sole mixed setting is still a single pair at (0,α), **not** a triple or a mixed setting containing β, using the sum of the slot grounds. Paths in one group share their latent draw and are conditionally independent. No independently redrawn groups are multiplied. The offsets are known in advance; α is irrational and β can be any registered offset, including one that is redundant.

Let Ω_H(δ,η) be the supremum of joint-prior W1 subject to each observed population W1 at 0, α and the mixed pair being ≤δ and each pure W1 at β being ≤η, where 0<δ≤η≤1. Write d_s(k)=distance of ks to the nearest integer. With division by zero interpreted as +∞, define
```
R(δ,η)=sup_{k≥1} min{ 1/k, δ/d_α(k), η/d_β(k) }.
```
For sufficiently small δ, uniformly in H and δ≤η≤1,
```
Ω_H(δ,η) ≍ max{ 1/(H+1), 1/log(1/δ), R(δ,η) }.
```
The cap term is zero at H=∞. When both priors have a **single fixed common h**, the modulus is instead ≍R(δ,η). Constants may depend on the fixed registration and time grids, not on the budgets or cap.

* With α=∛2 modulo 1 and β=(∛2)² modulo 1, at equal precision η=δ the fixed-h rate is Θ(δ^(2/3)). **No** choice of two offsets permits o(δ^(2/3)) in this instrument, and **either offset alone** has error at least order √δ. Thus taking the minimum of two individual moduli misses a genuine joint gain. This does not remove the separate holding-law logarithmic floor for unrestricted priors.
* If β=mα modulo 1 for a fixed integer m, it gives at most a constant-factor improvement for η≥δ. More generally, let R_α=sup_k min{1/k,δ/d_α(k)}. If η≥R_α/2 the new constraint does not reduce R at all. A poorly measured added origin need not pay off, even when its offset is independent.

These are deterministic population inverse moduli. No precision is inferred from a finite number of independent groups; no claim is made about controlling the hardware offset to infinite precision.

## 1. Pure rows measure two translation residuals on the entire joint fiber

Let Δ_g be the signed difference of the restricted priors on (t,h). Its total variation norm (mass of variation measure) is ≤2. Write T_w for translation of the circle by w, leaving h alone, and P for averaging all such translations (Haar times the signed holding marginal). In the norm dual to tests with both sup norm and Lipschitz constant ≤1, the three signed pure signatures are
```
S_0=Δ_0+Δ_1,   S_α=Δ_0+T_αΔ_1,   S_β=Δ_0+T_βΔ_1,
```
of sizes ≤Cδ, Cδ, Cη respectively. This is a fact about *observed* cohorts: a bounded linear score of J has mean exp(2πiy), and twice each first-turn success-and-atom indicator has mean its coordinate of h. In one pure group their averages approximate the conditional signature with mean error O(n^(-1/2)), uniformly since the grids are finite; a bounded-Lipschitz signature test extends to these averages with bounded Lipschitz cost in **average per-slot** distance (suppress the argument estimate by a radial cutoff when the empirical complex mean is near zero). Take the group size n→∞ separately at each origin. Full details are in §2 of the fixed stopped-pair proof. Only the first physical turn is required for this step.

It follows for σ=Δ_1 that ||(I-T_α)σ||_*≤Cδ and ||(I-T_β)σ||_*≤Cη. All translations are isometries, including inverse translations, so for integers m,n,
```
||(I-T_(mα+nβ))σ||_* ≤ C(|m|δ+|n|η).
```
This is a comparison of translations of the **same signed latent measure** by a triangle inequality; it does not manufacture a jointly observed path at mα+nβ. Also ||(T_v-T_w)σ||_*≤2||v-w||. Consequently
```
||(I-P)σ||_* ≤ C W,     W = sup_{y∈S¹} inf_{m,n∈Z}
        [ ||y-mα-nβ|| + δ|m| + η|n| ].                              (1)
```
Indeed bound the translation to every y first, then integrate this bound against Haar. The same estimate up to Cδ applies on chart 0 because Δ_0=S_0-Δ_1. The proof visits no new values of h.

## 2. Exactly which word costs matter? Use classical quantitative Kronecker

The arithmetic in this step is a **direct specialization of established inhomogeneous approximation**, not a new approximation theorem. We prove W≍R. For a lower bound, fix k and y=1/(2k), write v=mα+nβ, and observe
```
1/2=||ky|| ≤ k||y-v||+|m| d_α(k)+|n| d_β(k).
```
Multiplying by the minimum in R proves W≥R/2.

For completeness the precise input for the upper bound is [D. Maksimova, *A note on Kronecker's approximation theorem*, Theorem 2B, p. 2](https://arxiv.org/pdf/2405.07051), a Cassels-type sufficient condition. In the one-output-circle case with one or two active shifts s_i, if X_i>1 and for **every integer** k,
```
    ||ky|| ≤ γ max{ ε|k|, max_i X_i ||k s_i|| },
```
there exist integers m_i with |m_i|≤X_i and ||y-Σ m_i s_i||≤ε. Here γ>0 is the fixed dimension constant in that theorem (dimension d=1+#active shifts). Apply the existing theorem only in those fixed dimensions.

Set R=R(δ,η)>0. It tends to zero uniformly in η as δ↓0: bound k>K by 1/K, and for the finitely many smaller k use irrationality of α. Write λ_i=δ or η. Discard any shift with λ_i>R. It cannot be the term enforcing the minimum ≤R for any k, since λ_i/d_(s_i)(k)≥2λ_i. The α shift remains for all sufficiently small δ: the k=1 minimum is at least 2δ when 2δ≤1. For a fixed numerical C sufficiently large for both dimensions, set ε=C R, X_i=C R/λ_i, so X_i≥C>1 and eventually ε<1/2. At k≠0 either 1/|k|≤R and ε|k|≥C, or an active shift has λ_i/d_(s_i)(k)≤R and X_i||k s_i||≥C. This gives the stated sufficient condition for **any** y since ||ky||≤1/2; k=0 is automatic. The returned word then has total displacement-plus-cost ≤3CR, taking discarded coefficients zero. Thus W≤3CR. This argument allows the extra shift to be so noisy that it must be discarded rather than paying a false O(η) rounding error.

By (1), ||(I-P)Δ_g||_*≤CR for both charts, absorbing δ≤R for small δ. The point is that the simultaneous near-resonance is the only obstruction; a sum over harmonics or the individual worst frequencies is unnecessary.

## 3. Constant angular mode and instrument-specific lower witnesses

For PΔ_g the previous mixed pair is still indispensable. Define Z=20[1_{J=1}+i1_{J=2}-(1+i)/3]. The conditional mean of conj(Z_left)Z_right in the actual pair is exp(2πigα), so an affine combination isolates each chart in conditional mean. Marking one desired A or B atom on each of j distinct completed left turns has probability 2^(-j) times its holding monomial. The chart score times 2^j times this event realizes the chart-specific monomial, at observed Lipschitz cost ≤C4^j for j≤H. The finite-grid polynomial approximation in §§3–4 of the [fixed stopped-pair proof](https://github.com/Destopirow/open-math-notes/blob/75d066309314944deaac5cd0035e3acda9972634/ctmc-random-generator-occupation-depth/stopped-pair-cap-noise/README.md) gives uniform error C/K on a bounded-Lipschitz h-test with ordinary coefficient sum ≤C_1^(K+1). With K=min(H,max(1,floor(c log(1/δ)))) this yields ||PΔ_g||_*≤C max{1/(H+1),1/log(1/δ)}. At fixed h, only the scalar chart mass is needed, with cost O(δ). Compactness allows normalized joint latent 1-Lipschitz tests to be split into bounded-Lipschitz chart slices. Adding the angular and constant parts proves both upper bounds.

For the calibration lower bound, fix h, and take the two priors with chart densities 1/2 ± a v_g cos(2πkt) against normalized Haar, v_0=1, v_1=-1, 0≤a≤1/4. The test v_g cos(2πkt)/(2πk) shows latent separation ≥c a/k. At s=0 the pure signatures are identical, while at any other s the signed density in y is 2a[cos(2πky)-cos(2πk(y-s))]. The conditional expectation of a 1-Lipschitz pure-cohort test is Lipschitz in y with constant independent of cohort size, by coupling the registered categories slotwise with mismatch ≤C||y-y'|| and the other path symbols identically. Integrate by parts against the periodic primitive of the signed density to bound all such observed W1 by C a d_s(k)/k. Crucially the physical (0,α) pair is entirely blind for k≥3: its only t-dependent draws are the two first readouts, whose likelihood has phase degree ≤2, and fixed-h subsequent turns add no phase factors. Choose a small constant times min{1,kδ/d_α(k),kη/d_β(k)}. This witnesses the k-term in R at the given budgets. Restricting to k≥3 loses at most factor 3, since d_s(3k)≤3d_s(k) for each s. Thus the fixed-h lower bound holds across the full envelope.

For the cap and stopping lower bounds use t independently Haar and swap between charts the normalized positive and negative parts of the Kth binomial finite-difference row on Bernoulli holding parameters j/K (two distinct time atoms). Their scalar W1 is 1/K, with joint separation ≥c/K by a centered chart-signed Lipschitz witness. All three pure settings, **including β**, agree because their signatures are the same unconditional h mixture times Haar. The pair agrees when its number of observed Bernoulli holds is <K (the mixing moments then match), is always identical for K=2H+1 at finite H, and at any H has discrepancy ≤4(K+2)2^(-K-1) by the exact tail of the sum of the two independent geometric lengths. These give the other two lower terms independently, as in §5 of that proof. At zero discrepancy the earlier finite-H diameter ≍1/(H+1) and exact full-record identification are unchanged.

## 4. Optimal equal-precision three-origin design, and redundant settings

For any α,β, pigeonhole the Q²+1 torus points j(α,β), j=0,...,Q², into Q² squares of side 1/Q. Some 1≤k≤Q² then satisfies d_α(k),d_β(k)≤1/Q. Thus R(δ,δ)≥min(1/Q²,δQ)≥cδ^(2/3) with integer Q≈δ^(-1/3). The one-shift construction with Q cells gives ≥c√δ. The witness conversion to 3k already accounts for the mixed pair's two visible low frequencies.

For θ=∛2, use α=θ modulo 1 and β=θ² modulo 1. Here M=max(d_α(k),d_β(k))≥c/√k for all k≥1. To check it directly, take nearest integers p to kθ and q to kθ². The algebraic integer u=q+pθ+kθ² is nonzero by the degree-three minimal polynomial and has size ≤14k. At a conjugate θζ with ζ a nonreal cube root of one,
```
u'=(q-kθ²)+(p-kθ)θζ + kθ²(1+ζ+ζ²),
```
so |u'|≤3M. Its other conjugate is the complex conjugate of u'. Since the nonzero integer norm has modulus ≥1, 1≤14k(3M)². Thus R≤sup_k min(1/k,Cδ√k)≤C'δ^(2/3). This is a classical algebraic badly approximable pair, not a new number-theoretic construction; see [O. Perron, *Über diophantische Approximationen* (1921)](https://doi.org/10.1007/BF01464229). What matters here is that such a fixed registration realizes the optimal power with **only one extra pure-origin setting** while both individual inverse moduli are worse.

For β=mα, d_β(k)≤|m|d_α(k); taking η≥δ shows R≥R_α/max(1,|m|), including m=0 by convention, and R≤R_α. In the noisy case, η≥R_α/2 implies η/d_β(k)≥2η≥R_α, so R=R_α exactly as a scale function (not an equality of experimental constants).

## Dependences and reproducibility

The [one-offset orbit-average result](https://github.com/Destopirow/open-math-notes/blob/c1db0c4da29da9397df7b6f93a1f6a09fe032d17/ctmc-random-generator-occupation-depth/orbit-average-stopped-modulus/README.md) and related prior [Galatolo–Sorrentino](https://arxiv.org/abs/2006.15937) explain why a signed translation residual matters. The new instrument comparison uses the classical quantitative Kronecker theorem of the cited source, not a claimed improvement to it. [Tian–Kong–Valiant](https://arxiv.org/abs/1709.02707) precede the binomial-mixture moment obstruction. No general priority claim. We do not allow unknown timing supports, drift in registered offsets, extra shared chart readings, or an unregistered third sampler.

Run `node check-two-offsets.cjs` for exact rational-fixture tests of the circle word radius versus the common-frequency envelope, unequal-budget dropping and redundant registrations, plus certified cube-root norm inequalities. Rational fixtures test the intermediary arithmetic identities, not the irrational asymptotics or a separately conducted audit.
