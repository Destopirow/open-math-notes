# When does the realized graphon host matter for the connectivity window?

Sample one terminal graph from a fixed connected graphon with lower degree tail o(t), and then order the realized edges uniformly. At a critical index where nL(C)→θ with 0<θ<∞, the probability of being connected **conditional on the realized host** is approximated in L² by a product involving the latent vertex degrees. Its variance is exp(−2θ)[exp(nL(2C))−1]+o(1).

The host-conditional law self-averages precisely in the rapid-variation regime, the same analytic condition that governs the [annealed multiplicative sharp window](../graphon-laplace-connectivity-window/README.md). An explicit rank-one graphon shows nonvanishing variance and has a nondegenerate Poisson-product law. Two independent orders of a single host are essential; independently resampling the host does not give this variance.

This uses the original one-process connectivity theorem and does not address the separate higher-connectivity or Hamiltonicity conjectures, nor claim an almost-sure host limit.

- [Audited theorem and proof](AUDITED-GRAPHON-QUENCHED-SELF-AVERAGING.md)
- [Independent audit and source comparisons](AUDIT-GRAPHON-QUENCHED-SELF-AVERAGING.md)
- Run `node audit-graphon-quenched-self-averaging.js` for the independent exact finite checks.

AI-assisted mathematics: AI agents developed the proofs, and a separate AI agent independently checked them. Not peer reviewed.

中文索引：图核随机图、给定宿主、连通临界窗、自平均、宿主条件方差、泊松乘积。
