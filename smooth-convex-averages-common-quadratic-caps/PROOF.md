# Common quadratic caps: smooth convex averages that are injective but have no finite-loss Sobolev inverse

**Theorem.** There is an open family of origin-symmetric \(C^\infty\) convex bodies of revolution in \(\mathbb R^3\), parametrized by small even changes in their equatorial sections, with the following properties. All bodies have positive principal curvatures, the same height, and identical exact quadratic boundary germs at the two axial poles. A residual set of triples \(K_1,K_2,K_3\) in this family has no common real Fourier zero. Thus their normalized translation averages \(T_i u=|K_i|^{-1}\mathbf 1_{K_i}*u\) are jointly injective on \(\mathcal S'(\mathbb R^3)\). Nonetheless for every real \(q,\ell\) and every \(C<\infty\),
\[
\|u\|_{H^q}\le C\sum_{i=1}^3\|T_i u\|_{H^{q+\ell}} \tag{1}
\]
fails on real Schwartz functions. More precisely, every triple in the family, including the injective triples, has superalgebraically small multipliers at the same prescribed unbounded axial frequency sequence. Positivity of curvature can be taken uniform over the chosen family.

The point is that the two caps, the axis, and the frequencies can be held fixed while exact common zeros are removed by changes strictly away from both caps. No optimal assertion about the number of apertures is made.

## 1. The fixed-cap family and axial formula

Write points as \((x,z)\in\mathbb R^2\times\mathbb R\). Let \(\eta\) be even, nonnegative, smooth, supported in \((-3/4,3/4)\) and positive in \((-1/2,1/2)\). Define \(A_0\) on \([-1,1]\) by \(A_0''=-\eta\), \(A_0'(0)=0\), \(A_0(1)=0\). Then \(A_0\) is even and positive away from the endpoints. With \(b=\int_0^1\eta>0\), the function equals \(b(1-|z|)\) near the endpoints. Choose a compact interval \(J_+\subset(0,1/2)\) with nonempty interior, and let \(E\) be the space of even smooth perturbations supported in \(J=J_+\cup(-J_+)\). Take a sufficiently small open \(C^2\)-ball \(\mathcal U\) around zero in \(E\), equipped with the inherited \(C^\infty\) topology.

For \(A=A_0+g\), \(g\in\mathcal U\), put \(R=\sqrt{A/\pi}\) and \(K_A=\{(x,z):|z|\le1,\ |x|\le R(z)\}\). The formula
\[
R''=\frac{A''}{2\sqrt{\pi A}}-\frac{(A')^2}{4\sqrt\pi\,A^{3/2}}
\]
gives \(R_0''<0\): off zero \(A_0'\ne0\), and at zero \(A_0''<0\). Positivity of \(R\), strict negativity of \(R''\) in the interior, and \(R'<0\) on \(J_+\) persist, since only a compact band changes. Concavity of \(R\) implies convexity. Away from the tips the principal curvatures with the convex sign are \((R\sqrt{1+R'^2})^{-1}\) and \(-R''/(1+R'^2)^{3/2}\). At the tips the boundary is given exactly by \(z=\pm(1-\pi|x|^2/b)\) and has positive curvatures. Both statements give a common positive lower bound after reducing \(\mathcal U\) if needed.

Use the transform convention \(e^{-i\xi\cdot x}\), and write \(F_A(s,w)=\widehat{\mathbf 1_{K_A}}(w,0,s)\). Extending \(A\) by zero gives the distributional identity
\[
A''=b(\delta_{-1}+\delta_1)+h_A,\qquad h_A\in C_c^\infty((-1,1)).
\]
Indeed, \(A\) is continuous at the endpoints and its derivative jumps by \(+b\) at each. Consequently the entire axial asymptotic is supplied by the two atoms:
\[
F_A(s,0)=-\frac{2b\cos s}{s^2}+O_{A,N}(|s|^{-N}),\qquad |s|\longrightarrow\infty, \quad \text{every }N.
\tag{2}
\]
This follows from the exact formula \(F_A(s,0)=-[2b\cos s+\widehat h_A(s)]/s^2\) for \(s\ne0\). At \(s_k=(k+\tfrac12)\pi\) the displayed leading term vanishes for every body. Normalizing the indicator by its volume rescales the multiplier by a positive constant and preserves all conclusions.

## 2. Removing exact common zeros, including on both axes

Rotation in \(x\) reduces all real frequencies to the two parameters \(s,w\); we allow either sign of \(w\) so there is no half-plane boundary in the argument. By symmetry \(F_A\) is real. If \(v\in E\), differentiating the radial upper limit in each disk and using \(A=\pi R^2\) gives
\[
D F_A[v](s,w)=\int_{-1}^1v(z)\cos(sz)J_0(wR(z))\,dz.
\]
For \(w\ne0\), \(R\) is strictly decreasing on \(J_+\) and the real zeros of the nonzero entire function \(J_0\) are isolated, so \(J_0(wR(z))\) cannot vanish on an interval there. For \(w=0\) this factor is 1. The cosine has isolated zeros unless \(s=0\), when it too is 1. Thus on some small open subinterval of \(J_+\) their product is of one nonzero sign. A smooth bump there plus its reflected copy gives a nonzero directional derivative. This includes \(s=0,w\ne0\) and \(w=0,s\ne0\). At the actual origin \(F_A(0,0)=|K_A|>0\).

Fix a compact annulus \(D_j=\{1/j\le (s^2+w^2)^{1/2}\le j\}\) in the real parameter plane. Avoiding common zeros on \(D_j\) is open by compactness. For density, fix any triple in the family. For each of its components choose finitely many of the preceding probe directions so that at every point of \(D_j\) at least one of that component's derivatives is nonzero. Use these as independent finite-dimensional parameters for the three bodies. At parameter zero the derivative with respect to these variables of \((F_{A_1},F_{A_2},F_{A_3})\) has real rank three throughout \(D_j\) because its blocks act on separate components. By compactness, rank three persists on the product of a small parameter ball and an open neighborhood of \(D_j\); the body perturbations remain in \(\mathcal U\). With \(P\) total parameters the zero manifold on this product has dimension \(P+2-3=P-1\). Its projection to the parameter ball has measure zero, by Sard. Arbitrarily small finite-dimensional perturbations therefore avoid every common zero on \(D_j\). Smallness here holds in the inherited \(C^\infty\) topology, since the finite-dimensional family has fixed smooth directions.

The support-constrained even space \(E\) is closed in \(C^\infty\), hence Fréchet. Its open subset \(\mathcal U\) and the triple parameter space are Baire. Intersecting these open dense conditions over \(j\) and using the positive volumes at the origin proves the claim. This is a residual existence proof, not a numerically certified explicit triple.

## 3. Injectivity and the exact instability claim

Let \(m_i=\widehat{\mathbf 1_{K_i}}/|K_i|\). Convolution with these compactly supported kernels on \(\mathcal S'\) is transformed to multiplication by \(m_i\). When \(m_i\widehat u=0\) for all \(i\), on any compactly supported smooth frequency test \(\phi\) write
\[
\phi=\sum_i m_i\frac{\overline{m_i}\phi}{\sum_j|m_j|^2}.
\]
The three quotients are still smooth and compactly supported since there is no common real zero. Thus \(\widehat u=0\) as a distribution, and so as a tempered distribution. The formula requires no polynomial bound on the reciprocal at infinity, and does not imply a globally bounded inverse.

For any finite \(\ell\), (2) makes \(\langle(0,0,s_k)\rangle^\ell |m_i(0,0,s_k)|\to0\) simultaneously. By continuity, choose small antipodal balls around \((0,0,\pm s_k)\) on which all these weighted multipliers are uniformly small. Take a nonzero real even smooth Fourier bump supported in those balls and normalize the inverse transform to have \(H^q\)-norm 1. Its \(H^{q+\ell}\) averages tend to zero by Plancherel, proving failure of (1). The same sequence can be chosen to tend to zero in each finite output Sobolev norm, for fixed input normalization, by shrinking the balls so that each multiplier changes from its central value by at most \(s_k^{-k}\).

## Prior work and exact limitation

Fourier common-zero criteria are classical: Brown–Schreiber–Taylor, [Spectral synthesis and the Pompeiu problem](https://doi.org/10.5802/aif.474), concerns the related Pompeiu setting including rotations and Fourier–Laplace zeros. Here there are no rotations of a given aperture and the claim is on tempered distributions over the real frequency space. See Zalcman's [Offbeat integral geometry](https://doi.org/10.1080/00029890.1980.11994985) for the two-radii setting. Berenstein–Yger [Le problème de la déconvolution](https://doi.org/10.1016/0022-1236(83)90051-4), especially equations (1.2)–(1.4), explicitly distinguish two-disc uniqueness from the polynomial lower bounds behind quantitative deconvolution. In fact jointly superalgebraically small multipliers, with no exact common zero, on two *differently sized* balls follow directly by avoiding exact Bessel-root ratios while approaching them with increasing precision. Classical convex-body asymptotics include Herz [Fourier Transforms Related to Convex Sets](https://doi.org/10.2307/1970421) and Randol's [1969 convex-set indicator asymptotics](https://doi.org/10.2307/1995320). We claim only the common-cap, shape-perturbation construction and its exact scope, not the general phenomenon of unstable injective convolution. We make no claim for analytic shape perturbations, two centrally symmetric apertures with fixed caps, common complex zeros, or a method that reconstructs the unknown stably.

Developed with AI assistance and independently checked by a separate AI agent; not peer reviewed.
