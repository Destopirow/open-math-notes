# Isolated isotropic radial cusps and the fifth Busemann–Petty equation

**Theorem.** Let \(n\ge4\) be even and let \(K\subset\mathbb R^n\) be an origin-symmetric strictly convex body with \(C^1\) boundary. Suppose it is smooth with positive principal curvatures except possibly at the two boundary points with radial directions \(a,-a\). Write \(\rho\) for its radial function and suppose, in neighborhoods of \(a,-a\),
\[
 f(v):=\rho(v)^{\,n-1}=\text{a smooth function of }v
       +b\big(1-(a\cdot v)^2\big)^{\gamma/2},\qquad b\ne0,\quad 1<\gamma<2 .
 \tag{1}
\]
Then \(K\) cannot satisfy the exact equation of [Busemann–Petty Problem 5](https://doi.org/10.7146/math.scand.a-10457). This is an exact isotropic germ assumption, not merely a prescribed order of nonsmoothness and not an assertion for anisotropic germs. There is no rotational symmetry assumption on the body or the smooth part of (1).

For the normalized Funk transform \(\mathcal R\), the BP5 equation is \(h(u)\mathcal R f(u)=c>0\). Indeed the section volume is \(\operatorname{vol}_{n-1}(B_2^{n-1})\mathcal R f(u)\), where \(\mathcal R1=1\), and the support-times-section product is constant. See [Alfonseca–Nazarov–Ryabogin–Yaskin, Eq. (1), §6](https://arxiv.org/pdf/2101.08384v1). We compare the local singularities of the two sides of \(h=c/\mathcal R f\).

## Transform of the germ

Choose an even smooth \(\chi\) on \([-1,1]\), supported near the endpoints and identically 1 closer to them. Subtract \(b\chi(a\cdot v)(1-(a\cdot v)^2)^{\gamma/2}\) from \(f\). The remainder is smooth globally: off the two directions use the smooth radial parametrization given by the transverse projection of the smooth boundary. Its Funk transform is smooth by local smooth rotations of one fixed equator. The two cusp coefficients have the same sign; if initially stated separately, equality follows from the evenness of \(f\), since the noninteger power cannot be absorbed into a smooth difference.

Put \(t=a\cdot u\) and \(k=\sqrt{1-t^2}\). On the equatorial sphere in \(u^\perp\), the coordinate \(z=a\cdot v\) has density
\[
   \frac{c_n}{k}\left(1-\frac{z^2}{k^2}\right)^j,\qquad |z|<k,\quad
   j=(n-4)/2,\qquad
   c_n=\frac{\Gamma((n-1)/2)}{\sqrt{\pi}\,\Gamma((n-2)/2)} .
\]
Indeed \(z\) is \(k\) times a coordinate of a point distributed uniformly on \(S^{n-2}\), and the density follows from the latitude area element.

**Four dimensions.** Here \(j=0\), \(c_4=1/2\), so the cusp transform is
\[
 \frac b k\int_0^k\chi(z)(1-z^2)^{\gamma/2}\,dz .
\]
For small \(|t|\), extend the integral to \(1\) and subtract the missing interval, on which \(\chi=1\). The added total divided by \(k\) is smooth. The missing integral is
\[
 \int_k^1(1-z^2)^{\gamma/2}\,dz
   =\int_0^{|t|}\frac{r^{\gamma+1}}{\sqrt{1-r^2}}\,dr
   =\frac{|t|^{\gamma+2}}{\gamma+2}(1+O(t^2)).
\]
Thus the first fractional term has coefficient \(-b/(\gamma+2)\) and exponent \(\gamma+2\in(3,4)\). The two caps added rather than canceled.

**Other even dimensions.** The cusp integral before completing its interval is \(2bc_n k^{-1-2j}\int_0^k\chi(z)(1-z^2)^{\gamma/2}(k^2-z^2)^j\,dz\). Because \(j\) is a nonnegative integer, the polynomially continued integral up to \(1\) is a smooth function of \(t\) near zero, with its prefactor. The removed integral, by \(r=\sqrt{1-z^2}\) and then \(r=|t|s\), is
\[
 (-1)^j |t|^{\gamma+2+2j}
 \int_0^1\frac{s^{\gamma+1}(1-s^2)^j}{\sqrt{1-t^2s^2}}\,ds .
\]
Its leading coefficient is \((-1)^j\frac12 B((\gamma+2)/2,j+1)\). After subtraction and the prefactor, the corresponding term in \(\mathcal R f\) has the nonzero coefficient
\[
 (-1)^{j+1}b c_n B((\gamma+2)/2,j+1)
\]
and exponent \(\gamma+n-2\in(n-1,n)\). There is no such polynomial-continuation argument asserted here in odd dimensions.

At every \(u_0\perp a\) the curve \(u(t)=\sqrt{1-t^2}u_0+ta\) is smooth and has \(a\cdot u(t)=t\). After subtracting the smooth part, the nonzero fractional term is \(o(|t|^{n-1})\) but not \(O(|t|^n)\), inconsistent with \(C^n\) by Taylor's theorem. Thus \(\mathcal R f\) is nonsmooth at every normal on the equator \(a^\perp\). This computation is local to the isotropic germ, even if the rest of \(f\) is not rotational.

## Geometry of the support and contradiction

At any exceptional point \(\rho(a)a\) the outer unit normal \(u_a\) obeys \(u_a\cdot a=h(u_a)/\rho(a)>0\), using the interior ball at the origin. The analogous negative pole also has outer normal not on \(a^\perp\). Thus **no** normal in \(a^\perp\) supports one of the exceptional points. For any such normal the unique support point lies on a smooth positively curved patch. The Gauss map on that patch has a smooth local inverse by its invertible differential. Every point of this inverse patch is supported globally by its tangent hyperplane, by convexity; strict convexity makes it the unique support point at that normal. Hence another patch cannot replace the support point in this neighborhood, and \(h\) is smooth there. Since \(\mathcal R f\) is positive, \(h=c/\mathcal R f\) would on the contrary make \(\mathcal R f\) smooth there. This proves the theorem.

## Nonempty hypotheses

For small \(\epsilon>0\), use
\[
   \rho(v)^{n-1}=1-\epsilon\chi(a\cdot v)(1-(a\cdot v)^2)^{\gamma/2}.
\]
Here \(\chi=1\) on sufficiently narrow inner cones. This comes from a genuinely \(C^1\), strictly convex body, with positive curvature elsewhere. To verify this, use coordinates \(X=(x,z)\) along \(a\). In an inner sign cone the gauge is the perspective \(|z|g(|x|/|z|)\), with \(\ell=\sqrt{1+r^2}\), \(s=r/\ell\), \(F(s)=(1-\epsilon s^\gamma)^{-1/(n-1)}\), and \(g(r)=\ell F(s)\). For \(r>0\) one has \(g'(r)>0\) and
\[
 g''(r)=\ell^{-3} F+\ell^{-5}F''-r\ell^{-4}F',\qquad
 F''\ge(\gamma-1)F'/s.
\]
Thus \(g''>0\) on \(0<r<\sqrt{\gamma-1}\); \(g\) is \(C^1\) at zero with \(g'(0)=0\). The Hessian of \(x\mapsto g(|x|)\) is positive definite away from zero, with eigenvalues \(g''\) and \(g'/r\). The perspective is convex and its Hessian has only the radial kernel there. On the compact remainder of the sphere the homogeneous gauge is a smooth small \(C^2\) perturbation of the Euclidean norm, and keeps positive tangential Hessian for small \(\epsilon\). This proves global convexity by restriction to lines (through zero use even homogeneity); a boundary segment would have a smooth positive-curvature interior point away from the poles, impossible. The quotient and radial graph are \(C^1\) at the poles, but not \(C^{1,1}\): the transverse second quotient of the gauge diverges as a nonzero multiple of \(r^{\gamma-2}\). Small smooth even perturbations supported away from the two caps preserve these properties and may break axial symmetry. Near-ball examples only demonstrate compatibility of the assumptions; their nonellipsoidal exclusion is already implied by the known near-ball BP5 theorem.

## Prior work and exact scope

The latitude transform for rotational data is classical; it is explicitly an axial integral of the same kernel in [Alfonseca–Kim, arXiv:1304.3359v1, Eqs. (1), (4)–(5)](https://arxiv.org/pdf/1304.3359v1). Singularity propagation is not a new property of the Funk transform. In particular [Grinberg–Quinto, 2001, §1](https://msp.org/pjm/2001/201-2/pjm-v201-n2-p04-p.pdf) discuss Bolker microlocal geometry and the elementary projective reduction for the centered transform, citing [Quinto, 1981](https://doi.org/10.1090/S0002-9939-1981-0601732-0); [Quinto's spherical support theorems](https://doi.org/10.1155/IMRN/2006/67205) concern spheres centered on a hypersurface, and [Rubin](https://doi.org/10.1007/s11854-024-0348-x) treats shifted Funk–Radon transforms and harmonic injectivity. The new BP5-specific step in this scope is the incompatibility between the explicitly propagated equator and the Gauss-image exceptional set. It is distinct from [Milman–Shabelman–Yehudayoff, Appendix A and §9.2](https://arxiv.org/pdf/2408.08171v4) on \(I^2\) and from the [near-ball classification](https://doi.org/10.1016/j.aim.2021.107920). It neither proves general BP5 nor establishes a regularity result for arbitrary isolated singularities.

Developed with AI assistance, independently checked by a separate AI reviewer; not peer reviewed. See the [audit](AUDIT-CUSP-PROPAGATION.md).
