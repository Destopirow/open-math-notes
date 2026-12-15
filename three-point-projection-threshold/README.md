# Exactly 2k sorted projections for three-point multisets

In real dimension k, 2k generic linear projection directions recover every three-point multiset, including repeated points, from its sorted scalar projections. Generic refers to the directions, not the unknown multiset. The lower bound for every list of 2k−1 directions is due to [Lester–Sørensen](https://arxiv.org/abs/2611.06470v4), who also gave the threshold for k≤4. The present upper bound works in every dimension.

In k≥3, any 2k distinct parameters on the ordinary moment curve fail, while 2k+1 generic parameters suffice. Replacing the t^(k−1) coordinate by t^k restores the generic optimum 2k. This is exact identification, not a stability result.

- [Threshold theorem and proof](THREE-POINT-PROJECTION-THRESHOLD.md)
- [Moment-curve boundary](THREE-POINT-MOMENT-CURVE-BOUNDARY.md)
- [Independent audit and source comparisons](AUDIT-THREE-POINT-PROJECTION-THRESHOLD.md)

Run `node check-three-projection-rank.js` and `node audit-three-projection-rank-independent.js` for exact witness checks. AI-assisted research with independent AI proof review.
