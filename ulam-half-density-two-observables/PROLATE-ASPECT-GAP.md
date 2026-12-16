# A gap in the centroid-ellipsoid aspect ratio of half-density floaters

AI-assisted result with independent mathematical checks of both dimension ranges; not human peer reviewed. This extends the conditional ellipsoidal-centroid case from the [two-observable theorem](https://github.com/Destopirow/open-math-notes/tree/76b39daf81656ebe839c94a9001af998e7f3bb9f/ulam-half-density-two-observables).

**Theorem.** Fix \(2\le n\le10\) and \(0<r\le R\). Let \(K\subset\mathbb R^n\) be a convex body, centered at its center of mass, with \(rB\subset K\subset RB\). Suppose \(K\) floats in equilibrium in every orientation at density \(1/2\), and suppose its ordinary centroid body is an ellipsoid. Either \(K\) is a Euclidean ball, or the ratio of the largest to the smallest semiaxis of the centroid ellipsoid is at least \(1+c(n,r,R)>1\). No smoothness or origin symmetry of \(K\) is assumed. This does not exclude the nonround alternatives above the gap.

## 1. Support functions and whitening

Write \(V=|K|\), let \(m(u)\) be the unique median of \(u\cdot x\) for \(x\) uniform on \(K\), and put
\[
 A(u)=\int_K|u\cdot x|\,dx,\qquad
 J(u)=\int_K|u\cdot x-m(u)|\,dx.
\]
These extend positively homogeneously. On unit directions, \(A/V\) is the ordinary centroid support. Since both caps have volume \(V/2\) and the centroid is zero, \(J=2\int_{u\cdot x\ge m(u)}u\cdot x\,dx\). In the conventions of [Huang–Slomka–Werner](https://arxiv.org/abs/1803.08224v2), Propositions 2.1–2.2 and Corollary 2.4, \(J/V\) is the support of the half-volume metronoid. Equilibrium in every orientation means that this support is constant; the cap centroid is the corresponding support point and its tangential component is the spherical gradient of that support.

Let \(S(u,s)=\operatorname{vol}_{n-1}(K\cap\{u\cdot x=s\})\). The projection assigns zero volume to each hyperplane and its distribution function strictly increases on the interior of its range. Thus the median is unique. It is odd and Lipschitz by coupling \(u\cdot x\) and \(v\cdot x\) for the same \(x\); its Lipschitz constant is at most \(R\). The sphere is connected and so \(m\) has a zero. For \(m(u)\ge0\), integrating the derivative of absolute loss gives
\[
 A(u)-J(u)=2\int_0^{m(u)}sS(u,s)\,ds.
\]
For negative \(m\), reverse the direction. Uniformly in \(u\) one has \(A-J\asymp_{n,r,R}|m|^2\): use the upper slice bound from \(RB\) and the positive lower bound from \(rB\) on \(|s|\le r/2\), noting that \(\min(|m|,r/2)\ge (r/(2R))|m|\). The qualitative contact \(A\ge J\) and its central-bisection equality also follow from the centered integrated quantile hull of [Molchanov–Turin](https://arxiv.org/abs/2006.02186), §6.3; we use the stronger displayed deficit.

Since \(J\) is constant, it equals \(\min A\) and \(\{m=0\}=\arg\min A\). If \(A\) is the support of a nonround centered ellipsoid, its minimum set on the sphere is the sphere of the shortest-axis eigenspace. Its complement is connected if the codimension of that space is at least two (shrink the component in the eigenspace to zero and renormalize). Oddness would then force a zero off the minimum set. Consequently \(A\) has only one longer axis \(e\), of length \(b\), and all shorter axes have length \(a<b\). If \(A\) is round, \(m=0\) in every direction; the sign and cosine transform identities below directly imply that \(K\) is a centered ball.

Put \(T|_{e^\perp}=I,\ Te=(a/b)e\), and \(K'=TK\). Use primes for the new \(A,J,m,S\). Change of variables and comparison of the projected medians yield \(A'(u)=\det(T)A(T^tu)\) and \(J'(u)=\det(T)J(T^tu)\). Write \(C_0=a\det(T)\), \(\epsilon=\sqrt{1-a^2/b^2}>0\). For unit \(u\),
\[
 A'(u)=C_0,\qquad J'(u)=C_0\sqrt{1-\epsilon^2 (u\cdot e)^2}.
\]
Since \(a,b\in[\mu_n r^{n+1},\mu_n R^{n+1}]\), where \(\mu_n=\int_B|x_1|\,dx>0\), the values \(C_0\), the inner and outer radii, and the condition number of \(T\) have bounds depending only on \(n,r,R\). In particular \(r(r/R)^{n+1}B\subset K'\subset RB\). The formula for \(J'\) is a transformation of cap-moment data; it does not assert that flotation is invariant under nonorthogonal maps.

The deficit now gives \(|m'(u)|\asymp \epsilon|u\cdot e|\). The imbalance
\[
 B'(u)=\int_{K'}\operatorname{sgn}(u\cdot x)\,dx
      =2\int_0^{m'(u)} S'(u,s)\,ds
\]
has the **same** sign as \(m'\), and its absolute value is comparable to \(|m'|\) by the same slice bounds. The median has constant nonzero sign in each open hemisphere and opposite signs in the two. After orienting \(e\), this gives
\[
 \left|\int_{S^{n-1}}(u\cdot e)B'(u)\,d\sigma(u)\right|\gtrsim\epsilon,\qquad
 \|B'\|_2\lesssim\epsilon.                                                    \tag{1}
\]

## 2. Centroid cancellation and automatic regularity

Let \(\rho\) be the radial function of \(K'\), \(f=\rho^{n+1}\), \(z=f_{\rm odd}\), \(p=n/(n+1)\), and \(w=(\rho^n)_{\rm odd}\). We use ordinary spherical area. Polar integration gives \((n+1)A'=\mathcal C f\) and \(n B'=\mathcal S w\), where \(\mathcal C\) has kernel \(|u\cdot\theta|\) and \(\mathcal S\) has kernel \(\operatorname{sgn}(u\cdot\theta)\). The cosine transform is injective on the even functions (e.g. [Reuter, §3](https://arxiv.org/pdf/2312.10574v2)); hence \(f=c_0+z\) for a constant \(c_0>0\). On odd harmonics the sign transform is invertible and its degree \(2j+1\) eigenvalue is
\[
 2\pi^{(n-2)/2}(-1)^j\frac{\Gamma(j+1/2)}{\Gamma(j+(n+1)/2)} .
\]
This is the classical hemispherical multiplier (the sign transform is twice the hemisphere integral on odd functions; see [Rubin](https://doi.org/10.2478/s13540-014-0198-9)). In \(n=2\) the formula is also immediate from the circle Fourier series. Thus \(\|w\|_{H^{-n/2}}\lesssim \epsilon\) by (1), and its pairing with the linear harmonic \(\theta\cdot e\) has magnitude \(\gtrsim \epsilon\). The round case mentioned above follows since then \(m=0\), \(B=0\), the odd part of \(\rho^n\) vanishes, and the even part of \(\rho^{n+1}\) is constant.

Since the centroid of \(K'\) is zero, \(\int \theta z(\theta)\,d\sigma(\theta)=0\). Also,
\[
 w=\tfrac12\{(c_0+z)^p-(c_0-z)^p\}
   =p c_0^{p-1}z+O(|z|^3).
\]
Both arguments of the powers are in a common positive compact interval by the radial bounds. Hence the derivative and the remainder are uniform and \(|z|\lesssim |w|\) by the mean value theorem. The linear harmonic pairing therefore yields
\[
 \epsilon\lesssim \int_{S^{n-1}}|w|^3\,d\sigma.                                \tag{2}
\]

To obtain uniform \(W^{2,\infty}\) control, let \(q=1/\rho\) on the sphere, the restriction of the convex Lipschitz gauge of \(K'\). For any fixed smooth spherical chart \(\phi\) on a relatively compact coordinate domain, the midpoint error of \(\phi\) is \(O(|h|^2)\); applying convexity and Lipschitz continuity of \(q\) in ambient space shows \(q(\phi(x+h))+q(\phi(x-h))-2q(\phi(x))\ge-C|h|^2\). The scalar operation \(q\mapsto q^{-(n+1)}\) has negative derivative and bounded second derivative on the relevant compact interval. Taylor expansion, using the uniform Lipschitz bound, shows \(f\circ\phi\) is uniformly semiconcave. Use the same estimate with the chart \(-\phi\). The identity \(f(\theta)+f(-\theta)=2c_0\) makes \(f\circ\phi\) also uniformly semiconvex. Equivalently its distributional Hessian is bounded above and below. This is uniform \(C^{1,1}\) regularity in the charts, as follows by mollifying in compact subdomains and passing to the limit with uniformly Lipschitz first derivatives. Composing with the smooth power on a positive compact interval bounds \(\|w\|_{W^{2,\infty}}\) uniformly. This step depends on the exact ellipsoid centroid-body assumption, not on smoothness of \(K\) or on regularizing flotation itself.

## 3. Interpolating by heat blocks

Let \(L=-\Delta_{S^{n-1}}\), \(E_t=e^{-tL}\), let \(P_0=E_1\), and for \(j\ge1\) let \(P_j=E_{4^{-j}}-E_{4^{-(j-1)}}\). The blocks telescope, and the heat semigroup converges strongly to the identity in \(L^3\). Maximum-principle \(L^\infty\) contraction and
\(P_jw=\int_{4^{-j}}^{4^{-(j-1)}}E_t Lw\,dt\) give \(\|P_jw\|_\infty\lesssim 2^{-2j}\), including \(j=0\) by contraction. The formula holds by spectral calculus in \(L^2\) for \(w\in W^{2,\infty}\) and yields this essential supremum bound. The spectral bound \(\sup_{\lambda\ge0}(1+\lambda)^{n/4}e^{-4^{-j}\lambda}\lesssim_n 2^{jn/2}\) gives \(\|P_jw\|_2\lesssim \epsilon 2^{jn/2}\), also for \(j=0\). Therefore
\[
 \|P_jw\|_3 \lesssim
       \min\{2^{-2j},\epsilon^{2/3}2^{j(n-2)/3}\}.
\]
Sum with a split at \(2^{-J(n+4)/2}\asymp\epsilon\). For \(n>2\) the lower-frequency geometric sum is bounded by a constant times its last summand and the high frequencies sum to \(O(2^{-2J})\), giving \(\|w\|_3\lesssim\epsilon^{4/(n+4)}\). Thus (2) gives \(\epsilon\lesssim\epsilon^{12/(n+4)}\), impossible for positive sufficiently small \(\epsilon\) when \(3\le n\le7\). For \(n=2\) the lower summands have equal bounds and contribute \(1+J\); therefore \(\epsilon\lesssim\epsilon^2(1+\log(1/\epsilon))^3\), also impossible at small positive \(\epsilon\). A lower bound \(\epsilon\ge\epsilon_0>0\) is precisely the aspect-ratio gap since \(b/a=(1-\epsilon^2)^{-1/2}\).

At \(n=8\) the power comparison of this section alone is only critical; the next section treats it and two further dimensions.

## 4. Removing the first harmonic through dimension ten

For \(n=8,9,10\), improve the estimate of the genuinely higher harmonics. Put \(\eta=\|w\|_\infty\), \(R_0=c_0^{1/(n+1)}\) and \(\sigma_0=\kappa_{n-1}R_0^{n-1}\), where \(\kappa_{n-1}\) is the unit \((n-1)\)-ball volume. The bound \(|z|\lesssim |w|\) gives
\[
(R_0-C\eta)B\subset K'\subset (R_0+C\eta)B.
\]
We estimate \(\eta\) by heat smoothing. The multiplicity \(d_\ell\) of degree \(\ell\) spherical harmonics is \(O((1+\ell)^{n-2})\); their eigenvalue is \(\lambda_\ell=\ell(\ell+n-2)\). The sum of squares of an orthonormal basis at any point is \(d_\ell/|S^{n-1}|\), by rotational invariance and integration. Cauchy–Schwarz in the spectral expansion with the \(H^{-n/2}\) norm gives
\[
\|E_t w\|_\infty
\lesssim \epsilon\left(\sum_{\ell\ge0}d_\ell(1+\lambda_\ell)^{n/2}
                    e^{-2t\lambda_\ell}\right)^{1/2}
\lesssim \epsilon\, t^{-(2n-1)/4},\qquad 0<t\le1 .
\]
The last step compares the sum to a Gaussian integral in \(\ell\). Meanwhile
\(\|w-E_tw\|_\infty\le t\|Lw\|_\infty\) by the heat contraction and time integration. At \(t=\epsilon^{4/(2n+3)}\), we have \(\eta\lesssim\epsilon^\alpha\), with \(\alpha=4/(2n+3)\).

For \(|s|\le C\epsilon\) and small \(\epsilon\), the ball sandwich and the formula for a ball section imply
\[
 S'(u,s)=\sigma_0+O(\eta+\epsilon^2)
\]
uniformly in \(u\); all reference radii remain in a fixed positive interval. Write \(x=u\cdot e\). Rationalizing the exact deficit gives \(A'-J'=(C_0/2)\epsilon^2x^2(1+O(\epsilon^2))\). In the median integral, \(|m'|\lesssim\epsilon|x|\) and the uniform slice estimate give \(A'-J'=\sigma_0(m')^2(1+O(\eta+\epsilon^2))\). Choose the orientation of \(e\) so \(m'\) and \(x\) have the same sign. The estimates, including at the zero set where both sides vanish, imply
\[
 m'(u)=\sqrt{C_0/(2\sigma_0)}\,\epsilon x(1+O(\eta+\epsilon^2)),\qquad
 B'(u)=\sqrt{2C_0\sigma_0}\,\epsilon x+O(\epsilon |x|(\eta+\epsilon^2)).
\]
In particular, no error is divided by a small \(x\).

Let \(\Pi_1\) project orthogonally onto degree-one spherical harmonics. Since \(B'=\mathcal S w/n\) and \(\mathcal S\) commutes with \(\Pi_1\), the eigenvalues yield
\[
 \|(I-\Pi_1)w\|_{H^{-n/2}}\lesssim\epsilon^{1+\alpha},\qquad
 \|\Pi_1 w\|_3\lesssim\epsilon.
\]
The projected remainder is still uniformly bounded in \(W^{2,\infty}\): the removed modes are finite-dimensional with bounded coefficients. Applying the heat-block estimate of Section 3 with negative norm \(O(\epsilon^{1+\alpha})\), then (2), gives
\[
 \epsilon\lesssim \epsilon^3+\epsilon^{12(1+\alpha)/(n+4)}.
\]
The latter exponent is \(23/19\), \(100/91\), and \(162/161\) for \(n=8,9,10\) respectively, all strictly above one. Thus small positive \(\epsilon\) is excluded in those dimensions as well. At \(n=11\) it falls to \(116/125\), and the inequality no longer proves a gap. This neither constructs a high-dimensional counterexample nor shows that ten is sharp.

**Scope.** For arbitrary fixed \(n\) a separate result holds for a family with a uniform \(H^k(S^{n-1})\) bound on the original radial power \(\rho_K^n\), e.g. with integer \(k\ge n+2\): bounded whitening preserves such a bound by the smooth spherical change of variables and its bounded derivatives and Jacobian. Interpolate \(H^{-n/2}\) with \(H^k\), using \(H^{(n+1)/2}\hookrightarrow L^\infty\) and the \(L^2\) estimate. In (2) this gives the exponent \((3k-(n+1)/2)/(k+n/2)>1\), with the gap constant now depending on the family bound. This is not a higher-dimensional nonsmooth consequence.

The ellipsoid assumption concerns the **ordinary** centroid body. It is not the centroid-body fixed-point equation (compare [Reuter](https://arxiv.org/abs/2312.10574v2) and [Chen](https://hexagonmath.org/2611.00335v1)). Nor is this the ordinary floating-body equation. Without the half-volume equilibrium hypothesis, taking \(\rho^{n+1}=1+tY_3\) with a nonzero odd spherical harmonic \(Y_3\) of degree three and small nonzero \(t\) gives smooth strictly convex, centroid-zero nonsymmetric bodies with round ordinary centroid body. This is not an equilibrium example. [Ryabogin's general counterexamples](https://annals.math.princeton.edu/2022/195-3/p05) at half density in every \(n\ge3\) are unaffected by this restricted gap.
