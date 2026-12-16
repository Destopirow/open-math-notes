# Sublinear defect for regular hexagon partitions

For every integer side length **n ≥ 4096³**, we construct a partition of the triangular-lattice regular hexagon into pairwise noncongruent convex polyiamonds with area defect **at most 238 n^(5/6)**, in unit triangles. The defect is the largest piece area minus the smallest. This supplies an explicit upper bound of the sublinear order asked for in [Érika Roldán, Question 10.3](https://arxiv.org/html/2612.12915v1#S10): the minimum defect is o(n).

**Earlier work on Question 10.3.** Zixuan He's [12 December 2026 preprint](https://zenodo.org/records/25121305) reports the same $O(n^{5/6})$ order by adapting the strip construction. The [companion repository for Roldán’s paper](https://github.com/ErikaRoldanRoa/sophie-taeuber-arp-problem#readme) lists both works and describes this note as giving explicit constants. We credit He for the earlier same-order upper bound and do not claim priority for the exponent or for a sublinear answer to Question 10.3. We have not independently checked He's preprint.

We use Roldán’s three-rhombus split and adapt the strip construction of [Garrison–Seiler–Semchankau](https://arxiv.org/abs/2609.01998) for squares. The strips share an area target but use disjoint width ranges across the rhombi, so their pieces stay distinct even under rotations and reflections. The proof covers all sufficiently large integer n; the finite replays only test the construction.

- [Proof and explicit parameters](PROOF.md)
- [Independent audit](AUDIT.md)
- [Restricted strip lower bounds](RESTRICTED-STRIP-BOUNDS.md) and [separate audit](RESTRICTED-STRIP-AUDIT.md)

The lower bounds apply only to the specified full-height parallel strip model. They are not lower bounds for arbitrary convex polyiamond partitions. Perfect partitions, uniform bounded defect, and the optimum unrestricted exponent remain outside the result.

Exact checks with Node.js:

```sh
node check-taeuber-arp-strip-construction.js
node audit-taeuber-arp-strip-independent.js
```

AI-assisted mathematics, independently checked, not peer reviewed.

中文索引：正六边形分割、凸多三角形、Sophie Taeuber–Arp 问题、面积缺陷、非全等、条带。
