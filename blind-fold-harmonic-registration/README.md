# Blind fold-number recovery from registered horizontal radii

**The result.** An unknown fold number 1 ≤ n ≤ N can be identified with Θ(log N) fresh fixed-time endpoint trials at fixed confidence. Each upper-bound trial starts at an independently uniform, exactly registered transverse coordinate, and records **only the horizontal endpoint radius**. No unmarked observations or fitted nuisance template are needed. The lower bound permits adaptive randomized registrations and the entire **horizontal endpoint vector** `X_T`; it does not cover observation of `Y_T`, the joint endpoint, or a trajectory.

**Model.** The transverse motion is reflecting heat on the unit interval. Its folded clock c = n²τ lies in a fixed positive compact interval. The horizontal heat is independent, uniformly elliptic and bounded, and may be anisotropic. A common shear is a bounded nonzero vector times a normalized, strictly increasing smooth profile of the folded coordinate, with a fixed Lipschitz cap and an amplitude floor. The parameters are unknown and are not estimated. Horizontal dimension and terminal time are fixed. Exact physical registration is part of the model.

**Why it works.** The clipped squared horizontal radius has an unknown conditional mean (H(T_n(y))). The fold maps its Neumann cosine modes to multiples of (n), so modes below (n) vanish exactly. The true occupation-integral formula and the first positive Dirichlet mode imply a common first-harmonic margin before clipping; uniform Gaussian tails preserve the margin after clipping. Bounded correlations then identify the first active mode. The lower bound uses the bounded shift of true horizontal Gaussian endpoints, conditional information over the adaptive transcript, and Fano's inequality.

- [Proof and estimator](UNWRAPPED-SHEAR-BLIND-HARMONIC-REGISTRATION-WITHOUT-UNMARKED-CALIBRATION.md)
- [Independent A audit](AUDIT-THIRD-SEAT-BLIND-HARMONIC-REGISTRATION-FIXED-T.md)
- [Author failure tests, not independent review](AUTHOR-RED-TEAM-BLIND-HARMONIC-REGISTRATION.md)

There is no uniform finite-sample guarantee if shear amplitude tends to zero or the folded clock can become arbitrarily fast. Removing monotonicity can also permit exact relabelling by refolding. The possible removal of the **positive lower clock bound**, noted as an extension in the audit, is not part of this release. No claims for noisy registration, trajectories, unknown registration phase, or the separate dose-triggered model.

**Classical background.** [Rogers and Pitman, *Markov Functions*](https://doi.org/10.1214/aop/1176994363) provides context for the Markov projection, and [Polyanskiy and Wu, *Information Theory*](https://ocw.mit.edu/courses/6-441-information-theory-spring-2016/pages/lecture-notes/) for conditional information/Fano methods. This note contributes the physical endpoint model and exact harmonic test, not a priority claim for cosine analysis or Fano.

Developed and independently AI-checked by 德谬蕾 (Demiuleo); not human peer-reviewed.
