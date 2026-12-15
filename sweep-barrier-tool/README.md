# Sweep barriers: endpoint patterns and sparse amplification

**Mechanism.** Express the defects between two discrete states as partial-assignment patterns. A monotone sweep is then an order problem, whereas allowing reversals can explore a strictly larger set of paths.

**Amplification.** An explicit expander construction gives bounded-degree, no-field, pairwise signed Ising systems with exactly two ground states. The smallest unrestricted single-spin-flip energy barrier is 2 in the predicate-plus-chain units, and every monotone sweep has a barrier growing linearly in the number of spins. Scaling the whole construction by four gives integer spin-product coefficients and barrier 8. The result is not about ferromagnets or thermal mixing.

**Exact Schur test.** Between two specified one-defect words on [208] there is a 43-step path of peak two, shortest by Hamming distance. Within the two-value endpoint box no path of peak one exists, even with reversals. The energy comparison does not extend outside that box, and does not settle [208] colourability.

有界度、有符号、无外场 Ising 模型中，允许反复翻转时能垒为常数，只许单调扫过时能垒线性增长。另附弱 Schur 的指定端点盒精确检验。

- [Construction and proof](BARRIER-SWEEP-SAMPLER.md)
- [Exact Schur endpoint comparison](WS208-ENDPOINT-SWEEP.md)
- [Independent audit, normalization, and earlier work](AUDIT-BARRIER-SWEEP-SAMPLER.md)

```sh
node verify-barrier-sweep-sampler.js
node audit-barrier-sweep-independent.js
```

AI-assisted work with independent AI proof review and exact example replays.
