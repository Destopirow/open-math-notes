# The fifth Busemann–Petty problem for C² strictly convex bodies of revolution in four dimensions

**Theorem.** Let \(K\subset\mathbb R^4\) be an origin-symmetric strictly convex body of revolution with \(C^2\) boundary. If \(h_K(u)\operatorname{vol}_3(K\cap u^\perp)\) is constant for all unit \(u\), then \(K\) is a centered ellipsoid. There is no proximity-to-a-ball, analyticity, or everywhere-positive-curvature assumption.

This is the indicated rotational subcase of [Busemann–Petty, *Problems on convex bodies* (1956), Problem 5](https://doi.org/10.7146/math.scand.a-10457), not the central-section comparison problem (Problem 1). The equivalent polar notation is \(IK=C K^\circ\), or \((IK)^\circ=C^{-1}K\), because the radial function of \(IK\) is the central section volume and that of \(K^\circ\) is \(1/h_K\). A cone with that central section as base and apex in its parallel support hyperplane has one quarter of the displayed product as its volume. Thus invertible linear maps preserve the constant-product condition, multiplying the constant by the absolute determinant. In particular we may independently rescale the axial and transverse intercepts to 1 without losing rotational symmetry.

## Two forms of the exact equation

Write \((v,z)\in\mathbb R^3\times\mathbb R\) and \(K=\{(v,z): |z|\le1,\ \lVert v\rVert\le r(z)\}\), with \(r(0)=1\) and \(r(1)=0\), and use \(s(y)\) for the upper axial graph at horizontal radius \(y\in[0,1]\). The two positive meridian graphs are inverses, and both are strictly concave: equality in concavity would yield a line segment in the boundary. They are \(C^2\) on their interior domains and extend evenly as \(C^2\) graphs at \(z=0\) or \(y=0\), respectively. Indeed the boundary normal in a positive meridian lies in its plane, and each component is nonnegative by reflection; neither can be zero away from the equator and pole, as that would put the point in an extremal coordinate support plane. At the equator and pole, reflection and rotation force the horizontal and vertical normals, respectively. Their derivatives at the origins are zero. Smoothness of the axial graph at the pole gives \(s(y)=1+o(y)\) as \(y\downarrow0\), even before proving a curvature value.

For \(t>0\), set
\[
M(t)=\max_{0\le x\le1}\{r(x)+tx\},\qquad z(t)=\mathop{\rm argmax}_{0\le x\le1}\{r(x)+tx\},
\qquad r(a(t))=t\,a(t).
\]
The support maximizer is unique by strict concavity and depends continuously on \(t\), and \(M'=z\) by bracketing the difference quotients between the two maximizing coordinates. It is interior: \(r(x)=1+o(x)\) near zero excludes the equator for \(t>0\), and \(s(y)=1+o(y)\) near zero excludes the pole by testing \(y+t s(y)>t\) for small positive \(y\). Thus \(r'(z)=-t\). No inverse function theorem or nonzero interior second derivative is needed. The cutoff \(a(t)\) is unique by monotonicity of \(r(x)-tx\) and continuous.

A section normal to \((1,0,0,t)\) is parametrized by \(v_1=-tx\) at axial coordinate \(x\), with a disk in the other two transverse directions of area \(\pi[r(x)^2-t^2x^2]_+\). The graph Jacobian is \(\sqrt{1+t^2}\), and the unit-normal support is \(M/\sqrt{1+t^2}\). The axial section is the equatorial three-ball of radius 1 with support 1, so the normalized constant is \(4\pi/3\). Consequently
\[
M(t)J(t)=2/3,\quad
J(t)=\int_0^{a(t)}(r(x)^2-t^2x^2)\,dx,\quad
J'(t)=-2t\,a(t)^3/3,\quad z=t\,a(t)^3M(t)^2. \tag{1}
\]
The derivative follows by differentiating the positive part over \([0,1]\), ignoring the one zero cutoff. The last identity follows by the first three. Limits at \(t=0\) or \(+\infty\) represent the equator and pole. Rotational and axial-reflection symmetry give all directions from this slope range.

For the complementary normal, use an independent slope \(\tau>0\), and define
\[
H(\tau)=\tau M(1/\tau)=\max_{0\le v\le1}\{s(v)+\tau v\},\quad
G(\tau)=J(1/\tau)/\tau,\quad u=\tau\,r(u).
\]
The support expression follows because both maxima take the support functional of the same meridian with the vertical coefficient now 1. Thus \(H G=2/3\), \(H'=y\) at the optimizer \(y\) with \(-s'(y)=\tau\), and
\[
G(\tau)=\frac{1}{\tau}\int_0^u\big(r(x)^2-(x/\tau)^2\big)\,dx,\qquad
G'=-\frac{G}{\tau}+\frac{2u^3}{3\tau^4}. \tag{2}
\]
For the derivative, use the positive part on the fixed interval \([0,1]\) before differentiating. This form is used for all \(\tau\), including \(\tau>1\), without evaluating \(r\) outside its domain. Subscript 0 denotes the unit-ball quantities. In particular \(r_0(x)=s_0(x)=\sqrt{1-x^2}\), \(z_0=t/\sqrt{1+t^2}=ta_0\), \(u_0=H_0'=\tau/\sqrt{1+\tau^2}\), and \(G_0=2/(3\sqrt{1+\tau^2})\).

## The two endpoint curvatures are consequences

As \(t\downarrow0\), \(a\to1\), \(z\to0\), and \(M\to1\). Hence \(z/t\to1\) by (1). From \(r'(z)=-t\) and the existing second derivative at the equator we get \(r''(0)=-1\).

For \(\tau\downarrow0\) only, substitute \(x=\tau w\) in (2). The bound \(r\le1\) means that \(w\le1\) suffices for the positive part, and all those arguments lie in the domain of \(r\). Now \(r(\tau w)^2=1-\tau^2w^2+o(\tau^2)\) uniformly on \([0,1]\). By the 1-Lipschitz positive part, \(G=2/(3\sqrt{1+\tau^2})+o(\tau^2)=2/3-\tau^2/3+o(\tau^2)\), and \(H=1+\tau^2/2+o(\tau^2)\). By concavity \(s''(0)\le0\). If it were zero, testing \(v=L\tau\) for any fixed \(L>0\) in the maximizing formula would give \(\liminf(H-1)/\tau^2\ge L\), impossible. With \(s''(0)=-\kappa<0\), the optimizer satisfies \(y/\tau\to1/\kappa\); substituting the second-order expansion of \(s\) into the support gives \(H=1+\tau^2/(2\kappa)+o(\tau^2)\). Therefore \(s''(0)=-1\). No higher-order or flatness information has been used.

## Prefix comparison and absorption

Put \(E=r-r_0\) and \(S(x)=\max_{0\le v\le x}|E(v)|\). For any small \(t>0\), set \(y=t a(t)\), so \(a(t)=s(y)\), and choose \(\tau=-s'(y)\). Thus \(y\) is exactly the optimizer of \(H\) at this slope; do not identify \(t\) and \(\tau\) away from the ball. Use one prefix endpoint \(A=\max(u,u_0,y,z,z_0)\), and write \(D=S(A)\). At origin \(y,z,z_0,u,u_0\asymp t\) and \(\tau\asymp t\), by the two curvatures, \(a\to1\), and \(u/\tau=r(u)\to1\). We first work there. The bounds below also hold in a compact neighborhood of a positive coincidence point, verified in the final paragraph.

First compare \(u-\tau r_0(u)=\tau E(u)\) with the zero \(u_0\) of the increasing map \(x-\tau r_0(x)\), whose derivative is at least 1. Then \(|u-u_0|\le \tau D\). Positivity in (2) restricts the comparison of \(G\) and \(G_0\) to \(x\le\max(u,u_0)\le\tau\). The 1-Lipschitz positive part and \(|r^2-r_0^2|\le2D\) give \(|G-G_0|\le2D\). The ratios \(u/\tau,u_0/\tau\) lie in \([0,1]\); (2) therefore gives \(|G'-G_0'|\le C D/\tau\). Since \(G,G_0\) stay bounded away from zero in the regimes in question, \(H=(2/3)/G\) yields \(|H-H_0|\le CD\) and \(|y-u_0|=|H'-H_0'|\le CD/\tau\). Constants \(C\) may change between bounds.

By \(s(y)=H-\tau y\) and \(s_0'(u_0)=-\tau\), Taylor's estimate gives \(|s(y)-s_0(y)|\le CD+C|y-u_0|^2\). The ball's second derivative is bounded locally here. At origin both \(y\) and \(u_0\) are \(O(\tau)\), so combining this with \(|y-u_0|\le CD/\tau\) gives \(|y-u_0|^2\le CD\); at a positive finite comparison point use \(\tau\) bounded away from zero and \(|y-u_0|\le1\). Therefore \(|s(y)-s_0(y)|\le CD\).

Comparing the equations for \(a,a_0\) through the increasing map \(x\mapsto x-s_0(tx)\) gives \(|a-a_0|\le CD\) (its derivative is at least 1 where \(tx<1\), and the entire segment between \(a,a_0\) is in this domain). Hence \(|y-z_0|\le CtD\). Evaluating the two support objectives at their respective optimizers gives \(|M-M_0|\le D\), since both maximizing coordinates lie in \([0,A]\). From (1) obtain \(|z-z_0|\le CtD\). Combining the bounds and using \(\tau\asymp t\), with \(t,\tau\) locally bounded, yields
\[
0\le A-z\le C D/t,\qquad |E'(z)|=|r_0'(z_0)-r_0'(z)|\le CtD. \tag{3}
\]
Only the smoothness of the comparison circle is used in the last inequality, rather than a curvature bound on the unknown profile away from the endpoints.

Let \(L=\sup_{z\le v\le A}|E'(v)|\). Then \(D=S(A)\le S(z)+L(A-z)\). At the origin, \(E'(v)=o(v)\) follows from the equatorial curvature, and \(A=O(t)\) gives \(L/t=o(1)\). Absorbing the \(CL/t\) multiple of \(D\) gives \(S(A)\le2S(z)\). This is an absorption of the adaptive larger prefix, not an assumption that all arguments are already known. Equations (3) give \(|E'(z)|\le C t S(z)\). The coordinate \(z\) ranges over a full initial interval since \(t=-r'(z)\) is continuous and strictly increasing (strict concavity and differentiability). Thus
\[
S(x)\le \int_0^x C(-r'(v))S(v)\,dv
\]
on an initial interval; the coefficient is bounded there. The integral Gronwall inequality gives \(r=r_0\) on that interval.

## Continuation at any finite interior endpoint

Suppose \(x_*\in(0,1)\) is the right endpoint of maximal agreement \(r=r_0\) on \([0,x_*]\). Set \(t_*=\tau_*=x_*/\sqrt{1-x_*^2}\), which need not be \(\le1\). For \(0<\tau<\tau_*\) the ball cutoff \(u_0(\tau)<x_*\) is within the known prefix and hence is the actual cutoff. The whole integral in (2) is then known, so \(G=G_0\), \(H=H_0\), and \(H'=u_0=H_0'\). The support formula gives \(s(y)=s_0(y)\) for \(0<y<x_*\). By \(C^1\) agreement on the left, \(s(x_*)=s_0(x_*)\) and \(-s'(x_*)=\tau_*\). This step is essential: the corresponding axial cutoff \(a_*=s(x_*)=\sqrt{1-x_*^2}\) can lie outside the known prefix of \(r\).

At \(t=t_*\), \(z=z_0=x_*\) by \(r'(x_*)=r_0'(x_*)\); \(a=a_*\) since \(r(s(x_*))=x_*=t_*s(x_*)\), and hence \(y=x_*\). At its complementary slope \(\tau_*\) the actual and comparison cutoffs are \(u=u_0=x_*\). All five prefix arguments are therefore in a compact subinterval of \((0,1)\) near \(x_*\) when \(t\) is close to \(t_*\). All bounds leading to (3) have finite uniform constants on that neighborhood, and use only \(0\le x\le\max(u,u_0)<1\) even if \(\tau_*>1\). Here \(t\) stays bounded away from zero and \(E'(x_*)=0\), so again \(L/t=o(1)\), and for \(t\) just above \(t_*\) the same absorption yields \(|E'(z)|\le Ct S(z)\). The coordinate \(z\) ranges over a right interval adjacent to \(x_*\), and \(S=0\) through \(x_*\); integrating from \(x_*\) and applying Gronwall contradicts maximality. Thus \(r=r_0\) on \([0,1]\) by continuity. Undoing the linear normalization gives the stated ellipsoid.

## Attribution and limits

[Alfonseca–Nazarov–Ryabogin–Yaskin, Adv. Math. 390 (2021), 107920](https://doi.org/10.1016/j.aim.2021.107920) establish the fifth problem in every dimension \(n\ge3\) for bodies sufficiently close to the ball in Banach–Mazur distance, without a rotational assumption. That theorem and this one have different domains. [Alfonseca–Kim, *On the local convexity of intersection bodies of revolution*, Eq. (5) and Theorems 1–2](https://arxiv.org/pdf/1304.3359v1), already give the rotational section transform (the four-dimensional case is equivalent to the disk integral in (1), up to constants), uniform equatorial quadratic order of \(IK\), and high-dimensional behavior of \(I^2K\), not the present polar-fixed-point classification. [Milman–Shabelman–Yehudayoff, Invent. Math. (2025), §9.2](https://doi.org/10.1007/s00222-025-01342-z) distinguish Problem 5 from their classification of \(I^2K\); the latter does not substitute for the equation used here. The present conclusion is global within the specified four-dimensional rotational \(C^2\) strictly convex class. No conclusion for nonsmooth bodies, nonrotational bodies, or another dimension is claimed. The elementary section transform, support duality, affine covariance, and Gronwall inequality are known ingredients.

[Independent audit](AUDIT.md). AI research agents developed and independently checked this proof. It has not been peer reviewed by humans.

**Regularity follow-up.** The [polar-regularity theorem](../busemann-petty-fifth-polar-regularity/) shows that a BP5 solution with a \(C^{1,1}\) radial function is smooth and positively curved in every ambient dimension \(n\ge4\). In particular, the four-dimensional rotational classification above extends to \(C^{1,1}\) radial profiles. The general nonrotational classification remains open.
