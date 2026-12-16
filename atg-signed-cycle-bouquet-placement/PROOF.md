# Optimal equispaced line placement for unbalanced signed-cycle bouquets

Take \(n\ge2\) simple signed cycles sharing exactly one common vertex and otherwise vertex-disjoint. Each cycle has negative sign product; its length \(\ell_i\ge3\) may be even or odd. Write \(M=\sum_i\ell_i\). Let \(A\) be a finite abelian group, \(q=|A|\), and \(t=|\ker(2:A\to A)|\). Take the code \(C\subseteq A^M\) of all signed flows, including zero, and its subgroup tensor \(T_C\) with factors indexed by edges. Place those distinct factors bijectively at the fixed sites \(0,1,\ldots,M-1\) on a line.

**Theorem.** With base-two logarithms, the minimum normalized ordinary ATG value over these placements is
\[
  (M-n)\log_2 q+(M-\ell_{(1)}-\ell_{(2)}+1)\log_2(q/t),
\tag{1}
\]
where \(\ell_{(1)}\ge\ell_{(2)}\) are the two longest lengths counting ties. Place each cycle's edges consecutively, in any internal order, and put two cycles with those lengths at the two ends. This attains (1) for every ordinary spectral system covered by the pinned Gaussian cut theorem. If \(q=t>1\), every consecutive-block order is optimal, and any optimum is consecutive by cycle. If \(q=t=1\) every placement has value zero.

## Signed constraints and cut ranks

Write the cycles cyclically from their common vertex. For a cyclically oriented edge of sign \(\sigma\), take incidence \(+1\) at its tail and \(-\sigma\) at its head; other orientation conventions give the same result after a change of sign of the edge coordinate. At an interior cycle vertex, flow conservation makes the next edge coordinate equal to the previous one multiplied by the previous edge sign. Consequently every edge on one cycle is a signed copy of its first coordinate \(x_i\). The shared vertex receives \(x_i-(\prod_{e\in i}\sigma_e)x_i=2x_i\) from that cycle. Thus the subgroup consists of the \(n\) cycle parameters with \(2\sum_i x_i=0\). There are \(q^{n-1}t\) such tuples: summation onto \(A\) is surjective, with kernel of size \(q^{n-1}\), and its image must lie in \(\ker 2\). The flows supported entirely in the edges of a subset of slots may use exactly its wholly contained cycles; if their number is \(m\ge1\) their subgroup has \(q^{m-1}t\) elements, otherwise just one.

For a cut into \(L,R\), let \(C_L,C_R\) be the subgroups supported on the indicated sides. The flattening of the subgroup tensor has rank \(|C|/(|C_L||C_R|)\). For completeness, row/column permutations put one all-one rectangle per coset of \(C_L+C_R\) on the diagonal, with only zero entries between them. The projections of distinct cosets to \(L\) have disjoint supports (if two projections agree modulo the projection of \(C_L\), their difference lies in \(C_L+C_R\)), and likewise on \(R\). Each rectangle has rank one over every coefficient field, with no restriction on characteristic even when it divides \(q\).

Let \(s\) count split cycles at this cut and let \(a,b\) indicate the presence of a whole cycle on \(L,R\), respectively. With \(\lambda=s-1+a+b\), the subgroup sizes give
\[
     \log_2 r=s\log_2 t+\lambda\log_2(q/t).
\tag{2}
\]
For example, the formula uses \(q^{-1}t\) nowhere for a side with zero full cycles; that side contributes the group of size one. Equivalently, writing \(m_L,m_R\) for the whole-cycle counts, \(\log_2|C_L|=(m_L-a)\log_2 q+a\log_2 t\), and similarly on the right, which gives (2) directly.

We use the Gaussian cut theorem in [OpenAI, *Arithmetic tensor geometry*, fixed commit 0a7d702, Appendix “The Gaussian cut formula for abelian codes”](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/build/main.tex#L6481-L6533). It applies to finite abelian subgroup tensors in standard bases over any field and any ordinary spectral system on the whole Euclidean flat whose common binary indices have normalized mean-width value. For the placements here, projection onto a Gaussian gives length \(|G|\) per consecutive gap, where \(G\sim N(0,1)\); the sign of \(G\) just swaps cut sides/order. Since \((\sqrt{2\pi}/2)\mathbb E|G|=1\), the score is exactly the sum of (2) over the \(M-1\) gaps. The two exterior intervals have no contribution because their rank is one.

## Two endpoint protections and simultaneous equality

For an arbitrary placement, select two protected cycles \(P,Q\). If the first and last edges are from distinct cycles, select those. If they are from the same cycle, select that cycle and any other one. At any internal cut, if \(a=0\) the first-edge cycle must be split, and if \(b=0\) the last-edge cycle must be split. If both \(a=b=0\), **every** cycle is split, so there are at least two protected split cycles even when the endpoint edges belong to the same cycle. Therefore at every cut
\[
 \#\{\text{split protected cycles}\}\ \ge\ 2-a-b,\qquad
 \lambda\ \ge\ 1+\#\{\text{split unprotected cycles}\}.
\tag{3}
\]

An individual cycle is split on precisely its span, namely last minus first occupied slot. This is at least \(\ell_i-1\) because the slots are distinct integers. Consequently
\[
 \sum_{\mathrm{cuts}}s\ge M-n,\qquad
 \sum_{\mathrm{cuts}}\lambda\ge M-1+\sum_{i\notin\{P,Q\}}(\ell_i-1)
 \ge M-1+\sum_{i\notin\{(1),(2)\}}(\ell_i-1).
\tag{4}
\]
Both hold over all layouts, and both coefficients in (2) are nonnegative. They are attained simultaneously by placing contiguous cycle blocks with the two longest cycles at the ends. Between blocks, \((s,\lambda)=(0,1)\); within either end block it is \((1,1)\); within any middle block it is \((1,2)\). Combining the two attained bounds, or summing these pairs directly, gives (1). When \(q=t>1\), (2) only sees the spans, and equality in the lower span bound requires every cycle's slots to form a consecutive block. This proves the claimed torsion boundary.

## Peak comparison and scope

For \(n\ge3\), some unprotected cycle exists and is split at some gap. Equation (3) gives \(\lambda\ge2\) there, and \(s\ge1\), so any layout has peak rank at least \(q^2/t\). Every consecutive-block order has exactly that peak. For \(n=2\), the optimal peak is \(q\): some cycle splits, with \(\lambda\ge1\), and any consecutive order achieves it. These peak formulas include \(q=t\), where they reduce to \(q\). As one separation from the sum objective, for lengths \(3,5,7\) and \(A=\mathbb Z/4\mathbb Z\) the minimum integrated value is 28 (lengths 5 and 7 outside); placing length 7 in the middle gives 32, while both orders attain the optimal peak rank 8.

The finite-group state quotient is classical; see [Forney–Trott 1993](https://doi.org/10.1109/18.259634) and [Forney–Trott 2004, Theorems 5.1–5.2](https://arxiv.org/abs/cs/0408038). [Kashyap, *Matroid Pathwidth and Code Trellis Complexity*](https://arxiv.org/abs/0705.1384) identifies peak state dimension with representable-matroid pathwidth in the linear-code setting. [Kashyap, *Constraint Complexity of Realizations of Linear Codes on Arbitrary Graphs*, pp. 7–8](https://arxiv.org/abs/0805.2199) already distinguishes the maximum, sum of state dimensions, and sum of state cardinalities. Thus neither the state profile nor its additive objective is claimed new; the contribution is the exact optimal placement and the protection argument for this signed bouquet model. The score is a sum of logarithms, not a sum of state cardinalities. The Gaussian formula is used as a pre-existing theorem; it is not reproved here. We do not optimize over arbitrary gap lengths, planar positions, attachments, non-subgroup tensors, or arithmetic approximations for general ATG.

Developed with AI assistance, and independently checked by a separate AI agent; not peer reviewed.
