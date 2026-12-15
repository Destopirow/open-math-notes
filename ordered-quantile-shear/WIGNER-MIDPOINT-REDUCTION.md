The reflection bound gives δ=||W−A W||_1≤κ+3(1−μ). The companion quantile-shear theorem gives δ+8κ≥4^(−m) on phase space. Therefore 9√(2γ)+3γ≥4^(−m), yielding the explicit constant in the companion note. No affine transformation is assumed to preserve quantum admissibility.

## Exact normalization# Wigner-to-classical midpoint reduction from reflection and purity

Companion to [the ordered quantile shear theorem](QUANTILE-SHEAR-AVERAGES.md). He [v1.7](https://zenodo.org/records/23630636) and [v1.8](https://zenodo.org/records/24845476), Theorem U.1, already prove a strictly positive explicit entropy gap at every fixed mode number without an energy cap. The [audit](AUDIT-QUANTILE-SHEAR-WIGNER.md) verifies that this different probability proof gives a larger one-mode constant than the explicit guarantee printed there. No claim concerns the optimum or all prior estimates.

## Conventions and purity defect lemma

m bosonic modes, ħ=1 quadratures R^{2m}, Wigner vacuum W_0(z)=π^{-m}exp(−||z||²), trace-one density operator ρ. Define displaced parity Π_z so W_ρ(z)=π^{-m}Tr(ρΠ_z), and Π_z acts on the Wigner symbol by spatial reflection about z. Moyal identity Tr(A^† B)=(2π)^m∫overline(W_A)W_B for Hilbert–Schmidt A,B. Then λ:=∫W_ρ²=(2π)^(-m)μ where μ=Trρ². Wigner-positive means W_ρ≥0, ordinary probability density normalized to 1; ||W_ρ||∞≤π^{-m}. Define A W(z)=2^{2m}(W*W)(2z), the classical independent-midpoint law on phase space. Then
\[
  \|A W-W^2/\lambda\|_1\ \le\ 3(1-\mu).
\]
For a pure ρ the identity is exact (even signed W as convolution of L² functions, although only W≥0 is a probability law).

Proof, keeping normalization: parity covariance gives
  (W*W)(2z)= (2π)^(-m) Tr(ρ Π_z ρ Π_z).
Write ρ=∑_i λ_i |i><i|. Put e_i(z)=π^{-m}<i|Π_z|i>, b_{ij}(z)=π^{-m}<i|Π_z|j>. Then
  A W = (2π)^m ∑_{i,j} λ_iλ_j |b_{ij}|²,
  (2π)^m W² = (2π)^m∑_{i,j} λ_iλ_j e_i e_j.
Diagonal terms agree exactly. By Moyal, (2π)^m∫|b_{ij}|²=1 for normalized eigenvectors; ∫|e_i e_j|≤(2π)^(-m) by Cauchy–Schwarz. Therefore L1 discrepancy of these two displays ≤2∑_{i≠j}λ_iλ_j=2(1−μ). Normalizing the second by its mass μ adds 1−μ. Infinite spectral sums are justified in L1 after the normalization because ∑ λ_iλ_j=1 and the termwise product integrals are uniformly bounded; W expansion also uniform via trace-class approximation and parity norm 1. This uses positivity of the operator and its trace, not an energy cap or gaussianity. Midpoint W being pointwise nonnegative follows from the trace product even for signed W.

[Van Herstraeten–Cerf interference formula, arXiv:2411.05562 and PRA 112, 062207](https://arxiv.org/abs/2411.05562) already identifies Wigner products and convolution/cross terms; this covariance+Moyal identity belongs to that prior framework. The cited earlier paper treats positive beam-splitter states and not the 2026 general conjecture. [Van Herstraeten–Cerf–Chabaud arXiv:2609.24670](https://arxiv.org/abs/2609.24670) and [He arXiv:2609.13312v2](https://arxiv.org/abs/2609.13312v2) give actual below-vacuum states, not falsification of the weaker strict floor. Related [Qian–Gagatsos arXiv:2601.16898v2](https://arxiv.org/abs/2601.16898v2) yields lower bounds from purity and pointwise caps, different from this probability fixed-point condition. [Thio et al. arXiv:2611.04009](https://arxiv.org/abs/2611.04009) discusses strict pointwise C6 and discrete analogues; finite discrete phase spaces can have exact flat stabilizer distributions and should not be included in this Euclidean explanation.

## Application of the independent classical test

Let γ=h(W)−m log(2π); if infinite entropy, the lower bound is automatic. Since W bounded, h is defined with finite negative part. Jensen gives γ≥−log μ≥0. The flattened-square residual obeys
  κ=||W−W²/λ||_1 ≤ sqrt(2[h(W)+log λ]) = sqrt(2[γ+log μ]) ≤sqrt(2γ)
by Pinsker, because h+log λ=KL(W || W²/λ); zero sets agree and values at W=0 are interpreted as zero. Also 1−μ≤γ. Therefore δ=||W−A W||_1≤sqrt(2γ)+3γ, and δ+κ≤2sqrt(2γ)+3γ. If γ≤log 2, μ≥1/2 and \(\|W\|_\infty/\lambda\le2^{m+1}\). Apply the classical theorem with d=2m and C=2^{m+1} to obtain a fully explicit, nonoptimal lower bound γ≥[c(2m,2^(m+1))/6]^2 (if γ is larger than log 2 already trivial). For small γ, 2√(2γ)+3γ≤6√γ. The constants are extremely small and not represented as a competitive numerical bound. The classical affine normalization changes λ itself but preserves every ratio and residual used, and is not asserted to preserve quantum admissibility (it comes after the probability reduction).

## Exact normalization check and scope

One mode, Fock-diagonal ρ=(1−t)|0><0|+t|1><1|, 0≤t≤1/2, W=π^(-1)e^(−s)(A+Bs), s=||z||², A=1−2t, B=2t. Direct classical integration:
  A W(z)=(2/π)e^(−2s)[(A+Bs)^2+B(A+Bs)+B²/2−B²s].
Derive by averaging over U∝e^(−2||u||²): E||U||²=1/2, E||U||⁴=1/2, E(z·U)²=s/4. Reflection–Moyal side gives (2/π)e^(−2s)[(1−t)^2+t²(2s−1)²+4t(1−t)s], since the |0><1| cross-Wigner square is (2s/π²)e^(−2s). Both polynomials match identically; the audit documents separate exact normalization checks. The pure vacuum midpoint law is Gaussian at half the original covariance, which exactly equals normalized W². A pure Fock-1 signed symbol also has the exact square identity but isn't in the entropy theorem. Neither new general Wigner optimizer nor mode-uniform explicit gap is claimed. See the independent audit for the checks, exact conventions and source comparisons.
