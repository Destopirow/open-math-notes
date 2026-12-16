# Two-observable stability for a half-volume Ulam body

AI-assisted derivation with independent mathematical verification by a separate AI researcher; not human peer reviewed.

Let \(K\subset\mathbb R^n\), \(n\ge2\), be a convex body whose centroid is at \(0\), and let \(rB\subset K\subset RB\) with \(0<r\le R\). Use ordinary spherical area measure \(d\sigma\) on \(S^{n-1}\) and unnormalized volume on \(K\). For each unit \(u\), set
\[
 A(u)=\int_K |u\cdot x|\,dx,\qquad
 J(u)=\int_K |u\cdot x-m(u)|\,dx,
\]
where \(m(u)\) is the median of \(u\cdot x\) for uniform \(x\in K\). Thus \(A\) is the support function of the centroid body up to a fixed positive scalar; \(J\) is \(|K|\) times the support function of the Ulam metronoid at half volume. Define \(D=\operatorname{osc}A+\operatorname{osc}J\).

**Two-observable estimate.** With \(\rho\) the radial function and \(a=(\operatorname{mean}_{S^{n-1}}\rho^{n+1})^{1/(n+1)}\),
\[
 \|\rho-a\|_{L^2(S^{n-1})}
 \le C_{n,r,R}\left(D^{1/(n+2)}+(\operatorname{osc}A)^{2/(n+4)}\right).
\]
No smoothness of \(K\) is assumed. The exponents are not asserted optimal, and this does not give stability from the Ulam observable \(J\) alone.

**Conditional rigidity.** If \(K\) floats in equilibrium in every orientation at relative density \(1/2\), so \(J\) is constant, and its centroid body is a Euclidean ball, then \(K\) is a ball. More generally, if in the same all-orientation equilibrium case its centroid body is an ellipsoid, then it is a ball or has only **one** semiaxis larger than the other, equal minimal semiaxes. The strictly prolate case is not excluded. No new unconditional conclusion about half-density Ulam bodies is asserted.

## Median and the deficit

Write \(V=|K|\), \(F_u(t)=|\{x\in K:u\cdot x\le t\}|\) and \(S(u,t)=\operatorname{vol}_{n-1}(K\cap\{u\cdot x=t\})\). The cumulative volume \(F_u\) has no jumps and is strictly increasing between the extreme projection values: a projection slab meeting the interior contributes positive volume. Thus its half-volume threshold \(m(u)\) is unique. The coupling \(x\mapsto (u\cdot x,v\cdot x)\) has coordinate difference at most \(R|u-v|\), so \(|m(u)-m(v)|\le R|u-v|\) by the median inequalities. Also \(m(-u)=-m(u)\). Continuity and connectedness of the sphere give at least one \(u\) with \(m(u)=0\).

Since the two caps have volume \(V/2\) and \(\int_K u\cdot x\,dx=0\), splitting the absolute value at the median gives
\[
 J(u)=2\int_{u\cdot x\ge m(u)}u\cdot x\,dx.
\]
The normalized upper-cap centroid is \(2/V\) times the cap's first-moment vector. It is the support point of \(M_{V/2}(K)\), so \(h_{M_{V/2}(K)}=J/V\). Here the parameter of \(M_\delta\) is **volume** \(\delta\), not the relative density unless \(V=1\). This is the convention of [Huang–Slomka–Werner, arXiv:1803.08224v2, Proposition 2.1 and §2.2](https://arxiv.org/pdf/1803.08224v2), published [JLMS (2019)](https://doi.org/10.1112/jlms.12226). Their equilibrium equivalence makes this metronoid a ball centered at the centroid precisely in all-orientation equilibrium.

For \(m=m(u)\ge0\), differentiating the absolute-deviation integral in its threshold gives
\[
 A(u)-J(u)
 =2\int_0^m(F_u(m)-F_u(t))\,dt
 =2\int_0^m sS(u,s)\,ds.
\]
For \(m<0\), replace \(u\) by \(-u\). In particular \(A-J\) is nonnegative and it vanishes exactly when \(m=0\). Put \(b=\kappa_{n-1}R^{n-1}\), \(b_0=\kappa_{n-1}(3r^2/4)^{(n-1)/2}\), where \(\kappa_{n-1}\) is the Euclidean unit-ball volume in dimension \(n-1\). All slices are bounded above by \(b\); for \(|s|\le r/2\) the inner ball gives \(S(u,s)\ge b_0\). Since \(|m|\le R\),
\[
 b_0(r/(2R))^2 |m(u)|^2\le A(u)-J(u)\le b|m(u)|^2 .
\]
As \(A-J\) attains zero, its sup norm is at most \(D\). The central halfspace imbalance
\[
 Q(u)=\int_K\operatorname{sgn}(u\cdot x)\,dx
      =2\int_0^{m(u)} S(u,s)\,ds
\]
satisfies \(|Q(u)|\le2b|m(u)|\) and so \(\|Q\|_\infty\le C_{n,r,R}\sqrt D\).

## The odd and even observations

Use the unnormalized sign and cosine transforms
\[
 (\mathcal S f)(u)=\int\operatorname{sgn}(u\cdot\theta) f(\theta)\,d\sigma(\theta),\qquad
 (\mathcal C f)(u)=\int|u\cdot\theta| f(\theta)\,d\sigma(\theta).
\]
Polar integration gives \(nQ=\mathcal S(\rho^n)\) and \((n+1)A=\mathcal C(\rho^{n+1})\). The sign transform is twice the unnormalized hemispherical transform on odd functions. Its odd multiplier in degree \(2p+1\), \(p\ge0\), and the cosine transform's even multiplier in degree \(2p\), \(p\ge1\), are respectively
\[
 2\pi^{(n-2)/2}(-1)^p\frac{\Gamma(p+1/2)}{\Gamma(p+(n+1)/2)},\qquad
 \pi^{(n-2)/2}(-1)^{p-1}\frac{\Gamma(p-1/2)}{\Gamma(p+(n+1)/2)}.
\]
The cosine multiplier on constants is \(2\kappa_{n-1}\), and the opposite parities have multiplier zero. These are the classical transforms of [Rubin, hemispherical inversion (1999)](https://doi.org/10.1007/BF02791259) and [odd cosine/hemisphere (2014)](https://doi.org/10.2478/s13540-014-0198-9); for the even multiplier compare [Rubin, (3.3), (3.8)–(3.9)](https://arxiv.org/pdf/math/0602540v1) at parameter 2, or [Reuter, §3](https://arxiv.org/pdf/2312.10574v2). The signs and prefactors above use area, not probability normalization.

For example, the normalization follows directly from Funk–Hecke and Rodrigues' formula. Write \(s=(n-3)/2\) and use the normalized zonal polynomial \(P_\ell^{(s,s)}(t)/P_\ell^{(s,s)}(1)\). The weighted polynomial in the Funk–Hecke integral is
\[
 (1-t^2)^s\, P_\ell^{(s,s)}(t)/P_\ell^{(s,s)}(1)
 =\frac{(-1)^\ell\Gamma(s+1)}{2^\ell\Gamma(\ell+s+1)}
       \frac{d^\ell}{dt^\ell}(1-t^2)^{\ell+s}.
\]
For the sign kernel \(\ell=2p+1\) gives the derivative \(2\delta^{(2p)}\); for the cosine kernel \(\ell=2p\ge2\) it gives \(2\delta^{(2p-2)}\). The lower derivatives of \((1-t^2)^{\ell+s}\) vanish at the endpoints through order \(\ell-1\), so integration by parts, the binomial Taylor coefficient at 0, and the gamma duplication identity give the displayed constants. For \(n=2\), ordinary Fourier integration yields \(4(-1)^p/(2p+1)\) and \(4(-1)^{p-1}/(4p^2-1)\), the same formulas.

The nonzero multiplier sizes are comparable to \((1+\ell)^{-n/2}\) and \((1+\ell)^{-(n+2)/2}\) on the indicated parities. Therefore, writing \(f_o=(\rho^n)_{\rm odd}\) and \(f_e=(\rho^{n+1})_{\rm even}-\operatorname{mean}(\rho^{n+1})\), one has
\[
 \|f_o\|_{H^{-n/2}}\le C_{n,r,R}\sqrt D,\qquad
 \|f_e\|_{H^{-(n+2)/2}}\le C_n\operatorname{osc}A.
\]
For the second estimate subtract the mean of \(A\), since the constant mode does not encode anisotropy. The gauge is \(1/r\)-Lipschitz by subadditivity and the inner ball, even for a nonsymmetric \(K\); its reciprocal on the sphere is \(R^2/r\)-Lipschitz. Hence both radial powers are bounded in \(H^1\) by constants depending only on \(n,r,R\). Weighted Hölder on spherical harmonic coefficients gives
\[
 \|f\|_2\le\|f\|_{H^{-s}}^{\,1/(s+1)}\|f\|_{H^1}^{\,s/(s+1)}.
\]
Consequently \(f_o\) has the \(L^2\) bound \(C D^{1/(n+2)}\), and \(f_e\) has bound \(C(\operatorname{osc}A)^{2/(n+4)}\). On \([r,R]\), the odd part of \(\rho^{n+1}\) is bounded pointwise by a constant times the odd part of \(\rho^n\) in absolute value, by the Lipschitz power change. Summing odd and even nonconstant parts and using the inverse Lipschitz bound for \(t^{n+1}\) on \([r,R]\) proves the stated estimate.

## Exact implications and prior scope

When \(J\) is constant, the contact identity gives \(J=\min A\) and \(\{m=0\}=\operatorname*{argmin}A\). If \(A\) is also constant, every median is zero. Then \(Q=0\), and injectivity of \(\mathcal S\) on odd inputs makes \(\rho\) even. Constancy of \(A\) and even cosine injectivity now make \(\rho\) constant. This is a direct consequence of the two transforms, not a new proof of the old symmetric half-density theorem as an open problem.

In the ellipsoidal case \(A(u)=\sqrt{u^\top Bu}\) for \(B\) positive definite; the ellipsoid is centered because \(A\) is even. Let \(E\) be its least-eigenvalue eigenspace. If \(\dim E^\perp\ge2\), \(S^{n-1}\setminus S(E)\) is path-connected: contract the \(E\) component with the orthogonal component kept nonzero, then use the sphere in \(E^\perp\). On that complement \(m\) cannot vanish but must take opposite signs at antipodes, impossible. Thus the complement in the ambient vector space has dimension at most one. In the strictly prolate alternative the median zero set is the equator perpendicular to the long axis, not necessarily the entire sphere.

[Molchanov–Turin, arXiv:2006.02186, §6.3, Eq. (6.7)](https://arxiv.org/pdf/2006.02186) already relate the first absolute-moment and average-quantile bodies; their centered quantile hull in particular implies the one-sided containment and contact criterion by the maximizing quantile. The scalar median minimization and classical multipliers themselves are not claimed new. The incremental assertions here are the quantitative quadratic-deficit transfer for these two observables and the one-long-axis restriction, with the exactly spherical case as a direct corollary. [Schneider (1970)](https://doi.org/10.5169/seals-43867) and [Alfonseca et al. (2022)](https://doi.org/10.1090/proc/15697) concern the known centrally symmetric implication. [Ryabogin's Annals counterexample](https://annals.math.princeton.edu/2022/195-3/p05) gives nonspherical half-density equilibria, in dimension three and analogously in every dimension at least three, so the additional observable cannot simply be dropped. The ordinary floating-body assumptions in [Kurusa–Ódor (2015)](https://doi.org/10.14232/actasm-014-801-8) and in [Alfonseca–Ryabogin–Stancu–Yaskin](https://www.math.ualberta.ca/~vladyaskin/papers/ARSY-revolution.pdf) are about different observables. No claim about multiple densities, general half-density uniqueness or priority exhaustion is made.

[Companion aspect-ratio gap](PROLATE-ASPECT-GAP.md): in dimensions 2 through 10, uniform inner and outer radii exclude arbitrarily small nonzero centroid-ellipsoid anisotropy for this class, without assumed smoothness.

[Global companion upper bound](GLOBAL-RATIO-BOUND.md): in dimension three the ellipsoidal centroid-body aspect ratio of any half-density floater is below 1.079600, independently of regularity or radius bounds; a nonround interval is not excluded.
