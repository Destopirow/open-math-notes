# Weighted tensor Gram lifts: exact combinatorial certificates

**Tool.** For prescribed squared lengths on flags in a product space, a particular centered tensor construction is feasible exactly when an explicit Boolean network admits a flow. This is a decision criterion for the stated construction, not for arbitrary Gram solutions. The paper also isolates a full symmetry-reduced SDP in the equal-low ternary case.

**Principal use.** For every n ≥ 2, a rank-two winning-projector qutrit test has one-shot optimum 1−1/(8n−1)² but admits a joint channel guaranteeing at least n−1 wins among n trials. A separate three-trial example uses only a diagonal unitary. This crosses the boundary of the older rank-one qubit theorem, without contradicting it. The all-win product optimum and the general connection to state exclusion are prior.

**Transfer tests.** A global measurement achieves a Hamming-list exclusion task on 27 product qutrit states that no fully separable measurement can achieve. On a weighted ternary grid, the vector two-face discrepancy is zero while the exact sign discrepancy is four, in the stated integer normalization.

加权张量 Gram 构造可用布尔格最大流精确检验；这只判定指定构造，不等价于所有 Gram 解。附秩二量子对冲、Hamming 列表排除及加权网格差异度三项应用。

- [Tool and its scope](WEIGHTED-TENSOR-GRAM-LIFT.md)
- [Rank-two qutrit hedging](RANK-TWO-QUTRIT-HEDGING.md)
- [Hamming-list state exclusion](HAMMING-LIST-STATE-EXCLUSION.md)
- [Weighted coordinate-face discrepancy](WEIGHTED-COORDINATE-FACE-DISCREPANCY.md)
- [Independent audit and source comparisons](AUDIT-QUANTUM-HEDGING-TOOL.md)

```sh
node check-qutrit-hedging.js
node check-weighted-gram-tool.js
node audit-quantum-hedging-independent.js
```

AI-assisted work with independent AI proof review and exact arithmetic replays. The replays verify finite instances and do not replace the proofs.
