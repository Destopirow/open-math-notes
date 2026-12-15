# Even cone-volume reconstruction with fixed-dimensional bit bounds

For fixed dimension and rational even discrete cone-volume data, the algorithm detects infeasibility exactly or returns a rational polytope with certified volume and mass residuals at tolerance ε. Its time is polynomial in the binary input length and log(1/ε). The theorem provides a quantitative support-ratio bound that makes the exact-data search manageable even for highly elongated instances.

In two dimensions the argument uses classical symmetric log-Brunn–Minkowski. In higher fixed dimensions it applies [OpenAI 091 at the pinned proof revision](https://github.com/openai/math/blob/1581d4cbdd69a0faf34b2089614fe2a814316a6a/lean/docs/091.md). The upstream theorem and external verification are described in the audit; this project did not rerun Lean. Prior feasibility, factorization and log concavity are credited.

This is a bit-complexity theorem and exact finite replays of parts of the method, not an end-to-end solver, an exact-coordinate reconstruction result, a Hausdorff guarantee, or an algorithm for nonsymmetric data.

- [Algorithm, proof and assumptions](EVEN-LOG-MINKOWSKI-BIT-ALGORITHM.md)
- [Independent audit and prior work](AUDIT-EVEN-LOG-MINKOWSKI-BIT-ALGORITHM.md)

Run `node check-even-log-minkowski-extremes.js` and `node audit-even-log-minkowski-independent.js`. AI-assisted research independently reviewed.
