# Sharp fixed-support inverse Sobolev estimates for convex polytopal apertures

AI-assisted proof, with the original and the nonsimple-vertex extension checked independently by separate AI researchers; not human peer reviewed.

**Theorem.** Let \(P\subset\mathbb R^n\) be any full-dimensional bounded convex polytope, and let \(K\subset\mathbb R^n\) be a prescribed bounded set with nonempty interior. Observe \(1_P*f\) at all translations and suppose \(f\in L^2\) is supported on \(K\). Then
\[
 \|f\|_2\le C_{P,K}\|1_P*f\|_{H^n}
\]
whenever the datum is in \(H^n\); no \(s<n\) works in place of \(n\), on the same support. No simple vertex is required. This is an inverse inequality on the data domain, not a forward \(L^2(K)\to H^n\) estimate.

## Frequency identity and localization

Use Fourier phase \(e^{-ix\cdot\xi}\) and the convolution multiplier \(m(\xi)=\int_Pe^{-ix\cdot\xi}\,dx\). For a vertex \(v\), triangulate its actual pointed tangent cone into simplicial cones with disjoint interiors. If the \(j\)-th such cone has independent generators \(d_{v,j,1},\ldots,d_{v,j,n}\), continuous Brion–Barvinok gives
\[
 m(\xi)=\sum_v e^{-iv\cdot\xi}R_v(\xi),\qquad
 R_v(\xi)=\sum_j\frac{|\det(d_{v,j,1},\ldots,d_{v,j,n})|}
                    {i^n\prod_{a=1}^n(\xi\cdot d_{v,j,a})}.                 \tag{1}
\]
This formula holds off the indicated denominator hyperplanes. See [Machado–Robins, Theorem 2.1](https://arxiv.org/html/2104.01957v1) and [Kolountzakis–Spyridakis, (20)–(21)](https://arxiv.org/html/2404.03405v1) for the continuous, not lattice, formula. Indeed, at a simplicial cone with apex zero the exponential integral in a convergent complex tube is \(|\det d|\prod_a(-\lambda\cdot d_a)^{-1}\) for kernel \(e^{\lambda\cdot x}\). Use \(\lambda=-i\xi\) by meromorphic continuation. At a simple vertex the single displayed term has nonzero numerator. At any vertex the contribution is not identically zero, since evaluating it at a real strictly negative direction for the apex-zero cone gives a positive convergent Laplace integral.

Let \(D(\xi)=\prod_{\ell=1}^N(\xi\cdot u_\ell)\) where the \(u_\ell\) are unit linear directions chosen with enough multiplicity to clear all actual term denominators of (1). Then
\[
 D(\xi)m(\xi)=\sum_v e^{-iv\cdot\xi}P_v(\xi),
 \qquad P_v=D R_v\ \text{homogeneous of degree }N-n .
\]
This holds everywhere in real frequency space by continuity. Multiplicities may simply be chosen by listing every denominator factor in every simplicial summand.

For every center \(x\in\mathbb R^n\) there exists \(z\in B_R(x)\) with \(|z\cdot u_\ell|\ge 1\) for all \(\ell\), with a uniform \(R\) depending only on this list. A width-two slab intersects \(B_R(x)\) in at most \(2\omega_{n-1}R^{n-1}\) measured volume; the union of \(N\) slabs thus cannot cover that ball for large \(R\). For \(|y|<1/2\),
\[
 2^{-N}|D(z)|\le |D(z+y)|\le (3/2)^N|D(z)|,\qquad
 |D(z+y)|\lesssim\langle x\rangle^N,\qquad
 \langle z+y\rangle\asymp\langle x\rangle.                                  \tag{2}
\]

## Uniform recovery of the vertex coefficient

For every chosen \(z\), \(F_z(y)=D(z+y)m(z+y)\) belongs to one fixed finite-dimensional space of functions of \(y\):
\[
 V=\left\{\sum_v e^{-iv\cdot y}Q_v(y):\deg Q_v\le N-n\right\}.
\]
Its basis \(y^\alpha e^{-iv\cdot y}\) does not depend on \(z\). The coefficients are unique even on the fixed ball \(B=B_{1/2}(0)\): choose a generic line direction separating \(v\cdot\theta\), restrict any asserted zero sum to line intervals through each point in \(B\), and use one-dimensional independence of polynomial times distinct exponential functions (differentiate by the corresponding constant-coefficient factors to isolate one polynomial). At the base point every \(Q_v\) vanishes for a zero sum, hence it vanishes identically. Thus finite-dimensional norm equivalence bounds each \(Q_v(0)\) and each polynomial coefficient by \(C\|F_z\|_{L^2(B)}\), and \(\|F_z\|_{L^\infty(B)}\le C'\|F_z\|_{L^2(B)}\). In this application \(Q_v(y)=e^{-iv\cdot z}P_v(z+y)\), so
\[
 \|F_z\|_{L^2(B)}\gtrsim |P_v(z)| \quad\text{for every }v.                    \tag{3}
\]
Each nonzero \(F_z\) has \(|F_z|\gtrsim\|F_z\|_{L^2(B)}\) on a set of uniformly positive volume in \(B\). In detail choose \(a>0\) with \(a^2|B|<1/2\); the region where \(|F_z|<a\|F_z\|_2\) carries at most half of its squared norm, whereas the complementary region has density at most \(C'^2\|F_z\|_2^2\).

At the chosen \(z\), let \(v\) be a vertex maximizing \(z\cdot v\). Every generator \(d\) of an actual simplicial piece of the tangent cone at \(v\) satisfies \(z\cdot d\le0\) because it points into the polytope, and the slab avoidance makes the inequality strict. Thus every summand of \(R_v(z)\) in (1) has the same complex phase:
\[
 \frac{|\det(d_1,\ldots,d_n)|}{i^n\prod_a z\cdot d_a}
 =i^n\frac{|\det(d_1,\ldots,d_n)|}{\prod_a |z\cdot d_a|}.
\]
The Jacobians are positive absolute volumes from disjoint-interior, unpolarized cones. There is at least one summand, its determinant is bounded below by the minimum over the finite chosen list, and each denominator is bounded above by a constant times \(\langle x\rangle\) after rescaling the generators. Hence \(|R_v(z)|\gtrsim\langle x\rangle^{-n}\), uniformly even though \(v\) varies with \(z\). This extremal noncancellation is already in [Machado–Robins, proof of Lemma 3.1](https://arxiv.org/pdf/2104.01957v1); the application here needs a quantitative estimate in every fixed-size translated real window.

Using (3) for that particular vertex and the positive-volume subset of \(B\), we have \(|F_z(y)|\gtrsim |D(z)|\langle x\rangle^{-n}\). Divide by the local bound for \(|D(z+y)|\) in (2). Therefore \(\langle \xi\rangle^n |m(\xi)|\) exceeds a fixed positive threshold on a fixed positive-volume subset of a uniformly sized neighborhood of every center \(x\). The good set is thick. Since \(\widehat f\) has Fourier support in \(-K\), [Paneah–Logvinenko–Sereda](https://arxiv.org/abs/math/0012186) applied to this superlevel gives the inverse estimate. Only sufficiency of the sampling statement is used, not boundedness of the normalized symbol.

For a concrete nonsimple check, take the three-dimensional octahedron and \(v=(1,0,0)\), \(z=(3,1,2)\). The four inward edge directions \((-1,\pm1,0),(-1,0,\pm1)\) triangulate its cone into two ordinary simplicial cones of absolute determinant 2. Their contributions at \(z\) are \(-i/4\) and \(-i/20\); their sum \(-3i/10\) has no cancellation. This is an independent sign check, not a substitute for the fixed-window argument.

## Lower bound on the exponent and domain warning

For any of these polytopes, choose a ray direction separated from every denominator hyperplane. On a fixed conic neighborhood, (1) gives \(|m(\xi)|\lesssim|\xi|^{-n}\), since each linear factor is at least a positive constant times \(|\xi|\). Choose a nonzero smooth compactly supported bump in the interior of \(K\), normalized in \(L^2\), and modulate it to frequency \(r\theta\). In shifted frequency coordinates \(\zeta\), on \(|\zeta|\le c r\) for small fixed \(c>0\) the datum’s squared \(H^s\) integrand has multiplier bounded by \(O(r^{2(s-n)})\). On the complement use \(|m|\le |P|\), \(\langle r\theta+\zeta\rangle\lesssim \langle\zeta\rangle\) there, and rapid Fourier decay of the bump. Thus for every \(s<n\) the output norms go to zero while the inputs have norm one. All these individual smooth bump data are in every finite \(H^s\); the example concerns the inverse inequality on its actual domain.

For a box and \(n\ge2\), \(\langle\xi\rangle^n|m(\xi)|\) is unbounded on a sequence of fixed-radius balls about points along a coordinate axis with the other coordinates close to zero. This follows immediately from the product of sinc factors (choose the growing coordinate at successive sine peaks). Modulate one fixed nonnegative compactly supported smooth bump about those points: its Fourier transform has positive modulus near the origin, and its datum’s \(H^n\) norm grows at least as the axis frequency to power \(n-1\). Thus a bounded forward \(L^2(K)\to H^n\) mapping cannot be inferred even when the inverse estimate holds.

The known [Brown–Schreiber–Taylor](https://numdam.org/articles/10.5802/aif.474/) and [Williams](https://doi.org/10.1007/BF01360881) Pompeiu theorem and the later [Machado–Robins](https://arxiv.org/abs/2104.01957), [Kolountzakis–Spyridakis](https://arxiv.org/abs/2404.03405) Fourier-zero formulations concern all congruent copies and continuous unknowns without the prescribed fixed support. The [Ehrenpreis–Hörmander slow-decrease framework](https://archive.ymsc.tsinghua.edu.cn/pacm_download/117/5966-11511_2006_Article_BF02391861.pdf) concerns polynomial lower bounds somewhere in logarithmically expanding windows, and support and \(C^\infty\) inversion; this is not the same as a positive-measure real superlevel in a fixed ball at the optimal normalized power. Continuous cone expansions, norming for fixed finite-dimensional spaces, and thick-set sampling are classical inputs. The only proposed increment is their use in the stated fixed-support sharp inverse norm; no absolute priority asserted.
