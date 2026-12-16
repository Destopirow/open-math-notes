# Blind coordinate and depth calibration for positive parallel strip DtN channels

Independently checked, narrow scope. The forward data are the exact mixed Dirichlet-to-Neumann form for every pair of disjointly supported test functions on an open interval $I$, with absolutely calibrated amplitude, and with an unknown physical coordinate $X:I\to J\subset\mathbb R$ that is a $C^5$ diffeomorphism. In the model there are finitely many independent flat infinite strips $\mathbb R\times(0,h_i)$, each $h_i>0$. They have the common input trace on the bottom and zero top Dirichlet data, and positive conductances $b_i$. Add their flux forms in parallel. Repeated depths are merged, replacing their weights by the sum. With at least two distinct merged depths, these data determine $X$, the merged depths and the merged weights up to a single common physical similarity
$
 \widetilde X=\pm\lambda X+c,\qquad \widetilde h_i=\lambda h_i,\qquad
 \widetilde b_i=b_i,\qquad\lambda>0
$
and permutation. This similarity is invisible to the data. In particular the strip count per depth is not identifiable separately from the total weight. This is not a result about variable or layered-in-series media, general inverse boundary value problems, spectra, arbitrary gains, or stability.

## 1. Forward normalization and the actual observation

For one strip, solving $\partial_y^2\widehat U=|\xi|^2\widehat U$ gives the bottom outward flux multiplier $m_h(\xi)=|\xi|\coth(h|\xi|)$ (value $1/h$ at $\xi=0$). The Dirichlet energy in a real trace $f$ is
$
 \frac1h\int_{\mathbb R} f^2\,dx
 +\frac12\int_{\mathbb R^2}(f(x)-f(y))^2 F_h(x-y)\,dx\,dy,
 \quad F_h(z)=\frac{k^2}{\pi}\operatorname{csch}^2(kz),\quad k=\frac{\pi}{2h}.
$
One independent normalization check is the conformal map $p=\exp(\pi(x+iy)/h)$ to the upper half plane. On its boundary the lower edge maps to $p>0$ and the zero-data upper edge to $p<0$. The half-plane kernel is $1/(\pi(p-q)^2)$, as follows from the Poisson extension multiplier $|\xi|$ and $\int_{\mathbb R}(1-\cos(\xi z))z^{-2}dz=\pi|\xi|$. Dirichlet energy is invariant under this conformal map. For $p,q>0$, changing both variables gives $F_h(x-y)$, since $p'(x)p'(y)/(p(x)-p(y))^2=k^2\operatorname{csch}^2(k(x-y))$. The two cross regions with one negative argument contribute $\pi^{-1}\int_{p>0}|f(x(p))|^2/p\,dp=h^{-1}\int f^2dx$, exactly, since $\int_{-\infty}^0(p-q)^{-2}dq=1/p$. This also checks that the kernel is the positive jump density, not the signed off-diagonal distribution of the operator.

Transport trace **values** by $f_{\rm phys}(x)=f(X^{-1}(x))$ on $J$, zero off the aperture. Let $F_\nu=\sum_i b_i F_{h_i}$. Upon polarization, disjoint supports kill the local term. In the double integral the only surviving mixed terms are $-f(x)g(y)-f(y)g(x)$; no surviving term uses a point outside $J$. After both measure changes the response is
$
  -\iint_{I^2} f(u)g(v)K(u,v)\,du\,dv,\qquad
  K(u,v)=|X'(u)X'(v)|F_\nu(X(u)-X(v)).
$
This has two Jacobians from the integration, not an unknown per-point gain. Independent disjoint mollified probes determine the continuous $K(u,v)$ at every $u\ne v$. No data on the diagonal or on overlapping probes are used.

## 2. The diagonal subtraction and the calibration

For a symmetric double density with midpoint expansion $C/z^2+d(s)+e(s)z^2+o(z^2)$ at $(s-z/2,s+z/2)$, take $d\in C^2$, $e$ continuous, and locally uniform remainder in the midpoint. These regularity conditions are automatic for the stated $C^5$ pullbacks of the analytic Laurent germs. Set
$
 \mathcal Q=e-\frac{d''}{40}-\frac{3d^2}{5C}.
$
Here $C>0$ is the constant pole coefficient. The subtraction is a local projective construction, not a new higher Schwarzian invariant theorem. To check it: choose a local coordinate $p$ with $S p=6d/C$, where $S$ is the Schwarzian derivative; take a ratio of independent solutions to $y''+(3d/C)y=0$. The denominator can be chosen nonzero locally, and the Wronskian gives $p'=\mathrm{const}/y^2$, so $p$ is $C^5$. The Möbius-invariant kernel $P_p(v,w)=C p'(v)p'(w)/(p(v)-p(w))^2$ has the same pole and constant. By a Möbius normalization $p(s)=0,p'(s)=1,p''(s)=0$, write $s_3=p'''(s)$, $s_5=p^{(5)}(s)$. The numerator (after removing $C$) is
$
 1+s_3z^2/4+(s_5/192+s_3^2/64)z^4+o(z^4)
$
and the denominator is
$
 z^2\{1+s_3z^2/12+(s_5/960+s_3^2/576)z^4+o(z^4)\}.
$
Division gives constant $Cs_3/6$ and $z^2$ coefficient $Cs_5/240$. At this normalized point $(S p)''=s_5-4s_3^2$, yielding exactly the terms subtracted above.

Under a $C^5$ diffeomorphism $\psi$, elementary leading/constant expansion gives $\widetilde d=(d\circ\psi)(\psi')^2+(C/6)S\psi$. By the Schwarzian chain rule $p\circ\psi$ is the comparison projective coordinate. The transformed difference $K-P_p$ thus has $z^2$ coefficient $(\psi')^4\mathcal Q\circ\psi$: two powers come from the Jacobians and two from the squared separation. The midpoint differs from $\psi(s)$ by $O(z^2)$; continuity and the locally uniform remainder justify evaluating its leading trace at $\psi(s)$. The proof is unchanged if $\psi$ reverses orientation, because it has constant sign of derivative on the interval. Applied to a stationary kernel with Laurent coefficients $C,D,E$, the measured invariant is therefore $(E-3D^2/(5C))(X')^4$.

With weights normalized to probabilities by $W=\sum_i b_i$, put $\theta_i=(\pi/(2h_i))^2$. The first three coefficients from $\operatorname{csch}^2 z=z^{-2}-1/3+z^2/15+O(z^4)$ are
$
 C=W/\pi,\quad D=-C\,\mathbb E(\theta)/3,\quad
 E=C\,\mathbb E(\theta^2)/15,\quad
 E-3D^2/(5C)=C\,\operatorname{Var}(\theta)/15.
$
The variance is strictly positive exactly when at least two distinct depths remain after merging, for positive weights. If both competing models have positive weights and one is of that kind, equality of responses forces the other to have it as well. The coordinate
$
 Y(u)=\int_{u_*}^u\mathcal Q(v)^{1/4}dv
$
is a known affine rescaling of either physical coordinate (with possible reversal), because $\mathcal Q^{1/4}=\text{constant}\cdot |X'|$. The pole $C$ is invariant. Setting $z=Y(u)-Y(v)$ and dividing the observed density by $|Y'(u)Y'(v)|$ yields the literal stationary kernel in the calibrated length scale. Even if the original chart is only $C^5$, the resulting stationary function of $z$ is analytic away from the prescribed pole and has all Laurent coefficients.

## 3. Recover the merged depths and absolute weights in that scale

The partial fraction expansion
$
 k^2\operatorname{csch}^2(kz)=\sum_{j\in\mathbb Z}(z+i\pi j/k)^{-2}
$
gives the coefficient of $z^{2\ell-2}$ in $F_\nu$, for $\ell\ge1$, as
$
 \frac{2(-1)^\ell(2\ell-1)\zeta(2\ell)}{\pi^{2\ell+1}}\,
     M_\ell,\qquad M_\ell=\sum_i b_i\theta_i^\ell .
$
Indeed the paired nonzero poles give exactly the displayed even coefficients by geometric expansion in $|z|<\min_i\pi/\sqrt{\theta_i}$; the leading pole supplies $M_0=W$. Thus every required moment can be read from the local stationary germ. If there are $m$ distinct depths, the $m\times m$ Hankel matrix $(M_{i+j})_{0\le i,j<m}$ is positive definite, as a nonzero polynomial of degree $<m$ cannot vanish at its $m$ weighted nodes. The moments $M_0,\ldots,M_{2m-1}$ give the unique monic annihilator: solve $\sum_{j=0}^{m-1}a_jM_{r+j}=-M_{r+m}$ for $0\le r<m$. The true $\prod_i(T-\theta_i)$ is such a solution, hence its roots are the recovered nodes. Invert the ordinary square Vandermonde using the first $m$ moments to recover the weights. If $m$ is not known, in exact arithmetic the first singular square moment Hankel matrix has size $m+1$, so finite rank is detected adaptively. These are exact jets from a continuum observation; this is not a claim about finitely many unstructured sample points or numerical noise.

Lastly $ \lambda^2 F_{\lambda h}(\lambda z)=F_h(z)$, so the simultaneous change $X\mapsto\pm\lambda X+c$ and $h_i\mapsto\lambda h_i$ with unchanged $b_i$ is invisible. Conversely the common calibrated coordinate and the just-proved depth/weight uniqueness account for all freedoms.

## 4. Test cases and limits

For $k$'s $1,2$ and weights $1/2,1/2$, $D/C=-5/6,\ E/C=17/30,\ \operatorname{Var}(\theta)=9/4$. In the nonlinear chart $X(u)=e^u$ on $(-1,1)$, $d(u)=-C/12+De^{2u}$, $e(u)=C/240+Ee^{4u}$, and $\mathcal Q=(3C/20)e^{4u}$, recovering the chart up to similarity.

For a single merged depth, the projective coordinate is $p=e^{2kX}$ exactly. Even with known depth and weight the two charts $X(u)=u$ and $\widetilde X(u)=(2k)^{-1}\log(e^{2ku}+1)$ on the same recorded open interval give identical off-diagonal responses by the Möbius translation $p\mapsto p+1$. These charts are not affine-related, since the second derivative of $\widetilde X$ is nonzero.

If signed weights were allowed, nodes $\theta=(1,2,3)$ with weights $(3/8,3/4,-1/8)$ give $M_0=1,\ M_1=3/2,\ M_2=9/4$, so the quartic residual vanishes. Yet the final kernel remains strictly positive for $z\ne0$, since $k^2\operatorname{csch}^2(kz)$ decreases in $k>0$ (differentiate $x/\sinh(x)$), and the first positive component alone dominates the negative one. This establishes failure of the **quartic test**, not lack of signed-model identifiability in general. In fact $M_3=3\ne(3/2)^3$, so these stationary local coefficients do not match a single positive strip after the first three moments. Positive weights close to a degenerate mixture may produce arbitrarily small $\mathcal Q$.

## Provenance and independent replay
- Storti et al., [*A preconditioner for the Schur complement matrix* (2006), DOI 10.1016/j.advengsoft.2006.02.003](https://doi.org/10.1016/j.advengsoft.2006.02.003), official-page scan at [printed p.756, Eqs. (11) and (13)](https://ri.conicet.gov.ar/bitstream/handle/11336/26357/CONICET_Digital_Nro.35f5c7a1-7091-4b62-b73d-c9c2cae11253_J.pdf?isAllowed=y&sequence=11#page=3), already gives the sum $k_n[\coth(k_n L_1)+\coth(k_n L_2)]$ of the two Steklov contributions, on two finite rectangular subdomains in a sine basis, with known coordinate. This is the forward mechanism only. This note uses the infinite-axis parallel model; it is not an inverse claim for their finite-sides problem or preconditioner.
- The projective pole and first Schwarzian term are classical, e.g. [Enolski–Grava, arXiv:math-ph/0602017, Eqs. (4.4)–(4.5)](https://arxiv.org/abs/math-ph/0602017). Even the two Taylor orders of the projective reference used here are old: [Kim–Sugawa, arXiv:0911.2663v1, §2, Aharonov recurrence](https://arxiv.org/pdf/0911.2663v1#page=2) gives $\psi_2=S/6,\psi_3=S'/24,\psi_4=S''/120+S^2/180$. Differentiate their two-point generating function in the second argument and recenter the endpoint coefficient to get $S''/240+S^2/60$ in the midpoint kernel. The residual's fourth-weight transformation is also the local diagonal-jet mechanism underlying the [second Gaussian map, Colombo–Frediani (2010), §2, Eq. (1)](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/739E298FD1042BA88D3518F2AFAC6305/S0027763000022248a.pdf/on-the-second-gaussian-map-for-curves-on-a-k3-surface.pdf#page=4), after subtracting the local projective connection. Do not advertise either as new.
- The Hankel/annihilator/Vandermonde step is ordinary Prony inversion, e.g. [Potts–Tasche (2010), §2](https://doi.org/10.1016/j.sigpro.2009.11.012). Scalar covariance deformation to stationarity and affine gauge results are also old; see [Perrin–Senoussi (1999)](https://www.sciencedirect.com/science/article/abs/pii/S0167715298002788) and [their 2000 spatial extension](https://www.sciencedirect.com/science/article/abs/pii/S0167715299001881). They concern a scalar correlation without the singular two-density Jacobian and do not recover parallel strip channels from disjoint DtN tests. Targeted searches for an identical inverse theorem did not locate a primary match; this is not an exhaustive priority claim. Any contribution asserted is the specific positive parallel-strip identification from off-diagonal two-density data under an unknown unweighted chart, not these individual methods.
- The adjacent exact rational replay uses independently constructed Taylor series of $\sinh(\sqrt\theta\,z)/(\sqrt\theta\,z)$ and of Jacobian/coordinate changes, verifying the fourth-weight residual at 36 nontrivial polynomial charts (both orientations), 214 moments and the corresponding exact annihilators and weights, and the signed example. It does not estimate any noisy quantity.
