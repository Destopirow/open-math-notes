# Rank-gap transfer: modular kernels and high-SNR determinants

**Inputs.** A fixed row matrix partitioned into blocks, a positive parameter for each block, and their joint rank function. The modular theorem uses a discrete valuation ring with finite residue field and specified independent valuation laws. The continuous theorem uses independent block weights with the stated power-law densities, fixed positive Gram blocks, and an interior rate for the outage tail.

**Outputs.** The same ordered-block calculation describes the exact modular kernel generating function and its leading pole, inverse determinant moment asymptotics, and the leading power and logarithmic order of the interior outage tail. Bounded minor-valuation corrections handle bad reduction. The algorithm for the leading exponent is not a polynomial-time expansion of the full generating function.

**Transfer check.** Cycle-shared fading and independent coordinate fading have the same leading power but differ by a factor of order (log SNR)² in their interior outage tails. The independent audit computes the leading constant π²/12 for the specified cycle model and credits the classical independent-product logarithm.

同一个块秩函数给出模核计数与共享衰落模型的主阶。坏素数需要有限修正；相同的失联幂次不一定有相同的对数阶。

- [Theorems, algorithm, and model restrictions](RANK-GAP-TRANSFER.md)
- [Independent audit, cycle constant, and sources](AUDIT-RANK-GAP-TRANSFER.md)

```sh
node check-rank-gap-transfer.js
node audit-rank-gap-independent.js
```

The uniform good-reduction generating function is already an instance of Rossmann–Voll's norm-integral theorem. Flag poles, Mellin logarithms and classical DMT mechanisms are prior. This AI-assisted package puts explicit bad-reduction corrections and exact block-rank tail orders in one reusable form; it is not a claim of three new general methods.

**Further transfer.** [Observation-restricted Gaussian evidence](../observed-rank-gap-gaussian-evidence) uses the rank-gap calculation at fixed data to obtain a power and logarithmic exponent. Only observation-spanning block subsets are admissible, so the unconstrained minimizer lattice and its polynomial-time minimization do not carry over in general.
