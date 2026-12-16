# Joint low-index conic intrinsic-volume limits for spherical spindle hulls

**Scope.** Fix a spherical dimension $d\ge3$ and a finite positive critical offset $a$. In the unit $S^d\subset\mathbb R^{d+1}$, sample $n$ independent uniform points in the spherical cap $D_{r_n}(p)$, where $0<r_n\le\pi/2$ and $n(\pi/2-r_n)\to a\in(0,\infty)$. Let $K_n$ be their spherical $r_n$-spindle hull, the intersection of all radius-$r_n$ caps containing the sample. Write $v_k$ for conic intrinsic volumes in ambient dimension $d+1$. Write $\sigma_j=|S^j|$, $\kappa_j=|B^j|$, and $V_j$ for Euclidean intrinsic volumes with $|Q+tB|=\sum_{j=0}^d\kappa_{d-j} t^{d-j}V_j(Q)$, where $B\subset p^\perp$ is the Euclidean unit ball.

Let $Z_d\subset p^\perp$ be the intersection of the halfspaces $z\cdot v\le s$ for atoms $(s,v)$ of a Poisson process on $[0,\infty)\times S^{d-1}$ with intensity $c_d\,ds\,U(dv)$, $U$ the uniform probability measure and
$
c_d=\left(\int_0^{\pi/2}\sin^{d-1}t\,dt\right)^{-1}=\frac{2\sigma_{d-1}}{\sigma_d}.
$
Then jointly for $j=1,\ldots,d$,
$
n^j\big[v_{d-j}(\operatorname{cone}K_n)-
v_{d-j}(\operatorname{cone}D_{r_n}(p))\big]
\ \xrightarrow{\ d\ }\ 
\frac{V_j(Z_d+aB)-V_j(aB)}{\sigma_j}.
\tag{1}
$
These indices are $0,\ldots,d-1$; the limit coordinates use the **same** parallel zero cell.

[Nagy–Thäle, arXiv:2612.22622v1, Theorem 3](https://arxiv.org/html/2612.22622v1) already proves the corresponding area/perimeter law on $S^2$, and its higher-dimensional discussion anticipates the center zero-cell limit but not the functional limit. The half-sphere Poisson limit and associated angle and intrinsic-volume limits are prior [Kabluchko–Marynych–Temesvari–Thäle, arXiv:1801.08008v2, §§2.2–2.3](https://arxiv.org/html/1801.08008v2); neither the hemisphere endpoint nor the planar law is a new claim here.

## Center localization and parallel polar

Put $\delta_n=\pi/2-r_n$, and let $L_n$ be the closed set of feasible cap centers. Write a sample point as $X_i=\cos(r_n-s_i/n)p-\sin(r_n-s_i/n)v_i$. The radial/angle process with atoms $(s_i,v_i)$ converges vaguely in law on the **closed-offset** state space $[0,\infty)\times S^{d-1}$ to the stated Poisson process: $n$ times its single-point distribution has density
$\sin^{d-1}(r_n-s/n)/\int_0^{r_n}\sin^{d-1}t\,dt$
relative to $ds\,U$ on $0\le s\le nr_n$, tending uniformly on every compact interval including zero to $c_d$. Applying the binomial Laplace functional gives the claim. The limiting process has no atom at zero.

Set $g(y)=y/(y\cdot p)-p$ on the open $p$-hemisphere. The cap constraint in coordinates $z=ng(y)$ is
$
\cos(r_n-s/n)-n^{-1}\sin(r_n-s/n)\,z\cdot v
\ \ge\ \cos r_n\sqrt{1+\|z\|^2/n^2}.
$
On compact $s,z$ windows the resulting upper bound on $z\cdot v$ is $s+o(1)$ uniformly. Points with $s\ge R$ cannot constrain the ball $\|z\|\le R$, by the geodesic triangle inequality since $d_{\rm sph}(p,g^{-1}(z/n))=\arctan(\|z\|/n)$. Almost surely $Z_d$ contains an origin-centered open ball, because the smallest Poisson offset is positive, and is bounded, by selecting one Poisson normal in a sufficiently small neighborhood of each of the $2d$ signed coordinate directions. On a Skorokhod coupling choose an integer $R$ with $Z_d\subset B(0,R/4)$; there are no atoms at any integer offset almost surely. The finitely many atoms in $[0,R]\times S^{d-1}$ match under the coupling for large $n$. Because far offsets do not constrain $B(0,R)$, the local feasible set has outer Hausdorff limit contained in $Z_d$, and contains $(1-\varepsilon)Z_d$ eventually for every fixed $\varepsilon>0$ by the positive slack of the finitely many limit constraints. In particular it misses the chart sphere of radius $R$. The center set contains $p$, excludes $-p$ almost surely and is convex along shortest geodesics from $p$ (each cap has radius at most $\pi/2$). A point outside the small cap would force a point on its boundary along such a geodesic. This proves the eventual global localization and $ng(L_n)\to Z_d$ on the coupling.

For spherical sets use the positive polar $M^+=\{y:x\cdot y\ge0\ \forall x\in M\}$. The polar of a radius-$r$ cap centered at $y$ is the closed radius-$(\pi/2-r)$ cap centered at $y$: at distance $\theta$ from its center the farthest point in the first cap has distance $\min(\pi,\theta+r)$. The bipolar theorem for closed convex cones therefore gives
$
K_n^+=\operatorname{sconv}_{\rm cl}\!\bigcup_{y\in L_n}D_{\delta_n}(y).
\tag{2}
$
Under localization this is an ordinary spherical convex closure inside the same open hemisphere; no equality with the unconvexified union is required. In the $ng$ chart on a bounded ball, scaled spherical distances differ from Euclidean distances by multiplicative $1+O(n^{-2})$ errors. This follows by differentiating $(p+z/n)/\sqrt{1+\|z\|^2/n^2}$; shorter spherical geodesics between points in the cap stay inside it. Thus the chart image of the union in (2) is sandwiched by Euclidean parallel sets of $ng(L_n)$ with radii $n\delta_n/(1\pm O(n^{-2}))$. Taking convex hulls (gnomonic projection preserves these in the hemisphere) preserves the sandwich. Hence $ng(K_n^+)\to Z_d+aB$ on the coupling. Also $ng(D_{r_n}(p)^+)\to aB$, since its chart radius is $n\tan\delta_n$.

## Joint coefficient extraction

If $A_n$ is a localized spherical convex set and $ng(A_n)\to Q$, then for each fixed $t\ge0$, the spherical volume of its $t/n$-tube, multiplied by $n^d$, tends to $|Q+tB|$. Use the same metric sandwich and the chart area density $n^{-d}(1+\|z\|^2/n^2)^{-(d+1)/2}$, uniformly on bounded chart sets. The [conic Steiner formula](https://arxiv.org/pdf/1308.5265v3) gives, for $0\le u<\pi/2$,
$
|A_n[u]|_{\mathrm{sph}}=\sigma_d v_{d+1}+
\sum_{j=0}^{d-1}\sigma_j\sigma_{d-j-1}v_{j+1}
\int_0^u\cos^j w\,\sin^{d-j-1}w\,dw ,
$
where the $v_k$ are for $\operatorname{cone} A_n$. Indeed the $k=j+1$ mixture for an ambient unit direction is the spherical angle to a $k$-plane, whose volume element is $\sigma_j\sigma_{d-j-1}\cos^j w\sin^{d-j-1}w\,dw$; $k=0,d+1$ are the atoms at $\pi/2,0$. Evaluate at $u=t/n$ for $d+1$ distinct fixed $t\ge0$, including zero. The coefficients of $n^jv_{j+1}$ in the scaled linear system tend to $\sigma_j\kappa_{d-j}t^{d-j}$, including the constant $\sigma_d$ when $j=d$. This limiting Vandermonde system is invertible, and Euclidean Steiner identifies the limits $V_j(Q)/\sigma_j$ simultaneously. Apply to the two polars, and use $v_{d-j}(\operatorname{cone}M)=v_{j+1}(\operatorname{cone}M^+)$; reflecting the ordinary conic polar preserves the $v_k$. This yields (1).

**Checks and limits.** In $d=2$, $v_1=1/2-\mathrm{area}/(4\pi)$, $v_0=1/2-\mathrm{perimeter}/(4\pi)$, $V_1=\mathrm{perimeter}/2$, and $c_2=1$. Inserting these recovers the two coordinates in Nagy–Thäle Theorem 3. Only fixed $d$, positive finite offset, and joint convergence in distribution are claimed here. No convergence of moments, no growing-dimensional, fixed-radius or diverging-offset regime, and no new hemisphere-endpoint claim.
