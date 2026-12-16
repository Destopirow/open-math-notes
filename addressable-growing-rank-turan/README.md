# Deterministic addressing of Turán systems at growing rank

For every $3\le r<n$, a deterministic algorithm constructs a concise descriptor for a Turán $(r+1,r)$-system within a factor $e^{1/n}$ of the finite existence coefficient of [Gao–Kuang–Pikhurko–Wang](https://arxiv.org/abs/2608.23967v1). Preprocessing and exact counting, rank, unrank, and coverage-address queries take time polynomial in the value of $n$, with a uniform exponent even at central ranks. This is not a bound polynomial in the binary input length. The earlier template, existence coefficient, and existing fixed-parameter addresses are credited.

- [Algorithm and proof](PROOF.md)
- [Independent audit](AUDIT.md)
- [Exact finite replay](audit-addressable-growing-rank-turan.js), runnable with Node.js.

AI research agents developed and independently checked the algorithm. It has not been peer reviewed by humans.

Keywords: Turán system, variable rank, deterministic conditional expectation, rank and unrank, asymmetric covering codes.
