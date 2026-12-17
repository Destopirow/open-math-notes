# A local noisy two-shell modulus for registered near-spherical domains

Let \(n\in\{2,3\}\), fix \(R>0\) and fixed positive frequencies \(k_1,k_2\), and assume no integer \(\ell\ge0\) satisfies \(J_{\ell+(n-2)/2}(k_1R)=J_{\ell+(n-2)/2}(k_2R)=0\). As in the [exact two-shell theorem](https://github.com/Destopirow/open-math-notes/blob/3bddbcd7607ea90641ab5046a643fb69328f3a8d/near-sphere-two-shell-pairwise-inversion/PROOF.md), consider smooth positive radial graphs \(\rho_i\) in a sufficiently small fixed \(C^K\) ball about \(R\), for one finite \(K\). Put \(D_i=\{r\theta:0\le r<\rho_i(\theta)\}\), \(h=\rho_2-\rho_1\), \(\delta=\|h\|_\infty\), and \(f=\mathbf1_{D_2}-\mathbf1_{D_1}\). If
\[
  \max_{j=1,2}\|\widehat f(k_j\cdot)\|_{L^\infty(\mathbb S^{n-1})}
  \le \epsilon,\qquad T=\log(1/\epsilon),
\]
then for all sufficiently small \(0<\epsilon<1\) there are constants \(C,\alpha>0\), uniform over the chosen class, such that
\[
 d_H(\overline{D_1},\overline{D_2})\ \le\ \delta\
 \le C\left(\frac{(\log T)^2}{T}\right)^\alpha .
\tag{1}
\]
The case of zero discrepancy is the exact theorem. The same proof uses just the \(L^2(\mathbb S^{n-1})\) norm of the complex shell data, with that norm substituted in the hypothesis. No sharp exponent, single resonant shell, unequal registration, arbitrary-domain claim, or frequency-uniform constants are asserted.

## Reduction to a moving exterior trace

For \(k\in\{k_1,k_2\}\) put \(u_k=\Phi_k*f\), with the outgoing fundamental solution and Fourier convention \(\widehat f(\xi)=\int e^{-ix\cdot\xi}f(x)\,dx\). Assume \(\delta>0\). In §3 of the exact theorem, keep rather than set to zero the radial derivative at \(x_\theta=(\rho_1(\theta)+2\delta)\theta\). The polar integration identity and the uniform exterior radial Hessian bound are independent of the assumption that the shell data agree. Thus that proof gives, before absorption,
\[
 \|A_{k,R} h\|_2
 \le \|\partial_r u_k(x_\theta)\|_{L^2(d\theta)}
        +o(1)\|h\|_2+C\delta\|h\|_{H^1},
\]
where \(A_{k,R}\) is the exterior radial trace on the round sphere of a single layer with density \(h\). Its two-frequency coercivity and the exact theorem's interpolation estimate absorb the last two terms on the same small class. That interpolation also gives \(\|h\|_2\ge c\delta^{1+(n-1)/4}\) under the fixed \(C^2\) prior. Consequently
\[
 c\delta^{1+(n-1)/4}\le \|h\|_2
 \le C\sum_{k\in\{k_1,k_2\}}\|\partial_r u_k(x_\theta)\|_{L^2(d\theta)} .
\tag{2}
\]
The right side is a genuine exterior evaluation, not the difference of two shifted trace operators assumed continuous in \(L^2\).

## From the shell to a fixed outer annulus

Fix \(r_0\) containing both supports uniformly and \(S>2r_0\). Work at one fixed \(k\). Write \(\nu=(n-2)/2\), \(\beta=\ell+\nu\) and use orthonormal angular modes \(Y_{\ell b}\) on \(\mathbb S^{n-1}\), grouped by degree (on the circle, signs of a nonzero Fourier index share its degree). Equivalently by the radial Green function and the plane-wave expansion, if
\[
 M_{\ell b}=\int f(y)\,|y|^{-\nu}J_\beta(k|y|)
                   \overline{Y_{\ell b}(\widehat y)}\,dy ,
\]
then the outgoing field coefficient at \(s\ge S\) is
\((i\pi/2)s^{-\nu}H_\beta^{(1)}(ks)M_{\ell b}\), and the corresponding data coefficient is \((2\pi)^{n/2}k^{-\nu}(-i)^\ell M_{\ell b}\). The Green factor follows from the regular/outgoing Wronskian \(2i/(\pi s^{n-1})\); no division by a fixed-argument \(J_\beta\) is involved.

For \(\beta\to\infty\) the elementary series gives
\[
 |r^{-\nu}J_\beta(kr)|\le C(k/2)^\beta r^\ell/\Gamma(\beta+1)
 \quad(0\le r\le r_0).
\]
On the compact interval \(z\in[kS,2kS]\) one has the uniform bound
\(\lvert H_\beta^{(1)}(z)\rvert\le C\Gamma(\beta)(2/z)^\beta\) for large \(\ell\). For example, on setting \(w_\ell(z)=|H_{\ell+\nu}^{(1)}(z)|/[\Gamma(\ell+\nu)(2/z)^{\ell+\nu}]\), the three-term recurrence gives
\(w_{\ell+1}\le w_\ell+\frac{z^2}{4\beta(\beta-1)}w_{\ell-1}\) for \(\ell\ge2\). The base orders are bounded on the compact interval and \(\prod_\ell(1+C/\ell^2)<\infty\); the finitely many low orders are handled separately.

For degrees up to \(N\) use the measured coefficient bound, and for degrees above \(N\) use the source-moment bound from \(|f|\le1\) and the displayed \(J\) estimate. The two radial factors in the tail give \(C(r_0/S)^\ell/(\ell+\nu)\) per mode. The evaluation norm of the degree-\(\ell\) angular projector is \((\dim\mathcal H_\ell/|\mathbb S^{n-1}|)^{1/2}\), by the rotation-invariant diagonal of that projector, and the number of modes is polynomial in \(\ell\). Polynomial factors can therefore be absorbed into the constants of
\[
 \sup_{S\le |x|\le 2S}|u_k(x)|
 \le C\bigl(\epsilon e^{CN\log(N+2)}+e^{-cN}\bigr).
\]
Choosing \(N=\lfloor aT/\log T\rfloor\) with \(a>0\) sufficiently small gives \(C e^{-c T/\log T}\) for large \(T\). The unobserved high-degree estimate uses the compact source support, not a division of noisy high modes.

## Uniform continuation to the moving test surface

Let \(\rho_*=\max(\rho_1,\rho_2)\), still uniformly Lipschitz and uniformly bounded away from zero. For any direction \(\theta\) and outward radial gap \(g>0\) in the bounded region of interest,
\[
 \operatorname{dist}((\rho_*(\theta)+g)\theta,\overline{D_1\cup D_2})\ge c_0g .
\]
Indeed, the nearest point lies on the outer radial graph. For a graph point \(\rho_*(\phi)\phi\), the squared distance is
\((\rho_*(\theta)+g-\rho_*(\phi))^2+(\rho_*(\theta)+g)\rho_*(\phi)|\theta-\phi|^2\).
Use \(g\le|\rho_*(\theta)+g-\rho_*(\phi)|+L|\theta-\phi|\) for the uniform chordal Lipschitz constant \(L\). This only uses Lipschitz geometry, even at the crossing set of the two boundaries.

The complex lift \(U_k(x,t)=e^{kt}u_k(x)\) is harmonic off the supports in \((x,t)\). On all the chain balls below it is uniformly bounded by some \(M\ge1\): \(|f|\le1\) and the local fundamental kernel singularity is integrable over the fixed support ball, while \(|t|\) stays bounded. Fix \(0<b<1/10\) with \(4b<c_0\), small enough that the first small ball below projects into the fixed annulus, and set \(\mu=1-b/4\). Along the ray start at \(s=3S/2\), at gap \(g_0=s-\rho_*(\theta)\). At gap \(g\) use the lifted ball of radius \(bg\) centered at \(((\rho_*(\theta)+g)\theta,0)\), and also its concentric \(2\)- and \(4\)-dilates. The \(4\)-dilate projects strictly into the common exterior. Step from \(g\) to \(\mu g\), shortening the final step to land exactly at \(g_*=\rho_1(\theta)+2\delta-\rho_*(\theta)\in[\delta,2\delta]\). The next small ball lies in the preceding \(2\)-dilate, since the center moves at most \(bg/4\) and its radius is at most \(bg\). The radii ratio is at least \(\mu\), and the number \(J\) of steps is at most \(1+\log(g_0/g_*)/|\log\mu|\). All bounds are independent of direction and the chosen pair.

In dimension \(n+1\), for a harmonic function the normalized \(L^2\) ball norm \(E_r=(|B_r|^{-1}\int_{B_r}|U_k|^2)^{1/2}\) is log-convex in \(\log r\), as seen by expanding in homogeneous orthogonal harmonic polynomials (or separately summing the real and imaginary expansions). Hence \(E_{2r}\le E_r^{1/2} E_{4r}^{1/2}\). The inclusion and bounded ratio just proved give \(E_{j+1}\le C_0M^{1/2}E_j^{1/2}\) for the small balls. The product of constants under iteration is bounded by \(C_0^2M\), not exponentially growing with \(J\). Writing \(X=T/\log T\) and \(A=\log 2/|\log\mu|\), the first ball has \(E_0\le C e^{-cX}\), and \(2^{-J}\ge c'\delta^A\). Thus at the final ball \(E_J\le C'e^{-c'\delta^A X}\). The harmonic interior derivative estimate at its center costs \(C/(bg_*)\), and \(\nabla_x U_k(x_\theta,0)=\nabla u_k(x_\theta)\). We obtain
\[
 \sup_\theta|\partial_r u_k(x_\theta)|
 \le C\delta^{-1}\exp(-c\delta^A X).
\]
By (2), after enlarging its constant, \(\delta^{2+(n-1)/4}\le C e^{-c\delta^A X}\). If \(\delta^A\le X^{-1}\) the desired bound follows directly. Otherwise \(\log(1/\delta)< A^{-1}\log X\), so taking logs gives \(\delta^A X\le C(1+\log X)\). This proves (1), with \(\alpha=1/A\). The Hausdorff comparison follows by radial matching along each direction.

## Prior and scope

The intermediate techniques are known. [Alessandrini–Sincich–Vessella, arXiv:1207.5421v1, Lemma 5.1 and Eqs. (5.1)–(5.2)](https://arxiv.org/pdf/1207.5421v1#page=8) records the same \(e^{-cT/\log T}\) scale from far to fixed near fields, crediting Isakov and Bushuyev; their §4 explicitly uses \(u e^{kt}\). [Rondi–Sini, arXiv:1401.4081v1 §4, Eqs. (4.12)–(4.13)](https://arxiv.org/pdf/1401.4081v1#page=22) already balances growing Hankel modes with a geometric tail by \(N\log N\). [Sincich–Sini, *Local stability for soft obstacles by a single measurement*, proof of Theorem 4.4, Eqs. (4.18)–(4.20)](https://www.ricam.oeaw.ac.at/files/reports/07/rep07-23.pdf#page=12) uses the geometric cone-chain and three-spheres mechanism in a boundary-condition obstacle model. [Isaev–Novikov](https://arxiv.org/abs/2005.01414) and the [fixed-band convex result](https://github.com/Destopirow/open-math-notes/blob/993e66545f61f324e79121d534dc4e97546ecde3/low-band-convex-fourier-sharp-modulus/README.md) observe an entire real frequency region with interior; the latter's sharp modulus does not give an upper estimate from just two spheres. The present increment is the domain-distance modulus for the two fixed shells of density-one sources, through the moving trace (2); the continuation machinery itself is not new.

The earlier fixed-band moment-cancellation construction also explains why no Hölder claim is made. In the present radial class one may use \(\rho_\pm=R\pm c\ell^{-K}\operatorname{Re}(\theta_1+i\theta_2)^\ell\) for large even \(\ell\): the bounded \(C^K\)-size and gap \(2c\ell^{-K}\) coexist with identical moments of degrees \(<\ell\), by rotations through \(2\pi/\ell\) and \(\pi/\ell\). Taylor remainder bounds the discrepancy on any fixed finite frequency ball, hence both measured shells, by \(C B^\ell/\ell!\). This is a fixed-registration restriction of the old lower mechanism, not a matching lower bound for (1) or an obstruction after allowing rotations.