# Explicit root formulas and profile moments for separable mesh patterns

For the four blank entries S3, S4, S6, and S7 in [Gao–Kitaev–Li–Li, Table 3](https://arxiv.org/abs/2610.08865v1), this package gives explicit sums for S3 and S6, a small functional system for S4, and a compressed exact recurrence for S7. The S7 result is not a closed form. All four distributions were compared with all 10,880 separable permutations through size eight.

The earlier December 5 [trureturing Lean work](https://the-omega-institute.github.io/trureturing-mdbook/Problems/gao-kitaev-li-li-2026-separable-mesh-distributions.html) already gives a general exact coefficient recurrence for all four patterns and the arbitrary finite marked-cell transfer. The present additions concern explicit expressions and compression, not first coefficient algorithms.

A companion proof gives the common quadratic field of fixed joint moment sums over separable permutations. The proofs and prior-work limitations were independently audited.

- [Root formulas and analytic consequences](MESH-OPEN-ROOT-COMPILER.md)
- [Profile laws and joint moment sums](MESH-PROFILE-COMPILER.md)
- [Independent audit and literature comparison](AUDIT-MESH-COMPILERS.md)

Run `node check-mesh-open-distributions.js` and `node audit-mesh-compilers-independent.js`. AI-assisted research with independent AI proof review.
