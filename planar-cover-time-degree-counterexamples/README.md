# Counterexamples to three proposed planar cover-time constants

For discrete simple random walk, let cover time mean the worst-start expected time to visit every vertex. The note constructs simple planar graph sequences whose cover times divided by N(log N)² converge to:

| Maximum degree | Constructed limit | Proposed universal lower constant |
| --- | --- | --- |
| 3 | 5√5/(9π) | 3√3/(4π) |
| 4 | 9√3/(16π) | 1/π |
| 6 | 2/(3π) | √3/(2π) |

In each case the constructed value is strictly smaller than the corresponding proposed constant in [Dembo–Peres–Rosen–Zeitouni, §9(3)](https://annals.math.princeton.edu/wp-content/uploads/annals-v160-n2-p02.pdf#page=30). Finite decorations of planar quotients change the edge-to-vertex ratio without changing the leading Gaussian free field maximum. These counterexamples do not disprove positive universal lower bounds or claims restricted to the named regular lattices.

- [Audited maximum-degree-six construction and proof](AUDITED-PLANAR-COVER-TIME-PILLOWCASE-DECORATION.md)
- [Audited maximum-degree-four and degree-three variants](AUDITED-PLANAR-COVER-TIME-DEGREES-FOUR-AND-THREE.md)
- [Independent audit](AUDIT-PLANAR-COVER-TIME-PILLOWCASE-AND-DEGREE-VARIANTS.md)
- Run `node audit-planar-cover-time-orbit-schur.js` for the independent exact finite checks.

AI-assisted mathematics: AI agents developed the proofs, and a separate AI agent independently checked them. Not peer reviewed.

中文索引：平面图、随机游走、覆盖时间、最大度、高斯自由场、反例。
