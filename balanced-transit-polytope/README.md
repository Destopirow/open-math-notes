# Exact balanced transit regions for fixed-length walks

For a fixed degree and walk length, split a finite simple regular graph into equally many red and blue vertices. Start a random walk uniformly in its designated color and consider the probability that it stays in that color at every step. The attainable red and blue probability pairs are exactly the rational points of an effectively specified rational polygon. This answers the longer-walk question in [Williams, §3](https://arxiv.org/html/2612.19418v1).

Requiring a connected host changes the set: for degree and walk length at least two, the attainable pairs are exactly the rational interior points and the origin. The paper also gives a finite support condition and a constructive size bound for full type histograms. A separate exact primal/dual certificate gives all ten lower boundary vertices at degree three and walk length four.

Prior general semilinear decidability of incidence histograms and prior shorter-walk results are credited. This is about ordinary random walks, where vertices may repeat, not simple paths or the fixed-torus problem.

- [Audited theory and connected realization](AUDITED-BALANCED-TRANSIT-POLYTOPE-AND-CONNECTED.md)
- [Exact four-step primal and dual certificate](AUDITED-BALANCED-TRANSIT-T4-CERTIFICATE.md)
- [Independent audit](AUDIT-BALANCED-TRANSIT-POLYTOPE-CONNECTED-T4.md)
- Run `node audit-balanced-transit-t4-dual.js` for the independent exact finite checks.

AI-assisted mathematics: AI agents developed the proofs, and a separate AI agent independently checked them. Not peer reviewed.

中文索引：平衡染色，随机游走，正规图，有理多边形，连通实现，颜色细化。
