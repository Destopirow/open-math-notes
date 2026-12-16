# Closed-walk determinant series of two-state stochastic matrices

Developed with AI assistance, with independent AI proof checking; not human peer reviewed.

Let \(\Gamma=(V,E)\) be a finite directed multigraph, possibly reducible, with a real nonnegative row-stochastic \(2\times2\) matrix \(A_e\) on each edge. A based closed walk \(w=(e_1,\dots,e_n)\) follows consecutive incidences and returns to its starting vertex. Count the distinguished start and ordered edge occurrences, including parallel edges. No quotient by rotations or repeated label words is taken. Use \(A_w=A_{e_n}\cdots A_{e_1}\) and define
\[
 B_n(s)=\sum_{\substack{w\ {\rm based\ closed}\\|w|=n}}\frac{1}{\det(I-sA_w)},
 \qquad F(s,t)=\sum_{n\ge1}t^{n-1}B_n(s).
\]
This is a formal series in \(t\) with rational-function coefficients regular at \(s=0\); it also has a formal expansion in both variables. Say it is D-finite in \(s\) if a nonzero linear differential operator in \(s\) with coefficients in \(\mathbb R(s,t)\) annihilates it.

Set \(\lambda_e=(A_e)_{11}-(A_e)_{21}\in[-1,1]\), and let \(\Gamma_{\rm nz}\) be obtained by deleting the edges with \(\lambda_e=0\).

**Theorem.** The following are equivalent:
1. \(F\) is rational in \((s,t)\);
2. \(F\) is D-finite in \(s\);
3. No edge with \(0<|\lambda_e|<1\) lies on a directed cycle in \(\Gamma_{\rm nz}\).

This is a criterion for based closed edge walks, not for distinct accepted switching words or open trajectories. For rational matrix entries it is decided by computing the strongly connected components of \(\Gamma_{\rm nz}\) and checking its internal fractional-modulus edges, including singleton loops. Equality to \(0,1,-1\) is tested exactly.

**Coefficient and counting identities.** Every \(A_e\) fixes the column vector \(\mathbf 1\); on its one-dimensional quotient the multiplier is \(\lambda_e\), since applying the matrix multiplies the coordinate difference by that scalar. No common stationary distribution is assumed. Consequently the eigenvalues of a closed product are \(1,\lambda_w\), where \(\lambda_w=\prod_e\lambda_e\), and
\[
 (1-s)B_n(s)=\sum_{w}\frac{1}{1-s\lambda_w}.
\]
For each \(n\), the constant term at \(s=0\) in either \(B_n\) or \((1-s)B_n\) counts the based closed walks. Grouping the terms by \(\lambda_w\) shows every nonzero \(\lambda_w\) gives a pole at \(1/\lambda_w\) in the normalized coefficient: the terms sharing that pole are identical with positive multiplicity. This also applies to negative \(\lambda_w\); the multiplicity of zero is the limit of the normalized rational coefficient at infinity.

For clarity about the underlying cross-order series, let \(S_k\) be the block matrix with \((j,i)\)-block \(\sum_{e:i\to j}\operatorname{Sym}^k(A_e)\), including \(k=0\) with scalar contribution \(1\) per edge. Block multiplication, followed by the trace, counts each based closed edge walk once. Triangularizing each product over \(\mathbb C\) to compute the trace of its symmetric power gives
\[
 [s^k]B_n(s)=\operatorname{tr}(S_k^n),\qquad
 [s^k]F(s,t)=\operatorname{tr}(S_k(I-tS_k)^{-1}).
\]
The individual \(t\)-series at each fixed \(s\)-order are rational regardless of the theorem's dichotomy. Neither this identity nor the proof below asserts an ODE in \(t\) for the full series.

**Pole obstruction (formal).** For \(G(s,t)=\sum_{\nu\ge0}g_\nu(s)t^\nu\) with rational \(g_\nu\), if \(G\) has a nonzero linear \(s\)-ODE over \(\mathbb R(s,t)\), the union of finite poles of its \(g_\nu\) is finite. To see this, clear denominators of the operator and divide out its least common power of \(t\); the operator is now \(\sum_{j\ge0}t^jL_j\) with polynomial coefficients in \(s\) and \(L_0\ne0\). Let \(r\) be the highest derivative order of \(L_0\), with coefficient \(q_r(s)\ne0\). Take a pole \(p\) of the coefficient family and its least index \(\nu\). The coefficient equation is \(L_0g_\nu=-\sum_{j=1}^\nu L_jg_{\nu-j}\), whose right side is holomorphic at \(p\). If \(g_\nu\) has pole order \(h\), the highest derivative contributes a pole of order \(h+r\) with nonzero leading coefficient provided \(q_r(p)\ne0\). All lower derivatives contribute smaller orders. Thus \(p\) must be a zero of the single fixed polynomial \(q_r\). This holds for complex, positive, and negative poles without specializing \(t\).

**The two alternatives.** If a directed cycle in \(\Gamma_{\rm nz}\) contains a fractional-modulus edge, its product has modulus strictly between zero and one. Its even repetitions are based walks whose positive multipliers tend to zero through distinct values. Their poles \(1/\lambda_w\) all occur in their respective normalized coefficients, and also in \(B_n\), since they are not at \(s=1\). The formal obstruction applies to \(F\) itself. If no such cycle exists, a closed walk either contains a zero edge, or is in \(\Gamma_{\rm nz}\) and every edge in it belongs to a directed cycle therein. This follows by taking a shortest return path from the end of each chosen edge within the walk. Thus every closed multiplier belongs to \(\{0,1,-1\}\).

Use adjacency matrices with \((j,i)\) entries for edges \(i\to j\): \(B\) counts all edges, \(C\) counts only nonzero edges, and \(D\) sums their signs. Parallel signs are added in \(D\), not merged as a single edge. For any such matrix \(M\) write \(T_M(t)=\operatorname{tr}(M(I-tM)^{-1})\). At length \(n\) the zero-product count is \(\operatorname{tr}(B^n-C^n)\); positive/negative counts in \(\Gamma_{\rm nz}\) are \((\operatorname{tr}C^n\pm\operatorname{tr}D^n)/2\). Hence in this case
\[
 F=\frac{1}{1-s}\left[T_B-T_C+\frac{T_C+T_D}{2(1-s)}
                               +\frac{T_C-T_D}{2(1+s)}\right].
\]
A rational function is D-finite in \(s\) (and zero is annihilated by the identity), proving the equivalence.

**Pole growth and two checks.** If \(\Gamma_{\rm nz}\) has a directed cycle, let \(R_n\) be the largest pole modulus in \((1-s)B_n(s)\) for lengths \(n\) with nonzero closed products. Then
\[
 \limsup_{n\to\infty,\ n\ {\rm eligible}} R_n^{1/n}
 =
 \exp\!\left(-\min_{\gamma}\frac{1}{|\gamma|}\sum_{e\in\gamma}\log|\lambda_e|\right),
\]
where the minimum is over its simple directed cycles. Decomposing any closed walk into simple cycles lower-bounds its average log weight, and repetitions of a minimizing cycle give equality on a subsequence. If no such cycle exists, the normalized series is \(T_B\) and has no such poles. A \(\lambda=-1\) loop and a \(\lambda=1/2\) loop at one state make both the full and quotient joint spectral radii one, yet the series is not D-finite in \(s\). Conversely a fractional edge can belong to a cycle in the original graph, but make no such poles when its only return paths contain zero edges. Thus neither overall spectral radius one nor merely spotting an individually mixing edge settles the formal-series question.

**Prior and scope.** The symmetric-power/block-trace interpretation is the one from the [prior integer cross-order note](https://github.com/Destopirow/open-math-notes/tree/ca400f16343be751870fd1865a32ac5931ae71ad/integer-matrix-cross-order-zeta). Its upper-radius obstruction differentiates in \(t\); neither that result nor the present one is a general exact expanding-radius algorithm. [Rechnitzer, arXiv:math/0406450v2, §3.1 and Theorem 15](https://arxiv.org/pdf/math/0406450v2), crediting Bousquet-Mélou–Rechnitzer, concerns a different variable direction: a \(y\)-ODE for rational \(x\)-coefficients bounds accumulation points of their \(x\)-poles. Here the derivatives act in the pole variable itself and the proof gives a finite pole set. The same-variable ODE principle is classical; the cycle mean and the stochastic quotient are classical too ([Karp](https://doi.org/10.1016/0012-365X(78)90011-0); [Gaubert–Qu](https://arxiv.org/abs/1307.4649v3)). [Philippe–Millerioux–Jungers](https://arxiv.org/abs/1512.04887v1) treat constrained stability and dead-beat convergence, not this based-walk rationality criterion. [Matsuura–Ohta, §2.2](https://doi.org/10.1093/ptep/ptac146) multiply matrix determinants over primitive reduced cycles at a variable raised to the cycle length, rather than summing reciprocal determinants at a common \(s\) within each based length. The increment here is the exact signed scalar-quotient criterion for this two-state stochastic series with finite history and zero resets, its explicit rational form, and its possible failure of \(s\)-D-finiteness at quotient radius one. No historical priority guarantee and no higher matrix dimension claimed here.

## Exact finite replay

Run `node audit-cross-order-stochastic.js` (no packages). The script checks two finite instances by independent exact matrix multiplication and closed-walk traces; it does not replace the proof.

[General same-walk replica theorem and a three-dimensional collision](../same-path-replica-schur-threshold/): the replica threshold is determined by the number of rows of the observable Schur shapes; one replica can miss volume pressure even with complete length data.
