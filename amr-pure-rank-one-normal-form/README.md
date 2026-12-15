# A maximally entangled normal form for perfect rank-one quantum hedging

For a pure preparation and a rank-one success measurement, each full-return test in a parallel family can be replaced by one with a **maximally entangled preparation** and a changed verifier measurement. This preserves which upward-closed winning events are achievable with certainty, including every “at least k wins” condition. It answers the certainty formulation in [AMR §5](https://arxiv.org/pdf/1310.7954v5#page=14). The proof handles noncommuting retained marginals, unequal tests, and support mismatch.

On matching support, the pure rank-one problem depends only on the ratio of the two extremal generalized eigenvalues at each site. A binary test suffices; in the equal-local-dimension model a maximally entangled representative also exists in the original dimension. This is not a claim about a fixed verifier measurement, non-perfect probabilities, or numerical thresholds for every k. For arbitrary mixed testers, a [separate standard support argument](MIXED-TESTER-ADDENDUM.md) gives a Bell-input replacement with unrestricted measurement rank; it is not the binary endpoint theorem.

- [Proof](PROOF.md)
- [Abstract cylinder endpoint theorem and cross-distance application](ENDPOINT-TOOL.md)
- [Independent audit and provenance](AUDIT.md)

Exact checks require Node.js and no dependencies:

```sh
node check-amr-retained-whitening.js
node check-cylinder-extremal-lift.js
node audit-amr-whitening-independent.js
```

AI-assisted mathematics, independently checked, not peer reviewed.

中文索引：量子对冲、最大纠缠初态、纯态秩一测量、广义谱极值、概率一、柱函数。
