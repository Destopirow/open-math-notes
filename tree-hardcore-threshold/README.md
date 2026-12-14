# The exact hard-core spectral threshold on trees

For the hard-core model on a finite forest, an independent set has probability proportional to $\lambda^{|I|}$. For the discrete-time single-site heat-bath chain, one vertex is chosen uniformly per step.

**The critical activity is**
\[
   \lambda_* = \frac{1/\sqrt5}{(1-1/\sqrt5)^6}
      = 15.67367648\ldots .
\]
Uniform spectral independence and the optimal $\Theta(1/n)$ heat-bath spectral gap hold for fixed $\lambda<\lambda_*$. Both break down at and above $\lambda_*$, with counterexamples already on trees of maximum degree six. At criticality the worst spectral independence parameter grows as $\Theta(\log^2 n)$ and the worst variance of the size of a random independent set grows as $\Theta(n\log n)$. These are worst-case orders over trees or forests; the maximum-degree-six qualifier applies to the spectral independence and spectral-gap counterexamples.

[Proof note](THEOREM.md) · [Independent mathematical audit](AUDIT.md) · [Primary prior work](https://arxiv.org/pdf/2404.04668#page=5)

**Reproduce the finite checks:** `python3 hardcore-tree-threshold.py` and `python3 verify-hardcore-tree-threshold-audit.py` (Python standard library, assertions on). The only digital check in the proof is an elementary rational enclosure for scalar inequalities in the contraction argument. The independent checker uses fixed-point intervals, a different logarithm expansion and second-order automatic differentiation.

This answers the optimal spectral-gap threshold question of [Chen, Yang, Yin and Zhang, SODA 2025](https://doi.org/10.1137/1.9781611978322.183) in this model. It does **not** determine the total-variation mixing threshold, the reconstruction threshold, the order of the critical spectral gap itself, or the behavior in general graphs.

中文摘要：在树的硬核模型里，独立点集按点数加权。求出统一谱独立性与最优单点热浴谱隙的精确活动度阈值约 15.67367648；严格低于此值成立，等号处已失效。确定临界处谱独立参数和随机独立集大小方差的最坏量级。不声称解决总变差混合时间或重构问题。

Keywords: hard-core model, spectral independence, heat-bath Glauber dynamics, optimal spectral gap, arbitrary trees and forests, critical fugacity, exact threshold, variance.
