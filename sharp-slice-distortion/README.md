# Sharp distortion of common-direction sorted transport

For two uniform N-point clouds, sort both clouds by the same linear projection and evaluate the cost in the original Euclidean space. Even the best common direction can incur a factor Θ(N³) in squared cost (Θ(N^{3/2}) in distance) over true optimal transport. More generally the p-power factor is Θ_p(N^{2p−1}) for p≥1: the lower bound is planar and the Euclidean upper bound is dimension independent.

The lower bound covers arbitrary ties, fractional projection-monotone couplings and convex mixtures of those plans, including small rigid-rotation instances and smooth versions. For p=1 the bound concerns monotone sorted lifts, not every minimizer of projected absolute cost. It does not cover local/nonlinear projections or prior rigid registration. Earlier work established nonoptimality; the contribution here is the sharp equal-sample growth rate.

二维等权点云，用同一条直线排序，即使选最佳方向，平方运输代价的最坏失真也是 Θ(N³)。

- [Lower bound and rigid examples](GLOBAL-SLICE-OBSTRUCTION.md)
- [Pair-angle upper bound](SHARP-SLICE-DISTORTION.md)
- [Independent audit and source comparisons](AUDIT-SHARP-SLICE-DISTORTION.md)

Run `node check-global-slice-obstruction.js` and `node audit-slice-distortion-independent.js`. AI-assisted work with independent AI proof review and exact example replays.
