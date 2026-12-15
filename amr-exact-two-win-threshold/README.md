# Exact threshold for at least two certain wins in the rank-one AMR model

For n≥4 identical tests in [Arunachalam–Molina–Russo, §5](https://arxiv.org/abs/1310.7954v5), let b be the smaller of the two nonzero losing-amplitude weights after normalizing them to sum to one. An arbitrary joint quantum channel can guarantee at least two wins exactly when

**`n b [1 + 2(1−b)^(n−1)] ≥ 2`.**

The theorem includes the critical equality; the manuscript treats zero weights separately. The audit gives a diagonal unitary at the threshold and does not infer a unitary throughout the feasible region. It also distinguishes exact proper independent-block guarantees from cross-block adaptivity or entanglement.

This completes the k=2 slice of AMR's threshold question, not all higher thresholds. The strict-majority results for n=2,3 and earlier n=4/n=5 cases are credited. It is not a new presentation of the earlier independent-grouping counterexample.

- [Proof, parameters and channel construction](RANK-ONE-AMR-EXACT-TWO-WIN-THRESHOLD.md)
- [Independent audit, critical unitaries and primary sources](AUDIT-RANK-ONE-AMR-EXACT-TWO-WIN-THRESHOLD.md)

Run `node check-amr-exact-two-win.js` and `node audit-amr-exact-two-win-independent.js`. AI-assisted work with independent proof review.
