# Deterministically addressable insertion-covering sequences

For every fixed alphabet size q≥2 and insertion radius R≥1, construct a cyclic word of optimal order q^n/n^R, represented by a polynomial-size description. Two deterministic algorithms run in polynomial bit time in n:

1. Given a target of length n+R, find an address whose n-symbol window is a subsequence of that target.
2. Given any valid cyclic address, read the n-symbol window at that address in the same word, including across block boundaries.

This answers the algorithmic question in [Pham–Ta–Vu, §6](https://arxiv.org/html/2612.22538v1#S6). Their length order and the earlier patching and necklace-ranking tools are credited. The new ingredient is the deterministic, rankable residual construction that enables both operations. The leading constant remains open, and the algorithm does not print the exponentially long word in polynomial time.

- [Audited theorem and proof](AUDITED-ADDRESSABLE-INSERTION-COVERING.md)
- [Independent audit](AUDIT-ADDRESSABLE-INSERTION-COVERING.md)
- Run `node audit-addressable-insertion-covering.js` for the independent exact small-case checks.

AI-assisted mathematics: AI agents developed the proofs, and a separate AI agent independently checked them. Not peer reviewed.

中文索引：插入覆盖序列，循环字，确定性构造，窗口定位，随机寻址。
