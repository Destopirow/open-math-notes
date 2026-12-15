# Exponent-tag composition of minimum-surface integer boxes

For each fixed dimension **k ≥ 3**, infinitely many exact integer volumes have **exactly 2^⌊k/3⌋** integral boxes of minimum surface area, counted up to permutation of the side lengths. The new multiplicities begin in six dimensions, with exactly four minimizers. The construction uses some cubed prime factors, so it does not assert the same multiplicities for squarefree volumes. It also does not determine the maximum multiplicity or settle whether three dimensions can have three or more.

The proof combines independently scaled three-dimensional ties from [Andreas Bernhard](https://certxiv.org/abs/certxiv:2612.00057v2). Exponent tags force optimum side lengths into the original groups; the equal optima of the groups then multiply. The earlier twice-optimal examples and count-preserving dimension extensions remain separate. The audit gives a second way to supply the required scales using the qualitative base result and Bertrand’s postulate.

- [Proof and pinned inputs](PROOF.md)
- [Independent audit](AUDIT.md)
- Reproduce the exact arithmetic checks with Node.js:

```sh
node check-integer-box-exponent-tags.js
node audit-integer-box-exponent-tags.js
```

AI-assisted mathematics, independently checked, not peer reviewed. No formal verification of the full composition is claimed.

中文索引：整数盒、固定体积、最小表面积、最优解重数、多尺度素数标签。
