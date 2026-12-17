# Sharp registered Hausdorff recovery of convex bodies from a fixed Fourier band

Developed with AI assistance, and independently checked by a separate AI reviewer; not human peer reviewed.

Fix a dimension \(n\ge2\), a measurement band \(B_F\) with \(F>0\), and \(0<a\le b,\ R>0\). Consider the class of convex bodies \(K\subset B_R\) which at every supporting direction have an inscribed tangent ball of radius \(a\) and a circumscribed tangent ball of radius \(b\) at the support point. Equivalently one can allow larger inscribed or smaller circumscribed tangent balls. These are supporting **tangent** balls and need not be centered at the origin. The Fourier convention is \(\widehat{\mathbf1_K}(\xi)=\int_K e^{-ix\cdot \xi}\,dx\), and Hausdorff and data distances refer to the same fixed coordinates.

**Theorem.** If \(\|\widehat{\mathbf1_K}-\widehat{\mathbf1_L}\|_{L^\infty(B_F)}\le\epsilon\), then for sufficiently small \(0<\epsilon<1\),
\[
d_H(K,L)\ \le\ C
   \left(\frac{\log\log(1/\epsilon)}{\log(1/\epsilon)}\right)^2 .
\]
The rate has a matching lower bound for the supremum over admissible pairs at data error \(\le\epsilon\), already on a fixed class of smooth, origin-symmetric bodies arbitrarily close to the unit ball in \(C^0\) with uniform positive curvature-radius bounds. The same upper and matching lower rates hold on the origin-symmetric class for the squared-magnitude data \(|\widehat{\mathbf1_K}|^2\) with the same band and supremum norm. Sharpness does not mean that every parameter choice leaves room for these perturbations.

**Prior and scope.** The \(D^{-2}\) endpoint scale for finite moments on this ball-like geometry is already present in [Slot–Laurent, Definition 3 and Theorem 6](https://doi.org/10.1007/s10107-020-01468-3). As described below their proof can directly supply the endpoint bound here. The real-band coefficient amplification is in the tradition of Isaev–Novikov ([arXiv:2005.01414](https://arxiv.org/html/2005.01414), [arXiv:2007.12013](https://arxiv.org/abs/2007.12013)); their Chebyshev continuation and oscillating-source examples concern function norms, not this Hausdorff problem. [Kousholt–Schulte, arXiv:1605.06362v3, Theorems 4.2–4.3 and Remark 4.4](https://arxiv.org/html/1605.06362v3) give planar moment stability in Nikodym distance. The result here is the matching **geometric** rate in one fixed-band, fixed-coordinate observation norm. In particular the lower construction does not give a lower bound after optimal rotation.

## Direct endpoint bound from finitely many moments

Fix \(u\in\mathbb S^{n-1}\), a support value \(H=h_K(u)\ge h_L(u)\), and \(\Delta=H-h_L(u)\). Write \(t=u\cdot x,\ d=H-t\), and put \(d/(H+R)=\sin^2(\theta/2)\) on \(-R\le t\le H\). This interval has length between \(2a\) and \(2R\). For a fixed integer \(s>(n+1)/2\) and integer \(m\ge2\), take
\[
Q(t)=\left(\frac{\sin(m\theta/2)}{m\sin(\theta/2)}\right)^{2s},\qquad D=s(m-1).
\]
By the finite cosine expansion of the normalized Fejér kernel, this is a polynomial in \(t\) of degree \(D\), with \(0\le Q\le1\) on the interval. On \(d\le c_0/m^2\) it is bounded below by an absolute positive constant (with \(c_0\) depending on \(a,s\)); elsewhere \(Q\le C\min(1,(m^2d)^{-s})\).

An inner ball of radius \(a\) at the \(K\) support point has slice volume \(\lvert B^{n-1}_1\rvert(2ad-d^2)^{(n-1)/2}\) at depth \(0\le d\le2a\), so \(\int_K Q(u\cdot x)dx\ge c\,m^{-(n+1)}\). For \(x\in L\) the depths satisfy \(d\ge\Delta\). Its outer tangent ball bounds each slice volume by \(C (h_L(u)-t)^{(n-1)/2}\le C d^{(n-1)/2}\). Thus when \(\Delta\ge Z/m^2\) for a fixed \(Z\ge1\),
\[
 \int_L Q(u\cdot x)\,dx\le
 C m^{-2s}\int_{\Delta}^{\infty}d^{(n-1)/2-s}\,dd
 \le C m^{-(n+1)} Z^{(n+1)/2-s}.
\]
Take \(Z\) large enough that this is at most half the lower bound for \(K\). The difference of the two polynomial integrals is then at least \(c' m^{-(n+1)}\), uniformly over \(u,K,L\).

A polynomial of degree \(D\) bounded by \(M\) on an interval of length uniformly bounded below and endpoints uniformly bounded in absolute value has monomial coefficient norm \(\sum_j|[t^j]Q|\le M C^D\) (for \(D\ge1\)): expand in affinely rescaled Chebyshev polynomials, whose coefficients in that basis are bounded by \(2M\), and use \(T_{j+1}=2xT_j-T_{j-1}\). This applies to \(Q\) with \(M=1\).

For comparison, the old [Slot–Laurent proof, equations (13)–(14)](https://doi.org/10.1007/s10107-020-01468-3) already supplies a nonnegative normalized Jacobi-weight SOS polynomial \(q_D\) of degree \(O(D)\) whose expectation of the rescaled supporting deficit \(v=(H-t)/b\) on the outer ball is \(O(D^{-2})\). Their inner-ball argument yields \(\int_K q_D(v)\ge c>0\) uniformly for fixed \(a/b\). Its coefficients are exponentially bounded in \(D\): the weight \((2v-v^2)^{(n-1)/2}\) is bounded below on \([1/2,3/2]\), giving a fixed \(L^1\) bound there, and the polynomial Markov inequality gives a supremum bound \(O(D^2)\) on that interval. The same Chebyshev coefficient argument now applies. The signed polynomial \((Z/D^2-(H-t))q_D(v)\) has integral \(\gtrsim D^{-2}\) on \(K\) and nonpositive integral on \(L\) under that support gap. Thus the old construction can replace the Fejér test also with noisy moments; the endpoint scale is not a new priority claim.

## Recovering the needed moments from the real frequency band

Set \(f(\tau)=\widehat{\mathbf1_K}(\tau u)-\widehat{\mathbf1_L}(\tau u)\) and \(\mu_j=\int_K(u\cdot x)^jdx-\int_L(u\cdot x)^jdx\). Let \(p\) be its Taylor polynomial of degree \(2D\). On \([-F,F]\), \(\|p\|_\infty\le \epsilon+C_0 C_1^{2D}/(2D+1)!\), by the exponential remainder and \(|u\cdot x|\le R\). The Chebyshev coefficient estimate on this real interval gives
\[
|\mu_j|=j!|[\tau^j]p|\le D!\,C_2^{2D}
       \left(\epsilon+C_0 C_1^{2D}/(2D+1)!\right)
       \qquad (0\le j\le D).
\]
No analytic continuation data are assumed observed. Multiplying by the monomial coefficient norm of \(Q\) bounds the cap-test error by
\[
\epsilon e^{D\log D+O(D)}+e^{-D\log D+O(D)}.
\]
Take \(D=s(m-1)\sim \log(1/\epsilon)/(4\log\log(1/\epsilon))\). This bound is \(o(m^{-(n+1)})\). Hence the support gap is \(<Z/m^2\); exchange the roles of \(K,L\) and take the supremum over unit vectors. For \(\epsilon=0\) one may take arbitrary large \(D\), proving equality.

## Smooth sharp lower examples: exact cancellation of all low moments

For even \(m\) and a fixed small \(c>0\), set \(Y_m(u)=\Re(u_1+iu_2)^m\) and prescribe support functions
\[
h_\pm(u)=1\pm (c/m^2)Y_m(u).
\]
The ambient Euclidean Hessian of \(\Re(x_1+i x_2)^m\) on the unit sphere has operator norm at most \(m(m-1)\), and the spherical Hessian subtracts \(mY_m I\). Consequently \(D_S^2h_\pm+h_\pm I\) is uniformly between \(\tfrac12 I\) and \(\tfrac32 I\). These are genuine support functions: their one-homogeneous extensions have nonnegative tangential Hessian and zero radial second derivative, and are convex also along lines through 0 by positivity of the support values. The resulting bodies are \(C^\infty\) with positive curvature and lie in \(B_2\). The same Hessian argument shows \(h_\pm-\tfrac12\) and \(\tfrac32-h_\pm\) are support functions. Adding the first to a radius-\(\tfrac12\) ball, and adding the second to \(K_\pm\) to obtain a radius-\(\tfrac32\) ball, gives the claimed inner and outer tangent balls at each support point. Thus the geometry is uniform for the whole sequence. Even \(m\) gives exactly origin symmetry. The supremum difference of the support functions is exactly \(2c/m^2\), attained at \(e_1\).

Rotation of the first two coordinates by \(2\pi/m\) fixes each body; rotation by \(\pi/m\) interchanges them. For a polynomial of degree \(<m\), use monomials \(z^p\bar z^q x'^\gamma\), \(z=x_1+ix_2\). Invariance under \(2\pi/m\) makes the integral vanish on each body if \(p-q\ne0\), since \(|p-q|<m\); if \(p=q\), the swapping rotation preserves that monomial. Hence **all** moments of total degree \(<m\) agree. Taylor remainder now gives \(\|\widehat{\mathbf1_{K_+}}-\widehat{\mathbf1_{K_-}}\|_{L^\infty(B_F)}\le C C_3^m/m!\), uniformly for the whole frequency ball. Choose the least sufficiently large even \(m\) making this bound \(\le\epsilon\); Stirling gives \(m\sim\log(1/\epsilon)/\log\log(1/\epsilon)\). This yields the claimed lower bound for every sufficiently small error tolerance, not just along a subsequence. Rotating the body would identify the pair; translations and central reflection alone do not improve the Hausdorff separation, by comparing the even support differences at \(u\) and \(-u\).

## Squared magnitudes, centered origin-symmetric bodies only

For \(K=-K\) the Fourier transform is real. On the smaller fixed ball \(B_{F_0}\), \(F_0=\min(F,\pi/(3R))\), it is at least \(\tfrac12 |K|\ge\tfrac12 |B_a|\), since \(\cos(x\cdot\xi)\ge1/2\) there. Therefore data error \(\||\widehat{\mathbf1_K}|^2-|\widehat{\mathbf1_L}|^2\|_{L^\infty(B_F)}\le\epsilon\) implies error \(\le |B_a|^{-1}\epsilon\) for the ordinary transforms on \(B_{F_0}\), by division by their positive sum. The preceding upper bound then applies with this fixed smaller band; no branch of the square root is inferred outside it. The same centered witnesses give the lower bound because on the full band the difference of squared magnitudes is bounded by \(2|B_R|\) times the difference of the complex transforms. This is a local-band stability statement, not recovery for general phaseless convex bodies.

[Isometry-quotient supplement](MODULO-ISOMETRY-LOWER.md): the lower bound persists even when the error is minimized over all rigid motions, including reflections. In the original fixed-band (C^2) near-ball class the same sharp rate follows. For higher smoothness and finite shells only the lower bound is asserted. See the [independent audit](MODULO-ISOMETRY-AUDIT.md).
