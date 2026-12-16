# The Harer–Zagier / HOMFLY–Kauffman equivalence for every closed three-braid knot

This note proves the originally conjectured polynomial equivalence and classifies its entire three-braid knot class. It does not concern multi-component closures or knots of braid index at least four. The previously constructed family and its sufficient direction are credited to Petrou–Hikami. The new result is exhaustion of all three-strand representatives.

## Result, scope, and source lock

Let \(a=\sigma_1,b=\sigma_2\) generate \(B_3\), and \(Z=(ab)^3\). For any \(g\in B_3\) whose closure is a **knot** (possibly of smaller braid index), the following conditions are equivalent:

1. The Harer–Zagier transform in the normalization of Petrou–Hikami is factorisable into the prescribed monomial factors. 
2. The original polynomial identity \(H=\widehat{KF}\) of Petrou–Hikami [MP25] Conjecture 4.1, Eq. (83), or [BMW26] §4 Eqs. (76),(81), holds.
3. The [BMW26] Eq. (82) character identity with its **odd** integer parameter holds. More explicitly, the two-dimensional character is \(\chi_{[21]}(iq)=\pm(q^\gamma+q^{-\gamma})/(q+q^{-1})\) for an odd integer \(\gamma\), while the three-dimensional condition is Eq. (79). Both characterize exactly the same class.
4. The **chosen braid** \(g\) is conjugate in \(B_3\) to \(Z^\ell a b^r\) for some \(\ell\in\mathbb Z\) and odd \(r\in\mathbb Z\). Equivalently the knot belongs to the old twist family of [BMW26] Theorem 4.1. This statement does not assert distinct parameters give distinct knots.

The full two-parameter BMW condition can in fact be tested by its **one-variable trace slice** at BMW \(\alpha=1\) (thus \(t=\alpha^{-1}=1\) below; this is not \(A_{\rm paper}=1\)). Requiring the identity after clearing its denominators on this slice, not a single number at a fixed \(\beta\), is equivalent to all these conditions.

[BMW26] A. Petrou and S. Hikami, [JHEP 09 (2026) 027](https://doi.org/10.1007/JHEP09(2026)027), [version-of-record PDF](https://link.springer.com/content/pdf/10.1007/JHEP09%282026%29027.pdf#page=18) §4 printed pp. 17–19 Eqs. (4.4), (4.6), (4.7), Theorem 4.1 and the paragraph immediately following it; [arXiv:2603.03628v4](https://arxiv.org/html/2603.03628v4), latest revision 14 December 2026, Eqs. (46),(47),(55),(76),(79),(81),(82). The paper proves sufficiency for the twist family, identifies the lack of converses in the paragraph after Theorem 4.1 (HTML line 561), and calls the general extension open again in §5. We prove the global three-braid converses; this is not a new construction of the twist family. [MP25] [arXiv:2412.04933v4](https://arxiv.org/html/2412.04933v4) §4.1 Conjecture 4.1 Eq. (83) is the earlier original knot-level equivalence; our result is precisely its subcase admitting a three-strand representative. [HZ25] [arXiv:2505.10629v4](https://arxiv.org/html/2505.10629v4) §2.1 Eqs. (23)–(29), Proposition 2.1, Corollary 2.1 and Eqs. (38)–(39) supply the prior HZ formula, rational trace factor criterion and known family.

**Correction to the character paraphrase, not the conjecture or principal contribution.** [BMW26] Eq. (82) writes \(\gamma\in\mathbb Z_{\mathrm{even}}\), as does the journal's exact Eq. (4.7) and arXiv v3. For even \(\gamma\) the numerator at \(q=i\) is \(2i^\gamma\ne0\) but the denominator vanishes, contradicting Laurent-polynomial character (47). Its well-tested \(T(3,2)\) example already has \(\chi_{[21]}=-1,\chi_0=0\), so it is a counterexample to the *literal misprint*, not to (81). [HZ25] Proposition 2.1 Eq. (27) already gives the correct odd \(\gamma\) on the rational expression for knots; its separate two-component Eq. (28) uses a minus numerator and even \(\gamma\). The typeset expansion following the rational expression in Eq. (27) should not be used to infer the powers. No claim about excluded links, four or more required strands, general BMW equivalences, or any four-strand example. The v4 acknowledgments discuss a different earlier four-strand miscalculation, not an odd/even correction.

## 1. Source reduction and the exact HZ converse

A three-braid knot has permutation a 3-cycle, so its writhe \(w\) is even. With \(q\) indeterminate, [HZ25] Eq. (25) gives
\[
 Z_{\rm HZ}=\frac{\lambda}{\prod_{j=-3,-1,1,3}(1-\lambda q^{-w+j})}
 \left[1+\lambda q^{-2w}(q+q^{-1})h^{[21]}(q)+\lambda^2q^{-4w}\right].
\]
Here \(h^{[21]}=i^{-w}\chi_{[21]}(iq)\) by [BMW26] proof of Proposition 3.1, and \(i^{-w}=\pm1\). If the HZ rational function factorises even in a representation allowing cancellations or another prescribed strand parameter, every nonzero zero of its reduced numerator is some \(q^{-\nu}\), \(\nu\in\mathbb Z\). A zero of the displayed bracket which cancels is also of that form, as the displayed denominator has only such roots. Thus the bracket is exactly \((1-\lambda q^{u})(1-\lambda q^{v})\); the \(\lambda^2\) coefficient forces \(u+v=-4w\), hence \(h^{[21]}=-(q^\gamma+q^{-\gamma})/(q+q^{-1})\) with \(u=-2w+\gamma\). Conversely this factorization with the displayed four denominator factors is of the required form (consecutive denominator exponents with step \(2\), and the sum of the two numerator exponents equals the denominator-exponent sum \(-4w\)). Oddness follows from evaluation at \(i\) as just stated. There is no sign ambiguity for \(h^{[21]}\): at \(q=1\), the matrices \(i^{-1}\rho_{[21]}(\sigma_j;i)\) square to the identity and define the two-dimensional \(S_3\) representation in which a 3-cycle has trace \(-1\), as direct multiplication shows. Hence the \(\pm\) statement for \(\chi_{[21]}\) gives exactly the negative sign for \(h^{[21]}\). No HZ normalization depends here on choosing a reduced three-braid; invariants on its closure are the inputs.

For the three-dimensional trace write \(t=\alpha^{-1}\), \(z=\beta+\beta^{-1}\) and
\[
C(t,z)=\begin{pmatrix}t&0&z\\0&0&-1\\0&1&z\end{pmatrix},\qquad
D(t,z)=\begin{pmatrix}0&-1&0\\1&z&0\\0&tz&t\end{pmatrix}.
\]
These are [BMW26] Eq. (46) for \(a,b\). Let \(F_g(t,z)\) be their braid word trace, a Laurent polynomial in \(t\) and polynomial in \(z\) since determinants of both generators equal \(t\). The variable change \(\alpha=iA_{\rm paper},\beta=iq\) gives \(\alpha+\alpha^{-1}=i(A_{\rm paper}-A_{\rm paper}^{-1})\) and \(z=i(q-q^{-1})\) (the other sign of \(\beta\) sends \(z\) to \(-z\)). Thus their Proposition 4.1/Eq. (79) is precisely
\[
 (z-t-t^{-1})F_g(t,z)=(z+t+t^{-1})F_g(t,-z). \tag{R}
\]
In their Eq. (80) the size-three contributions cancel and the displayed size-one residual is a nonzero scalar multiple of the difference in (R); no merely one-way implication is needed. The normalization to \(\bar H\) is by a nonzero rational function, so is reversible. Conjugation preserves both traces; by Eq. (55), \(Z^\ell\) multiplies the two-dimensional trace by \((-1)^\ell\) and this three-dimensional trace by \(t^{2\ell}\), preserving each condition.

## 2. Standard three-braid normal form and a short positive trace test

Set \(X=aba,Y=ab\); \(B_3=\langle X,Y\mid X^2=Y^3\rangle\), with \(Z=X^2=Y^3\). This follows directly by substituting \(a=Y^{-1}X,b=X^{-1}Y^2\) in the presentations. After quotient by \(\langle Z\rangle\), the usual cyclically reduced free-product word in \(C_2*C_3\) is empty, a single nonidentity factor, or a rotation of \(XY^{\epsilon_1}\cdots XY^{\epsilon_k}\) with all \(\epsilon_i=\pm1\). The empty case and \(X\) cannot have a knot closure, since their permutations are respectively the identity and a transposition. The \(Y^{\pm1}\) cases give \(Z^\ell Y^{\pm1}\), with \(\chi_{[21]}=\pm1\) and \(F=0\). For the latter identity, \(\operatorname{tr}(CD)=\operatorname{tr}(D^{-1}C^{-1})=0\) directly. This is the old torus subfamily.

In the mixed normal form \(XY^{-1}=b\) and \(XY=Za^{-1}\). Consequently a central multiple of a conjugate of \(g\) is a word \(W\) in \(A=a^{-1}\) and \(B=b\), where \(k\) is even and both letters occur (a word of only one gives a permutation of order at most two). This use of the standard three-braid normal form does not assume that all representatives of a knot are conjugate. Murasugi's classification (1974, *On closed 3-braids*, AMS Memoirs 151, Proposition 2.1) contains the underlying old ingredients; the elementary presentation check above suffices.

In the basis change \(\operatorname{diag}(1,i)\), the [BMW26] Eq. (47) matrices of these two letters at raw two-dimensional parameter \(s\) become
\[
 L(s)=\begin{pmatrix}s^{-1}&1\\0&s\end{pmatrix},\qquad
 U(s)=\begin{pmatrix}s^{-1}&0\\1&s\end{pmatrix}.
\]
Let \(p(s)=\operatorname{tr}W(L,U)\). Its coefficients are nonnegative and its highest and lowest exponents are \(+k,-k\) with coefficient \(1\), because only all-diagonal paths reach them. A path contributing to the trace uses an even number of off-diagonal entries, so \(p(s)=P(s^2)\) for \(k\) even. The corrected Laurent trace criterion, upon \(q=-is\), is simply \(p(s)=s^{-k}+s^{-k+2}+\dots+s^k\), with the central sign removed. Indeed, for odd positive \(g_0\) and raw \(s=iq\),
\((q^{g_0}+q^{-g_0})/(q+q^{-1})=(-1)^{(g_0-1)/2}\sum_{j=-(g_0-1)/2}^{(g_0-1)/2}s^{2j}\); replace a negative \(g_0\) by its absolute value. Endpoint degrees force \(|\gamma|=k+1\).

If \(n_A,n_B\) count the two letters, expanding the trace at \(s=1\) gives \(p(1)\ge 2+n_A n_B\): the empty selection contributes 2 and each choice of two different letters contributes \(\operatorname{tr}(E_{12}E_{21})=\operatorname{tr}(E_{21}E_{12})=1\); all other terms are nonnegative. Since the target trace has \(p(1)=k+1\), this forces \((n_A-1)(n_B-1)=0\). Conversely a cyclic rotation puts a single rare letter last; for \(A^dB\) or \(AB^d\), \(d=k-1\) odd, a triangular power gives the two diagonal extremes plus \(\sum_{j=0}^{d-1}s^{d-1-2j}\), precisely the desired trace.

This braid set equals the old family as follows, even before taking closures. \(A^dB\) is conjugate to \(a b^{-d}\) by swapping \(a,b\) with \(aba\) and cyclic rotation. In \(C_2*C_3\), \(ab^r\) for \(r=d+4\ge5\) is \(Y(XY^{-1})^{r-1}\). Cyclically move \(Y\) to the right and cancel, leaving \((XY^{-1})^{r-2}X\); cyclically pair the two \(X\)'s and then pair the two \(Y^{-1}\)'s, yielding \((XY^{-1})^{r-4}XY\) up to cyclic order. This is \(B^dA\) in the quotient. Lifting and comparing writhe gives \(AB^d\) conjugate to \(Z^{-1}ab^{d+4}\). The same reduction at \(r=3\) gives \(ab^3\) conjugate to \(ZY^{-1}\); \(r=1\) gives \(Y\). Also \(E_3=ab^2a=Zb^{-2}\) directly from the braid relation, so [BMW26] Theorem 4.1 is the same family \(Z^\ell ab^r\), odd \(r\). The \(\ell,r\) are not asserted unique.

## 3. The new converse: symmetric square specialty and a Laurent unit

Work with the mixed word \(W\) from §2 (the periodic cases are already handled). In (R) set \(t=1\) *after clearing the denominator \(z\)*. All generator inverses are Laurent-polynomial in \(t\), so this specialization is legal. Write \(z=s^2+s^{-2}\). At \(t=1\), the matrices for \(A,B\) are simultaneously conjugate over \(\mathbb C(s)\) to \(\operatorname{Sym}^2 L(s),\operatorname{Sym}^2 U(s)\). A direct intertwiner \(T\), with respect to \(e_1^2,e_1e_2,e_2^2\), is
\[
T=\begin{pmatrix}
 s&s^{-1}&0\\
 s^2-1&s^2+1&1-s^2\\
 0&s^3&s
\end{pmatrix},
\qquad
\begin{split}
 \operatorname{Sym}^2 L(s)T&=TC(1,z)^{-1},\\
 \operatorname{Sym}^2 U(s)T&=TD(1,z).
\end{split}
\]
Here the symmetric-square matrices are respectively
\(\left(\begin{smallmatrix}s^{-2}&s^{-1}&1\\0&1&2s\\0&0&s^2\end{smallmatrix}\right)\),
\(\left(\begin{smallmatrix}s^{-2}&0&0\\2s^{-1}&1&0\\1&s&s^2\end{smallmatrix}\right)\),
and \(\det T=s^6+1\) is nonzero in the rational function field. No pointwise irreducibility assumption is used: excluded zeros of \(\det T\) do not affect the resulting Laurent-polynomial identity. This specialization of the structural symmetric-square idea has explicit direct verification here; prior contexts are credited below.

Since \(L,U\) have determinant one, with \(x=s^2\) we get
\[
 F_W(1,x+x^{-1})=P(x)^2-1,\qquad
 F_W(1,-x-x^{-1})=P(-x)^2-1
\]
(the second identity follows by replacing \(s\) by \(is\)). Condition (R) on the slice is therefore
\[
 (x-1)^2(P(x)^2-1)=(x+1)^2(P(-x)^2-1).
\]
The key step is to factor the difference of squares:
\[
 \big((x-1)P(x)-(x+1)P(-x)\big)
 \big((x-1)P(x)+(x+1)P(-x)\big)=-4x. \tag{U}
\]
A product is a unit in \(\mathbb C[x,x^{-1}]\) only when both factors are units, and Laurent units are exactly nonzero monomials. Hence their half-sum \((x-1)P(x)\) has at most two monomials. From §2 its two distinct extreme terms are \(x^{k/2+1}\) and \(-x^{-k/2}\); they must be all the terms. Division by \(x-1\) forces \(P(x)=\sum_{j=-k/2}^{k/2}x^j\). This gives the corrected left side of Eq. (82) and the normal-form exhaustion. The inference works with the identity in the one-variable slice; it is not a claim that evaluating at a generic-looking numerical parameter suffices.

## 4. Full sufficiency without needing a new family theorem

[BMW26] Theorem 4.1 supplies the full sufficient implication from §2 already. An independent short direct trace check also shows it. Periodics have \(F=0\) as above. For \(AB^d\), \(d\) odd, define \(u_{-1}=0,u_0=1,u_{j+1}=z u_j-u_{j-1}\). The upper-left \(2\times2\) block of \(D^j\) is \(\left(\begin{smallmatrix}-u_{j-2}&-u_{j-1}\\u_{j-1}&u_j\end{smallmatrix}\right)\) for \(j\ge1\); bottom entry (row 3, column 2) of \(D^d\) is \(z\sum_{j=0}^{d-1}t^{d-j}u_j\). Since
\(C^{-1}=\left(\begin{smallmatrix}t^{-1}&zt^{-1}&0\\0&z&1\\0&-1&0\end{smallmatrix}\right)\),
\[
 F_{AB^d}=(t^{-1}+z)u_d+z\sum_{j=0}^{d-1}t^{d-j}u_j.
\]
Using the parity of \(u_j\) and \(z u_j=u_{j+1}+u_{j-1}\), its even part is \(z B_d\) and its odd part is \((t+t^{-1})B_d\), where \(B_d=\sum_{1\le j\le d,\ j\ {\rm odd}}t^{d-j}u_j\). This proves (R).

For \(A^d B\), mirror by letterwise inversion of both generators and conjugate by \(aba\) and cyclic rotation to get \(AB^d\). This use of mirroring does not assume any unstated mirror convention for the knot polynomials: direct identities with \(S=\left(\begin{smallmatrix}1&z&0\\0&-1&0\\0&z&1\end{smallmatrix}\right)\) are
\(C(t,z)^{-1}S=SC(t^{-1},z)\) and \(D(t,z)^{-1}S=SD(t^{-1},z)\). Thus mirroring changes \(F(t,z)\) to \(F(t^{-1},z)\); (R) is invariant. Conjugation and the central factor also preserve it, as above.

## 5. Exact check, priority, and boundaries

Independent instances for the reader: in the raw mixed sign notation, \(W=AB\) gives \(P(x)=x+1+x^{-1}\), \(F=z(z+t+t^{-1})\), and zero (R) defect. \(W=(AB)^2\) (figure-eight braid) gives \(P=x^2+2x+1+2x^{-1}+x^{-2}\), and (R) defect exactly \(2(t+t^{-1})z^2(z^2-(t+t^{-1})^2)\), nonzero. Both permutations are 3-cycles. The independent accompanying exact replay verifies the intertwiner, full twist, mirrors and the figure-eight defect in Laurent polynomial arithmetic. It checks full and sliced (R) for all 720 freely reduced signed words of length through six whose permutation is a 3-cycle (612 pass, 108 fail), as well as 30 longer single-rare-letter words and 46 odd powers from the original family. These finite checks are not part of the proof.

Attribution and literature search:
- The specific old BMW matrices and full-twist scalars are from [BMW26] Eqs. (46),(47),(55), citing Birman–Wenzl and Murakami. [HZ25] gives the odd criterion and the family, and [BMW26] proves their sufficiency; [BMW26] lines 561 and 594 explicitly distinguish the missing general converse. The recent v4 and the journal were both checked. The knot-level problem also occurs in [MP25].
- A positive \(q\)-trace theory for the modular group is old: L. Leclere and S. Morier-Genoud, [arXiv:2101.02953v1](https://arxiv.org/pdf/2101.02953v1), Theorem 3 and §3, proves positivity and palindromicity in its projective normalization; our direct 2×2 lower bound uses only a subset of the positive terms. Murasugi constituents, Burau/Jones trace and triangular matrices are not claimed new. A related original treatment is Morier-Genoud, Ovsienko and Veselov, [IMRN 2024](https://academic.oup.com/imrn/article/2024/10/8618/7525791); its scope is Burau/q-rationals, not this equivalence.
- The symmetric square connection between braid representations is old. Zinno, [arXiv:math/0002136v1](https://arxiv.org/pdf/math/0002136v1), relates Krammer and BMW; Kosyak, [arXiv:1609.06663v3](https://arxiv.org/pdf/1609.06663v3), and [LAA DOI 10.1016/j.laa.2025.08.009](https://doi.org/10.1016/j.laa.2025.08.009), works on Lawrence–Krammer as a quantized symmetric square of Burau; Larsen–Rowell, [arXiv:math/0605455v1](https://arxiv.org/pdf/math/0605455v1), proves algebra-level specialized BMW / symmetric-square TL relations motivated by Lickorish. Do not claim novelty of representation reduction alone or identify all their parameters with this explicit \(\alpha=1\) intertwiner without proof. Classical torus case is prior Labastida–Pérez, [arXiv:q-alg/9507031](https://arxiv.org/abs/q-alg/9507031).
- Distinct new step to evaluate: (U) uses the **specific sign-reflected norm of the Petrou–Hikami condition** at a single algebraic slice to force a binomial from a Laurent unit, then positive trace at \(s=1\) rules out all remaining mixed words. Searches on the authors' conjecture and its follow-ups, the above q-rational and symmetric square papers, and the published source did not locate a prior proof of this converse. Absence is a literature-search result, not a claim no prior argument exists. This note does not go above three strands or identify generic BMW information with its \(\alpha=1\) slice.

AI research agents developed and independently checked this proof. It has not been peer reviewed by humans.
