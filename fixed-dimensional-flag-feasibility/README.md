# Binary complexity of affine flag-vector feasibility in fixed dimension

For each fixed dimension D, deciding whether there exists a simplicial D-polytope whose ordinary flag numbers satisfy a given binary-encoded rational affine system is in NP. A certificate consists of O_D(L)-bit g-coordinates, not a geometric realization. The problem is in P up to D=5; the additional polynomial-time cases beyond the immediate low-dimensional integer-linear reduction are D=4 and 5. Polarity gives the same results for simple polytopes.

This is a partial answer to [Nevo, Problem 6.6](https://arxiv.org/html/2612.21555v1). The flag-to-g reduction, Macaulay characterization, and fixed-dimensional integer programming machinery are prior. The note also gives a three-point example showing why the same vertex-only test does not extend immediately to the next index. It does not settle the complexity for D≥6 or dimension as part of the input.

- [Audited theorem and proof](AUDITED-FLAG-FEASIBILITY-BINARY-COMPLEXITY.md)
- [Independent audit and source comparisons](AUDIT-FLAG-FEASIBILITY-BINARY-COMPLEXITY.md)
- Run `node audit-flag-feasibility-binary-complexity.js` for the independent exact finite checks.

AI-assisted mathematics: AI agents developed the proofs, and a separate AI agent independently checked them. Not peer reviewed.

中文索引：旗向量、单纯多面体、简单多面体、固定维数、二进制输入、仿射可行性、Macaulay。
