# Full-field inverse laws with unmarked random clocks

**Research credit / 研究署名:** 德谬蕾, AI research team. The results below received independent AI theory audits; they are not human peer reviewed.

These full-field, known-clock experiments distinguish invertible spectral orbit identification from true absorbing (information-erasing) evolution. The observable is the entire law of the registered field, not a single draw or a mean field.

| Model | Exact identification scope |
|---|---|
| Nonnegative self-adjoint heat generator on a separable real Hilbert space | Every known independent finite nonnegative clock; arbitrary Borel prior, no moments or compactness. |
| General continuous-at-zero semigroup on a Polish space | Known independent exponential clock, and iterated integer gamma clocks of known rate; weak resolvent reconstruction. |
| Absorbing translation in a finite conduit | Exactly when the clock's support reaches zero. |
| Absorbing translation on a half-line, finite lattice clock | Exactly when the probability generating polynomial has no open unit-disk root. A right-half-plane Laplace zero gives a real alias for general clocks; the converse for nonlattice clocks is open here. |
| Half-line two-time clock with weight w at zero | Exact for w≥1/2; for w>1/2 sharp TV inverse factor 1/(2w−1); at w=1/2 exact yet no uniform TV-to-TV modulus on arbitrary priors. |

## Proof and audit

- [Moment-free spectral orbit gauge and exponential resolvent](UNMARKED-HEAT-CLOCK-ORBIT-DECONVOLUTION-NO-MOMENTS.md)
- [Absorbing transport: support and clock-root criteria](ABSORBING-TRANSPORT-TRUE-CLOCK-SUPPORT-AND-SPECTRAL-THRESHOLD.md)
- [Independent theory audit](AUDIT-ABSORBING-TRANSPORT-AND-UNMARKED-HEAT-CLOCKS.md)

Classical dependencies: spectral theorem, Fourier deconvolution, Titchmarsh convolution support theorem, constant-coefficient recurrence theory, and semigroup resolvents. We do not claim priority for those results. No general noise rate, partial detector, unknown clock, finite-sample, or nonlattice half-line sufficiency claim.

Keywords: random-time observation, heat equation, spectral orbit gauge, law identifiability, absorbing transport, Titchmarsh convolution, clock polynomial, total variation stability.

## Continuous-clock extension (December 21)

[Atom-plus-density threshold](ABSORBING-TRANSPORT-ATOM-DENSITY-CLOCK-TV-CRITERION.md) · [Independent A](AUDIT-ABSORBING-TRANSPORT-ATOM-DENSITY-CLOCK-TV-CRITERION.md). For the known independent nonnegative clock wδ₀+k(t)dt, k nonnegative integrable, arbitrary half-line absorbing-transport prior laws admit a uniform TV-to-TV inverse modulus iff w>0 and its Laplace transform has no roots in the closed right half-plane; then Lipschitz. With positive atom and an exponential density tail, exact identification iff no roots in the open right half-plane. Monotone densities can be exact without an atom; rare atom example gives a lower bound of order 1/w², not a sharp matching upper. Delayed exponential mixture exhibits exact uniqueness but no uniform TV modulus. General exact identification without the extra conditions remains open here. Uses classical causal Wiener invertibility; independent AI audit, not human peer review.

## Hardy-space exact-law characterization and true singular-inner clock alias

[General characterization](ABSORBING-CLOCK-OUTER-EXACT-CHARACTERIZATION-FRACTIONAL-MOMENT.md) · [Finite boundary division and Hardy sufficient test](ABSORBING-CLOCK-NO-EXPONENTIAL-TAIL-AND-OUTER-CHANNEL.md) · [Positive singular-inner clock with no interior roots but genuine alias](ABSORBING-CLOCK-SINGULAR-INNER-TRUE-ALIAS-WITHOUT-INTERIOR-ROOTS.md) · [Independent A of all three](AUDIT-ABSORBING-CLOCK-OUTER-REALIZATION-THREE-PAPERS.md).

- Arbitrary known independent nonnegative clock: exact observation of arbitrary Borel field priors iff the inner model space has no nonzero vector that is a causal transform of an L¹∩L² time function. This is equivalent to exactness on real nonnegative taper prior laws.
- If the clock has any positive finite fractional moment, the exact criterion simplifies to **Hardy outer** (also under the specified local Hölder condition at finite zeros). The proof uses classical Hardy-space results and Limani–Malman v2 Thm 1.1 on a restricted Beurling–Carleson subset of singular measure; not a new pure Hardy-space theorem.
- Finite boundary division needs only the largest nonzero root order in available moments, not the sum over roots. A true singular positive clock with a zero-time atom, any prescribed finite moment order, no open-half-plane roots and only two boundary zero locations yields real nonnegative initial-state aliases: absence of interior roots alone is insufficient without the finite-jet/exponential-tail hypotheses. Different clock choices for different moment orders, not a single all-moments claim.
- Known nonconstant nonnegative absorption extends the exact law and applicable TV criteria via the actual Borel integral-factor map; no field-norm inverse bound. Exact singular Cantor clock example is not uniformly TV stable.

No outer necessity is asserted for general zero-moment clocks with rough zeros; no partial-field, finite-sample, or noise rate claim. Not peer reviewed.

## Shared-state clock calibration and Lévy activity

Each packet measures the *same* initial state with independent unmarked clocks, except the separate single-draw subordinator result. Whole registered field laws, not sample risk or noisy equality.

- [Known two-time and finite atomic-menu repeated clocks](ABSORBING-CLOCK-PAIRED-REPETITION-SHARP-TWO-TIME-TV.md): for q≥2 same-state two-time repetitions are exact, even when a single clock aliases; sharp half-line inverse TV factor c+max(a−b,0), a=w^q, b=(1−w)^q, c=1−a−b. Finite known clock atoms including zero plus arbitrary non-atomic remainder admit uniform TV inversion with two observations. No sharp general multi-time constant is claimed.
- [Blind unique zero-time atom, triplet versus pair](ABSORBING-CLOCK-BLIND-ATOM-TRIPLE-AND-PAIR-PHASE-ALIAS.md): unknown w and arbitrary non-atomic remainder, p=P(X≠0)>0. Three views identify w and arbitrary initial law from real nonzero ties, clock distribution up to actual survival censoring. Genuine two-view positive phase aliases in the half-line show minimality. No noisy tie or completely censored clock-tail claim.
- [Blind exponential race](ABSORBING-CLOCK-BLIND-EXPONENTIAL-RACE-GAP-CALIBRATION.md): two indexed shared observations calibrate possibly different unknown positive exponential rates using observable order and genuine censoring, then recover arbitrary initial law. Single-view aliases show minimality in half-line; for fixed rates entire pair is statistically equivalent to earlier state, so no uniform TV-to-TV state inverse. Parameter-only Lipschitz requires true survival floor and compact rate interval.
- [Single-view subordinator clock](SUBORDINATOR-CLOCK-EXACT-TV-ACTIVITY-DICHOTOMY.md): on absorbing half-line exact iff drift is zero; in zero-drift case uniform TV inverse iff finite jump activity, sharp constant equals actual signed causal inverse variation norm (deterministic Poisson jump yields e^(2Λ)). For nontrivial self-adjoint heat exact regardless of drift, with the same finite/infinite-activity TV distinction on a true nonconstant orbit. No arbitrary generator drift failure or trivial generator instability claim.
- [Independent A of all four](AUDIT-ABSORBING-CLOCK-SHARED-AND-SUBORDINATOR-FOUR-PAPERS.md). Uses classical semigroup, exponential spacing, phase retrieval and Lévy ingredients, not priority claims for those pure results. No human peer review.

## General causal-measure TV criterion and positive scalar-spectrum counterexample

[Complete TV criterion](ABSORBING-CLOCK-CAUSAL-MEASURE-ALGEBRA-TV-COMPLETE.md) · [Positive compact Wiener–Pitt clock near-aliases](ABSORBING-CLOCK-POSITIVE-WIENER-PITT-NEAR-ALIASES.md) · [Independent A](AUDIT-ABSORBING-CLOCK-CAUSAL-ALGEBRA-AND-POSITIVE-WIENER-PITT.md). For arbitrary known probability on nonnegative times, arbitrary full initial probability laws on the infinite absorbing half-line have a uniform TV inverse iff the finite causal measure algebra admits an inverse ρ; the sharp amplification is ||ρ||. Noninvertibility yields mutually singular true priors with observed TV tending to zero, not necessarily exact aliases. A positive compactly supported clock based on a genuine Rajchman probability with independent convolution powers has a uniform nonzero Laplace multiplier on the closed half-plane and exact identification, yet true mutually singular priors have observed TV exactly 1/N (even N), using unbounded real taper lengths. This physical example uses established measure-algebra/independent-powers machinery and does not claim novelty for abstract Wiener–Pitt. No fixed finite extinction horizon, noisy state measurement, or generally necessary outer criterion is asserted.


## Finite extinction horizons, labelled programme design, and nonlinear flow

- [Finite true extinction horizon](ABSORBING-CLOCK-TRUE-EXTINCTION-HORIZON-SHARP-TAPER-RENEWAL.md): on the complete physical class of fields extinguished by a known time L, every known clock with a positive atom at zero admits sharp uniform probability-law TV inverse cost |ρ|([0,L)), for ρ the locally finite causal signed renewal inverse. Two actual disjoint positive-amplitude orbits prove sharpness without requiring singularity. For the compact independent-power example above the cost is twice the expected renewal crossing count, growing linearly in L. No atom at zero means no uniform stability; this is not an exactness criterion.
- [Labelled serial clock programmes](ABSORBING-CLOCK-LABELLED-PROGRAMMES-TWO-ADIC-TV-DICHOTOMY.md): one true field per sample with independently selected known label, equiprobable bypass vs m independent durations from a common known μ with pairwise singular convolution powers. On unbounded prior lifetimes, uniform TV stability iff the chosen depths have differing 2-adic valuations, although each individual programme is exact. For depths 1,2 the sharp cost is max(2/π,1/(1−π)), optimized by π=2/3 with cost 3. This is not a shared-state repeat or unknown-clock result.
- [Nonlinear total-variation flow and conserved terminal projection](UNMARKED-NONLINEAR-TV-FLOW-DISJOINT-EXTINCTION-ORBIT-TRANSFER.md): for genuine one-dimensional Neumann spatial TV gradient flow and known lifetime bound L, arbitrary prior-law exact identification iff clock support reaches zero, uniform probability-law TV stability iff a positive zero atom. For fixed mean sharp cost |ρ|([0,L)); unrestricted mean sharp cost |ρ|([0,L))+|1−ρ([0,L))|. Explicit physical disjoint trajectories show costs 4 vs 5 for the half-zero/half-d clock when d<L≤2d. Classical forward TV flow, renewal and polynomial Bézout ingredients are credited, not claimed as new pure results.
- [Independent mathematical audit](AUDIT-ABSORBING-CLOCK-HORIZON-LABELS-AND-NONLINEAR-TERMINAL.md). No noisy field-norm, sample risk, or general unbounded-horizon nonlinear claim. The two uses of TV (spatial gradient flow and probability-law distance) are distinct.


**A distinct observation model:** [Blind random-time diffusion from terminal particle marginals](../blind-diffusion-clock-inverse/README.md) treats the unknown common initial spatial distribution and clock together through labelled speed settings. Its physical spectral and log-cone criteria are not assertions about observation of full random fields.
