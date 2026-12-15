# A spurious local maximum on the complete complex projective flag
## A negative instance for the stratified interpretation of Salazar Question 12.2

**Theorem.** There are a smoothly operator-Fenchel liftable generator \(f\), a pure qutrit state \(\rho\), and a positive definite qutrit state \(\sigma\) such that the measured \(f\)-divergence objective has a nonglobal local maximum on \(U(3)/U(1)^3\). The maximum is non-strict: a neighborhood is flat on the stratum with its exact pattern of two zero numerator probabilities, but strictly worse everywhere off that stratum. A strictly better measurement is another three-outcome rank-one PVM on the same qutrit.

**Connection to the published question.** In [Salazar, arXiv:2609.27767v1](https://arxiv.org/html/2609.27767v1), Eqs. (7)–(8) use this complete ordered rank-one flag, Def. 2.2 specifies the admissible generators, and §12.2 explicitly calls for tangent-cone or one-sided conditions at zero-probability strata. Q12.2 asks whether a nonglobal projective critical point can always ascend either by a smooth two-level motion in its probability stratum or one-sidedly out of it. At our maximum the stratum differential vanishes and all one-sided tangent derivatives are nonpositive; indeed no sufficiently nearby point improves, so neither ascent is possible. This refutes the assertion with the natural stratified or one-sided notion of criticality. The objective is not Fréchet differentiable at the maximum, so a version explicitly restricted to ambient differentiable critical points is not addressed. The proof is on the full complex flag, not solely real bases, a fixed rotation family or the fixed-zero stratum. The alternative has exactly the same number of nonzero projection operators. Nothing here contradicts the faithful-state theorem or global projectivization, and no local-optimality claim over POVMs is made.

### Admissible generator and states

Write \(g_0(s)=s+s^2/2\) and
\[
 m(p,q)=\inf_{s>0}\{p/s+qg_0(s)\},\qquad
 f_0(x)=\sup_{s>0}\{-x/s-g_0(s)\},\qquad f=f_0-f_0(1).
\]
For \(u<0\), set \(h(u)=-1/u+1/(2u^2)\), and set \(h=+\infty\) otherwise. The function \(h\) is proper lower semicontinuous and convex, with \(h'(u)=u^{-2}-u^{-3}\) and \(h''(u)=-2u^{-3}+3u^{-4}>0\). The change \(u=-1/s\) gives \(f_0=h^*\), so \(f^*=h+f_0(1)\). The derivative \(h'\) is a smooth bijection \((-\infty,0)\to(0,\infty)\) with nonvanishing derivative, hence \(f\) is smooth and strictly convex on \((0,\infty)\), \(f(1)=0\), and \(\operatorname{ran}f'=\operatorname{int}\operatorname{dom}f^*=(-\infty,0)\). The diffeomorphism \(\psi(s)=-1/s\) from \((0,\infty)\) onto that interval is operator concave (the inverse is operator convex), and \(f^*\circ\psi(s)=s+s^2/2+f_0(1)\) is operator convex (the square is operator convex). Thus every condition in Def. 2.2 holds. The endpoint \(f_0(0)=0\) is finite and continuous from the right, as follows also by taking \(s=\sqrt{x}\) for positive \(x\to0\).

Let \(t=6/25\), \(\rho=|e_0\rangle\langle e_0|\), and
\[
 \sigma=\begin{pmatrix}1/2&t&t\\t&1/4&0\\t&0&1/4\end{pmatrix}.
\]
Its lower block is positive definite and its Schur complement is \(1/2-8t^2=49/1250>0\); both states have trace one. Thus all \(q_j=\operatorname{Tr}(\sigma P_j)\) are positive for every rank-one PVM, and the common support span is the whole qutrit. With \(p_j=\operatorname{Tr}(\rho P_j)\), maximizing \(F_f(P)=\sum_jq_jf(p_j/q_j)\) is exactly minimizing \(C(P)=\sum_jm(p_j,q_j)\): \(F_f(P)=-C(P)-f_0(1)\). At the coordinate basis \(P_I\), \(p=(1,0,0)\), \(q=(1/2,1/4,1/4)\), and the cost is \(7/4\). Indeed \(m(0,q)=0\), and for positive \(p,q\) the unique minimizer \(s\) solves \(s^2(1+s)=p/q\); at \((1,1/2)\) it is \(s=1\). The envelope derivatives are \(m_p=1/s\), \(m_q=g_0(s)\).

### Explicit complex neighborhood

Let \(U=\begin{pmatrix}a&b\\v&D\end{pmatrix}\) be any complex unitary with \(\|U-I\|_{\mathrm{op}}\le\varepsilon=1/100\), where \(b=(b_1,b_2)\) is a row and \(v\) a column. Use its columns for \(P_U\). Put \(L=|b_1|+|b_2|\) and \(\delta=\|b\|_2=\|v\|_2\le\varepsilon\). Unitarity gives \(v^*=-\overline a b+v^*(I-D)\), whence
\(\|v\|_1\le L+(3/2)\varepsilon\delta\le(203/200)L\).
Here the shift in the first denominator probability is
\[
 q_0-\tfrac12=2t\operatorname{Re}\bigl(\overline a(v_1+v_2)\bigr)-\delta^2/4,
 \qquad p_0=1-\delta^2 .
\]
In absolute value this shift is at most \(3t\varepsilon+\varepsilon^2/4<1/100\), using \(\|v\|_1\le(3/2)\delta\). Along the segment from \((1,1/2)\) to \((p_0,q_0)\), therefore, the optimal scalar score is between \(19/20\) and \(21/20\), by monotonicity of \(s^2(1+s)\). Consequently \(m_p<2\) and \(m_q<5/3\) on this segment, and
\[
 m(p_0,q_0)-7/4\ \ge\
 -2\delta^2-\tfrac53\bigl(2t(203/200)L+\delta^2/4\bigr).
\]
For \(j=1,2\), \(p_j=|b_j|^2\), and \(q_j\ge1/4-2\varepsilon=23/100\): the unit vector \(Ue_j\) differs from \(e_j\) by at most \(\varepsilon\), and \(\|\sigma\|_{\mathrm{op}}\le1\). AM–GM gives \(m(p_j,q_j)\ge2\sqrt{p_jq_j}\ge(19/20)|b_j|\). Since \(\delta^2\le\varepsilon L\), the explicit bound is
\[
 C(P_U)-C(P_I)\ \ge\ \frac{683}{6000}L .
\]
The image of the corresponding open unitary ball contains a flag neighborhood. There, \(L=0\) precisely on the stratum \(p_0=1,\ p_1=p_2=0\); its first ray is fixed, and rotating the other two gives cost exactly \(7/4\). This stratum has nontrivial nearby flags, so the local maximum of \(F_f\) is not strict.

To distinguish the ambient differentiability convention, use \(m(p,q)=2\sqrt{pq}+O(p)\) as \(p\downarrow0\) and \(q\) stays near \(1/4\); AM–GM is the lower bound, and \(s=\sqrt{p/q}\) gives an extra \(p/2\) as the upper bound. For any smooth \(U(z)=I+zA+o(z)\) with \(A^*=-A\), the right derivative of cost is
\[
 D^+ C(A)=\sum_{j=1}^{2}|A_{0j}|+3t\,\operatorname{Re}(A_{10}+A_{20})
 \ \ge\ (7/25)\sum_{j=1}^{2}|A_{0j}|.
\]
It vanishes on stratum tangents; for a nonzero transverse tangent, \(D^+C(A)+D^+C(-A)>0\), ruling out a Fréchet derivative. Higher-order exits do not evade the neighborhood bound.

### A fully rational, strictly better PVM

Choose \(w=(3e_1+4e_2)/5,\ w^\perp=(-4e_1+3e_2)/5\), and
\[
 u=\frac{400}{40001},\qquad c=\frac{39999}{40001}.
\]
These give \(u^2+c^2=1\) and an orthonormal basis \(c e_0-u w,\ u e_0+c w,\ w^\perp\). The trace probabilities, in this order, are
\[
 p=\left(\frac{1599920001}{1600080001},\frac{160000}{1600080001},0\right),
 \qquad
 q=\left(\frac{7892482693}{16000800010},\frac{8216234629}{32001600020},\frac14\right).
\]
Taking feasible trial scores \(1\) and \(2u\) for its first and second outcomes, with zero third cost, gives
\[
 C(P_{\mathrm{alt}})-7/4\ \le\
 p_0+q_0 g_0(1)+p_1/(2u)+q_1 g_0(2u)-7/4
 =-\frac{393694351211184}{12801280048000800005}<-\frac1{40000}.
\]
The rational certificate is independently replayable in audit-singular-projective-trap-independent.js. It does not replace the analytic neighborhood proof.

### Prior results and limits

Salazar Thm. 4.1 is for faithful states; his Cor. 8.3 for arbitrary binary Shannon states has strictly positive displayed probabilities, and §§9–10 separately include the qubit boundary. [Fang, Fawzi and Fawzi, arXiv:2502.07745v2, Thm. 2](https://arxiv.org/html/2502.07745v2) gives global projectivization under the operator-Fenchel hypotheses, satisfied here, not the singular local landscape. [Wang, Wang, Hou and Chen, arXiv:2609.27992v3](https://arxiv.org/html/2609.27992v3), Appendix S3 concerns global binary Shannon design, while §S12's comparable nonglobal *projective* optima are for a Shannon score plus a decision penalty and §S15 discusses distinct posterior-score obstructions to projective sufficiency. None is the example proved here. Searches for an answer to the exact stratified question and for singular projective-local traps for OFL generators identified no earlier instance of this precise phenomenon. No first-ever claim is needed, and no claim about the general fully singular Shannon landscape is made.
