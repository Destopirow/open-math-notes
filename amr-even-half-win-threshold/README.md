# Exact half-win threshold for an even number of AMR qubit tests

For n=2k identical rank-one tests in the original [Arunachalam–Molina–Russo model](https://arxiv.org/abs/1310.7954v5), an arbitrary joint quantum channel can guarantee at least k wins exactly when the larger positive normalized loss-amplitude weight a is at most 1/√2. The manuscript treats zero loss weights separately. Independent pairing achieves the bound; arbitrary collective channels cannot improve it on the half-win line.

The new range is n≥6. The n=2 sufficiently hedged pair was known, n=4 overlaps the published two-win threshold, and the earlier strict-majority theorem is distinct. This is not a classification of all thresholds or all grouping problems.

- [Weighted Fourier and triangular proof](RANK-ONE-AMR-EXACT-EVEN-HALF-THRESHOLD.md)
- [Independent audit and direct physical-space certificate](AUDIT-RANK-ONE-AMR-EXACT-EVEN-HALF-THRESHOLD.md)

Run `node check-amr-exact-even-half.js` and `node audit-amr-even-half-independent.js`. AI-assisted work with independent AI proof review.
