# A nonalgebraic plane section of the Gaussian principal-minor inequality cone

**Theorem.** For every n≥4, the cone \(\mathcal A_n\) of real linear inequalities valid on the log-principal-minor profiles of all real positive definite n-by-n matrices is not semialgebraic, even with arbitrary real polynomial coefficients.

This resolves the coefficient-field question immediately after Theorem D, [Boege–Bouthat, arXiv:2606.23632v1, PDF p.3](https://arxiv.org/pdf/2606.23632v1#page=3), [HTML lines 111–115](https://arxiv.org/html/2606.23632v1#S1). They prove the result over Q using one transcendental threshold. We put their GMM family in a two-dimensional affine plane, show that a genuine analytic arc is the boundary of that plane section, and exclude every nonzero polynomial with real coefficients on the arc. No conclusion about the discrete entropy cone or about ratios only bounded away from zero is intended.

## A sharp two-parameter infimum

Write \([K]=\det\Sigma_{K,K}\), with \([\varnothing]=1\). In the source's notation (PDF and HTML equations (2)–(3)),
\[
 [\varphi_k]=\frac{([13][14][23][24])^{k+1}[34]^{4k+1}}{[12]([3][4][134][234])^{2k+1}}.
\]
Set \(R=[12][3][4]/([34][1][2])\), \(F_{k,\ell}=[\varphi_k]R^\ell\), \(B=4k+4\) and \(\eta=1+\ell\). We prove, on the closed rectangle \(1/2\le k\le 7/10,\ 0\le\ell\le1/100\), that
\[
 \inf_{\Sigma\in\mathrm{PD}_4} F_{k,\ell}(\Sigma)
 =\min\!\left\{1,\frac{B^B}{16\,\eta^\eta(B-\eta)^{B-\eta}}\right\}. \tag{A}
\]
The \(\ell=0\) line is part of their Theorem C / Theorem 4.1. The new assertion is the transverse balanced direction \(\ell\) and its exact effect on the infimum.

### Normalization and sign reduction

Both factors are balanced: the sum of all exponents for minors containing any fixed index is zero. Consequently positive diagonal congruence leaves them unchanged and we may take diagonal entries one. Write the entries above the diagonal in the order \(a,b,c,d,e,f\) for \(12,13,14,23,24,34\), respectively. In this normalization \(R=(1-a^2)/(1-f^2)\). Diagonal signs leave every principal minor unchanged, so take \(f\ge0\); if \(bc,de>0\), signs at the first two vertices make \(b,c,d,e\) positive without altering f.

Otherwise pass to the positive definite Hadamard square (Schur product theorem). Let \(g_k\) denote the source's function in Eq. (19). Its bounds (PDF Lemma 4.7; HTML Lemma 4.10) give \(0<g_k(b,c,f),g_k(d,e,f)\le1\), and if \(bc\le0\) the first is \(\le1/(1+f^2)\), or the second has that bound if \(de\le0\). All quantities are positive because the two matrices are positive definite. In Eq. (20) (PDF Lemma 4.8; HTML Lemma 4.12), retaining the factor otherwise discarded gives exactly
\[
 \frac{[\varphi_k](\Sigma)}{[\varphi_k](\Sigma^{\circ2})}
 =\frac{1+a^2}{(1+f^2)g_k(b,c,f)g_k(d,e,f)}
 \ge1+a^2 .
\]
On the other hand \(R(\Sigma)/R(\Sigma^{\circ2})=(1+f^2)/(1+a^2)\). Hence the full ratio is at least
\((1+a^2)^{1-\ell}(1+f^2)^{\ell}\ge1\).
Thus minimization reduces to \(b,c,d,e,f\ge0\) (no sign condition on a yet). At \(\ell=0\) this is the reduction of PDF Prop. 4.9 / HTML Prop. 4.14.

### Equalizing the cross pairs at fixed f

Here are the needed comparisons underlying the source's PDF Lemmas 4.10–4.11, Cor. 4.12 and Prop. 4.13 (HTML Lemmas 4.16, 4.18, Cor. 4.20 and Prop. 4.22; both formats Eqs. (21)–(23)). Put \(D=1-f^2\), \(g=bc,h=de\), \(\Delta_1=[134]\), \(\Delta_2=[234]\), and
\(\delta_1=D-2(1-f)g=\Delta_1+(b-c)^2\), \(\delta_2=D-2(1-f)h=\Delta_2+(d-e)^2\).
In particular \(\delta_i>0\). Replace \(b,c\) by \(\sqrt g,\sqrt g\) and \(d,e\) by \(\sqrt h,\sqrt h\). For the first triple the objective factor is
\[
 \frac{((1-b^2)(1-c^2))^{k+1}}{\Delta_1^{\,2k+1}}
 =\Delta_1^{-k}\Big(1+\frac{(bc-f)^2}{\Delta_1}\Big)^{k+1},
\]
which cannot increase on replacing \(\Delta_1\) by \(\delta_1\); likewise the second. At fixed f the remaining a-factor is \((1-a^2)^{-(1-\ell)}\), still minimized by making \(|a|\) as small as possible.

For clarity the required feasibility and endpoint comparison follows directly from the Schur complement of indices 3,4. The original admissible a have
\(|Da-T|<\sqrt{\Delta_1\Delta_2}\) with \(T=bd+ce-bef-cdf\); the new admissible a have
\(|Da-2(1-f)\sqrt{gh}|<\sqrt{\delta_1\delta_2}\).
The triangle inequality \( |T|\ge(1-f)(be+cd)-|b-c||d-e|\) and Cauchy–Schwarz imply
\[
 |T|-\sqrt{\Delta_1\Delta_2}
 \ge 2(1-f)\sqrt{gh}-\sqrt{\delta_1\delta_2}.
\]
If the new interval contains zero, choose zero. Otherwise its lower endpoint is nonnegative (its center is nonnegative), and the original strict interval condition guarantees the original \(|a|\) is strictly larger than that endpoint. Choose an arbitrarily small movement toward the center, retaining positive definiteness and \(|a'|\le |a|\). If the lower endpoint equals zero, the same strict argument applies unless zero is already admissible. This proves the reduction for the new objective itself, not just for its \(\ell=0\) value.

### Explicit minimization

Now denote the cross pairs by \(u,u\) and \(v,v\), and set
\[
 s=\frac{1-f}{2}\in(0,1/2],\qquad
 x=\frac{u^2}{1-s-u^2},\quad y=\frac{v^2}{1-s-v^2},\qquad M=(1+x)(1+y).
\]
These variables are finite and nonnegative. Since \(D=4s(1-s)\), the two triple determinants are \(D/(1+x),D/(1+y)\), and the four cross-pair determinant product is \(((1+sx)(1+sy)/M)^2\). Hence at every admissible a
\[
 [\varphi_k]=\frac{((1+sx)(1+sy))^{\,2k+2}}{D\,M(1-a^2)},\qquad R=\frac{1-a^2}{D}.
\]
The Schur-complement interval for a has center \(\sqrt{xy}/\sqrt M\) and radius \(1/\sqrt M\).

If \(xy<1\), choose \(a=0\); then \(R=1/D\ge1\). To check the original objective here, write \(\rho=\sqrt{xy}\in[0,1)\) and \(V=(1+sx)(1+sy)=sM+(1-s)(1-s\rho^2)\). For \(k\ge1/2\), \(V\ge1\) gives \([\varphi_k]\ge V^3/(4s(1-s)M)\). By AM–GM and \(M\ge(1+\rho)^2\) this is at least
\[
 (1-s\rho^2)V\ge(1-s\rho^2)(1+s\rho)^2
 \ge(1-s\rho)(1+s\rho)^2\ge1,
\]
where the last inequality uses \(a_0=s\rho\in[0,1/2]\) and \((1-a_0)(1+a_0)^2=1+a_0(1-a_0-a_0^2)\). This verifies the zero-entry endpoints too; compare PDF Lemma 4.15 / HTML Lemma 4.26 and their Eq. (25). The identity matrix realizes one.

If \(xy\ge1\), choose the limiting lower endpoint \(a_{\min}=(\sqrt{xy}-1)/\sqrt M\). It gives a lower bound by monotonicity in \(a^2\) for the full \(F_{k,\ell}\). Put \(t=s(\sqrt x+\sqrt y)^2/4\), \(r=s\sqrt{xy}\), so \(0<s\le r\le t\) and \(s\le1/2\). Directly,
\[
 \begin{split}
 1-a_{\min}^2&=(\sqrt x+\sqrt y)^2/M,\\
 (1+sx)(1+sy)&=4t+(1-r)^2,\qquad s^2M=4st+(r-s)^2,\\
 [\varphi_k]&=\frac{[4t+(1-r)^2]^{B/2}}{16(1-s)t},\qquad
 R=\frac{t}{(1-s)[4st+(r-s)^2]} .
 \end{split}
\]
If \(t\ge1\), then \(4st+(r-s)^2\le2t+t^2\le3t^2\), whence \([\varphi_k]\ge4t^2\), \(R\ge1/(3t)\). As \(0\le\ell\le1\) and \(3t\ge1\), this gives \(F_{k,\ell}\ge4t/3>1\). If \(0<t\le1\), the two r-dependent factors \([4t+(1-r)^2]^{B/2}\) and \([4st+(r-s)^2]^{-\ell}\) are nonincreasing on \([s,t]\). The smallest value is at \(r=t\), attainable in these auxiliary variables by \(x=y=t/s\), and is
\[
 G(s,t)=\frac{(1+t)^B\,t^{\ell-1}}{16(1-s)^{1+\ell}(t+s)^{2\ell}} .
\]
For \(0<t<1/20\), \(s\le t\) gives \(G(s,t)\ge (16t)^{-1}(4t)^{-\ell}>1\). For \(1/20\le t\le1\), its logarithmic derivative in s is
\[
 \frac{1+\ell}{1-s}-\frac{2\ell}{t+s}\ge 1-\frac{2}{100}\,20=\frac35.
\]
Thus send s down to zero. The lower bound then becomes \((1+t)^B/(16t^\eta)\), whose unique minimum has \(t_*=\eta/(B-\eta)\). Throughout the rectangle \(5/29\le t_*\le101/499\), strictly between \(1/20\) and \(1\). Evaluating gives the second term in (A).

To achieve it as a limit of positive definite matrices, fix \(t=t_*\), take \(x=y=t/s\) and \(a=(x-1)/(x+1)+s^2\) with small s>0. The Schur interval is \(((x-1)/(x+1),1)\), of width \(2/(1+x)\), so this choice stays inside. The relative change in \(1-a^2\) from its limiting endpoint evaluation is \(1+O(s)\) since the endpoint value is \(\Theta(s)\); all other factors are unchanged. Therefore the boundary value is a genuine infimum candidate and (A) follows.

## A boundary arc inside the slice, not just an irrational endpoint

The exponent vector of \(F_{k,\ell}\) is affine in \((k,\ell)\), of rank two (the k-direction has a triple-minor coefficient and the ℓ-direction none, while its [12] coefficient is nonzero). Hence it really defines an affine two-dimensional section of \(\mathcal A_4\). On our closed rectangle, (A) says membership is exactly \(H(B,\eta)\ge0\) where
\[
 H(B,\eta)=B\log B-\eta\log\eta-(B-\eta)\log(B-\eta)-\log16.
\]
Use the explicit open rectangle \(6<B<13/2,\ 1<\eta<101/100\) (so \(1/2<k<5/8,\ 0<\ell<1/100\)). For every \(\eta\) in its closure range, \(H(6,\eta)<0<H(13/2,\eta)\): at \(\eta=1\), the signs follow from \(6^6=46656<50000=16\cdot5^5\) and \(13^{13}>1024\cdot11^{11}\); the second integer difference is \(10715955886589\). In the strip, \(\partial_\eta H=\log((B-\eta)/\eta)>0\), so the positive sign persists. At B=6 the increase is at most \((1/100)\log 5\le4/100\), smaller than \(-H(6,1)=\log(50000/46656)\ge3344/50000\). Finally \(\partial_B H=\log(B/(B-\eta))>0\). Thus each such \(\eta\) has a unique root \(B(\eta)\in(6,13/2)\), with sign changes across it. In particular the point at \(\eta=201/200\) and all the nearby graph arc lie in the interior of the section's parameter rectangle and on its actual relative boundary.

If the section were semialgebraic over R, a nonzero real polynomial \(P(B,\eta)\) would vanish on this boundary arc. Indeed take the product of all nonzero test polynomials from a finite Boolean sign description: off their zero sets every sign is locally constant in the open rectangle. Write \(u=B/\eta\) and set
\[
 h(u)=u\log u-(u-1)\log(u-1)=\log u+(u-1)\log(1+1/(u-1)),\qquad
 \eta(u)=\frac{\log16}{h(u)},\quad B=u\eta(u).
\]
The function h is positive and strictly increasing on \(u>1\), with derivative \(\log(u/(u-1))>0\). The boundary arc therefore gives a nonempty open interval of u on which the nonzero polynomial \(Q(u,z)=P(uz,z)\) vanishes on \(z=\eta(u)\). The substitution is injective on monomials. By real analyticity the composition vanishes for every \(u>1\).

But \(h(u)=\log u+1+O(u^{-1})\); consequently \(\eta(u)\sim \log16/\log u\) as \(u\to\infty\). Write \(Q(u,z)=\sum_j u^j q_j(z)\) and choose the greatest J with \(q_J\ne0\). Then \(q_J(\eta(u))\) is asymptotic to a nonzero constant times \((\log u)^{-m}\), where m is the order of vanishing of \(q_J\) at 0. All remaining terms after dividing by \(u^J\) total \(O(u^{-1})\), since the polynomial coefficients are bounded along the small \(\eta(u)\). No such cancellation can occur. This proves the section, and hence \(\mathcal A_4\), is not semialgebraic over R. It needs no number-theoretic assertion about the single root at \(\ell=0\).

For \(n>4\), extend any four-variable exponent vector by zero on subsets not contained in the first four indices. Evaluation on any positive definite n-by-n matrix uses only its first 4-by-4 principal submatrix. Conversely every positive definite 4-by-4 matrix occurs there by extending by an identity block. Thus the inverse image of \(\mathcal A_n\) under this linear embedding is exactly \(\mathcal A_4\). Linear inverse images preserve real semialgebraicity, so the result propagates. There is no need to assume a bare coordinate projection between the inequality cones.

## Credit and scope

The GMM family, the sign/comparison lemmas, the closed-form infimum on \(\ell=0\) and the rational-field obstruction are due to Boege–Bouthat. Hall–Johnson [arXiv:0806.2645](https://arxiv.org/abs/0806.2645) gives the earlier ratio-cone framework, but its cone allowing arbitrary positive lower bounds is distinct from \(\mathcal A_n\). No root multifamily, block-valued Gaussian result, or entropy statement for arbitrary discrete variables is required. The proof uses exact identities and inequalities; its finite replay is diagnostic only.
