# Exact reconstruction threshold for hard-core broadcasts with two to five children

In the stationary hard-core broadcast, a vacant parent gives an occupied child with probability $p$ and an occupied parent forces the child vacant. The root starts with occupancy probability $p/(1+p)$. For each branching degree $d=2,3,4,5$,

**the root is reconstructible from arbitrarily distant leaf levels if and only if $dp^2>1$.** In particular, at the Kesten–Stigum equality $dp^2=1$, reconstruction fails. Strictly below the threshold the root posterior variance decays exponentially with depth.

- [Proof](THEOREM.md) · [Power potential for $d=2,3,4$](POWER-POTENTIAL.md) · [Independent audit](AUDIT.md)
- The $d=5$ result uses the [reproducible independently audited cubic potential](../tree-hardcore-threshold/README.md). The rest of the proof, including the critical boundary, is analytic.
- The strict upper side is classical. See [Suhov–Rozikov (2004)](https://link.springer.com/article/10.1023/B%3AQUES.0000021149.43343.05) and the contextual discussion in the proof.

This is about an information threshold for **the stationary broadcast**, not the Gibbs uniqueness threshold, worst-case adversarial boundaries, heat-bath mixing or spectral gap, the critical decay rate, or branching degrees at least six.

中文摘要：每个非根顶点有 2 至 5 个子枝时，在平稳硬核广播模型里，远处叶子能提供根状态信息的充要条件是 dp²>1，恰等号时已不可重构。它与 Gibbs 唯一性、有限树的混合时间、谱隙是不同问题。

Keywords: hard-core broadcast, reconstruction, Kesten–Stigum equality, binary asymmetric channel, stationary tree, exact phase transition, nonreconstruction.
