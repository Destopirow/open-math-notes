# An averaged second-difference constraint for the fifth Busemann–Petty equation

Let \(K\subset \mathbb R^n\), \(n\ge3\), be an origin-symmetric convex body with gauge \(P\) and (positively homogeneous) support function \(h\). Assume the exact equation of [Busemann–Petty, Problem 5](https://doi.org/10.7146/math.scand.a-10457),
\[
 h(u)\operatorname{vol}_{n-1}(K\cap u^\perp)=C,\qquad |u|=1 .
 \tag{1}
\]
This is also [Alfonseca–Nazarov–Ryabogin–Yaskin, Eq. (1)](https://arxiv.org/pdf/2101.08384v1). Fix a unit \(e\), let \(S_e=S^{n-1}\cap e^\perp\) with ordinary surface area measure \(d\sigma\), and set \(H(y)=h(e+y)\) for \(y\in e^\perp\), \(H_0=h(e)>0\). Write
\(\Delta^2 f(x;v)=f(x+v)+f(x-v)-2f(x)\).

## Second differences transfer in both directions

For horizontal unit \(w\), \(a_x=x\cdot w\), let
\[
 I_e(w,t)=\int_{S_e}P(x)^{-n}\Delta^2P(x;t a_x e)\,d\sigma(x).
\]
The nonnegative quantities on both sides satisfy
\[
 I_e(w,t)=\frac{C}{H_0^2}\Delta^2H(0;tw)+O(t^2).
 \tag{2}
\]
No differentiability or quadratic upper remainder is assumed for this identity. The error is uniform for \(w\) and sufficiently small \(|t|\); with fixed inner and outer ball radii for \(K\), it is also uniform over \(e\).

In particular \(H\) has a quadratic upper remainder at \(0\) over some linear functional \(L\) if and only if the unweighted equatorial shear integrals
\[
 \int_{S_e}\Delta^2P(x;t(x\cdot w)e)\,d\sigma(x)
 \tag{3}
\]
are \(O(t^2)\), uniformly for unit \(w\). Equivalently the full vertical-step integral \(\int_{S_e}\Delta^2P(x;te)\,d\sigma(x)\) is \(O(t^2)\). In these cases,
\[
 \int_{S_e}\liminf_{s\to0}
       \frac{\Delta^2P(x;se)}{s^2}\,d\sigma(x)<\infty .
 \tag{4}
\]
Thus a set of positive surface measure with infinite lower second quotient is excluded at such an \(e\). This is not a pointwise curvature bound.

**Proof.** The graph \(x\mapsto x-t(x\cdot w)e\) of the tilted central hyperplane has area factor \(\sqrt{1+t^2}\), which cancels the reciprocal factor in the support for the unit normal \((e+tw)/\sqrt{1+t^2}\). The [earlier tilted-section formula](https://github.com/Destopirow/open-math-notes/tree/838a2dd/busemann-petty-fifth-contact-orders) therefore gives
\[
 \frac C{H(tw)}=\int_{S_e}F(P(x-t a_xe))\,d\sigma(x),
 \qquad F(u)=u^{-(n-1)}/(n-1).
\]
Let \(u_\pm=P(x\pm ta_xe)-P(x)\) and \(v_\pm=H(\pm tw)-H_0\). Both gauges and supports are Lipschitz, so these quantities are \(O(|t|)\); all Taylor expansions are on compact positive intervals. Addition at slopes \(+t,-t\) minus twice the value at zero yields, with a more explicit error than (2),
\[
 \begin{aligned}
 I_e(w,t)={}&\frac C{H_0^2}\Delta^2H(0;tw)
       +\frac n2\int_{S_e}P(x)^{-n-1}(u_+^2+u_-^2)\,d\sigma(x)\\
       &-\frac C{H_0^3}(v_+^2+v_-^2)+O(|t|^3).
 \end{aligned}
 \tag{5}
\]
In particular the squares of possible first-order terms were not dropped. Estimates on inner and outer balls give all stated uniformities.

The weighted and unweighted bounds are equivalent by nonnegativity of the gauge second differences and the positive lower and upper bounds on \(P(x)^{-n}\). For any supporting linear functional \(L\) of the finite convex function \(H\) at \(0\), the remainders at \(y,-y\) are nonnegative and add to \(\Delta^2H(0;y)\). Therefore the quadratic upper remainder is equivalent to \(\Delta^2H(0;y)=O(|y|^2)\). For example, a unique support contact with local upper graph bearing a lower quadratic height drop has this upper remainder, by localizing the support maximum and bounding its Legendre supremum. The linear functional need not be zero.

For fixed \(x\), the convex even function \(r\mapsto\Delta^2P(x;re)\) is nondecreasing for \(r\ge0\). Among the \(d=n-1\) orthonormal horizontal vectors \(w_j\), at least one has \(|x\cdot w_j|\ge d^{-1/2}\). The full vertical-step integral at \(r\) is thus bounded by the sum of (3) with \(w=w_j\) and \(t=\sqrt d\,r\). The converse follows from \(|x\cdot w|\le1\). Finally Fatou for the nonnegative full vertical differences gives (4); equivalently apply it to the shears with factors \(|x\cdot w_j|^2\), and sum the basis. \(\square\)

**Measure interpretation.** The function \(\bar F_e(s)=\int_{S_e}P(x+se)\,d\sigma(x)\) is convex and Lipschitz. Its one-dimensional distributional second derivative \(\mu_e=\bar F_e''\) is a nonnegative measure. The elementary tent-kernel identity gives
\[
 \Delta^2\bar F_e(0;r)=\int (r-|s|)_+\,d\mu_e(s).
\]
Consequently the full vertical-step condition is equivalent to \(\mu_e([-r,r])=O(r)\) as \(r\downarrow0\): use the tent at \(2r\) for one direction and the tent at \(r\) for the other. This is a centered bound for an averaged one-dimensional measure, not an assertion of absolute continuity or an \(L^\infty\) density on any neighborhood. Convex distributional Hessian measures are classical; see [Oberlin](https://www.math.fsu.edu/~aluffi/archive/paper229.pdf). This is not the nonlinear Hessian/Steiner measure of [Colesanti–Hug](https://doi.org/10.1112/S0024610704005915).

## Why the averaged bound does not force \(C^{1,1}\)

Fix \(1<\gamma<2\), write \(X=(y,z)\in\mathbb R^{n-1}\times\mathbb R\), and let \(\mathcal A\) be the last coordinate axis. Choose a nonnegative, even, degree-zero smooth cutoff \(\chi\) away from \(X=0\), supported in two narrow cones about \(\mathcal A\), and equal to \(1\) in smaller such cones. Define the positively homogeneous perturbation
\[
 Q(y,z)=\chi(y,z)\frac{|y|^\gamma}{|z|^{\gamma-1}},\qquad P_\varepsilon(X)=|X|+\varepsilon Q(X)
\]
on the support of \(\chi\), with \(Q=0\) elsewhere. For sufficiently small \(\varepsilon>0\), \(P_\varepsilon\) is a convex gauge. In the inner cones the perturbation is the convex perspective of \(|y|^\gamma\) on each sign half-space. Away from those cones \(Q\) is smooth with bounded unit-sphere Hessian, and its degree-one homogeneity gives zero radial row and column. The Euclidean norm's tangential Hessian therefore dominates for small \(\varepsilon\). Away from the origin the function is locally convex also across the axes, by the inner-cone argument. A line avoiding zero is convex by local convexity; a line through zero is convex by symmetry and homogeneity. The gauge is \(C^1\) off the origin. At an axial unit point, the transverse second difference in a unit horizontal direction is \(2\varepsilon|t|^\gamma+O(t^2)\), so \(C^{1,1}\) fails.

On a fixed annulus, off \(\mathcal A\), the Hessian is bounded in norm by \(C_2(1+\operatorname{dist}(X,\mathcal A)^{\gamma-2})\). This follows by differentiating the perspective in the inner cones (its most singular term is \(D_y^2|y|^\gamma\)), and smoothness elsewhere. For arbitrary unit \(e\), horizontal unit \(w\), \(|r|\) small, and \(x\in S_e\), set \(L_r x=x+r(x\cdot w)e\). The map \(x\mapsto L_r x/|L_r x|\) is uniformly bi-Lipschitz onto the unit sphere in its image hyperplane. Indeed it has the explicit inverse obtained by projecting onto \(e^\perp\) then normalizing, with both normalizing denominators bounded away from zero. A point within distance \(\delta\) of \(\mathcal A\) normalizes into two spherical caps of radius \(O(\delta)\); their preimages, if nonempty, have diameter \(O(\delta)\) in \(S_e\), and hence surface measure \(O(\delta^{n-2})\). The constants are uniform. The dyadic shell bound is summable since \(n-2>2-\gamma\). Thus the transverse Hessian bound is integrable uniformly over these sheared spheres.

For almost every \(x\in S_e\), the full line \(x+\mathbb R e\) misses \(\mathcal A\). If \(e\) is parallel to \(\mathcal A\), it misses for every \(x\in S_e\); otherwise potential intersections require \(x\) to be one of the at most two unit projections of the axial direction to \(e^\perp\). Apply the ordinary second-difference integral along each nonexceptional line, with kernel \(1-|v|\) for \(v\in[-1,1]\) after scaling by \(t(x\cdot w)\). Integrating the Hessian bound proves that (3) is \(O(t^2)\) for this gauge, uniformly over **all** \(e,w\), despite the failure of \(C^{1,1}\).

In fact this example is **not** a BP5 solution. At the cone-axis normal and all sufficiently small tilts of it, no nonzero vector of the tilted central hyperplane lies in a cutoff cone, so the sections are exactly Euclidean unit sections. The support at the axis is \(1\), because the axial unit point belongs to the body and the body is contained in the unit ball. At every sufficiently small nonzero unit-normal tilt in the inner cone the unit normal itself has gauge strictly above \(1\), so it is not in the body. The unique Euclidean-ball support maximizer in this normal is the unit normal itself; compactness therefore makes support strictly smaller than \(1\). The product varies.

## Scope

[Alfonseca–Kim, arXiv:1304.3359v1, Eqs. (4)–(5), (29)](https://arxiv.org/pdf/1304.3359v1) give related rotational local estimates and slope transformations for the ordinary intersection-body operator. [Milman–Shabelman–Yehudayoff, App. A](https://arxiv.org/pdf/2408.08171v4) prove regularity for a different, unpolarized iterated equation; and [Alfonseca–Nazarov–Ryabogin–Yaskin](https://doi.org/10.1016/j.aim.2021.107920) already classify sufficiently near-ellipsoid BP5 solutions. The transfer here is about the nonrotational exact equation and one equator's averaged transverse gauge values. It gives neither a pointwise estimate nor an automatic entry to the separately established \(C^{1,1}\) regularity theorem.

Developed with AI assistance and independently checked by a separate AI reviewer; not peer reviewed. See the [audit](AUDIT-INTEGRAL-CURVATURE.md).
