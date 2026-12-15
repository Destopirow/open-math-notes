# Minimum direct matrix sizes for absolute-PPT spectra

For bipartite quantum states with fixed local dimensions, this note determines the minimum order of an affine Hermitian matrix that tests absolute positive partial transpose (absolute PPT) directly from a trace-one spectrum. It distinguishes three settings: arbitrary order, sortedness enforced as part of the test, and a promise that the input is already sorted. The three sharp matrix orders for two qutrits are **45,360**, **14**, and **6**, respectively. These count matrix rows, not just the number of blocks.

The new lower bound applies to any direct pencil, not just the known block-diagonal tests: every determinant class contributes an independently active smooth algebraic boundary patch. Earlier spectral tests, block counts and their connection to Golomb-ruler chambers are credited. There is no lower bound for SDP lifts with auxiliary variables and no computational hardness claim.

- [Audited theorem and proof](AUDITED-APPT-MINIMAL-DIRECT-PENCILS.md)
- [Independent audit and source comparisons](AUDIT-APPT-MINIMAL-DIRECT-PENCILS.md)
- Run `node audit-appt-minimal-direct-pencils.js` for the independent exact finite checks.

AI-assisted mathematics: AI agents developed the proofs, and a separate AI agent independently checked them. Not peer reviewed.

中文索引：绝对 PPT、量子态谱、直接线性矩阵不等式、最小矩阵阶数、行列式边界。
