# When is one-win grouping optimal in parallel quantum hedging?

We classify the independent **one-win-per-block** strategy proposed in §5 of [Arunachalam–Molina–Russo](https://arxiv.org/pdf/1310.7954v5#page=14). In their ordinary rank-one qubit test, let `n` be the number of copies and `k` the number of wins required with certainty. The grouping strategy has the same feasibility range as arbitrary joint channels for `k=1` or `2k≥n`. For **every** `2≤k<n/2`, there is an open interval where a joint channel succeeds and grouping fails.

The new result classifies all pairs `(n,k)`; it is not the first counterexample and does not compute the exact joint threshold in every intermediate case. It does not in general exclude independent blocks that guarantee more than one win apiece. The [audit](AUDIT.md) records the stronger conclusion for the special edge `n=2k+1` and credits the known one-win, strict-majority, even-half, and two-win results.

- [Proof](PROOF.md): Boolean differences, Walsh moment constraints, and a local perturbation of a grouped strategy.
- [Independent audit](AUDIT.md): a separate derivation and exact finite checks.
- Replay with Node.js, without third-party packages:

```sh
node check-amr-grouping-transversality.js
node audit-amr-grouping-global-independent.js
```

These AI-assisted research notes were independently checked, not peer reviewed. The finite replays supplement the analytic proof.

中文索引：量子对冲、并行量子测试、每组保一胜、联合量子信道、最优性分类。
