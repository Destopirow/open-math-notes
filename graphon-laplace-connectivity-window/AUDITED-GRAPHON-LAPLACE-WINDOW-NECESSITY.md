# A criterion for a sharp connectivity window in the graphon edge-revelation process

This note answers the third question in §5 of [Gacitúa Fuentes–Kiwi–Pavez-Signé, arXiv:2611.33540v1](https://arxiv.org/html/2611.33540v1). It uses their connectivity/minimum-degree hitting equality (Theorem 1.4) and their underlying sparse Poisson mechanism (Lemma 4.6). The additions are the full discrete hitting-time law and the necessity of the sharp-window condition. The tilted-measure identities below give equivalent analytic tests; no novelty is asserted for the analytic theory of rapid variation itself.

## 1. Exact scope and statements

Let \(W:[0,1]^2\to[0,1]\) be a fixed symmetric measurable connected graphon. Draw independent uniform types \(X_1,\ldots,X_n\); form the conditional independent graph with edge probabilities \(W(X_i,X_j)\); reveal these existing edges in a uniform random order. This process ends at the sampled graph, not at the complete graph. Let \(\tau_n\) be the first connected index, with \(\tau_n=\infty\) if connectivity is never attained. Put
\[
 D=d_W(X)=\int_0^1 W(X,y)\,dy,\quad w=\mathbf E D>0,\quad
 F(t)=\Pr(D\le t),\quad L(C)=\mathbf E e^{-CD}.
\]
Assume \(F(t)=o(t)\) at zero. The source's lower tail uses \(g_W(t)=\Pr(D<t)\); the hypothesis is equivalent since \(g_W(t)\le F(t)\le g_W(2t)\). There is no atom at zero. The function \(L\) decreases continuously and strictly from one at zero to zero at infinity; write \(L(\infty)=0\) and let \(a_n\) be the unique solution of \(nL(a_n)=1\) for \(n\ge2\).

**Discrete law.** For every deterministic sequence \(C=C_n\) with \(nL(C_n)\to\theta\in[0,\infty]\),
\[
 \Pr\big(\tau_n\le\lfloor w n C_n/2\rfloor\big)\ \longrightarrow\ e^{-\theta},
\quad e^{-\infty}=0. \tag{1}
\]
Equivalently \(nL(2\tau_n/(w n))\) converges in distribution to a mean-one exponential random variable. By the original Theorem 1.4 the same law holds for the minimum-degree-one hitting time.

**Complete sharp-window criterion.** A deterministic multiplicatively sharp window exists (its two endpoints have ratio tending to one and contain \(\tau_n\) with probability tending to one) if and only if
\[
 \frac{L(\lambda C)}{L(C)}\longrightarrow0\qquad(C\to\infty)
 \tag{2}
\]
for every fixed \(\lambda>1\). Then \(\tau_n/(w n a_n/2)\to1\) in probability. Condition (2) is equivalent to requiring it for **one** fixed \(\lambda>1\), to
\[
 \frac{C\mathbf E[D e^{-CD}]}{L(C)}\longrightarrow\infty,
 \tag{3}
\]
and to \(F(A/C)/L(C)\to0\) for every fixed \(A>0\). In this model it is also equivalent to the existence of the \(C_n,\epsilon_n\) in the original paper's Eq. (15). These are conclusions for the early clock under \(F=o(t)\) and for the uniformly ordered sampled edges. We neither prove a dense terminal Poisson theorem for \(F(t)\sim c t\) without decorrelation nor address the different weighted incremental process or Conjectures 5.1/5.2.

## 2. Sparse isolate law, with original attribution

Attach independent uniform clocks to all potential edges independently of their presence. The clock prefix \(G(p)\) includes a present edge if its clock is at most \(p\), so at deterministic \(p\) it is sampled from \(pW\). Conditional on the terminal graph, the present edges' order is uniform. Above and below, all probability comparisons are on this same coupled process.

Extend \(F(t)\) to all \(t\ge0\); \(F(t)\le Kt\) for a finite \(K\). By integration of the distribution function,
\[
 L(C)=\int_0^\infty e^{-u}F(u/C)\,du,\qquad C L(C)\to0
\]
by dominated convergence. If \(nL(C)\to\theta\in(0,\infty)\), then \(C\to\infty\) and \(p=C/n\to0\), since \(C/n=CL(C)/(nL(C))\). There is no hypothesis \(p\log n\to0\).

For clarity we include the fixed-order specialization of the sparse isolate argument in [Lemma 4.6, Eq. (9)–(10)](https://arxiv.org/html/2611.33540v1). Given \(r\) fixed distinguished types \(x_i\), set \(S=\sum_i d_W(x_i)\) and
\(Q=\int\prod_{i=1}^r(1-p W(x_i,y))\,dy\).
By the two Bonferroni bounds, \(Q=1-pS+O_r(p^2 S)\); each integrated pairwise product is at most \((d_W(x_i)+d_W(x_j))/2\). Since \(S\le r\), the same first-order expression holds for \(\log Q\) with error \(O_r(p^2S)\). Edges internal to the distinguished list are all absent with conditional probability between \((1-p)^{\binom r2}\) and one. The other \(n-r\) vertices have independent avoidance probabilities \(Q\) conditional on the distinguished types. Thus the \(r\)th factorial moment of the isolate count lies between
\[
 (n)_r(1-p)^{\binom r2}L((1+\eta)C)^r
 \quad\text{and}\quad
 (n)_rL((1-\eta)C)^r,\qquad
 \eta=O_r(p+1/n),\ \eta\ge0 .
\]
One short stability proof for **fixed \(r\)** is to put \(Y=CD\): for \(|\eta|\le1/2\),
\[
 n|L((1+\eta)C)-L(C)|
 \le n|\eta|\mathbf E[Y e^{-Y/2}]
 \le K' n|\eta| L(C/4)=o(1),
\]
using the elementary bound \(y e^{-y/2}\le K'e^{-y/4}\), \(n|\eta|=O_r(C+1)\), and \(CL(C/4)\to0\). This works even at \(C\asymp n/\log\log n\), or for \(C=o(n)\) tending to infinity arbitrarily close to the linear scale. It is a short variant, not an attribution of the sparse Poisson mechanism: the authors' published lemma controls even growing factorial-moment orders for \(1\le nL(C)\le\log n\), and its positive lower bound can be replaced by any fixed positive constant by the same estimates.

The factorial moments converge to those of a Poisson \(\theta\), and hence the probability of no isolates tends to \(e^{-\theta}\) (also by fixed-order Bonferroni limits). The original Theorem 1.4 says with probability \(1-o(1)\) that the hit indices of connectivity and disappearance of isolates on this very process are equal and finite. On that event connectivity and absence of isolates agree at every prefix, including the random prefix induced by a deterministic clock \(p\). No independent coupling of these events is necessary.

## 3. Accuracy at a deterministic edge index

Set \(C_\pm=C(1\pm n^{-1/8})\) and \(p_\pm=C_\pm/n\). To see that \(nL(C_\pm)\to\theta\), truncate at \(CD=4\log n\): on the lower part the two exponential weights differ by a factor \(1+o(1)\), and on the upper part each of the two weights, multiplied by \(n\), is at most \(n e^{-2\log n}=o(1)\). This argument uses \(nL(C)=O(1)\), not any smoothness of \(F\).

If \(M_p\) is the number of present edges at clock \(p\), then
\[
 \mathbf E M_p=\binom n2 pw,\qquad
 \operatorname{Var} M_p=\binom n2 pw(1-pw)+6\binom n3 p^2\operatorname{Var}(D).
\]
Indeed disjoint edges are independent; two edges sharing one endpoint have covariance \(p^2\operatorname{Var}(D)\) by conditioning on its type. At \(p=p_\pm\), the mean is separated from \(m_n=\lfloor w n C/2\rfloor\) on the respective sides by order \(C n^{7/8}\), while the variance is \(O(n C+n C^2)\). Thus with probability \(1-o(1)\), \(M_{p_-}\le m_n\le M_{p_+}\), by Chebyshev. The corresponding **same-order** prefixes sandwich the prefix of index \(m_n\). Both outer connectivity probabilities tend to \(e^{-\theta}\), so (1) holds for \(0<\theta<\infty\).

For the endpoint values \(0,\infty\), compare monotonically with the deterministic inverse choices \(L(C_\lambda)=\lambda/n\) for fixed \(0<\lambda<\infty\), then let \(\lambda\downarrow0\) or \(\lambda\uparrow\infty\). For the exponential form, for any fixed \(\lambda>0\) and \(n>\lambda\), the event \(nL(2\tau_n/(wn))\ge\lambda\) is precisely \(\tau_n\le\lfloor w n C_\lambda/2\rfloor\), accounting also for \(\tau_n=\infty\). This determines the limit by continuity of the exponential law.

## 4. Sharpness and the analytic tests

If (2) holds, then for every fixed \(\lambda>1\), \(nL(\lambda a_n)\to0\) and \(nL(a_n/\lambda)\to\infty\) (the latter by applying (2) at \(a_n/\lambda\)). Equation (1) yields \(\tau_n/(w n a_n/2)\to1\).

Conversely, suppose \(\tau_n/b_n\to1\) in probability for some positive deterministic center \(b_n\) (equivalent to deterministic multiplicative sharpness). Take any \(u_j\to\infty\) and put \(n_j=\operatorname{round}(1/L(u_j))\). Then \(n_j\to\infty\), \(n_jL(u_j)\to1\), and (1) puts the connectivity probability at \(\lfloor w n_j u_j/2\rfloor\) at the nontrivial limit \(e^{-1}\). Concentration therefore forces \(w n_j u_j/(2b_{n_j})\to1\): on any subsequence bounded strictly below or strictly above one the probability would tend to zero or one. Floors cause no change because the centers tend to infinity. For fixed \(\lambda>1\), the connectivity probability at \(\lfloor\lambda w n_j u_j/2\rfloor\) now tends to one. Since \(n_jL(\lambda u_j)\le n_jL(u_j)\to1\), any nonzero subsequential limit of this intensity would instead give a strict limit below one by (1). Hence \(L(\lambda u_j)/L(u_j)\to0\) for every such sequence, proving necessity. Rapid variation also gives Eq. (15) by taking the center \(a_n\) and diagonalizing the perturbations \(\lambda\downarrow1\) (choose a slowly vanishing sequence \(\epsilon_n>0\) for the two limits). The original Proposition 4.9 gives the reverse implication from Eq. (15) to sharpness.

Under the tilted measure \(d\mathbf P_C=e^{-CD}d\mathbf P/L(C)\), the ratio in (2) is \(\mathbf E_C e^{-(\lambda-1)Y}\), \(Y=CD\). For any one fixed \(\lambda>1\), this tends to zero exactly if \(Y\to\infty\) in \(\mathbf P_C\)-probability (bound above by the mass below \(A\) plus \(e^{-(\lambda-1)A}\), and below by the mass below \(A\) times that exponential). This proves the one-\(\lambda\) test. Moreover
\(e^{-A}F(A/C)/L(C)\le\mathbf P_C(Y\le A)\le F(A/C)/L(C)\),
giving the tail-mass test. Tilted divergence implies \(\mathbf E_C Y\to\infty\); conversely, if (3) holds as \(C\to\infty\) then
\(\log L(\lambda C)-\log L(C)=-\int_C^{\lambda C}\mathbf E_u[uD]\,du/u\to-\infty\).
This last equivalence concerns the full limit of the elasticity, not an arbitrary sequence of pointwise means.

## 5. A slow lower-tail example and priority

Let \(U\) have CDF \(t/[1+\log(1+\log(1/t))]\) for \(0<t\le1\), realized by its quantile applied to one uniform variable; the ratio increases continuously from 0 to 1. Set \(W(x,y)=U(x)U(y)\), where \(U(x)\) denotes that quantile function, and \(\mu=\mathbf E U>0\). This is positive almost everywhere and connected, and \(D=\mu U\). Its CDF satisfies \(F(t)\sim t/(\mu\log\log(1/t))=o(t)\). Integration by parts gives \(L(C)\sim1/(\mu C\log\log C)\): on \(C^{-1/2}\le u\le C^{1/2}\), \(\log\log(C\mu/u)=\log\log C+O(1)\) uniformly and the leading integrand after rescaling is \(u e^{-u}\); the smaller part has \(O(C^{-2})\) integral by \(F(s)\le s/\mu\), and the larger is exponentially negligible. At \(C=t n/(\mu\log\log n)\) with fixed \(t>0\), the exact limiting connectivity probability in (1) is \(e^{-1/t}\). The window is not multiplicatively sharp and its \(p=C/n\) is far larger than \(1/\log n\) or \(n^{-1/2}\). This example stresses the hypotheses, not a priority claim for regular-variation limit laws.

The original Lemma 4.6 and thinning sandwich in §4 already supply the sparse Poisson engine and ordering idea; Theorem 1.4 plus those are the core earlier ingredients. [Penrose, Thms. 2.1–2.3 and discussion](https://arxiv.org/html/1507.07132v2) also anticipates Poisson-based distributional isolation thresholds in inhomogeneous graphs; his fixed-size general small-kernel case requires supremum \(o(n^{-1/2})\), and his other applicable fixed-size theorem imposes row-integral homogeneity. [Hladký–Viswanathan, Thm. 4](https://doi.org/10.1002/rsa.70098) addresses the terminal \(G(n,W)\); their weighted process is different. [Devroye–Fraiman](https://doi.org/10.1002/rsa.20490) is a direct precursor at the \((\log n)/n\) thinning scale and for positive essential minimum degree; the original Prop. 4.11 already gives the corresponding index law of large numbers. [Andreis–Avena–Hazra–Matteini](https://arxiv.org/abs/2610.29564) finds a nonsharp connectivity limit in a distinct model with unbounded Pareto weights and size-dependent clipped kernels. The new scope here is the full discrete law in (1) within the pinned graphon model and the exact multiplicative sharpness criterion (2), not a first independent isolation Poisson theorem.

Independent finite checks and a numerical tail diagnostic are in audit-graphon-laplace-window-independent.js. None is used in the limiting proof.
