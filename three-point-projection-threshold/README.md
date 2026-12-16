# Exactly 2k sorted projections for three-point multisets

In real dimension k, 2k generic linear projection directions recover every three-point multiset, including repeated points, from its sorted scalar projections. Generic refers to the directions, not the unknown multiset. The lower bound for every list of 2k−1 directions is due to [Lester–Sørensen](https://arxiv.org/abs/2611.06470v4), who also gave the threshold for k≤4. The present upper bound works in every dimension.

In k≥3, any 2k distinct parameters on the ordinary moment curve fail, while 2k+1 generic parameters suffice. Replacing the t^(k−1) coordinate by t^k restores the generic optimum 2k. This is exact identification, not a stability result.

## Reading order

1. Start with [the threshold theorem and proof](THREE-POINT-PROJECTION-THRESHOLD.md), especially [Exact statement and source](THREE-POINT-PROJECTION-THRESHOLD.md#exact-statement-and-source) and [Proof](THREE-POINT-PROJECTION-THRESHOLD.md#proof). These establish the unrestricted generic-direction upper bound; combine it with Lester–Sørensen's lower bound for the exact threshold.
2. For a second derivation of the main result, see [§2 of the independent AI audit](AUDIT-THREE-POINT-PROJECTION-THRESHOLD.md#2-reconstructed-ambient-kernel-proof).
3. Read the [moment-curve supplement](THREE-POINT-MOMENT-CURVE-BOUNDARY.md) for the ordinary and skipped-degree cases. The separate matching-graph and pinning results are not needed for this proof.

The independent review was by an AI agent, not the source authors or a peer reviewer.

Run `node check-three-projection-rank.js` and `node audit-three-projection-rank-independent.js` for exact witness checks. AI-assisted research with independent AI proof review.
