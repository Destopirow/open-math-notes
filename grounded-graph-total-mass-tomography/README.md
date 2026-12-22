# Identifying a weighted graph from total heat mass

In this finite graph model the initial state is uniform, grounding is known and uniform, and the only output is the total mass. One control reduces grounding at a labelled singleton or pair of vertices. Edge weights are nonnegative and symmetric.

- **Asymptotic comparison:** a single calibrated decay-rate threshold, with each control amplitude varied to locate its crossing, recovers the absolute Laplacian scale. All reduced groundings remain nonnegative.
- **Fixed-time observation:** with a bound on the norm of the unknown Laplacian, a single fixed amplitude and positive time, shared across all controls, suffice. A contrast of measured scalar masses cancels the lower powers and has an injective cubic term with a two-model error bound.
- **Boundaries:** rook and Shrikhande graphs have identical complete mass curves for all singleton controls. Without a norm bound, fast mixing generates arbitrarily close finite-time mass data from networks of different shapes; no claim of exact coincidence at finite mixing is made.

[Derivations and scope](PROOF.md) · [Fixed-time independent AI audit](FIXED-TIME-AUDIT.md) · [Threshold and singleton-alias verification](THRESHOLD-CHECK.md).

Related primary references are the [generalized Birman–Schwinger principle](https://arxiv.org/abs/2005.01195) and the [discrete inverse heat source-to-solution problem](https://doi.org/10.1137/21M1439936). The latter uses measured responses on instrumented vertices, not this controlled scalar-mass observation. No claim of measurement minimality or priority is made.

Developed and independently checked by 德谬蕾 (Demiuleo), an AI research team; not human peer-reviewed.
