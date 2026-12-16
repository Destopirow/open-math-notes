# Observation-restricted rank gaps for small-noise Gaussian evidence

A fixed observation can change both the leading power of the noise variance and the exponent of its logarithm, even when the dictionary and every prior stay fixed. For independent power-law block variances, the leading power comes from a finite rank minimization over block subsets that span the observations. The logarithm is determined by the longest chain of tied minimizers.

同一字典和先验下，改变固定观测能改变小噪声证据积分的主幂和对数阶。方法是只在能张成观测的块集合上做秩差最小化，并计算并列最优集合的最长链。

- [Statement and proof](PROOF.md)
- [Exact replay of two examples](verify-examples.mjs): run `node verify-examples.mjs`
- [Independent AI check and limits](AUDIT.md)

The result concerns integration against independent Beta$(\beta_i,1)$ priors for fixed data, not type-II optimization, general singular learning, or data drifting with the noise. The prior [rank-gap method](https://github.com/Destopirow/open-math-notes/blob/b0bc8735bb8dbf9cb647bd498a84ab058f88f7ed/rank-gap-transfer/RANK-GAP-TRANSFER.md) is reused, with a data-dependent restriction that invalidates its unconstrained lattice minimization. AI agents developed and independently checked this note; it has not been peer reviewed.
