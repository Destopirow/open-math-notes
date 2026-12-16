# Sharp crossing growth for faithful unit-distance drawings of the ternary Hamming graph

For n=3^d vertices, every strict faithful planar unit-distance drawing of H(d,3) has Ω(n² log n) proper crossings. The proof gives Ω(n²/d) crossings for each unordered pair of coordinate directions, counting each pair of edges only once. Together with [Costa Silva Filho and Pegg’s upper bound](https://arxiv.org/html/2609.13757v3), this gives the sharp asymptotic order and answers their Problem P1.

The model counts transversal intersections in the interiors of independent edges, not common graph vertices or degeneracies. This is not the unrestricted graph crossing number or the separate exact problem in dimension three. The original upper bound is credited; a separate note checks that the strict drawing class is nonempty.

- [Audited lower bound and proof](AUDITED-HAMMING-TRIANGLE-CROSSING-LOWER-BOUND.md)
- [Supporting generic strict-drawing construction](AUDITED-HAMMING-GENERIC-STRICT-DRAWINGS.md)
- [Independent audit](AUDIT-HAMMING-TRIANGLE-CROSSING-LOWER-BOUND.md)
- Run `node audit-hamming-triangle-crossings-exact.js` for the independent exact finite checks.

AI-assisted mathematics: AI agents developed the proofs, and a separate AI agent independently checked them. Not peer reviewed.

中文索引：三元 Hamming 图、单位距离、严格忠实绘图、交叉数、对数因子。
