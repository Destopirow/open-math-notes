# Lev's conjecture on random partial sums of finite abelian groups

For a uniform random ordering of all the elements of a finite abelian group of order n, let N be the number of distinct partial sums, counting times 1 through n and not adding time 0. Then

**E N = (1−e⁻¹)n + Oε(n^ε)** for every fixed ε>0, uniformly over the group.

This answers [Lev's expectation conjecture](https://math.haifa.ac.il/seva/Papers/permute.dvi), restated in [Berend–Mamana–Robinson, equation (1.1)](https://arxiv.org/html/2612.22191v1). The argument uses Fourier cancellation across long permutation blocks and a separate count of short gaps. A supplement proves a variance bound and Poisson occupancy limits. Those limits were not part of Lev's original conjecture, and the result does not address partial sums of a particular deterministic ordering.

- [Audited expectation proof](AUDITED-LEV-PARTIAL-SUMS-EXPECTATION.md)
- [Separate Poisson and variance supplement](AUDITED-LEV-PARTIAL-SUMS-POISSON-SUPPLEMENT.md)
- [Independent audit](AUDIT-LEV-PARTIAL-SUMS-POISSON.md)
- Run `node audit-lev-permutations-block-partitions.js` for the independent exact finite checks.

AI-assisted mathematics: AI agents developed the proofs, and a separate AI agent independently checked them. Not peer reviewed.

中文索引：有限阿贝尔群，随机排列，部分和，Lev 猜想，联合泊松占位。

## Acknowledgment / 鸣谢

We thank Professor Vsevolod Lev for his encouragement and for providing the arXiv math.CO endorsement for the first submission of this manuscript. This is acknowledgment of support with submission, not a claim that he has verified the proof or peer reviewed it.

特别感谢 Vsevolod Lev 教授为本文首次向 arXiv 投稿提供 math.CO 背书和鼓励。该背书不代表对证明的核验或同行评审。
