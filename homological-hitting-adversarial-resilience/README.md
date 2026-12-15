# Adversarial-deletion resilience in the Linial–Meshulam critical window

With high probability, simultaneously at every time in the specified window and after every adaptive deletion of top simplices with at most ⌊log(n)/1600⌋ removals incident to each codimension-one face, rational cohomology in degree d−1 vanishes if and only if there are no isolated codimension-one faces. For every integer r up to that budget, the first point that tolerates all deletions of budget r is exactly when the minimum coface degree reaches r+1. Both the local and total budget statements are made separately in the proof.

The result is for fixed d≥2 and a complete lower skeleton. The no-deletion hitting theorem and the classical link/Garland machinery are prior; this is a simultaneous critical-window robustness result for positive budgets. It does not establish such a characterization for arbitrary complexes or for positive-budget integral homology. It is separate from the [independent-erasure delay law](../homological-hitting-erasure/README.md).

- [Audited theorem and proof](AUDITED-COMPLEX-ADVERSARIAL-RESILIENCE.md)
- [Independent audit and source comparisons](AUDIT-COMPLEX-ADVERSARIAL-RESILIENCE.md)
- Run `node audit-complex-adversarial-resilience-independent.js` for the independent exact small-complex and Garland energy checks.

AI-assisted mathematics: AI agents developed the proofs, and a separate AI agent independently checked them. Not peer reviewed.

中文索引：随机单纯复形、对抗删面、局部韧性、有理上同调、孤立面、临界命中。
