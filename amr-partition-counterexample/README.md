# Five quantum tests guarantee two wins, but no proper independent partition does

**Negative answer to the grouping-optimality question in [Arunachalam–Molina–Russo, §5](https://drops.dagstuhl.de/entities/document/10.4230/LIPIcs.TQC.2017.5).** The example stays within their original rank-one qubit model: choose α=1/√2 and tan θ=5/2. A joint channel on five trials guarantees two wins, while any proper partition into independently operated blocks fails, even with arbitrary channels within the blocks and shared classical randomness.

The independent audit also proves that, in the same model, four trials can guarantee two wins exactly when two trials can guarantee one. Together with the already-known strict-majority obstruction, this establishes that five is the smallest number of trials for a grouping counterexample with k>1. We do not characterize all parameters below the majority threshold, nor rule out adaptive communication or entanglement across blocks.

在 AMR 原秩一量子比特模型中，五轮联合操作可保证至少两胜，任意独立真分组则做不到。这否定了原文 §5 的分组最优性；五轮最小性由独立审稿附记另证。

- [Exact construction and block obstruction](RANK-ONE-AMR-PARTITION-COUNTEREXAMPLE.md)
- [Independent audit, prerequisites, and minimality](AUDIT-AMR-PARTITION-COUNTEREXAMPLE.md)

```sh
node check-amr-five-two.js
node audit-amr-five-two-independent.js
```

AI-assisted work with independent AI proof review. Exact replays check all 32 measurement outcome patterns. Earlier strict-majority and threshold theorems remain intact. Priority comparisons are bounded, as documented in the audit.
