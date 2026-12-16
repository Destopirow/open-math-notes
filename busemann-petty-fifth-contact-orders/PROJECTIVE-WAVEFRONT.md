# Isolated singular directions in Busemann–Petty Problem 5

**Scope.** This is a regularity obstruction, not an ellipsoid classification. The microlocal input is the classical projective Funk transform and its elliptic canonical graph. The application uses the location of possible nonsmooth support normals of the same body.

## Statement

Let \(K=-K\subset\mathbb R^n\), \(n\ge3\), be a strictly convex body with \(C^1\) boundary. Write \(\rho,h\) for its radial and support functions. For \(a=[v]\in X=\mathbb {RP}^{n-1}\), write \(N(a)=[\nu(\rho(v)v)]\), where \(v\in\mathbb S^{n-1}\) and \(\nu\) is the outward unit normal. Suppose that \(\partial K\) is smooth with all principal curvatures positive at every radial point outside a finite set \(E\subset X\). Points of \(E\) may be smooth and have zero curvature; let \(S\subset E\) be the subset at which the boundary is not smooth in any neighborhood.

If \(h(u)\operatorname{vol}_{n-1}(K\cap u^\perp)\) is independent of \(u\), then, for every \(a\in S\), all nonzero \(C^\infty\) wavefront covectors of \(\rho^{n-1}\) over \(a\) lie on the lines represented by
\[
 \{N(b): b\in E,\ a\perp N(b)\}.
\]
Here covectors at a unit representative \(v\) are identified with vectors in \(v^\perp\) by the round metric; \(a\perp N(b)\) is independent of the representatives. In particular each \(a\in S\) has at least one such \(b\), and there is no self-loop. Consequently:

1. \(|E|\le1\) cannot support a genuinely nonsmooth radial direction. In particular a single antipodal pair is impossible as the entire exception to an otherwise smooth, positively curved boundary.
2. Give \(E\) the directed edges \(a\to b\) when \(a\perp N(b)\). If \(S=E\ne\varnothing\), a directed cycle of length at least two is necessary. With smooth zero-curvature exceptions allowed, only vertices of \(S\) are required to have an outgoing edge. Following edges from such a vertex reaches a smooth exception or finds a cycle. This does not assert that any of these finite patterns occur for a solution.
3. If \(rB\subset K\subset RB\), \(0<r<R\), and all pairwise projective angles in \(E\) are at most \(\arcsin(r/R)\), then the graph has no edges. In particular the strict inequality version holds. Thus \(S=\varnothing\). In either item 1 or 3, every principal curvature of the solution is then positive, including at the listed directions of \(E\).

## Proof

Normalize the Funk transform \(F\) so \(F1=1\), using probability measure on each great sphere; it is equivalently the integration on each projective equator. Set \(f=\rho^{n-1}\). The central section area is \(\kappa_{n-1}Ff\), where \(\kappa_{n-1}\) is unit Euclidean ball volume in dimension \(n-1\), by polar integration. Thus the assumed identity is
\[
 Ff=c/h,\qquad c>0.
\]
This is the formulation in Alfonseca–Nazarov–Ryabogin–Yaskin, [arXiv:2101.08384v1](https://arxiv.org/pdf/2101.08384v1), Introduction (1) and §5 (6) after their ball normalization. We work without prescribing the value of \(c\). Both \(h\) and \(\rho\) are positive since the origin is interior.

**Funk graph.** At incidence \(([u],[v])\in X\times X\), choose local unit lifts. The kernel in smooth local positive densities is a nonvanishing smooth factor times \(\delta(u\cdot v)\). Indeed \(d_v(u\cdot v)=u\) at incidence, of round norm one, so this is just equatorial integration by coarea. The phase \(\lambda\,u\cdot v\), \(\lambda\ne0\), has nonvanishing conormal symbol. With the input covector sign reversed, the relation is
\[
 (u,\lambda v;\ v,-\lambda u),\quad u\cdot v=0,\quad \lambda\ne0.
\]
The antipodal cotangent action is \((v,\xi)\sim(-v,-\xi)\), not sign identification at one fixed unit lift. Flipping a single lift changes the defining function and the sign of \(\lambda\); the projective relation is unchanged. For fixed input \((v,\xi)\) set \(q=\|\xi\|\), \(u=\xi/q\), and obtain output \((u,-qv)\) in unit lifts. Changing the input lift gives its antipodal cotangent representative. The inverse is obtained by the same formula starting with the output, since applying it twice gives \((-v,-\xi)\). Thus both projections of the canonical relation are smooth diffeomorphisms of punctured cotangent bundles, and it is an elliptic graph. Using densities, the argument applies also when \(X\) is not orientable.

Let \(\mathcal C\) be this graph, viewed as a map from input to output. For every distribution \(g\) on \(X\), standard FIO calculus gives
\[
 \operatorname{WF}(Fg)=\mathcal C\,\operatorname{WF}(g).
\]
For the reverse of the immediate inclusion, \(F^*F\) is elliptic pseudodifferential: the only composition branch is the identity and the principal symbols give a nonzero squared modulus times a positive density factor. A pseudodifferential parametrix yields \(\operatorname{WF}(g)=\operatorname{WF}(F^*Fg)\subset\mathcal C^{-1}\operatorname{WF}(Fg)\). No analytic unique continuation is used. There is no odd component or antipodal sign cancellation on \(X\).

**Geometry.** Strict convexity gives exactly one supporting point \(x(u)\) per oriented unit normal \(u\), and the \(C^1\) boundary gives one outward normal per point. The Gauss map is therefore a continuous bijection with continuous inverse. For the radial point \(x=\rho(v)v\) one has
\[
 v\cdot\nu(x)=h(\nu(x))/\rho(v)>0.
\]
This also gives transversality for radial projection, so \(f\) is smooth near precisely the projective radial directions where the boundary is smooth. At a smooth positive-curvature point the Gauss map has a smooth local inverse. The inverse consists of global supporting points by convexity and uniqueness; it cannot switch at nearby normals. Hence \(h\), and so \(c/h\), is smooth outside \(N(E)\). The base component of \(\mathcal C(v,\xi)\) is \([\xi]\), so every wavefront covector of \(f\) over \(a\) maps to a base in \(N(E)\). Since the projection of wavefront is singular support, a point of \(S\) has a nonzero covector, implying the asserted edge. Positivity of \(v\cdot\nu(x)\) rules out self-loops.

For item 3 let \(u_b\) be the outward normal at \(x_b=\rho(b)b\). From the concentric balls, \(b\cdot u_b=h(u_b)/\rho(b)\ge r/R\), and the inequality is strict when \(r<R\): equality would imply \(h(u_b)=r,\ \rho(b)=R\), but the inner-ball point \(r u_b\) already supports the same hyperplane and is its unique supporting point. Choose the sign of \(a\) relative to \(b\) so their ordinary spherical angle equals their projective angle. The spherical triangle inequality gives
\[
 \angle(a,u_b)\le\angle(a,b)+\angle(b,u_b)
 < \arcsin(r/R)+\arccos(r/R)=\pi/2 .
\]
There are no edges. If \(r=R\), the body is already a ball; allowing a nonminimal containing set \(E\) at the angle endpoint \(\pi/2\) need not give a graph without edges.

Finally if \(S=\varnothing\), the boundary is smooth everywhere and \(Ff\), hence \(h\), is smooth. In fact, smoothness of \(h\) near a normal to a smooth boundary point already rules out zero curvature there: the supporting point is \(x(u)=h(u)u+\nabla_{\mathbb S}h(u)\) (the gradient of the degree-one support extension). The identity \(\nu(x(u))=u\), differentiated in tangent spaces at that normal, implies that \(D\nu\) is surjective and hence invertible. Convexity makes the principal curvatures nonnegative, so they are all positive. Before global smoothness is established, a smooth boundary point of zero curvature can indeed contribute a nonsmooth support normal; the graph argument does not force an outgoing edge from its radial direction.

## Source and limits

The exact original problem is Busemann–Petty, [Problems on convex bodies](https://doi.org/10.7146/math.scand.a-10457), Math. Scand. 4 (1956), Problem 5. Grinberg–Quinto, [Analytic continuation of convex bodies and Funk's characterization of the sphere](https://msp.org/pjm/2001/201-2/pjm-v201-n2-p04-p.pdf), Pacific J. Math. 201 (2001), pp. 309–322, §1, already use the even/projective Funk transform and explicitly state its Bolker condition, citing Quinto (1981). Their analytic support theorem and their use of the Gauss map for a different projection comparison (§3) should not be confused with the \(C^\infty\) BP5 constraint here. Only the same-body geometric transfer to \(N(E)\) and the resulting exclusions are claimed. Relative to an explicit isotropic fractional cusp calculation, this proof has no even-dimensional or isotropic-germ assumption, but gives no asymptotic coefficient. If an exceptional point already has infinitely many projective wavefront directions, the finite-set theorem excludes it immediately; it does not assume that every isolated nonsmooth convex point has this property. No classification of multiple exceptional directions, no result for a body with unspecified singular or zero-curvature locus, and no general BP5 solution is asserted.

Developed with AI assistance, independently checked by a separate AI reviewer; not peer reviewed. See the [audit](AUDIT-PROJECTIVE-WAVEFRONT.md).
