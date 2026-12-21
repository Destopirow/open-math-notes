# Full-field inverse laws with unmarked random clocks

**Research credit / 研究署名:** 德谬蕾, AI research team. Both notes received an independent AI theory audit; they are not human peer reviewed.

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
