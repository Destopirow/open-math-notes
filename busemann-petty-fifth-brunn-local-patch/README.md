# From positive-curvature patches on central sections to global BP5 regularity

AI-assisted derivation, independently checked by a separate AI researcher; not human peer reviewed.

A body here is a compact convex set with nonempty interior. Call a boundary point **good** if its boundary is \(C^2\) in a neighborhood of the point and all principal curvatures there at the point are positive. This is an open condition on the boundary; it does not presume even \(C^1\) regularity elsewhere.

**Theorem.** Let \(K=-K\subset\mathbb R^n\), \(n\ge3\). If every central hyperplane meets \(\partial K\) in at least one good point, then the gauge \(g\) of the intersection body \(IK\) satisfies
\[
 g-\epsilon|\cdot|\text{ is convex on }\mathbb R^n
\]
for some \(\epsilon>0\) depending on \(K\). If \(K\) satisfies the fifth Busemann–Petty equation \(IK=C K^\circ\), \(C>0\), this hypothesis implies \(C^{1,1}\) boundary for \(n\ge3\). When \(n\ge4\), the previously established \(C^{1,1}\) polar regularity theorem then gives \(C^\infty\) boundary with all principal curvatures positive.

Thus in \(n\ge4\), a BP5 solution failing this smooth positive-curvature conclusion must have an entire projective hyperplane \(\mathbb {RP}^{n-2}\subset\mathbb {RP}^{n-1}\) of radial directions whose boundary points are not good. In particular, finitely many possible bad projective directions, or any bad set of Hausdorff dimension \(<n-2\), can be removed in this sense. In dimension 3 we assert only the \(C^{1,1}\) conclusion. This is not an ellipsoid classification or a solution of general BP5.

## 1. Smooth approximation respecting the local hypotheses

Let \(p\) be the gauge of \(K\). Average \(p\) over rotations against nonnegative smooth approximate identities supported in neighborhoods shrinking to the identity, then add \(\delta_j|\cdot|\), \(\delta_j\downarrow0\). The resulting \(p_j\) are even, convex, positive, homogeneous of degree one, and smooth off 0. Their Hessian on tangents to the unit sphere is bounded below by \(\delta_j I\). The level sets \(K_j=\{p_j\le1\}\) consequently have smooth positively curved boundaries. The functions \(p_j\) converge uniformly on the sphere, so \(K_j\to K\) in Hausdorff distance and some fixed \(rB\subset K_j\subset RB\), \(r>0\), hold for large \(j\).

Near a good point, the supporting normal \(N\) has positive scalar product with its radial direction (there is an inner ball). Thus radial projection is transverse and \(p\) is \(C^2\) in the corresponding open cone off the origin. On each compact subpatch of that cone, \(p_j\to p\) in \(C^2\), including the local boundary graphs given by the implicit function theorem. The spherical polar-coordinate section integral shows that \(F_j(u)=\operatorname{vol}_{n-1}(K_j\cap u^\perp)\) converges uniformly for unit \(u\) to the corresponding \(F(u)>0\). In particular the gauges \(g_j\) of \(IK_j\) converge uniformly to \(g\) on the sphere.

## 2. A positive loss at a lifted midpoint

Fix a unit orthogonal frame \((u,v)\), put \(H=u^\perp\), and write \(S_j(t)=\{x\in H:x+tu\in K_j\}\). We first use the positive patch at the limiting body \(K\).

There is a good point \(y\in\partial K\cap H\) with \(v\cdot y>0\). Good points form an open part of the section boundary by transversality: the projection of \(N(y)\) to \(H\) is nonzero since \(N(y)\cdot y>0\). No such open part of a smooth section can be contained in the hyperplane \(v\cdot x=0\) in \(H\), for its section supporting normal would be \(\pm v\) while the support height must be positive. Then use symmetry to take the positive sign.

Let \(w\in H\) be the unit section normal at \(y\). In local coordinates \(y+tu+z+s w\) with \(z\in H\cap w^\perp\), the body lies below a \(C^2\) graph \(s=\phi(t,z)\) with negative definite full Hessian. The supporting plane with normal \(w\) touches the limiting central section only at \(y\): another point would give a segment in that supporting plane starting at \(y\), impossible in the strictly curved patch. For all nearby unit normals \(w'\in H\), all sufficiently small \(|t|\), and large \(j\), a supporting point of \(S_j(t)\) at \(w'\) lies in the interior of this chart. Indeed a sequence of maxima escaping a smaller chart, as parameters approach the reference data, would have a subsequential limit on the original supporting plane, using Hausdorff convergence and a feasible comparison point on the converging local graph. This contradicts uniqueness at \(y\). Strict concavity in \(z\) then makes the maximizer unique. The same argument works for all nearby frames by transporting coordinates by rotations near the identity and taking the graph charts of the moved section.

Write \(w'=q+\beta w\), \(\beta>0\) uniformly for these normals. The support value for \(S_j(t)\), ignoring the fixed term \(w'\cdot y\), is the maximum of \(q\cdot z+\beta\phi_j(t,z)\). Writing this maximum as \(h_j(t,w')\) plus or minus its fixed term does not change its \(t\) derivatives. Its critical point in \(z\) is smooth in \(t\) for \(K_j\), and the Schur complement gives
\[
 \partial_t^2 h_{S_j(t)}(w')
  =\beta(\phi_{j,tt}-\phi_{j,tz}\phi_{j,zz}^{-1}\phi_{j,zt})\le -\kappa<0 .
\]
For example, evaluate the full Hessian on the vector with first coordinate 1 and \(z\)-part \(-\phi_{j,zz}^{-1}\phi_{j,zt}\). The negative-definite bound is uniform on a smaller common chart by local \(C^2\) convergence. Together with convexity this yields, for \(A_t=(S_j(t)+S_j(-t))/2\),
\[
 A_t\subset S_j(0),\qquad h_{A_t}(w')\le h_{S_j(0)}(w')-\kappa t^2/2 .
\]

Here is a direct positive-volume loss. Choose a fixed small \(z\)-ball \(U\) in the chart, so the points \(Y_j(z)=y+z+\phi_j(0,z)w\) have section normals \(w'_j(z)\) among those just controlled and \(v\cdot Y_j(z)\) bounded below by a positive constant. The vertical collar
\[
 {\cal D}_{j,t}=\{Y_j(z)-d w:z\in U,\quad \kappa t^2/8\le d\le\kappa t^2/4\}
\]
lies inside the section by the graph description. Its scalar product with \(w'_j(z)\) has lost at most \(d\), so it is outside \(A_t\). Fubini gives its volume \(|U|\kappa t^2/8\), and \(v\cdot x\ge a>0\) on this collar for small \(t\). No global normal injectivity or tubular radius is used. The ball \(U\), the bound on \(\beta\), and the constants \(\kappa,a\) persist on an open neighborhood of the reference frame. A finite cover of the compact orthonormal two-frame space gives a common lower bound \(b_0>0\) for \(a^2|U|\kappa/8\), valid for all frames and large \(j\).

Use the clipped half-moment
\[
 M_+(t)=\int_{S_j(t)}(v\cdot x+\lambda t)_+^2\,dx.
\]
We choose \(\lambda\) for each fixed approximant and frame. The moving slices are smooth for small \(t\) and the clipped square is \(C^1\). Differentiating at zero, only the explicit \(t\) term depends on \(\lambda\), with coefficient \(2\int_{S_j(0)}(v\cdot x)_+\,dx>0\). Hence choose \(\lambda\) so \(M_+'(0)=0\). In particular \(M_+(\pm t)=M_+(0)+o(t)\) and \(M_+(0)>0\). The symmetric full moment satisfies
\[
 M(t)=\int_{S_j(t)}(v\cdot x+\lambda t)^2\,dx=M_+(t)+M_+(-t)
\]
by central symmetry. It is smooth: for nearby \(t\) the slice has a smooth radial description about \(tu\), after translating to \(H\), and the integrand is polynomial.

For the moment inequality, lift \(S_j(t)\) to the convex set
\[
 L(t)=\{(x,z):x\in S_j(t),\ z\in\mathbb R^2,\ |z|\le v\cdot x+\lambda t\}.
\]
Its volume in dimension \(n+1\) is \(\pi M_+(t)\). Its Minkowski midpoint with \(L(-t)\) lies in \(L(0)\) by the triangle inequality; its \(x\)-projection is contained in \(A_t\), thus misses the whole disk fibers above \(\mathcal D_{j,t}\). These have total volume at least \(\pi b_0t^2\), independently of \(\lambda\). Brunn–Minkowski, cancelling \(\pi\), implies
\[
 \left(\frac{M_+(t)^{1/(n+1)}+M_+(-t)^{1/(n+1)}}2\right)^{n+1}
 \le M_+(0)-b_0t^2 .
\]
The left side differs from the arithmetic mean by \(o(t^2)\): both positive inputs equal \(M_+(0)+o(t)\), and the smooth two-input expression agrees to first order with the arithmetic mean on the diagonal. Therefore \(M''(0)\le-4b_0\). The limiting derivative is taken separately for each frame and \(j\); neither \(\lambda\) nor the error term has to be uniform.

## 3. Curvature of the gauge and passage to the limit

Extend the section function for smooth \(K_j\) homogeneously by \(F_j(\xi)=|\xi|^{-1}\operatorname{vol}_{n-1}(K_j\cap \xi^\perp)\). Then \(g_j=1/F_j\). In the frame above,
\[
 D^2F_j(u)[v+\lambda u,v+\lambda u]=M''(0).
\]
For a justification without testing a distribution against a discontinuous function, put \(a\) in the normal \(u+a(v+\lambda u)\), and mollify the delta in its level variable with a smooth approximate identity. The section volume divided by the norm of the normal is smooth in both \(a\) and the small level: the section stays transverse, and polar coordinates from a nearby interior point provide a smooth bounded radius on a fixed parameter sphere. Consequently the delta approximation converges in \(C^2\) in \(a\). On the mollified integral the second \(a\) derivative at 0 is \(\int M(t)\eta_\delta''(t)\,dt\), which tends to \(M''(0)\) after two integrations by parts. This gives precisely the classical distributional identity used in Berck's proof.

Homogeneity of degree \(-1\) gives \(D^2F_j(u)[u,v]=-2DF_j(u)[v]\) and \(D^2F_j(u)[u,u]=2F_j(u)\). Put \(F_j=F_j(u)\) in the following equation:
\[
 D^2g_j(u)[v,v]
 =-\frac{M''(0)}{F_j^2}+\frac{2(DF_j(u)[v]-\lambda F_j)^2}{F_j^3}.
\]
The negative moment derivative and uniform upper bound \(F_j(u)\le\kappa_{n-1}R^{n-1}\) give a uniform positive lower bound on this tangential Hessian. The radial Hessian row vanishes. Taking \(\epsilon>0\) smaller than this bound and than a common positive lower bound for \(g_j\) on the sphere gives convexity of \(g_j-\epsilon|\cdot|\) on lines off the origin, and on lines through it by evenness and homogeneity. Uniform convergence on the sphere and homogeneity give the required convexity in the limit.

## 4. Polarity, regularity, and scope

With the unnormalized metric section volumes here, BP5 is \(IK=C K^\circ\): \(h_K(u)\operatorname{vol}_{n-1}(K\cap u^\perp)=C\). Thus \(g=h_K/C\). A finite convex homogeneous function is a support function, so \(g-\epsilon|\cdot|\) convex implies \(K=L+C\epsilon B\) for a compact convex \(L\) (absorbing \(C\) into \(L\)). For \(x,y\in\partial K\) and their respective outward unit normals \(\nu,\mu\), write \(x=x_0+C\epsilon\nu,\ y=y_0+C\epsilon\mu\) using supporting points of \(L\). Monotonicity of support faces gives
\[
 (\nu-\mu)\cdot(x-y)\ge C\epsilon|\nu-\mu|^2 .
\]
With \(x=y\) this proves normal uniqueness, and otherwise it proves Lipschitz continuity with constant at most \(1/(C\epsilon)\). A local bounded-slope convex boundary graph is then \(C^{1,1}\): its gradient is determined by the unique normal and is the quotient of its transverse components by a component bounded away from zero in the chart. Radial transversality transfers \(C^{1,1}\) to \(\rho\). For \(n\ge4\), now apply the [previously verified polar gate](https://github.com/Destopirow/open-math-notes/tree/08b4d0cd8de4dd89f142ec2f3d5f8aa85d84ed5b/busemann-petty-fifth-polar-regularity). No other equation such as \(I^2K=C K\) is substituted.

## Prior work

[Busemann (1949)](https://doi.org/10.1073/pnas.35.1.27) proves ordinary convexity of intersection bodies. [Berck (2009)](https://folia.unifr.ch/unifr/documents/301376), §3, specifically Theorem 3.5 and Lemma 3.6, and Proposition 4.2 and Theorem 4.8, already use the weighted-moment centering and differentiation; Theorem 3.1 attributes the weighted Brunn inequality to Hadwiger. The additional step here is the uniform \(t^2\) loss from a single good patch on each central section, giving a Euclidean norm subtractand rather than ordinary convexity. Prior equality/strictness criteria are also known, e.g. the cylindrical wedge discussion in [López–Reisner (1998)](https://doi.org/10.1007/PL00000076); absence of a line segment is not the quantitative conclusion used here. [Kim's thesis (2013), Chapter 10, Cor. 10.1](https://etd.ohiolink.edu/acprod/odb_etd/ws/send_file/send?accession=kent1368188809&disposition=inline#page=160) proves preservation of globally assumed modulus power type \(p\), including \(p=2\). [Alfonseca–Kim, arXiv:1304.3359v1](https://arxiv.org/pdf/1304.3359v1), §3/Theorem 1, give a quantitative result at the rotation equator for \(n\ge4\) under rotational symmetry. The present patch hypothesis does not assume global quadratic modulus or rotations: \(\{(x,z):|x|^4+z^2\le1\}\) illustrates the former distinction, with just two flat poles and near-pole midpoint gauge loss \(O(s^4)\) for pairs separated by order \(s\). That example is not asserted to solve BP5. No general classification or absolute priority claim is made.
