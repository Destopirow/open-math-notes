# A \(C^{1,1}\) regularity gate for the fifth Busemann–Petty equation

**Theorem.** Let \(n\ge4\), and let \(K\subset\mathbb R^n\) be an origin-symmetric convex body with radial function \(\rho\in C^{1,1}(S^{n-1})\) and support function \(h\). Suppose that \(h(u)\operatorname{vol}_{n-1}(K\cap u^\perp)\) is independent of \(u\). Then \(\partial K\) is smooth and all principal curvatures are positive. No strict convexity, starting curvature lower bound, proximity to an ellipsoid, or rotational symmetry is assumed. This is a regularity theorem for the solutions in the stated starting class, not an ellipsoid classification and not a proof that arbitrary solutions enter that class.

This is the equation in [Busemann–Petty, *Problems on convex bodies* (1956), Problem 5](https://doi.org/10.7146/math.scand.a-10457), as set out in [Alfonseca–Nazarov–Ryabogin–Yaskin, Eq. (1)](https://arxiv.org/pdf/2101.08384v1). It expresses constancy of the volume of the cone with central base and apex in a parallel supporting hyperplane: the cone volume is this product divided by \(n\). With the normalized spherical Funk transform \(\mathcal R1=1\), polar coordinates in the hyperplane give
\[
  h=c/\mathcal R(\rho^{\,n-1}),\qquad c>0 . \tag{1}
\]
Here \(c\) is the product constant divided by \(\operatorname{vol}_{n-1}(B_2^{n-1})\). In the unnormalized intersection-body notation this is \(IK=C K^\circ\), or \((IK)^\circ=C^{-1}K\), not \(I^2K=cK\).

### The inverse Gauss map at the initial regularity

Choose radii \(0<a\le A\) with \(aB_2^n\subset K\subset AB_2^n\). In local smooth sections of the rotations sending a fixed unit normal to \(u\), Funk averaging takes place over one fixed equator. The first derivatives of the integrand have uniformly Lipschitz dependence on the local parameter. Integration shows \(\mathcal R\) preserves \(C^{1,1}\); the reciprocal in (1) is well defined since its denominator is at least \(a^{n-1}\). Thus \(h\in C^{1,1}\) too.

The radial parametrization \(X_\rho(v)=\rho(v)v\) is a \(C^{1,1}\) embedded hypersurface. At \(X_\rho(v)\), its outward unit normal is
\[
 \nu(v)=\frac{v-\nabla_S\log\rho(v)}{|v-\nabla_S\log\rho(v)|},\qquad
 \nu(v)\cdot v\ge a/A. \tag{2}
\]
The formula follows by annihilating the radial parametrization's tangent vectors and choosing the outward sign; the bound also follows from \(\rho(v)\,\nu(v)\cdot v=h(\nu(v))\). In particular, \(\nu\) is Lipschitz.

The homogeneous extension of \(h\) is differentiable away from zero. Its convex subdifferential at \(u\) is the support face, so the face is the singleton \(X_h(u)=h(u)u+\nabla_S h(u)\). Every \(u\) occurs as a normal there; uniqueness of the normal from the radial graph and uniqueness of the support point make the two maps inverse:
\[
 \psi(u):=\nu^{-1}(u)=X_h(u)/|X_h(u)|. \tag{3}
\]
As \(|X_h|\ge a\), \(\psi\) is Lipschitz. No positive curvature is needed for this bi-Lipschitz conclusion. The same transversality \(X_\rho\cdot \nu\ge a\) shows that assuming a \(C^{1,1}\) boundary is equivalent to assuming a \(C^{1,1}\) radial function: radial projection has invertible tangential differential and a \(C^{1,1}\) inverse in local charts.

### A weak inverse rule

A bi-Lipschitz map \(f\) in \(H^2\) between smooth manifolds of equal dimension has inverse in \(H^2\). Work on relatively compact source and target charts with bi-Lipschitz constants. By Rademacher's theorem and the lower distance bound, \(Df\in H^1\cap L^\infty\) and its smallest singular value is bounded below almost everywhere. Matrix inversion on the resulting compact subset of \(GL\) is the restriction of a smooth map with bounded derivative on the full matrix space (use a cutoff supported inside \(GL\)). Therefore \((Df)^{-1}\in H^1\) by the weak chain rule. Pullback by \(f^{-1}\) is bounded on \(H^1\) in the local charts: approximate by smooth functions and use the Jacobian and derivative bounds to control both the \(L^2\) norm and the first derivative. The two Lipschitz maps preserve null sets, so \(D(f^{-1})=((Df)^{-1})\circ f^{-1}\) at almost every point where both derivatives exist. This gives \(H^2\), by localization. No subcritical theorem on composition in general \(H^2\) or \(H^3\) is being invoked.

### Entry to the Sobolev bootstrap

Put \(d=n-1\) and \(\alpha=(n-2)/2\). The classical gain \(\mathcal R:H^s(S^d)\to H^{s+\alpha}(S^d)\) is [Strichartz, Lemma 4.3](https://doi.org/10.1215/S0012-7094-81-04839-0); see also [Milman–Shabelman–Yehudayoff, Lemma A.2](https://arxiv.org/pdf/2408.08171v4#page=43). Equivalently, it follows by the spherical harmonic multipliers: odd degrees give zero and degree \(2k\) has multiplier \((-1)^k(1/2)_k/((n-1)/2)_k\), of size \(O((1+k)^{-\alpha})\).

Initially \(\rho^{n-1}\in C^{1,1}\subset H^2\). The Funk gain \(\alpha\ge1\) gives \(g=\mathcal R(\rho^{n-1})\in H^3\cap W^{1,\infty}\); hence \(h=c/g\in H^3\cap W^{1,\infty}\). For this integer step, smooth composition in \(H^3\cap W^{1,\infty}\) follows by the weak formulas through order three: the only third-order derivative products are of types \(D^3g,\ D^2g\,Dg,\ (Dg)^3\), all in \(L^2\) in charts. Formula (3) then gives \(\psi\in H^2\cap W^{1,\infty}\): here the analogous second-order rule has products \(D^2X_h\) and \((DX_h)^2\). The weak inverse rule gives \(\nu\in H^2\cap W^{1,\infty}\). Now
\[
 \nabla_S\log\rho(v)=v-\frac{\nu(v)}{\nu(v)\cdot v} \tag{4}
\]
by (2); its right side is \(H^2\), using the same second-order rule and the uniform bound away from a zero denominator. Hence \(\log\rho\in H^3\cap W^{1,\infty}\), and \(\rho\in H^3\). This avoids treating \(H^2\), or \(H^3\), as an algebra in arbitrary dimension.

### Supercritical bootstrap and curvature

For \(t\ge3\) with \(\rho\in H^t\), standard smooth Sobolev composition on bounded ranges, including fractional exponents (e.g. [Taylor, §3.1, (3.1.20)](https://mtaylor.web.unc.edu/wp-content/uploads/sites/16915/2018/04/NLIN.pdf#page=66), localized in charts), gives
\[
   \rho^{n-1}\in H^t,\quad h\in H^{t+\alpha},\quad
   \psi\in H^{t+\alpha-1}.
\]
All normalizations and reciprocals are on compact sets separated from their singularities. At \(t=3\), the last exponent is \((n+2)/2\), strictly above the diffeomorphism threshold \(d/2+1=(n+1)/2\), including odd \(n\). Thus \(\psi\) is \(C^1\), its derivative is injective by the bi-Lipschitz lower bound, and \(\psi\) is a \(C^1\) diffeomorphism. It preserves orientation: the positive dot product \(\psi(u)\cdot u\) gives a normalized straight-line homotopy to the identity. [İnci–Kappeler–Topalov, Theorem B.2(ii)](https://arxiv.org/pdf/1107.0488v2#page=80) supplies \(\nu\in H^{t+\alpha-1}\). Equation (4), the same smooth Sobolev composition rule, and the derivative characterization in charts give \(\rho\in H^{t+\alpha}\). Repeating gains at least one derivative per round; hence \(\rho\) and the boundary are smooth. The smooth \(\nu\) still satisfies the bi-Lipschitz lower bound, so its derivative has no kernel. As \(X_\rho\) is a smooth immersion, the Gauss map on \(\partial K\) has invertible differential; convexity then makes its principal curvatures (in the convention positive on balls) all positive.

### Scope and credit

[Alfonseca–Nazarov–Ryabogin–Yaskin](https://doi.org/10.1016/j.aim.2021.107920) already classify BP5 solutions sufficiently close to an ellipsoid in Banach–Mazur distance, without starting regularity. Their finding contains the regularity conclusion there. [Milman–Shabelman–Yehudayoff](https://arxiv.org/pdf/2408.08171v4#page=42) give a Sobolev regularity theorem from bounded data for \(I^2K=cK\) (also other iterates without polarity), and explicitly distinguish BP5 in §9.2. The classical Funk gain and general Sobolev composition/inversion are not new. This argument uses the mutual Gauss maps of the radial and support functions to cross the low-regularity step specific to the polar equation.

As a separate consequence of the [earlier four-dimensional rotational theorem](https://github.com/Destopirow/open-math-notes/tree/4879024/busemann-petty-fifth-four-dimensional-rotational), a four-dimensional origin-symmetric body of revolution satisfying (1) and having \(C^{1,1}\) radial function is a centered ellipsoid. Neither this corollary nor the regularity theorem establishes the general BP5 classification. The proof as stated makes no assertion in dimension three or for bodies with only Lipschitz radial function.

Developed with AI assistance, with a separate AI reviewer independently checking the low-order step and the extension to all dimensions \(n\ge4\). Not peer reviewed. See the [independent audit](AUDIT.md).

The [equator–pole contact follow-up](../busemann-petty-fifth-contact-orders/) gives necessary conditions for solutions under separately imposed uniform contact hypotheses, including some cases below the starting regularity of this theorem. It does not derive \(C^{1,1}\) for general solutions.
