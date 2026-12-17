# Synchronizing already-split holomorphic root branches

Let \(\mathbb D\) be the unit disk, \(K_r=\{|z|\le r\}\), \(0\le r<1\). Holomorphic branches in this note are **given globally on the whole disk** and are bounded by one there. This is not a theorem asserting existence of such branches for a general polynomial family: \(w^2-z\) cannot have a holomorphic root near zero (the order of a square is even).

## Two factors and the sharp quadratic exponent

For \(f,g\) in the unit ball of \(H^\infty(\mathbb D)\) and \(0<\epsilon<1\), if \(\|fg\|_{\mathbb D}\le\epsilon\) then
\[
  \min(\|f\|_{K_r},\|g\|_{K_r})\le\epsilon^{\beta(r)},\qquad \beta(r)=\tfrac12-\tfrac2\pi\arctan r .
\]
Indeed, put \(L=-\log\epsilon\). Choose \(R\in(r,1)\) with neither factor vanishing on \(|z|=R\), except for the trivial identically-zero case; isolated zeros permit \(R\uparrow1\). On that circle put \(u=-\log|f|\), \(v=-\log|g|\), so both are nonnegative and \(u+v\ge L\). Subharmonicity of \(\log|f|\), with the harmonic extension of its continuous values on this circle as a majorant, gives
\[
  -\log|f(x)|-\log|g(y)|\ \ge\
 L\int_{\mathbb T}\min(P_{x/R},P_{y/R})\,dm,\qquad x,y\in K_r,
\]
with \(m\) normalized angular measure and \(P_p\) the Poisson kernel. The overlap of two harmonic measures is invariant under a common disk automorphism: it is one minus their total variation distance. Send the pair to \((a,-a)\) by a hyperbolic midpoint and rotation. Their hyperbolic distance is \(4\operatorname{artanh}a\), bounded by the sum of their distances to zero, at most \(4\operatorname{artanh}(r/R)\). Hence \(a\le r/R\). At the antipodes kernels cross on the two imaginary boundary directions; the overlap is twice the left half-circle harmonic measure at \(a\), namely \(1-(4/\pi)\arctan a\). Choose \(x,y\) as the two separate norm maximizers and let \(R\uparrow1\). Dividing the exponent on the product of the two norms by two gives the claim.

For equality take \(H(z)=\frac12-\frac2\pi\arctan z\), with the analytic arctangent on the disk that vanishes at zero. Its real part is the Poisson measure of the left half-circle, and \(0\le \Re H\le1\). The functions \(U=\exp(-LH)\), \(V=\exp(-L(1-H))\) are normalized, have real Taylor coefficients, and satisfy \(UV=\epsilon\). At \(r\) and \(-r\) their moduli are respectively \(\epsilon^{\beta(r)}\). Thus the minimum of their inner norms is exactly this value. This is the classical half-circle geometry applied to a product bound, not a new harmonic Schwarz theorem.

In particular, for two bounded holomorphic square roots \(a,b\), the observation \(\|a^2-b^2\|_{\mathbb D}\le\epsilon\) controls one **global** sign by
\[
 \min\big(\|a-b\|_{K_r},\|a+b\|_{K_r}\big)\le 2(\epsilon/4)^{\beta(r)} .
\]
For a general quadratic with bounded split roots, first subtract the root mean. If \(S,T\) denote sum and product, the mean is \(S/2\), and the square of the centered half-difference is \(S^2/4-T\). If the two corresponding coefficient functions differ by at most \(\epsilon\), the mean differs by at most \(\epsilon/2\) and these squares differ by at most \(2\epsilon\). This gives exponent \(\beta(r)\) for one permutation on all of \(K_r\). To see sharpness of the exponent, use the centered tuples \((a,-a)\) and \((b,-b)\) with \(a=(U+V)/2,\ b=(U-V)/2\) from the equality pair above. Their precise coefficient difference is \(\epsilon\); the optimal global matching error is exactly \(\epsilon^{\beta(r)}\), since the two permutations yield the norms of \(U\) and \(V\). This verifies exponent sharpness, not a best constant for all quadratic data.

## Exact unrestricted-product exponent in any finite number of factors

For an integer \(m\ge1\), define
\[
 \Gamma_m(r)=\min_{x_1,\ldots,x_m\in K_r}
 \max_{\lambda_i\ge0,\ \sum_i\lambda_i=1}
 \int_{\mathbb T}\min_i\big(\lambda_i P_{x_i}(\xi)\big)\,dm(\xi).
\]
If all factors have \(H^\infty(\mathbb D)\) norm at most one and their product has norm at most \(\epsilon\), one has inner norm at most \(\epsilon^{\Gamma_m(r)}\); the exponent and constant one are attained for this unrestricted product problem. For the upper bound apply the same circle Poisson majorants to each factor at its separate inner norm maximizer, with multipliers \(\lambda_i\). The sum of the boundary logarithmic losses is at least \(L\), so their weighted Poisson bound is at least \(L\int\min_i\lambda_iP_{x_i/R}\). Take the limit with a generic sequence of \(R\uparrow1\), uniform continuity of the kernels on the compact parameter domain, and maximize in \(\lambda\). If any evaluated inner norm is zero, the asserted bound is immediate.

For sharpness at fixed \((x_i)\), minimize \(\max_i\int a_i P_{x_i}\) over measurable \(a_i\ge0\), \(\sum_i a_i=1\) a.e. Their finite-dimensional integral image is compact convex by weak-* compactness of the controls (the integrals are weak-* continuous). Finite-dimensional minimax exchanges this minimum with the maximum over \(\lambda\). For each \(\lambda\) an argmin at each boundary point attains the integral of the pointwise minimum (use fixed measurable tie-breaking). The resulting value is the inner maximum in the formula. Choose minimizing positions (continuity on \(K_r^m\)), take holomorphic \(H_i\) with real part the Poisson extension of the optimal \(a_i\), and imaginary part zero at the origin. Then \(\sum H_i=1\) identically. The factors \(\exp(-LH_i)\) have product exactly \(\epsilon\), and every inner norm is at least \(\epsilon^{\Gamma_m(r)}\) by evaluating at \(x_i\). This closes the lower bound. In particular \(\Gamma_2=\beta\), \(\Gamma_m(0)=1/m\), and choosing the uniform multipliers gives \(\Gamma_m(r)\ge(1-r)/(m(1+r))\). Appending factors identically one shows that \(\Gamma_m\) is nonincreasing in \(m\). A pointwise minimum bound \(\min_i |f_i(z)|\le\epsilon\) also implies the product upper bound for normalized factors, with no sharpness asserted for this input condition.

## One permutation, independently of the parameter

For two tuples of \(n\) split branches \(f_i,g_j\), suppose at each \(z\in\mathbb D\) there is a numerical matching with worst distance at most \(\delta\), where \(0<\delta<2\). Set \(M=\lfloor(n+1)^2/4\rfloor\). There is **one** permutation with every matched inner norm at most \(2(\delta/2)^{\Gamma_M(r)}\).

To prove this, use a bipartite graph whose edges are pairs satisfying this persistent inner bound. A Hall violation yields a nonempty \(I\) on the first side and \(n-|I|+1\) vertices \(J\) off its neighborhood. Every numerical matching at every \(z\) uses a pair in \(I\times J\). Thus the product of the normalized factors \((f_i-g_j)/2\) over that rectangle has norm at most \(\delta/2\); there are at most \(M\) factors. The product theorem produces at least one persistent edge in a rectangle disjoint from all of them, a contradiction.

If inputs are coefficients of the two monic polynomials and their sup difference is at most \(\epsilon\), an old pointwise root perturbation step gives \(\delta\le C_n\epsilon^{1/n}\), hence a coefficient exponent \(\Gamma_M(r)/n\) by this particular reduction. One proof covers the first polynomial's numerical roots by disks of radius slightly above \((2n2^{n-1}\epsilon)^{1/n}\) (for small \(\epsilon\)); on the boundary of each union component the product of the root distances dominates the coefficient perturbation. During straight coefficient interpolation no root crosses that boundary, by the argument principle or Rouché, also for components with holes. Multiplicity totals agree and every component's diameter is at most twice the chosen radius times \(n\), giving a matching. This route is not sharp for quadratics, as the centered factorization above shows, and gives no sharpness in general. A stronger, separate private audit observation replaces this pointwise step by a rectangular cross-resultant; it is not needed for this audit.

At \(\epsilon=0\) the identity theorem, or unique factorization into monic linear factors over the integral domain of holomorphic functions, gives exact global matching. Mere continuous labels do not suffice: \((t,-t)\) and \((|t|,-|t|)\) on a real interval are pointwise the same multiset but cannot be globally matched exactly. No result here draws uniform exponents from noisy real-axis-only coefficient measurements, or compares unsplit families.

## Priority

The binary harmonic geometry is classical, including Heinz's sharp harmonic Schwarz lemma; compare [Kargar, Canadian Mathematical Bulletin 67 (2024), Lemma 4.1 and §4](https://www.cambridge.org/core/journals/canadian-mathematical-bulletin/article/on-harnack-inequality-and-harmonic-schwarz-lemma/8CCCFDE6C205324425B4C743A3D2B3B8). The calculation above does not rely on any later-numbered claim in that paper; a [December 2026 erratum](https://doi.org/10.4153/S0008439526102999) is listed by the publisher. [Pritsker math/0101164](https://arxiv.org/abs/math/0101164) gives degree-dependent polynomial same-set factor inequalities, not this H-infinity two-radius statement. [Bhatia–Elsner–Krause (1990)](https://www.sciencedirect.com/science/article/pii/002437959090267G) gives numerical pointwise root matching, not one permutation in a holomorphic parameter. [Möller (2024), Thm. 8–9](https://link.springer.com/article/10.1007/s00025-023-02079-y) treats continuity of parameter-dependent unordered roots and the numerical symmetric product; [Parusiński–Rainer 1309.2151v3](https://arxiv.org/abs/1309.2151v3) treats regularity of continuous choices (including real parameter curves). These are different from uniform two-family comparisons on the given split disk. The limited possible increment here is explicit multi-factor control plus Hall synchronization and the sharp quantitative case for two already-split branches; no absolute priority found or claimed. A standalone reannouncement of the harmonic estimate or the classical exact/pointwise statements is not recommended.

The [independently checked coefficient supplement](COEFFICIENT-TRANSFER.md) improves the coefficient exponent for the branch-matching route described here.
