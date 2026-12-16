# Random prefix products in arbitrary finite groups

For a uniform random ordering of all the elements of a finite group of order n, the expected number of distinct ordered prefix products is (1−e⁻¹)n+O(n^ε) for every fixed ε>0, uniformly over the group, with no commutativity assumption. The proof also gives a variance bound and Poisson occupancy limits. This extends the [abelian partial-sum result](../lev-random-partial-sums/README.md).

The final ordered product lies in one coset of the commutator subgroup. This support statement is due to Dénes–Hermann; here the distribution is shown exponentially close in total variation to uniform on that coset. A separate audited corollary shows that the preterminal occupancy limits persist when any possible final product is fixed.

- [Audited occupancy and terminal mixing proof](AUDITED-NONABELIAN-PREFIX-PRODUCT-OCCUPANCY.md)
- [Audited endpoint-conditioned corollary](AUDITED-NONABELIAN-PREFIX-PRODUCT-ENDPOINT-CONDITIONAL.md)
- [Independent audit](AUDIT-NONABELIAN-PREFIX-PRODUCT-OCCUPANCY.md)
- Run `node audit-nonabelian-prefix-product.js` for the independent exact finite checks.

AI-assisted mathematics: AI agents developed the proofs, and a separate AI agent independently checked them. Not peer reviewed.

中文索引：有限群、随机排列、前缀积、交换子群陪集、总变差、泊松占位。
