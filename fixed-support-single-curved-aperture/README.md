# Sharp fixed-support stability from one smooth positively curved aperture

AI-assisted theorem with independent mathematical verification by a separate AI researcher; not human peer reviewed.

Let \(A\subset\mathbb R^n\), \(n\ge2\), be a compact convex body with \(C^\infty\) boundary and strictly positive Gaussian curvature everywhere. Let \(K\subset\mathbb R^n\) be a prescribed bounded measurable set of positive Lebesgue measure. Observe convolution by \(1_A\) at all translations of the aperture. With \(\gamma=(n+1)/2\),
\[
 c_{A,K}\|f\|_{L^2(\mathbb R^n)}
 \ \le\ \|1_A*f\|_{H^\gamma(\mathbb R^n)}
 \ \le\ C_A\|f\|_{L^2(\mathbb R^n)},\qquad f=0\ \text{a.e. outside }K.
\]
For every \(s<\gamma\) the lower bound fails on the same support \(K\), even if \(K\) is compact with nonempty interior. Dividing the aperture integral by its volume changes only constants. The bounds are over arbitrary \(L^2\) values of \(f\) on a fixed support, not just indicators or nonnegative inputs. The critical observation norm is a global norm; it may be computed from a bounded observation region if that region contains the known support of the whole output, but no comparable claim is made for arbitrary restricted centers.

## The bounded-weight Logvinenko–Sereda observation

Use the unitary Fourier transform with phase \(e^{-ix\cdot\xi}\), and denote actual convolution multipliers by \(m_j\) (including the factor \((2\pi)^{n/2}\) if using the unitary transform on the kernel). For finitely many multiplier channels at order \(s\), suppose the normalized symbol
\[
 S(\xi)=\langle\xi\rangle^s\Bigl(\sum_j|m_j(\xi)|^2\Bigr)^{1/2}
 \quad\text{is essentially bounded}.
\]
Then the inverse estimate \(\|f\|_2\le C\|S\widehat f\|_2\) on some fixed bounded positive-measure support is equivalent to the following: for some \(\eta,\ell,\rho>0\), every translate of the cube \([0,\ell]^n\) meets \(E=\{S\ge\eta\}\) in measure at least \(\rho\ell^n\). If this holds, the estimate holds for each fixed bounded support with its own constant. In bounds of this form, \(\|S\widehat f\|_2\) is exactly the square sum of the \(H^s\) output norms.

For sufficiency, the Fourier transform of \(\widehat f\) has support in \(-K\), hence in a fixed rectangular box. Apply the classical [Paneah–Logvinenko–Sereda inequality, in the quantitative form of Kovrijkine](https://arxiv.org/abs/math/0012186) and estimate the restricted norm by \(\eta^{-1}\|S\widehat f\|_2\).

For necessity, choose \(\phi=1_K/\sqrt{|K|}\); then \(\|\phi\|_2=1\), \(\|\widehat\phi\|_\infty<\infty\) and \(\widehat\phi\in L^2\). For \(f_x(y)=e^{ix\cdot y}\phi(y)\) the lower bound implies \(\int S(\xi)^2|\widehat\phi(\xi-x)|^2\,d\xi\ge C^{-2}\) uniformly over \(x\). Choose \(R\) so that \(\|S\|_\infty^2\int_{|\zeta|>R}|\widehat\phi(\zeta)|^2\,d\zeta<C^{-2}/4\), then \(\eta^2<C^{-2}/4\). The remaining integral on \((x+B_R)\cap E\) is at least \(C^{-2}/2\), so this intersection has measure at least \(C^{-2}/(2\|S\|_\infty^2\|\widehat\phi\|_\infty^2)\). Use the enclosing cube centered at \(x\). This is a weighted Paley–Wiener sampling formulation of the classical thickness criterion, not a new general sampling theorem. The upper bound on \(S\) is an essential hypothesis of the stated equivalence.

## Geometric verification at the critical order

For the aperture, \(m(\xi)=\int_Ae^{-i x\cdot\xi}\,dx\). For \(\xi=r\theta\) with \(|\theta|=1\), the divergence theorem gives
\[
 m(r\theta)=\frac{i}{r}\int_{\partial A}e^{-ir\theta\cdot x}(\theta\cdot\nu(x))\,d\sigma(x).
\]
On \(\partial A\) the phase has exactly two critical points, the extreme support points with outer normals \(\theta,-\theta\). They depend smoothly on \(\theta\), and the phase Hessians on the tangent spaces are nondegenerate, with determinants in absolute value equal to the positive Gaussian curvatures there. In the classical [Herz expansion](https://doi.org/10.2307/1970421), or directly by stationary phase with finite parameter charts and a uniformly nonstationary remainder,
\[
 r^\gamma m(r\theta)
 =a_+(\theta)e^{ir\ell_+(\theta)}
  +a_-(\theta)e^{ir\ell_-(\theta)}+O_A(r^{-1})
\]
uniformly on the sphere. Here \(\ell_\pm(\theta)=-\theta\cdot x_\pm(\theta)\) and \(|a_\pm|=(2\pi)^{(n-1)/2}/\sqrt{\mathcal K(x_\pm(\theta))}\) in this convention. The amplitudes are smooth and bounded above and away from zero. In particular \(\langle\xi\rangle^\gamma |m(\xi)|\) is bounded globally, using \(|m|\le |A|\) on bounded frequencies.

The absolute difference of the two real frequencies is the width of \(A\) in direction \(\theta\). It has uniform positive lower bound \(w_0\), for example the diameter of an inscribed ball. Starting at any sufficiently large radius on any ray, increasing the radius by at most \(2\pi/w_0\) makes the two leading terms have identical arguments. Their sum at that point has magnitude at least \(2\min_{\pm,\theta}|a_\pm(\theta)|\). Each leading term, as a function of the entire frequency \(\xi\ne0\), has bounded derivative for \(|\xi|\ge1\): the angular amplitude derivative costs \(O(|\xi|^{-1})\), and the degree-one homogeneous extension of \(\ell_\pm\) has bounded gradient. Thus the leading magnitude stays uniformly positive on a fixed-radius ball about the aligned point. Choose the frequency threshold large enough so the uniform remainder is small on each such ball; no derivative estimate on the remainder is needed. Since \(\langle\xi\rangle^\gamma/|\xi|^\gamma\ge1\), the balls are all contained in a fixed superlevel of the normalized symbol. They are obtained within a uniformly bounded distance from every high-frequency center. For centers in a fixed bounded region, one fixed high-frequency good ball is also within a bounded distance; this proves thickness on all of \(\mathbb R^n\).

Finally for each \(s<\gamma\) one has \(\langle\xi\rangle^s|m(\xi)|\le C_A\langle\xi\rangle^{s-\gamma}\), which is bounded and tends to zero uniformly at infinity. The same modulated \(\phi\) on the prescribed support satisfies
\[
 \|1_A*f_{x}\|_{H^s}^2=\int \langle x+\zeta\rangle^{2s}|m(x+\zeta)|^2
 |\widehat\phi(\zeta)|^2\,d\zeta\longrightarrow0
 \quad (|x|\to\infty).
\]
Dominated convergence proves the claimed optimality. For \(s>\gamma\) the critical lower bound also controls data in \(H^s\) whenever those stronger norms are finite; bounded mapping of all inputs into that stronger space is not asserted.

## Scope and provenance

The geometric conclusion uses classical positively curved indicator asymptotics and the classical thickness inequality. The same fixed-support formulation is not the Pompeiu property for arbitrary continuous or tempered fields: the ball aperture has real spectral zeros, and plane waves at those zeros lie outside the present fixed-support class. The [Titchmarsh–Lions convolution support theorem and Hörmander’s singular-support framework](https://archive.ymsc.tsinghua.edu.cn/pacm_download/117/5966-11511_2006_Article_BF02391861.pdf) concern support or slow decrease and do not supply this critical-order \(L^2\) norm equivalence directly. The related [Volchkova–Volchkov ball-mean inversion](https://www.mathnet.ru/eng/cheb1308) uses two ball radii without the fixed support, while their [single radius spherical-means paper](https://www.mathnet.ru/php/archive.phtml?jrnid=vmj&option_lang=eng&paperid=872&wshow=paper) observes two channels (surface mean and the Laplacian of the ball mean). These are not the one-aperture fixed-support estimate. No claim of exhaustive priority is made.
