# Which nonreal eigenvalue angles can a directed graph realize?

For any directed graph, suppose each permitted matrix entry may take any real value, including zero. We give a **polynomial-time classification of all attainable single nonreal angles**, answering the arbitrary-topology angle question in [Michel–O’Donncha–Basu §6](https://arxiv.org/html/2612.12926v1#S6). The output is one generic yes/no flag and the admissible exceptional rational denominator classes, all with denominator at most the graph order for angles measured in units of π. A directed cycle shows that the denominator bound is sharp.

The method propagates forced phase equalities. At saturation, a generic choice of the still-free phase shifts makes every feasible row simultaneously realizable. When every edge weight must be nonzero, a prescribed eigenvector support is still decidable in polynomial time. For unspecified support we give complete enumeration and the same finite denominator description, not a polynomial-time decision claim.

The same tool can test whether independent real gains can realize a prescribed characteristic root in a delay network. It does not settle stability, the simultaneous assignment of several eigenvalues, or sign or magnitude constraints. Previous common-anchor exact-support and prescribed-sign results are credited in the proof and audit.

- [Proof and algorithm](PROOF.md)
- [Independent audit](AUDIT.md)
- Reproduce the exact comparisons with Node.js:

```sh
node check-spectral-angle-phase-closure.js
node audit-spectral-angle-phase-closure-independent.js
```

AI-assisted mathematics, independently checked, not peer reviewed.

中文索引：有向图谱角、逆特征值、相位闭包、强连通分量、精确边支撑、时滞系统。
