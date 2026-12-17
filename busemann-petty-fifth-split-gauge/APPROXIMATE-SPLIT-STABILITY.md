# Nearly linear BP5 stability near a known quadratic split

Fix the two positive factor dimensions and \(0<r\le R\). Let \(A,B\) be origin-symmetric convex factors each lying between the balls of radii \(r\) and \(R\) in its own subspace. Let \(K_0\) be their orthogonal \(\ell_2\) sum and \(e^{-\delta}K_0\subseteq K\subseteq e^\delta K_0\). Define the BP5 deficit
\[
 D(K)=\operatorname{osc}_{w\in S^{n-1}}\log\!\big[h_K(w)\operatorname{vol}_{n-1}(K\cap w^\perp)\big].
\]
For \(x=D(K)+\delta\) sufficiently small there is a block ellipsoid \(E\) with \(e^{-\eta}E\subseteq K\subseteq e^\eta E\) for \(\eta=Cx\log^2(e/x)\), where the constant depends only on the fixed dimensions and radii. Read the bound by continuity at \(x=0\). No factor smoothness is assumed.

Monotonicity and homogeneity of support and section volume give \(D_0=D(K_0)\le D(K)+2n\delta\). Use the independent quadratic-gauge densities of the [exact split argument](NO-SMOOTHNESS.md), and let \(F\) be the rotation-averaged marginal from \(A\). Let \(C_0\) be the minimum, over directions for \(K_0\), of the product of support and normalized projection density at zero. The radial bounds make \(C_0\) uniformly bounded above and away from zero. For each unit \(v\) in the second factor set
\[
 H_v(t)=\mathbb E F(tY_v)-C_0\int\bigl(h_A(u)^2+t^2 h_B(v)^2\bigr)^{-1/2}\,d\sigma(u).
\]
On real \(|t|\le1\), the definition of the oscillation gives \(|H_v(t)|\le C(e^{D_0}-1)\) after dividing by the support and averaging. Moreover \(H_v\) is uniformly bounded and holomorphic on a fixed disk \(|t|<\tau\). Indeed, \(F\) is a positive mixture of Gaussians with rates in \([R^{-2},r^{-2}]\) and bounded mixture weights; the law of \(Y\) has a uniformly bounded Gaussian tail. Choose \(\tau\) small enough to absorb the complex exponential growth under the expectation, and smaller than \(r/R\) for the square-root branch in the second term.

On a fixed smaller real interval \([-a,a]\), Taylor cutoffs \(P_N\) have a uniform exponential tail, and \(P_N''(0)=H_v''(0)\) for \(N\ge2\). Choose \(N=O(\log(e/D_0))\) to make the tail at most \(CD_0\). Apply the classical [trigonometric Bernstein inequality](https://arxiv.org/abs/1903.10801) twice to \(P_N(a\cos\theta)\). At \(\theta=\pi/2\) the second derivative is \(a^2P_N''(0)\), so \(|H_v''(0)|\le CD_0\log^2(e/D_0)\).

In this second derivative the two terms are \(F''(0)\mathbb E Y_v^2\) and \(C_0 h_B(v)^2\int h_A(u)^{-3}\,d\sigma(u)\). The Gaussian mixture gives a uniform strictly negative \(F''(0)\). Hence the squared support of \(B\) differs from a positive multiple of its source covariance quadratic form by \(O(D_0\log^2(e/D_0))\), uniformly in \(v\). The lower support bound implies the same order of log-multiplicative inclusion error. Exchange the factors and form the quadratic sum of the two comparison ellipsoids. Combining with the original sandwich gives the stated result; no preservation of the BP5 equation under approximation is used.

The use of an entire fixed interval of mixing slopes, rather than a single finite difference, prevents a square-root loss in this estimate. The logarithmic factors are not claimed sharp. This does not give stability for bodies without a certified approximate split. AI-assisted research with independent AI verification; not human peer reviewed.
