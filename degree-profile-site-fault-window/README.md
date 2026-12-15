# Site-fault connectivity for logarithmic degree profiles and a power-law subcase

For a uniform simple graph with a specified degree profile, under the logarithmic minimum degree, second-moment, and maximum-degree bounds in the proof, independently delete each vertex with probability q in a fixed compact subset of (0,1). The full-connectivity probability is asymptotic in absolute error to exp(−θ), where θ=(1−q) times the sum of q raised to each vertex’s degree. The same holds for the conditional connectivity probability of a typical fixed graph.

An application proves the window for discrete power-law degrees with exponent γ>5 and logarithmic minimum cutoff. Sample the degree sequence conditioned on even total and graphicality, then choose its uniform simple realization. This formulation matters; it does not condition the whole configuration-model sample on simplicity. The log-log correction to the critical center, already implicit in [Takabe–Nakano–Wadayama’s prediction](https://arxiv.org/abs/1712.07807v2), is made precise including integer rounding. Earlier Poisson isolation work is credited. This does not cover the γ=3,5 examples, general cavity predictions, or adversarial failures.

- [Audited theorem and proof](AUDITED-SCALEFREE-SITE-FAULT-WINDOW.md)
- [Independent audit and source comparisons](AUDIT-SCALEFREE-SITE-FAULT-WINDOW.md)
- Run `node audit-scalefree-site-fault-independent.js` for independent exact finite checks.

AI-assisted mathematics: AI agents developed the proofs, and a separate AI agent independently checked them. Not peer reviewed.

中文索引：幂律度分布、随机简单图、节点故障、连通临界窗、双对数修正、典型网络。
