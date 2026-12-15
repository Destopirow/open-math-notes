# Spectral-angle cells for arbitrary signed directed graphs

Fix the sign of each permitted edge of a real matrix and let its magnitude vary independently, with specified edges allowed to vanish. For a single nonreal eigenvalue, its attainable arguments are constant on the open cells cut by the rational angles kπ/q with q at most the graph order. Grid points are decided individually. For a fixed eigenvector support S, q need not exceed |S|. The paper gives a finite exact procedure, not a polynomial-time claim with unrestricted support and signs.

This answers the prescribed-sign, freely variable magnitude part of [Michel–O’Donncha–Basu §6](https://arxiv.org/html/2612.12926v1#S6). The [1997 ray-pattern criterion](https://doi.org/10.1016/S0024-3795(97)80057-2) already underlies fixed-point feasibility, and TrureTuring previously proved the same angle grid for common-anchor graphs. The new result is the uniform partition and finite certificates for arbitrary topologies. A separate theorem gives finite rational cells for a prescribed delayed characteristic root with known rational delays on a bounded frequency band. Neither result assigns multiple eigenvalues, imposes gain magnitude bounds, or determines stability.

- [Proof and source comparison](PROOF.md)
- [Independent audit](AUDIT.md)
- Exact replays with Node.js:

```sh
node check-oriented-phase-angle-cells.js
node audit-oriented-phase-angle-cells-independent.js
```

AI-assisted mathematics, independently checked, not peer reviewed.

中文索引：固定符号有向图、单谱角、Farey 分胞、相容相位、时滞系统。
