# A necessary equator–pole contact relation for Busemann–Petty Problem 5

Let \(K\subset\mathbb R^n\), \(n\ge3\), be an origin-symmetric convex body, \(P\) its gauge, and \(h\) its support function extended homogeneously to vectors. Fix a unit direction \(e\), put \(H=e^\perp\), \(S_H=H\cap S^{n-1}\), and suppose the support plane with normal \(e\) touches \(K\) only at \(ae\), \(a>0\). Around that point write the upper boundary as \(z=a-b(x)\), \(x\) in a neighborhood of \(0\) in \(H\). This note concerns the constant-product equation
\[
 h(u)\operatorname{vol}_{n-1}(K\cap u^\perp)=C
 \qquad (|u|=1)
 \tag{1}
\]
of [Busemann–Petty (1956), Problem 5](https://doi.org/10.7146/math.scand.a-10457), also stated in [Alfonseca–Nazarov–Ryabogin–Yaskin, Eq. (1)](https://arxiv.org/pdf/2101.08384v1). It is \(IK=C K^\circ\), not the equation \(I^2K=cK\).

## Two local contact orders

**Proposition.** Suppose, with uniform positive lower and upper constants, that
\[
 P(x+s e)-P(x)\asymp |s|^\gamma\quad(x\in S_H,\ |s|\ \text{small}),\qquad
 b(x)\asymp |x|^\beta\quad(x\in H,\ |x|\ \text{small}),
\]
where \(\gamma,\beta>1\). If (1) holds then \(\gamma=\beta/(\beta-1)\). Only the lower bound in each hypothesis is needed to rule out \(\gamma<\beta/(\beta-1)\). In particular a uniform fractional equatorial crease \(1<\gamma<2\) and a pole with \(b(x)\gtrsim |x|^\beta\) for \(1<\beta\le2\) cannot coexist. The inequalities are in the gauge for the entire equator, not at a single horizontal point.

**Proof.** Fix any unit \(w\in H\), put \(u_t=(e+tw)/\sqrt{1+t^2}\), and map \(H\) to \(u_t^\perp\) by \(x\mapsto x-t\langle x,w\rangle e\). The Gram matrix on \(H\) is \(I+t^2 w w^\top\); its area factor is \(\sqrt{1+t^2}\). By polar integration in the \(H\) coordinates, for ordinary surface measure \(d\sigma\) on \(S_H\) the section volume is \(\sqrt{1+t^2}\,V(t)\), where
\[
 V(t)=\frac{1}{n-1}\int_{S_H}P(x-t\langle x,w\rangle e)^{-(n-1)}\,d\sigma(x).
 \tag{2}
\]
The unit-normal support is \(h(e+tw)/\sqrt{1+t^2}\), so **the two factors cancel exactly**. Thus (1) gives
\[
 h(e+tw)-a=a\frac{V(0)-V(t)}{V(t)}. \tag{3}
\]
The gauges in (2) stay in a common positive compact interval near \(t=0\). The mean value theorem and the strictly positive moment \(\int_{S_H}|\langle x,w\rangle|^\gamma d\sigma\) imply \(V(0)-V(t)\asymp |t|^\gamma\) with both hypotheses on the equator, and \(\gtrsim |t|^\gamma\) using only its lower bound. Continuity gives \(V(t)\to V(0)>0\).

Any tilted support point tends to \(ae\) as \(t\to0\): otherwise take a convergent subsequence of maximizers in \(K\) and obtain a different point in the untilted support face. Since the vertical coefficient remains \(1\), a maximizer chooses the upper graph. Hence, for small \(|t|\),
\[
 h(e+tw)-a=\sup_{|x|<\varepsilon}
       \big(t\langle w,x\rangle-b(x)\big).
\]
The lower bound on \(b\) gives the upper estimate \(O(|t|^{\beta/(\beta-1)})\) by maximizing \(|t|r-c r^\beta\). The upper bound on \(b\) gives the reverse estimate by choosing \(x=r\,\operatorname{sgn}(t)w\) with \(r\) a suitable positive multiple of \(|t|^{1/(\beta-1)}\). The optimizing test point lies in the graph neighborhood for both signs. Comparing with (3) proves the assertions. \(\square\)

## Leading coefficients and a matched-exponent obstruction

There is more information when the order bounds come from two actual uniform leading terms. Assume that \(P(x+se)-P(x)=A(x)|s|^\gamma+o(|s|^\gamma)\) uniformly on \(S_H\) for both signs (the same \(A\), bounded above and below by positive constants). Suppose also \(b(r\theta)=r^\beta B(\theta)+o(r^\beta)\) uniformly on the horizontal unit sphere, with \(B\) bounded above and below by positive constants. Define \(Q(y)=|y|^\beta B(y/|y|)\), \(Q(0)=0\). Since \(b\) is convex near zero, \(Q\), a local-uniform rescaling limit on compact sets, is convex and coercive. When (1) holds, every \(w\in H\) satisfies
\[
 Q^*(w)=\frac{a}{V(0)}\int_{S_H}
     \frac{A(x)}{P(x)^n}|\langle x,w\rangle|^\gamma\,d\sigma(x),
 \qquad
 \gamma=\frac{\beta}{\beta-1},
 \tag{4}
\]
where \(Q^*(w)=\sup_y(\langle w,y\rangle-Q(y))\). Indeed in (2) first-order expansion of the negative power cancels the factor \(1/(n-1)\), giving the integral in (4) as the coefficient of \(V(0)-V(t)\). In the support supremum put \(x=|t|^{1/(\beta-1)}y\); the lower bound on \(b\) confines all competing \(y\)'s to a fixed compact ball, where rescaled convergence is uniform. The coefficient is \(Q^*(\operatorname{sgn}(t)w)\). The cosine integral is even in \(w\), so under these hypotheses \(Q^*\), hence \(Q\), is even. It suffices to derive (4) for unit \(w\) and extend by homogeneity.

Complementary exponents by themselves do not suffice even at a single axis. In \(\mathbb R^4=\mathbb R^3\times\mathbb R\), take
\[
 K=\{(x,z): |x|^3+|z|^{3/2}\le1\}.
\]
At \(e=(0,1)\), \(a=1\), \(\gamma=3/2\), \(\beta=3\). For \(|x|=1\), \(P(x+se)=1+\frac13 |s|^{3/2}+o(|s|^{3/2})\), from the gauge equation \(\lambda^{-3}+|s|^{3/2}\lambda^{-3/2}=1\). At the pole \(Q(y)=\frac23|y|^3\), so \(Q^*(w)=\sqrt2/3\) for unit \(w\). The right side of (4) is \(2/5\): \(V(0)\) is the volume of the three-ball, \(|S^2|/V(0)=3\), and the mean of \(|x\cdot w|^{3/2}\) on \(S^2\) is \(2/5\). The coefficients differ.

## A nonsmooth application and prior scope

If \(q\) is the gauge of a smooth positively curved origin-symmetric horizontal body, then \(K_p=\{q(x)^p+|z|^p\le1\}\) with \(1<p<2\) has \(\gamma=\beta=p\) at the vertical axis. Its gauge \((q(x)^p+|z|^p)^{1/p}\) is \(C^1\) off the origin but the spherical radial function is not \(C^{1,1}\) along the equator. The proposition excludes (1). A nonball horizontal body gives a genuinely nonrotational example: for a \(C^2\) gauge away from zero the only non-\(C^2\) parts of the radial sphere are the equator and the two isolated poles. An axial rotation group preserving the body would fix the isolated poles, so its axis would be vertical and the horizontal body would have to be a Euclidean ball.

This application is not a general new exclusion of \(\ell_p\) sums. For ordinary coordinate \(\ell_p^n\) balls, the support-times-section ratio of a two-coordinate diagonal direction and a coordinate direction is already computed by an elementary hyperplane rescaling and the dual norm, giving \(2^{1-2/p}\); see [Meyer–Pajor](https://doi.org/10.1016/0022-1236(88)90068-7) for the classical section context. For arbitrary horizontal norm and \(n\ge5\), the polar of this \(\ell_p\) sum is an \(\ell_{p'}\) sum with \(p'>2\) and horizontal dimension at least four, already excluded as an intersection body by [Koldobsky's second-derivative test](https://doi.org/10.1006/aima.1998.1719). In \(n=4\), the old rotational integral also excludes these particular sums, after rotation-averaging the radial function of the polar (see the [averaging companion](EQUATORIAL-AVERAGING.md)). No priority is claimed for the family itself.

[Alfonseca–Kim, arXiv:1304.3359v1, Eqs. (4)–(5), §5 Eq. (29)](https://arxiv.org/pdf/1304.3359v1) already quantify transfer of rotational equator data to the axis of an intersection body, and give related equatorial estimates for that operator. The statement above combines the general tilted section with actual support at an isolated pole of the polar fixed-point equation. [Milman–Shabelman–Yehudayoff](https://arxiv.org/pdf/2408.08171v4) distinguish their unpolarized \(I^2\) results from BP5. [Alfonseca–Nazarov–Ryabogin–Yaskin](https://doi.org/10.1016/j.aim.2021.107920) already classify all sufficiently near-ellipsoid BP5 solutions. The propositions here do not establish regularity of arbitrary solutions, do not classify singularities with nonuniform contact, and do not prove the unrestricted BP5 conjecture.

Developed with AI assistance, independently checked by a separate AI reviewer; not peer reviewed. See the [audit](AUDIT.md).

**Averaged second differences.** A separate [equatorial transfer note](INTEGRAL-CURVATURE.md) gives a two-way second-difference constraint without uniform contact orders. It also shows why the averaged condition alone cannot yield pointwise second-derivative bounds.

**A singularity-location obstruction.** The [isolated radial cusp note](CUSP-PROPAGATION.md) rules out a specified isotropic fractional germ at two antipodal points in even ambient dimensions, by comparing the singularity set of the Funk transform with the regular support Gauss map. It makes no claim about arbitrary isolated singularities.

**A microlocal extension in every dimension three and above.** The [projective wavefront obstruction](PROJECTIVE-WAVEFRONT.md) excludes a single antipodal nonsmooth pair without an isotropy hypothesis when the rest is smooth and positively curved. For several exceptional points it only gives necessary orthogonal relations. The explicit even-dimensional cusp proof remains useful for its leading coefficient.
