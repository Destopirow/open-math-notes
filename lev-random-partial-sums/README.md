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

## Public arXiv preprint / arXiv 预印本

Weiming Kong, *On Lev's conjecture on random partial sums in finite abelian groups*, [arXiv:2612.33544v1](https://arxiv.org/abs/2612.33544v1) (math.CO). Submitted 20 December 2026, 18:19:45 UTC, as recorded by arXiv. The preprint presents the expectation proof. It is AI-generated with a separate AI check; publication on arXiv is not peer review. The repository's supplemental results are distinct from the arXiv v1 scope.

**Related independent preprint:** Andrei Brasoveanu, [arXiv:2612.33393v1](https://arxiv.org/abs/2612.33393v1), submitted 20 December 2026, 15:32:30 UTC, reports a sharper expectation estimate, a second-order term, a variance asymptotic and Lean 4 formalization. We record the publicly reported claims without asserting that we have audited the formalization or establishing a priority claim from arXiv dates alone.

中文导读：把群的 n 个元素各用一次，随机排列后依次累加，数一数出现了多少种不同的部分和。本文证明这一数量的期望渐近于 0.632n，而非每一次排列都恰好如此。核心是多个区块的联合估计、短间隙控制和容斥。以上两篇为公开预印本，不能据此等同人工同行评审；此前仓库历史保留为研究过程证据。
