# Sharp growth with the support radius for ball-aperture inversion

AI-assisted result with independent mathematical verification by a separate AI researcher; not human peer reviewed.

Let \(a_1,\ldots,a_q>0\) be one fixed nonempty finite family of ball radii in \(\mathbb R^n\), \(n\ge1\). We observe all translates of all these balls, with the **same** \(f\) in every channel. Put \(\gamma=(n+1)/2\). For \(R>0\), let \(C(R)\) be the least constant in
\[
 \|f\|_2\ \le\ C(R)
 \left(\sum_{j=1}^q\|1_{B_{a_j}}*f\|_{H^\gamma(\mathbb R^n)}^2\right)^{1/2},
 \qquad f=0\text{ a.e. off }B_R .
\]
Normalize each aperture by its volume if desired; that changes only fixed constants. With unitary Fourier transform of phase \(e^{-ix\cdot\xi}\), let \(m_a(\xi)=\int_{B_a}e^{-ix\cdot\xi}\,dx\) be the unnormalized convolution multiplier, \(M_a(r)=\langle r\rangle^\gamma m_a(r)\), and \(S(\xi)=(\sum_j|M_{a_j}(|\xi|)|^2)^{1/2}\). Write \(\alpha=\inf_{\xi\in\mathbb R^n}S(\xi)\).

**Result.** If \(\alpha=0\), then \(C(R)\asymp R\) for \(R\ge1\). This includes the single-ball problem and also families with no exact common zero. If \(\alpha>0\), then \(C(R)\asymp 1\); indeed \(C(R)\to\alpha^{-1}\) as \(R\to\infty\). Implicit constants depend on the fixed radii and the dimension, not on \(R\) or on the modulating frequencies.

## 1. The normalized ball symbol and its low frequencies

For \(r>0\), with \(\nu=n/2\),
\[
 M_a(r)=(2\pi)^{n/2}a^{n/2}\langle r\rangle^\gamma r^{-n/2}J_\nu(ar).
\]
The apparent singularity at \(0\) is removable: the power series gives a smooth even extension and \(M_a(0)=|B_a|>0\). The classical large-argument formulas [DLMF 10.17.2, 10.17.3 and 10.17.9](https://dlmf.nist.gov/10.17) give, with \(\beta=\pi(n+1)/4\) and \(A_a>0\),
\[
 M_a(r)=A_a\cos(ar-\beta)+O_{a,n}(r^{-1}),\qquad
 M_a'(r)=-aA_a\sin(ar-\beta)+O_{a,n}(r^{-1}).
\]
In particular \(M_a\) is bounded and globally Lipschitz, and \(M_a(|\xi|)\) inherits the Lipschitz constant on \(\mathbb R^n\).

The set \(Z_a\) of positive zeros is uniformly separated, has first zero \(r_1>0\), and
\[
 |M_a(r)|\ \gtrsim_{a,n}\ \min\{1,\operatorname{dist}(r,Z_a)\},
 \qquad r\ge0.                                                            \tag{1}
\]
To see the constants, use disjoint fixed-width intervals centered at the sufficiently large zeros of the leading cosine, smaller than a quarter of its spacing. The cosine is bounded away from zero outside these intervals, and the derivative of \(M_a\) has constant sign and magnitude bounded below in each interval. The endpoints have opposite signs, proving existence and uniqueness in each interval and a uniform linear lower bound there. On the remaining compact interval, the positive zeros are isolated and simple by the Bessel ODE, since \(J_\nu\) and its derivative cannot vanish at the same positive point. Apply the mean value theorem near the finitely many low positive zeros and compactness elsewhere, including the origin. This is also consistent with [DLMF §10.21](https://dlmf.nist.gov/10.21).

## 2. The thin-shell estimate

Fix one aperture \(a\), set \(g=\widehat f\), and use \(\|\nabla g\|_2=\||x|f\|_2\le R\|g\|_2\). Choose equal-radius radial intervals \(I_j=[r_j-\ell,r_j+\ell]\) about all \(r_j\in Z_a\), disjoint and contained in \(r\ge r_1/2\), with fixed \(\ell>0\). For a unit direction \(\theta\) put \(\psi_\theta(r)=r^{(n-1)/2}g(r\theta)\). On the union of these intervals, with product measure \(dr\,d\sigma(\theta)\),
\[
 \|\psi\|_2\le\|g\|_2,\qquad
 \|\partial_r\psi\|_2\le\|\nabla g\|_2+C_{a,n}\|g\|_2 .
\]
These follow from \(\partial_rg(r\theta)=\theta\cdot\nabla g(r\theta)\), the Jacobian \(r^{n-1}\), and the remaining \(r^{-1}\) factor bounded by \(2/r_1\). In particular no estimate of that factor at the origin is needed. The Fourier transform of a bounded-support \(L^2\) function is smooth here because \(x^\mu f\in L^1\) for each fixed multi-index \(\mu\); ordinary radial differentiation suffices, alternatively one can use \(H^1\) on the separated annuli.

On each \(I=I_j\) the elementary one-dimensional inequality is
\[
 \|\psi_\theta\|_{L^\infty(I)}^2
 \le |I|^{-1}\|\psi_\theta\|_{L^2(I)}^2+
      2\|\psi_\theta\|_{L^2(I)}\|\psi_\theta'\|_{L^2(I)} .
\]
Choose a point no larger than the interval average of \(|\psi_\theta|^2\) and integrate its derivative. For \(0<t<\ell\), multiply by the bad interval length \(2t\), sum, integrate in \(\theta\), and apply Cauchy–Schwarz to the product term. This gives
\[
 \int_{\operatorname{dist}(|\xi|,Z_a)<t}|g(\xi)|^2\,d\xi
 \ \lesssim_{a,n}\ t\bigl(\|g\|_2^2+\|g\|_2\|\nabla g\|_2\bigr).
\]
Choosing \(t=c/(1+R)\) with \(c>0\) sufficiently small leaves at least half the mass outside the shells. By (1) the weighted multiplier there is at least a constant times \(t\). Thus one channel alone proves \(C(R)\lesssim 1+R\), and the same upper bound holds for a family. This interpolation uses the product \(\|g\|_2\|\nabla g\|_2\), not its squared-derivative bound, which would lose the desired scale.

## 3. Worst-case input at every support radius

\(S\) is globally Lipschitz, since all the radial weighted symbols are and taking a Euclidean norm is 1-Lipschitz. Fix a smooth compactly supported \(\phi\) inside \(B_1\) with \(\|\phi\|_2=1\). For each \(R>0\), choose \(\xi_R\) with \(S(\xi_R)\le\alpha+R^{-1}\); this need not be a zero or remain in a bounded range. Use
\[
 f_R(x)=R^{-n/2}\phi(x/R)e^{i\xi_R\cdot x},\qquad
 \widehat{f_R}(\xi)=R^{n/2}\widehat\phi(R(\xi-\xi_R)).
\]
Then \(f_R\) has unit norm and is supported in the same prescribed \(B_R\) that appears in the upper bound. The measured squared norm is \(\int S(\xi_R+\zeta/R)^2|\widehat\phi(\zeta)|^2\,d\zeta\). By the Lipschitz bound and the finite second Fourier moment of \(\phi\), its square root is at most \(\alpha+C_\phi/R\), with a constant independent of \(\xi_R\). Thus \(C(R)\ge(\alpha+C_\phi/R)^{-1}\). If \(\alpha=0\) this matches the shell upper bound in order. If \(\alpha>0\), Plancherel gives \(C(R)\le\alpha^{-1}\), proving even the asserted limit. For real-only inputs, real and imaginary parts have squared norms adding both before and after measuring because the kernels are real. One of the two parts attains at least the complex test’s inverse norm ratio. All bounds therefore hold for real inputs as well.

Two examples distinguish the branches. In any \(n\ge1\), set \(a_1=1\) and choose an irrational \(a_2>0\) outside the countable set of ratios of positive zeros of \(J_{n/2}\). This pair has no common zero. Along \(r_k=\beta+(k+1/2)\pi\) the first weighted symbol is \(O(k^{-1})\); the second phase modulo \(\pi\) is an irrational rotation and approaches a cosine zero along a subsequence. Thus \(\alpha=0\), so no exact common zero is needed for linear growth. In \(\mathbb R^3\), the radii \(1,2\) give \(\alpha>0\): for \(r>0\), the zero equations reduce to \(\tan r=r\), \(\tan(2r)=2r\), incompatible by the tangent double-angle identity (points with zero cosine are not zeros of the numerator). The limiting phases are \(\cos r\) and \(\cos 2r\), whose absolute values have no common zero and give a joint positive lower bound by periodicity; finite frequencies are handled by continuity and \(M_a(0)>0\).

## Scope and provenance

The claim is only the growth of the best constant at the critical inhomogeneous Sobolev order with **fixed** aperture radii and a **growing known input support**. It is not a reconstruction theorem for measurements at arbitrary restricted centers, nor a claim about the operator on arbitrary distributions or a varying number of channels. Classical Bessel asymptotics and elementary Sobolev/Plancherel estimates are ingredients. [Agranovsky–Kuchment](https://arxiv.org/abs/0905.1310v2) is a support theorem for the single-radius **surface** mean; [Volchkova–Volchkov](https://www.mathnet.ru/eng/cheb1308) invert two **volume** radii using a no-common-root criterion on locally integrable inputs. [Johnstone–Raimondo](https://arxiv.org/abs/math/0503663) study periodic noisy boxcar deconvolution. None of those assertions is this best-constant growth problem. In \(n=1\) another elementary upper route is the classical discrete Dirichlet Poincaré/Wirtinger bound for the difference \(f(x+a)-f(x-a)=(1_{[-a,a]}*f)'(x)\), using the fibers modulo \(2a\) of length \(O(1+R/a)\); see [Fan–Taussky–Todd](https://authors.library.caltech.edu/records/6rmb3-97627). This one-dimensional mechanism is not new. No absolute priority claimed for the all-dimension formulation.
