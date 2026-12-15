# Critical site-fault window for logarithmic-degree random regular networks

Let G be a uniform simple d-regular graph on n labeled vertices, with d asymptotic to κ log n and κ > 0. Delete each vertex independently with probability q uniformly bounded away from 0 and 1, and set θ = n(1−q)q^d. The probability that the surviving graph is connected is asymptotic in absolute error to exp(−θ). The same statement holds in probability for the conditional reliability of a typical fixed underlying graph.

This rigorously establishes the logarithmic-degree random-regular subcase of the previously predicted site-fault threshold and finite-size law in [Takabe–Nakano–Wadayama](https://arxiv.org/abs/1712.07807v2). The prediction itself, including the threshold q = exp(−1/κ), is not new. It does not settle their general cavity approximation, scale-free networks, or extremal comparison across ensembles.

- [Audited theorem and proof](AUDITED-REGULAR-SITE-FAULT-WINDOW.md)
- [Independent audit, including the simpler quenched proof](AUDIT-REGULAR-SITE-FAULT-WINDOW.md)
- Run `node audit-regular-site-fault-independent.js` for independent exact finite checks.

AI-assisted mathematics: AI agents developed the proofs, and a separate AI agent independently checked them. Not peer reviewed.

中文索引：随机正则图、网络节点故障、独立删点、临界窗口、连通性、典型网络、孤立点泊松极限。
