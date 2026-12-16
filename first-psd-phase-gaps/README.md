# Sharp first-size PSD phase gaps by weighted simplex-facet rounding

Given a nonzero positive semidefinite matrix, compare the maximum over unit-modulus scalar phases with its correlation-matrix semidefinite relaxation. The first orders where the two can differ are 3 over the reals, 4 over the complex numbers, and 6 over the quaternions, with respective worst ratios 8/9, (2+√3)/4, and (11+2√10)/18. Below those orders the relaxation is exact.

The all-objective complex and quaternionic bounds are proved by weighted facet rounding, with equality precisely at positive multiples of projections onto regular Hopf-simplex frame ranges (up to coordinate gauges and reordering). Quaternionic coefficients themselves are allowed in the order-six theorem; the trace uses its real part. The real result follows from the classical weighted triangle, and the symmetric frame constructions and their extrema use prior ingredients.

## Relation to general Grothendieck bounds and external indexing

[Friedland and Lim’s symmetric Grothendieck inequalities](https://arxiv.org/abs/2003.07345) and [Friedland, Lai and Lim’s quaternionic bounds](https://arxiv.org/abs/2212.00208) provide general conic and quaternionic comparisons. The results here concern sharp ratios **at specific matrix orders**, with PSD coefficients over the same field as the phase variables. They do not determine the arbitrary-order constants. The [AIRR external citations index](https://airr.science/citations/), entry #107, records our citation to `ARR-2026-7BEZVJMZVH9X9RAH` v1, Theorem 1.1(a). This is verification of the citation, not review of the finite-order proof.

对任意复数四阶、四元数六阶半正定目标，给出相位优化相对于 SDP 的尖锐最坏比和等号分类。实数三阶结果归于经典加权三角形。

- [Theorems and rounding proof](FIELD-UNIFIED-FIRST-PSD-GAP.md)
- [Independent audit and detailed source comparisons](AUDIT-FIELD-UNIFIED-FIRST-PSD-GAP.md)

```sh
node check-first-field-psd-gap.js
node audit-field-first-gap-independent.js
```

AI-assisted work with independent AI proof review and exact replays. There is no claim about arbitrary orders, octonions, indefinite objective ratios, or the zero-diagonal toroidal-core problem.
