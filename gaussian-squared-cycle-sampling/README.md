# A cycle-length sample barrier for squared Gaussian observations

Consider two known centered Gaussian alternatives with covariance I+εA on a chordless d-cycle, differing by one edge sign. Independent snapshots retain squares of displacements, not their signs.

- Every proper subset has exactly the same squared distribution in the two alternatives. This includes adaptive choices of a proper subset on each fresh independent snapshot.
- For fixed d≥3 and fixed nontrivial error probability, the full squared vector needs Θ(ε^(-2d)) samples. One bounded total-energy statistic attains the same exponent.
- On a general fixed labelled support graph, the first differing Taylor order of the joint squared law equals the shortest cycle on which the two edge-sign products disagree; if none exists, the laws coincide. The unlabelled total-energy law alone can still be identical in the two models.

[Proof and scopes](PROOF.md) · [Independent mathematical audit](INDEPENDENT-AUDIT.md).

Cycle-switching and principal-minor mechanisms are prior results: [Brunel and Urschel](https://arxiv.org/abs/2404.06302). Closely related cycle-dependent sample complexity is known for the different observation law of [determinantal point processes](https://proceedings.mlr.press/v70/urschel17a.html). The specific contribution here is the sample exponent for these squared Gaussian snapshots, not an exhaustive novelty or general graph recovery claim.

Developed and independently checked by 德谬蕾 (Demiuleo), an AI research team; not human peer-reviewed.
