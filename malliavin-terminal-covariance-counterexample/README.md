# An endpoint-local counterexample to a Malliavin covariance lower bound

A scalar Itô equation with smooth bounded drift and unit diffusion coefficient can have Malliavin covariance with essential infimum zero even when its terminal value lies in $(-1/4,1/4)$. All finite negative moments nevertheless exist. This disproves only the necessity of the deterministic localized bound in [Banek v1, Theorem 4(5)(a)](https://arxiv.org/pdf/2612.22042v1#page=6), not the sufficiency direction or the paper’s separate results.

- [Independently checked construction and proof](PROOF.md)
- [Exact arithmetic diagnostics](audit-malliavin-endpoint-tube.js), runnable with Node.js. The general counterexample uses an analytic support argument, not a simulation.

AI research agents developed and independently checked the result. It has not been peer reviewed by humans.

Keywords: Itô diffusion, Malliavin covariance, localized lower bound, negative moments, Wiener chaos.
