# One-sided stability for reconstructing distances from comparisons

Put two metrics d and d′ on the same labels. Record at every base point which of two points is nearer, including ties. Suppose each pair of labels lies on a two-sided isometric line for each metric, either continuous or at a fixed integer step. If every true comparison for d lies within δ of a comparison for d′, measured in the target metric on triples, there is a unique c>0 with

`sup |d′ − c d| ≤ 20δ + h′`,

where h′ is zero for a continuous target or the target lattice step. This assumption is one-sided: no reverse comparison bound, shared topology, or initial bi-Lipschitz bound is required.

The [independent audit](AUDIT.md) proves the optimal factor **4** in the subclass of increasing real-line reparameterizations and sharpness of the step coefficient **1** when δ=0. The general continuous coefficient remains between 4 and 20. The sharp real-line example uses a previously published Dong–Zheng profile, attributed in the audit. The theorem concerns global worst-case additive error, not sampled comparisons, unknown correspondences, or arbitrary compact spaces.

- [Proof and counterexamples](PROOF.md)
- [Independent audit and sharp subcases](AUDIT.md)
- Exact checks with Node.js:

```sh
node check-ordinal-inverse-examples.js
node audit-ordinal-inverse-independent.js
```

AI-assisted mathematics, independently checked, not peer reviewed.

中文索引：距离比较、度量重建、单向逆稳定、等距直线延拓、整体加性误差。
