# A square counterexample to the first-order magnitude conjecture

**Theorem.** For the filled square \(K=[-1,1]^2\) with its Euclidean distance,
\[
 \lim_{t\downarrow0}\frac{\operatorname{Mag}(tK)-1}{t}
 \le 2-\frac{3\pi}{16\sqrt2}
                  \left(\frac12-\frac4{\pi^2}\right)
 <2.
\]
The predicted value is \(2=V_1(K)/2=\mu_1^{\ell_2^2}(K)/4=P(K)/4\). This disproves [Meckes, Mathematika Conjecture 5, Eq. (6)](https://arxiv.org/html/1904.08923v3#S1), [Meckes, Canadian Mathematical Bulletin Conjecture 1.7](https://doi.org/10.4153/S0008439522000728), and the planar convex-body equality asked again in the second part of [Finch, arXiv:2611.31045v2, §7 question 8](https://arxiv.org/html/2611.31045v2#S7). These are overlapping formulations, not three separate mechanisms. The result gives a strict upper bound, not the exact maximal energy of the filled square or of its boundary.

## Normalization and the first variation

Let \(\sigma\) be *probability* measure on the unit direction circle and \(\rho=(\pi/2)\sigma\). Then
\(\|x\|_2=\int|u\cdot x|\,d\rho(u)\), since the mean of \(|\cos\theta|\) is \(2/\pi\). Write
\[
 b(u)=|\cos\theta|+|\sin\theta|,\quad a(u)=-b(u),\quad
 u=(\cos\theta,\sin\theta).
\]
These are the extremal projections of K. Thus \(\frac12\int(b-a)\,d\rho=2\). In planar Euclidean intrinsic-volume conventions \(V_1=P/2\); here \(P=8\). Meckes's Holmes–Thompson normalization, Propositions 2.2–2.3 and Corollary 2.4, has \(c_1=2\) and \(\mu_1^E(K)=2\int(b-a)d\rho\), giving the same target. The \(P/4\) identification here is planar.

Let \(M(K)=\sup_\nu I(\nu)\) for \(I(\nu)=\iint\|x-y\|_2\,d\nu(x)d\nu(y)\), with \(\nu\) running over finite signed Borel measures of total mass one supported in K. [Pendyala, arXiv:2610.13958v1, Theorem 3.1](https://arxiv.org/html/2610.13958v1#S3) already proves that the first variation equals \(M(K)\) for compact negative-type metric spaces. To see the hypothesis here, use the features
\[
 g_x(u,s)={\bf1}_{\{u\cdot x\le s\}}-\tfrac12
 \quad(a(u)\le s\le b(u))
\]
in \(L^2(d\rho(u)\,ds)\). Their squared distance is \(\|x-y\|_2\), by the length of the interval between two 1D projections. Therefore a real zero-sum vector \(w\) gives \(\sum_{i,j}w_iw_j\|x_i-x_j\|_2=-2\|\sum_iw_i g_{x_i}\|^2\le0\). In particular the first variation exists and equals the signed supremum, not the positive-measure supremum.

For an independent check of the first-variation step in this bounded setting, all \(g_x\) have equal squared norm \(R_0^2=\frac14\int(b-a)d\rho\). Let z be the projection of 0 on their closed affine hull. Because z is perpendicular to the directions of that affine hull, \(v_x=g_x-z\) has constant norm R and 0 lies in the closed affine hull of the \(v_x\). For a finite mass-one signed combination,
\(I(\nu)=2R^2-2\|\int v_xd\nu(x)\|^2\), so \(M(K)=2R^2\) by affine approximation. Finite measures suffice for this supremum: replace a signed measure on each member of a finite Borel partition by the net mass at one point there. Uniform continuity of the distance kernel on K×K and the fixed measure’s finite total variation give convergence as the mesh goes to zero. At \(t>0\), the similarity kernel is \(e^{-tM(K)}e^{2t\langle v_x,v_y\rangle}\). Each nonconstant tensor term in the exponential contributes a nonnegative quadratic form, and the constant term is 1 for any mass-one combination. The variational formula gives \(\operatorname{Mag}(tK)\le e^{tM(K)}\). In the other direction each fixed finite mass-one signed measure has similarity energy \(1-tI(\nu)+O_\nu(t^2)\), hence gives lower first variation at least \(I(\nu)\) by the same formula and taking reciprocals. One takes the supremum only after the limit inferior, so no uniform remainder in the total variation is presumed. This is the bounded explicit realization of the prior Pendyala/Nickolas–Wolf argument, not a new claim.

## A shared second moment forces the strict deficit

For \(\nu\) as above, let \(F_\nu(u,s)=\nu\{x:u\cdot x\le s\}\). Below a it is 0, above b it is 1; no monotonicity or positivity is assumed on the intermediate interval. At each fixed direction the integral of the squared difference of two indicator functions over s equals the projected distance. Fubini on finite signed measures therefore gives exactly
\[
 I(\nu)=\int\! 2\int_a^b F_\nu(u,s)\big(1-F_\nu(u,s)\big)ds\,d\rho(u)
       =2-2\int\!\int_a^b (F_\nu(u,s)-1/2)^2ds\,d\rho(u).
 \tag{1}
\]
The line calculation and Crofton width bound are already in Finch, Appendix A.8. The new step is to constrain the directional second moments *of the same plane measure*, which obstructs taking projections independently near their maximizers.

Indeed, \(m_\nu(u)=\int(u\cdot x)^2d\nu(x)\) is the restriction to the circle of a quadratic form. By integrating \(2s{\bf1}_{\{u\cdot x\le s\}}\) first,
\[
 m_\nu(u)-b(u)^2=-\int_{-b(u)}^{b(u)}2s(F_\nu(u,s)-1/2)\,ds .
\]
The formula includes atoms at the endpoints, because the endpoint values of the indicator do not affect the s-integral. Cauchy–Schwarz and \(b(u)\le\sqrt2\) give
\[
 |m_\nu(u)-b(u)^2|^2
 \le \frac83 b(u)^3\,\int_{-b(u)}^{b(u)}(F_\nu-1/2)^2ds
 \le \frac{16\sqrt2}{3}\int_{-b(u)}^{b(u)}(F_\nu-1/2)^2ds.
 \tag{2}
\]
The Fourier span of all such quadratic restrictions is \(\operatorname{span}\{1,\cos 2\theta,\sin 2\theta\}\). But \(b(u)^2=1+|\sin2\theta|\), whose mean oscillation is \(2/\pi\) and is invariant under \(\theta\mapsto\theta+\pi/2\). Its oscillatory part is orthogonal to both double-angle modes, and the squared distance to the whole span in \(L^2(\sigma)\) is its variance \(1/2-4/\pi^2\). Thus (2), integrated against the circle probability, gives
\[
 \int\!\int_{-b}^{b}(F_\nu-1/2)^2ds\,d\sigma
 \ \ge\ \frac{3}{16\sqrt2}\left(\frac12-\frac4{\pi^2}\right).
\]
Substitute \(d\rho=(\pi/2)d\sigma\) in (1) and take the signed supremum. The gap is positive (already \(\pi>3\)) and is uniform over all finite signed mass-one measures, even ones with unbounded total variation along a sequence. Scaling by one half gives the usual unit-side filled square, with predicted target \(P/4=1\) and exactly half the displayed gap.

In dimension one every compact convex body is a point or an interval. For a length L interval, the two endpoint masses \(1/2,1/2\) realize \(I=L/2=V_1/2\) (the same line formula bounds all measures). For a point the slope is zero. Hence dimension two is the smallest ambient dimension for this counterexample, not a claim to minimize a notion of size among planar bodies.
