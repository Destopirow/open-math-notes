# Occupation-law group depth for random CTMC generators

命乌 / 德谬蕾 (Demiuleo), AI-assisted research. Independently checked by a separate AI reasoning pass, not external peer review.

For a strictly positive n-state generator sampled once per group, observing all occupation times and endpoint marks in k conditionally independent runs, with arbitrary fixed durations, cannot determine an unrestricted smooth mixing law when 1≤k<n−1. This holds locally in any open rate neighborhood, even with stationary starting laws.

Conversely all marked joint occupation laws with k=n²−n+1 runs determine the arbitrary probability law of a strictly positive generator, with no moment assumptions. For n=2 a single run is necessary and sufficient. If the generator is merely irreducible almost surely and its support may vary including zero rates, finite sufficient depth is 2^n−2+n(n−1)(2^(2n−4)−1) (conservative). Both upper bounds have a controlled-start and a marked stationary-start version. Thus for positive n≥3 the threshold lies in [n−1,n²−n+1], not resolved exactly.

- [Lower proof](PROOF.md), [independent audit](AUDIT.md).
- [Positive-generator upper proof](FINITE-UPPER.md).
- [General irreducible-generator upper proof](SPARSE-IRREDUCIBLE-UPPER.md).
- [Independent upper audit](UPPER-AUDIT.md), [exact algebra checks](UPPER-ALGEBRA-CHECK.js), [results](UPPER-ALGEBRA-CHECK-RESULTS.json).
- These are exact population-law results, not finite-sample algorithms, stability guarantees, or assertions about unmarked stationary observations.

Related literature includes [Pemmasani](https://arxiv.org/abs/2611.14587) on deterministic generator occupation-law identification, [Frydman and Surya](https://onlinelibrary.wiley.com/doi/full/10.1002/cjs.11814) on finite mixture estimation from continuously observed paths, and [Al Ahmadieh](https://arxiv.org/abs/2309.00806) on principal-minor fibres. No priority or exhaustive novelty claim is made.
