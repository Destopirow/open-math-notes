# From calibrated triple laws in W₁ to aligned reflection data

Developed with AI assistance and independently checked by a separate AI reviewer; not human peer reviewed.

This is a **conditional pairwise stability** result for a known geometric class and a uniform family of observation laws. It is not a statistical estimator or a finite-angle recovery claim.

Let \(K,L\subset\mathbb R^3\) be smooth origin-symmetric convex bodies of positive curvature, with \(rB\subset K,L\subset RB\) and a common bound on \(\|h\|_{C^2(S^2)}\). Write \(Y=(h,\rho)\), with \(h\) the half-width and \(\rho\) the radial function from the symmetry center. For an ordered unit triple \(p=(p_1,p_2,p_3)\), observe the probability law \(\mu_{K,p}\) of \((Y_K(Up_1),Y_K(Up_2),Y_K(Up_3))\) under one Haar-uniform \(U\in SO(3)\), and define
\[
\epsilon=\sup_p W_1(\mu_{K,p},\mu_{L,p})
\]
using the usual Euclidean distance on \(\mathbb R^6\). By evenness the laws only depend on the ordered Gram matrix, so the supremum is equivalently over ordered Gram protocols.

**Uniform anchor prior.** There are three common separated closed value windows \(J_1,J_2,J_3\). Each body has one specified projective critical direction in each window, of critical value in that window. Assume fixed thresholds \(\zeta,g_0,\kappa>0\) such that for either body, whenever \(\operatorname{dist}(h(u),J_i)\le\zeta\) and \(|\nabla_Sh(u)|\le g_0\), its direction is in the designated isolated neighborhood and
\[
|\nabla_Sh(u)|\ge \kappa\,d(u,[a_i]),
\]
where \(d(u,[a_i])\) is the smaller angular distance to the two unit representatives, and \(a_i\) is that body's anchor. This is quantitative Morse isolation, not just smoothness or qualitative Morse nondegeneracy. For \(K\)'s anchors \(a,b,c\), assume \(|a\cdot b|,|a\cdot c|,|a\times b|,|a\times c|\ge\kappa\).

**Claim.** For all sufficiently small \(\epsilon\), a single rotation of \(L\) places all its anchors within \(C\epsilon^{1/8}\) of their corresponding projective anchors of \(K\). For this same orientation of \(L\), and each of the two **exact planes of \(K\)** spanned by \((a,b)\) or \((a,c)\), with reflection \(Q_P\),
\[
\sup_{u\in S^2}\big|(h_K-h_L)(u)+(h_K-h_L)(Q_Pu)\big|\le C\epsilon^{1/8}.
\]
The constants and the smallness cutoff depend on the stated uniform prior. No conditioning on the angle of the third direction relative to the plane is required.

## 1. Transport-to-support on the same input template

The mark maps are uniformly Lipschitz: \(h\) is \(R\)-Lipschitz for chord distance and \(\rho^{-1}=h_{K^\circ}\) is \(1/r\)-Lipschitz, so \(\rho\) is \(R^2/r\)-Lipschitz. The rotation-to-six-mark map \(F_{K,p}\) is therefore uniformly Lipschitz for rotation-angle distance, with a bound \(L_3=\sqrt{3(R^2+R^4/r^2)}\) independent of the template, including degenerate triples. Its compact image is the support of its law because Haar measure has full support. Rotation-angle balls of radius \(t\le1\) have Haar mass at least \(c_0t^3\); the exact mass is \((t-\sin t)/\pi\), e.g. by the \(S^3\) double-cover calculation.

Put \(d=\operatorname{dist}(F_{K,p}(U_0),\operatorname{spt}\mu_{L,p})\). Every rotation within \(d/(2L_3)\) of \(U_0\) gives a mark tuple at distance at least \(d/2\) from the second support. This radius is at most 1 since marks lie in \([r,R]^6\). Every coupling must transport that mass at least \(d/2\); thus the cost is at least \(c_0d^4/(16L_3^3)\). The reverse argument gives, for each **same** input template,
\[
d_H(\operatorname{spt}\mu_{K,p},\operatorname{spt}\mu_{L,p})\le \eta,\qquad \eta=C_0\epsilon^{1/4}.
\]
This only estimates supports of the measured laws, not conditional distributions on zero-mass landmark events.

## 2. A near-diagonal mark gives a near-anchor direction

Let \(H(x)=|x|h(x/|x|)\) be the homogeneous extension, and take \(B_0>0\) bounding \(\|\nabla_S^2h+hI\|\) in both bodies. Along a line segment from \(u\) to \(u+w\) with \(w\perp u\), its Euclidean Hessian is bounded by \(B_0\): the Hessian is the tangent operator \((\nabla_S^2h+hI)/|x|\), and \(|x|\ge1\) on the segment. The radial point \(\rho(u)u\) is in the body, so \(H(u+w)\ge\rho(u)\). Taylor's upper bound, with \(w=-\nabla_Sh(u)/B_0\), gives
\[
h(u)-\rho(u)\ge \frac{|\nabla_Sh(u)|^2}{2B_0}.
\]
Thus a mark within \(\eta\) of an exact diagonal mark \((\lambda_i,\lambda_i)\) in \(J_i\) has gradient \(O(\sqrt\eta)\) and height within \(\eta\) of the window. For small \(\eta\), isolation identifies the correct line to \(O(\sqrt\eta)\). Moreover its critical value is within \(O(\eta)\) of \(\lambda_i\): Taylor from that critical direction has no linear term. This applies with either body providing the diagonal label.

Use template \((a,b,c)\) in \(K\). Its exact diagonal labels occur at the identity. Matching their tuple in the other support gives **one** rotation of \(L\) with all these near-anchors. Rotate \(L\) accordingly, leaving every measured triple law invariant, and choose its lifts \(a',b',c'\) close to \(a,b,c\). Their values are \(O(\eta)\)-close, and the two relevant pairs in \(L\) inherit the conditioning bounds, with \(\kappa/2\) for small error.

## 3. Two directed tests give both marks, without assigning their order

For pair \((a,b)\) let \(P=\operatorname{span}(a,b)\); fix any \(u\). Use the template \((a,b,u)\), whose exact marks occur in \(K\) at the identity. The support match gives an orthogonal map \(V\) whose first two directions are each \(O(\sqrt\eta)\) from the respective \(L\) anchor lines and whose third \(L\) mark is \(\eta\)-close to \(Y_K(u)\). The two line lifts must use the same sign: preservation of the exact value \(a\cdot b\) rules out the opposite sign product, since \(a'\cdot b'\) is close to \(a\cdot b\) and \(|a\cdot b|\ge\kappa\). If necessary replace \(V\) by \(-V\), preserving all marks by evenness. Now \(Va,Vb\) are close to \(a,b\). Gram–Schmidt of this conditioned pair gives two nearly fixed orthonormal frame vectors; the image of the normal is then nearly fixed or nearly negated, according to \(\det V\). Thus \(V\) is \(O(\sqrt\eta)\) in operator norm from \(I\) or \(Q_P\), uniformly even if the third direction is in the plane. The Lipschitz mark estimate puts \(Y_K(u)\) within that error of one of \(Y_L(u),Y_L(Q_Pu)\). Repeat for \(Q_Pu\) to get the directed inclusion.

For the reverse inclusion use \(L\)'s **own exact** pair \((a',b')\) and either \(u\) or \(Q_{\operatorname{span}(a',b')}u\) as its third direction, comparing the two bodies on that same template each time. Its actual anchor labels are in the stipulated windows. The symmetric argument gives the reverse directed inclusion for this plane, and normalized cross products give \(\|Q_P-Q_{\operatorname{span}(a',b')}\|=O(\sqrt\eta)\). By mark Lipschitz continuity transfer it to exactly \(P\). Thus the two unordered mark sets have Hausdorff distance \(O(\sqrt\eta)\). Their scalar \(h\)-coordinate minima and maxima are each that close, and the sum of the two samples is always min plus max, **also when the two are equal**. This proves the reflection-sum estimate; use the same single alignment and the pair \((a,c)\) for the other reflection.

## Separate conditional inverse consequence

Let \(\alpha\) be the angle of the two reference planes. If the class also has a fixed \(\gamma>0,\tau\ge0\) such that \(\operatorname{dist}(m\alpha,\pi\mathbb Z)\ge\gamma(1+m)^{-\tau}\) for every \(m\ge1\), then the already-aligned inverse estimate for even functions, with the \(H^2\) prior supplied by the common \(C^2\) bound, implies
\[
\|h_K-h_L\|_{L^2(S^2)}\le C_\gamma \epsilon^{1/[4(\tau+2)]}
\]
in the single orientation above. The calculation is the aligned conditional exponent \(2/(\tau+2)\) applied to the \(O(\epsilon^{1/8})\) product \(L^2\) data error. This additional conclusion has no uniform constant as the arithmetic prior degenerates. Neither rate is asserted optimal and neither is a rate for a finite number of probe templates.

**Sources and scope.** The exact geometric label and fiber argument is in the [fixed triple-anchor reconstruction](https://github.com/Destopirow/open-math-notes/blob/472cd9b7b2036d4d2694639201ee6d5a044748c1/angle-calibrated-width-radial-homometry/TRIPLE-ANCHOR-RECONSTRUCTION.md). The lower-mass support estimate is already explicit in [Jylhä–Rajala, Lemma 2.6 and eq. (2.10)](https://arxiv.org/pdf/1508.05205#page=11); the standard Haar-angle law and support polar identities are likewise prior. The contribution is the quantitative near-anchor, pair-frame, two-direction transfer for the full calibrated paired-mark laws under the stated uniform prior, not a new general Wasserstein support theorem or a scalar bispectral conditioning theorem.
