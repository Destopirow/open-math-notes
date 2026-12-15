# Critical Gibbs selection and the logarithmic coexistence window for complete-graph quantum interchange

Independently audited static result. The dated author draft is retained separately. Fixed local dimension \(d\ge3\), complete graph, Hamiltonian \(H_n=-n^{-1}\sum_{i<j}T_{ij}\) (swap on \((\mathbb C^d)^{\otimes n}\)), Gibbs weights \(\exp(-\beta H_n)\). No conclusion about finite-range graphs, the \(d=2\) critical point, the dynamics, or the full random-loop-length law. This sharpens the previously known static landscape and fills a gap in the published proof of one endpoint of an older theorem; it does not refute that theorem's endpoint formula.

## 1. Statement

Let \(P=d(d-1)/2\), \(m=n+P\), \(l_i=\lambda_i+d-i\) for a partition \(\lambda\vdash n\) padded to \(d\) rows, and \(X=(l_1,\ldots,l_d)/m\) under the Gibbs Schur-block probability. Write
\[
\begin{gathered}
\beta_c=\frac{2(d-1)}{d-2}\log(d-1),\quad
u=(1/d,\ldots,1/d),\quad
o=(A,B,\ldots,B),\\
A=(d-1)/d,\quad B=1/[d(d-1)],\quad z=A-B=(d-2)/(d-1),\\
Q(x)=\tfrac12\sum_i x_i^2,\quad
\kappa=Q(o)-Q(u)=\frac{(d-2)^2}{2d(d-1)},\\
a=d-\beta_c,\quad c=d(d-1)-\beta_c,\quad
K_d=(d-1)^{(d-2)/2}z^{\,2(d-1)}
\frac{a^{(d^2-2)/2}}{(d-1)!\,c^{((d-1)^2-1)/2}}.
\end{gathered}
\]
Here \(a,c,K_d,\kappa>0\). Define \(b_m=m(\beta m/n-\beta_c)\). Fix sufficiently small disjoint Euclidean balls about \(u,o\) and intersect them with the ordered simplex; call these \(\mathcal U,\mathcal O\). For any fixed \(C\), uniformly for \(|b_m|\le C\log m\),
\[
\frac{\Pr_\beta(X\in\mathcal O)}{\Pr_\beta(X\in\mathcal U)}
=K_d\,m^{d-1}e^{\kappa b_m}
\left[1+O_{d,C,\mathcal U,\mathcal O}\!\left(\frac{1+b_m^2}{m}\right)\right].
\tag{1}
\]
Mass outside the two fixed neighborhoods is exponentially small uniformly in this range. Fixed sufficiently small balls for \(\lambda/n\) may be used instead: the difference is supported away from the two centers and hence exponentially small. In particular:

* At the physical point \(\beta=\beta_c\), \(b_m=\beta_c Pm/n\), the ordered phase has probability tending to one, and the disordered well has probability
\[
\Pr_{\beta_c}(\mathcal U)\sim \left(K_d e^{\kappa\beta_c P}\right)^{-1}n^{-(d-1)}.
\tag{2}
\]
Both are thermodynamic variational maximizers. Polynomial block multiplicities, not a free-energy-height difference, select the finite-volume limit.
* For fixed \(s\in\mathbb R\), take
\[
\beta_n(s)=\beta_c-\frac{d-1}{\kappa}\frac{\log n}{n}+\frac{s}{n}.
\]
Then \(X\Longrightarrow(1-p(s))\delta_u+p(s)\delta_o\), where
\[
p(s)=\frac{K_d e^{\kappa(s+\beta_c P)}}{1+K_d e^{\kappa(s+\beta_c P)}}.
\tag{3}
\]
This is an \(n^{-1}\)-wide crossover displaced by \((d-1)\log n/(\kappa n)\) toward higher temperature, not an \(n^{-1}\)-wide crossover centered at the thermodynamic \(\beta_c\). For the two fixed small balls, their equal-mass inverse temperature is unique for all sufficiently large \(n\) and is
\[
\beta_n^{\rm eq}=\beta_c-\frac{d-1}{\kappa}\frac{\log n}{n}
 -\frac{\beta_cP+(\log K_d)/\kappa}{n}
 +O\!\left(\frac{\log^2 n}{n^2}\right).
\tag{4}
\]
The equality concerns masses of the two specified wells rather than a finite-volume definition of the thermodynamic critical temperature.
* For conditional fluctuations, put \(Y=\sqrt m(X-x_*)\) in the well \(x_*\). At \(u\), the limit is the ordered eigenvalue law of a traceless \(d\times d\) Gaussian unitary matrix with density on traceless Hermitian matrices proportional to \(e^{-a\operatorname{Tr}(M^2)/2}\). At \(o\), use the orthogonal decomposition of the sum-zero tangent into the unit contrast direction \(v=(\sqrt{(d-1)/d},-1/\sqrt{d(d-1)},\ldots)\) and \(W=\{w_1=0,\sum_{j\ge2}w_j=0\}\). The contrast coordinate is a real Gaussian with variance \(1/a\), independent of the \(d-1\) ordered eigenvalues of a traceless Gaussian unitary matrix of curvature \(c\) in the last coordinates. This holds conditionally in each well in the entire range \(|b_m|=O(\log m)\), even when that well's unconditional probability tends to zero.

For a Hermitian one-site matrix \(D\), let \(D_i\) act at site \(i\). In window (3), the limiting Gibbs expectation of \(\exp(n^{-1}\sum_iD_i)\) is
\[
(1-p(s))e^{\operatorname{Tr}D/d}
+p(s)\int_{\|\psi\|=1}e^{B\operatorname{Tr}D+z\langle\psi,D\psi\rangle}\,d\psi ,
\tag{5}
\]
with Haar probability on unit vectors. At the physical \(\beta_c\), the same expression holds with \(p=1\). The generating function also holds for a fixed arbitrary complex \(D\), by the character argument below; the real probability interpretation is for Hermitian \(D\), one observable at a time. The formula does not assert simultaneous measurement of noncommuting observables.

## 2. Exact discrete reduction

Schur–Weyl duality and the content sum for the symmetric-group transposition class give the Schur-block dimension and swap-sum eigenvalue
\[
D_\lambda=\frac{n!\,\Delta(l)^2}{\Delta(d-i)\prod_i l_i!},\qquad
C_\lambda=\frac12\sum_i\lambda_i(\lambda_i-2i+1),
\]
where \(\Delta(l)=\prod_{i<j}(l_i-l_j)\) and \(\Delta(d-i)=\prod_{i<j}(j-i)\). The first formula multiplies the Weyl and shifted hook-length formulas. In \(l\) variables,
\[
2C_\lambda=\sum_i l_i^2-(2d-1)m+\sum_i(d-i)(d+i-1).
\]
The last two terms are independent of \(\lambda\). The \(l_i\) are exactly the strictly decreasing nonnegative integer \(d\)-tuples with sum \(m\): in the reverse direction \(l_i\ge d-i\), and subtracting \(d-i\) gives a partition. Thus, up to a common \(\lambda\)-independent factor, the exact weights are
\[
W_m(l)=\binom{m}{l_1,\ldots,l_d}\Delta(l)^2
             \exp\{m\beta (m/n) Q(l/m)\}.
\tag{6}
\]
In particular \(\lambda/n-l/m=O_d(1/n)\) uniformly. The fixed \(\beta_cP\) in (2)–(4) comes from \(\beta m/n\), not from a choice of fit.

Set \(F=H+\beta_cQ\), \(H(x)=-\sum_i x_i\log x_i\). Exactly two ordered global maxima \(u,o\) are known; see Escobar–Lin–Ragone–Stubbs, Theorem 3.7(ii) (pinned source below). Their energy functions match ours by (C.19),(C.23). Ryan's earlier Section 5.1 also explicitly records the two maximizers. Direct substitution gives \(H(u)-H(o)=(d-2)\log(d-1)/d=\beta_c\kappa\); both satisfy the interior tangent stationarity equations. On the tangent \(\sum y_i=0\), the negative Hessian is the restriction of \(\operatorname{diag}(1/x_i-\beta_c)\). At \(u\) it is \(aI\); at \(o\) it is \(a\) on the contrast line and \(cI\) on \(W\), since
\((d-1)/(dA)+1/(dB)=1+(d-1)=d\). Positivity follows from \(2t\log t<t^2-1\) for \(t=d-1>1\), by differentiating the difference. Consequently small fixed Euclidean balls can be chosen to ensure the quadratically coercive local bounds and disjoint strict ranges of \(Q\).

## 3. Lattice Laplace proof, including tied coordinates and error

Write \(F_*=F(u)=F(o)\), let \(x_*\) be either maximum, and let \(r_*\) count cross-cluster pairs \((i,j)\) with \(i<j\) and \(x_{*,i}\ne x_{*,j}\). Let \(G_*(x)=\prod_{\rm cross}(x_i-x_j)^2\), and \(D_*(y)=\prod_{\rm tied}(y_i-y_j)^2\). For \(y=\sqrt m(l/m-x_*)\),
\[
\Delta(l)^2=m^{P+r_*}G_*(l/m)D_*(y)
\tag{7}
\]
holds exactly. In particular \(r_u=0,r_o=d-1\). In the chosen ball, each coordinate is bounded away from zero and Stirling's error is uniform \(O(1/m)\):
\[
\binom m{l}=(2\pi m)^{-(d-1)/2}\left(\prod_i x_i^{-1/2}\right)
                        e^{mH(x)}(1+O(1/m)).
\tag{8}
\]
Outside the balls, \(F\le F_*-\epsilon\) by compactness and isolated maxima. The bounds \(\binom m{l}\le e^{mH(x)}\), \(|\Delta(l)|^2\le m^{2P}\) and at most \((m+1)^d\) points yield an exponentially small outside sum relative to either well; \(e^{b_m Q(x)}\) only contributes a polynomial when \(|b_m|\le C\log m\). The derived lower scales for either well then justify the probability statement.

Inside each Euclidean ball, cross-cluster inequalities are automatic. Extending to all permutations within each tied cluster and dividing by the product of their factorials is exact, because tuples with repeated \(l_i\) have zero weight and the integrand is invariant under these permutations. Work for now on the whole ball on the \((d-1)\)-dimensional affine tangent lattice. Its first \(d-1\) \(y\) coordinates form a translate of \(m^{-1/2}\mathbb Z^{d-1}\), with the final coordinate the negative of their sum. No congruence condition remains. Euclidean tangent measure \(d\sigma\) equals \(\sqrt d\) times the coordinate measure, whose cell volume is \(m^{-(d-1)/2}\).

There is \(c_0>0\) with \(m(F(x)-F_*)\le-c_0\|y\|^2\), while
\(\lvert b_m(Q(x)-Q(x_*))\rvert\le C'|b_m|\|y\|/\sqrt m\). Thus after factoring out \(e^{mF_*+b_mQ(x_*)}m^{P+r_*}(2\pi m)^{-(d-1)/2}\), all summands are bounded by a constant times \((1+\|y\|)^{2P}e^{-c_0\|y\|^2/2}\), independently of lattice translation and admissible tilt. One may discard \(\|y\|>m^{1/12}\) with faster-than-polynomial relative error: coordinate-cell comparison with a slower Gaussian bounds the weighted shifted-lattice tail uniformly.

Let \(\mathsf H_*\) be the negative Hessian on the tangent and \(g_*(x)=G_*(x)\prod_i x_i^{-1/2}\). On the core, Taylor's formula for \(F,Q,g_*\), (8), and expansion of the small exponential give
\[
D_*(y)e^{-\langle y,\mathsf H_*y\rangle/2}
 \left[g_*(x_*)+m^{-1/2}L_m(y)
  +O\!\left(m^{-1}(1+b_m^2)(1+\|y\|)^8\right)\right].
\tag{9}
\]
Here \(L_m(y)=Dg_*(x_*)[y]+g_*(x_*)\big(D^3F(x_*)[y,y,y]/6+b_m DQ(x_*)[y]\big)\) is odd, and the constants are uniform for \(|b_m|\le C\log m\). In detail, the nonquadratic exponential increment is the displayed linear/cubic polynomial divided by \(\sqrt m\), plus \(O((\|y\|^4+|b_m|\|y\|^2)/m)\). Both increments are uniformly small on the core. The quadratic remainder from exponentiating the first increment is at most \(O((1+b_m^2)(1+\|y\|)^6/m)\); smooth amplitude remainders and mixed products are covered by the power 8. The Gaussian-weighted error has bounded normalized sum by the same translated-cell comparison.

For a polynomial times nondegenerate Gaussian \(f\), its full shifted-lattice sum times cell volume differs from its integral by \(O(1/m)\), uniformly in the shift: on every centered coordinate box the affine Taylor term integrates to zero, and the summed suprema of second derivatives times cell volume are bounded by a polynomial times a slower Gaussian. The same estimate has factor \(1+|b_m|\) for the odd term in (9). Its full-tangent integral is zero by \(y\mapsto-y\), not by parity within a single ordered chamber. This is why we first extended exactly across the tied-cluster permutations. Restoring the ordered chamber, write
\[
J_*=\int_{\substack{\sum_i y_i=0\\ y_i\ge y_j\text{ within tied clusters}}}
       D_*(y)e^{-\langle y,\mathsf H_* y\rangle/2}\,\frac{d\sigma(y)}{\sqrt d}.
\]
The sum over the original ordered well is therefore
\[
e^{mF_*+b_mQ(x_*)}m^{P+r_*}(2\pi)^{-(d-1)/2}
  g_*(x_*)J_*\,\left[1+O\!\left(\frac{1+b_m^2}{m}\right)\right].
\tag{10}
\]
No d! or tied-cluster factorial is left over in (10): each has already been included by integrating over the indicated chamber. \(J_*>0\). Taking the ratio proves (1) once the integrals are evaluated. The same rescaling on compact sets with a bounded continuous test function, using the coercive tail, gives the conditional fluctuation laws.

## 4. Constants, center, and observable

For a cluster of size \(r\) and curvature \(h>0\), its ordered zero-sum Vandermonde-Gaussian integral in Euclidean tangent measure is
\[
I_r(h)=(2\pi)^{(r-1)/2}h^{-(r^2-1)/2}\prod_{j=1}^{r-1}j!.
\]
Indeed the full integral on \(\mathbb R^r\) at \(h=1\) is \(r!(2\pi)^{r/2}\prod_{j=0}^{r-1}j!\). Replace each Vandermonde monomial determinant by the corresponding determinant of monic Hermite polynomials; orthogonality and expansion of their two determinants gives the formula, using Hermite norm \(\sqrt{2\pi}\,j!\) (integration by parts via Rodrigues). Scaling gives \(h^{-r^2/2}\); remove the orthogonal mean line Gaussian \(\sqrt{2\pi/h}\) and divide by \(r!\) chambers. Thus \(J_u=I_d(a)/\sqrt d\) and \(J_o=\sqrt{2\pi/a}\,I_{d-1}(c)/\sqrt d\). Their ratio is \(a^{(d^2-2)/2}/((d-1)!\,c^{((d-1)^2-1)/2})\). The amplitude ratio is \((d-1)^{(d-2)/2}z^{2(d-1)}\). Together these are \(K_d\); Gaussian densities agree with the two stated traceless-matrix laws by the Weyl change of variables.

Physical \(\beta_n(s)\) gives \(b_m=-(d-1)\log n/\kappa+s+\beta_c P+O(\log n/n)\), uniformly on bounded \(s\). This and (1) give (3). For (4), unnormalized well masses from (6) are positive for large \(n\); the derivative of their log odds in \(\beta\) is \(m^2/n\) times the difference of their conditional \(Q\) expectations, strictly positive by the disjoint \(Q\) ranges. The uniform bounded-\(s\) estimate gives an equal-mass solution by continuous sign change near \(s_*=-\beta_c P-(\log K_d)/\kappa\), and its shift from \(s_*\) is \(O(\log^2 n/n)\) in the \(s\) coordinate.

For the observable statement, on each Schur block the normalized trace of \((e^{D/n})^{\otimes n}\) is \(s_\lambda(e^{h_1/n},\ldots,e^{h_d/n})/s_\lambda(1^d)\), \(h_i\) the eigenvalues of \(D\). This holds also for nondiagonalizable \(D\): triangularize, or extend the polynomial character identity by continuity. Put \(R(h,x)=\int_{U(d)}e^{\operatorname{Tr}(\operatorname{diag}(h)U\operatorname{diag}(x)U^*)}\,dU\). The Weyl alternant and Harish–Chandra–Itzykson–Zuber formula give
\[
\frac{s_\lambda(e^{h_1/n},\ldots,e^{h_d/n})}{s_\lambda(1^d)}
=R(h,l/n)\prod_{i<j}\frac{h_i-h_j}{n(e^{h_i/n}-e^{h_j/n})}.
\tag{11}
\]
For fixed complex \(h\) and all sufficiently large \(n\), collisions \(e^{h_i/n}=e^{h_j/n}\) reflect equal \(h_i,h_j\). The finite-\(n\) continuous value of each coincident-\(h\) factor is \(e^{-h_i/n}\), not literally 1; all factors nevertheless tend to 1. For example \(D=hI\) in (11) gives exactly \(e^h\). The right side is uniformly approximated by \(R(h,X)\), since \(l/n=(m/n)X\) in a fixed compact region and the Haar integral is continuous. Integrate the weak limit of \(X\). At \(u\) this yields \(e^{\operatorname{Tr}D/d}\); at \(o\), \(U\operatorname{diag}(o)U^*=BI+z|\psi\rangle\langle\psi|\), giving (5).

## 5. Primary literature, priority, and scope

* [Escobar, Lin, Ragone, Stubbs, arXiv:2610.01987v2 (2026-10-05)](https://arxiv.org/html/2610.01987v2#S3.Thmtheorem7), Theorem 3.7(ii), proves the two equal ordered global maximizers at exactly our \(\beta_c\); Appendix C.1 (C.3), (C.19), (C.23)–(C.24) gives the exact Schur weights and polynomial comparisons, and C.2 proves the landscape. Appendix D.3 chooses a well of mass at most one half, without requiring sharp phase odds. Their dynamical exponential bounds neither establish nor conflict with (1). This is the directly used recent primary result, not a premise about any other model or an AI conjecture.
* [Björnberg, Fröhlich, Ueltschi, Commun. Math. Phys. 375 (2020), 1629–1663](https://doi.org/10.1007/s00220-019-03634-x), [arXiv:1811.12834v2](https://arxiv.org/abs/1811.12834v2). The final journal Eq. (2.25) explicitly uses the ordered branch at the critical endpoint, but says the maximizer is unique, as does its Appendix C Lemma C.1. Section 6 Eq. (6.14) reduces to the same block averages, then invokes Lemma B.1, whose uniqueness hypothesis fails when \(d\ge3,\beta=\beta_c\). Formula (2) supplies the missing ordered selection, and (11) yields Theorem 2.3's claimed critical value, not a contrary value. Their Lemma 6.1 already furnishes the same limiting character method; the slight finite repeated-\(h\) correction in (11) does not alter that lemma's limiting result. Publisher version and institutional copy retain the text; title/DOI/author targeted erratum/corrigendum searches did not locate a correction. Do not infer that no correction can exist.
* [Ryan, International Mathematics Research Notices (2023), 6078–6131](https://academic.oup.com/imrn/article/2023/7/6078/6539834), Section 5.1, proof of Theorem 1.10, states explicitly that the two ordered maximizers at the critical parameter have first coordinates \(1/d\) and \(1-1/d\) (specialize the total coupling \(L_1+L_2\) to the interchange inverse temperature). This predates the 2026 landscape theorem and already records the correct variational nonuniqueness. It does not give the critical finite-volume well masses or repair the use of Lemma B.1 in BFU's Section 6.
* [Björnberg, J. Math. Phys. 57 (2016), arXiv:1512.06986](https://arxiv.org/abs/1512.06986), Theorem 4.2, locates the common quantum/classical Curie–Weiss–Potts critical point and first-order transition. The leading variational landscape is not a new contribution here.
* The nearest classical prior is [Ellis–Wang, Stoch. Proc. Appl. 35 (1990) 59–79](https://www.sciencedirect.com/science/article/pii/0304414990901229) and [Gandolfo–Ruiz–Wouts, SPA 120 (2010) 84–104](https://doi.org/10.1016/j.spa.2009.10.011) ([arXiv:0811.2735](https://arxiv.org/abs/0811.2735)), which compute conditional fluctuations and phase coexistence weights for the classical multinomial Curie–Weiss–Potts model, including changes of order \(1/n\) in parameters. Its weight does not include the squared Schur Vandermonde; at zero field, counting the \(d\) permutations of the ordered color vector gives a finite, not \(n^{d-1}\), critical odds ratio. The proof here is a weighted Laplace method, not a claim to invent that method, nor a first derivation of a coexistence formula in all Potts models.
* [Müller, Janke, Johnston, Physical Review Letters 112 (2014), 200601](https://doi.org/10.1103/PhysRevLett.112.200601), equations (2)–(4), already use the general shift \(-\log(q)/(\text{volume}\times\text{latent heat})\) due to unequal, potentially size-dependent phase multiplicities in another model. The logical step from polynomial odds to a logarithmic shift is not in itself new; here the exponent, prefactor, finite-size normalization and uniform control follow from the exact Schur weights.
* Targeted searches of quantum interchange + complete graph + coexistence/Young diagrams/finite-size/logarithmic window/critical prefactors and the cited papers have not located the specific Gibbs odds (1), the offset (4), or the two conditional Gaussian matrix laws in this temperature window. This is a provisional scope claim, not a guarantee of priority. No claim about the OpenAI nearest-neighbor spherical-law work or other Hamiltonians follows.

Author replay: check-mean-field-interchange.js. Independent replay: audit-mean-field-window-independent.js (permutation-cycle trace moments and an independent gap-coordinate \(d=3\) regression, with elementary polar Gaussian normalizers for both wells); see AUDIT-LOGARITHMIC-CRITICAL-WINDOW.md. The numerical outputs are not proofs of the error or phase selection.
