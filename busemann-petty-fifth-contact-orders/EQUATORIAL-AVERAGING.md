# Companion: rotational averaging forces quadratic uniform equator order in \(n\ge4\)

This is an elementary consequence of the classical rotational section integral plus polar duality under the exact fifth Busemann–Petty equation. It is distinct from the direct equator–pole proposition and uses no assumption about contact at the pole. It does not upgrade an arbitrary solution to \(C^{1,1}\).

Let \(K\) be an origin-symmetric convex body in \(\mathbb R^n\), \(n\ge4\), satisfying \(IK=C K^\circ\). Fix \(e\), \(H=e^\perp\), and let \(P\) be the gauge. If uniformly on \(S_H\), for both signs and all sufficiently small \(|z|\),
\[
 P(x+z e)-P(x)\ge c|z|^\gamma,\qquad c>0,\quad \gamma>1,
 \tag{1}
\]
then \(\gamma\) cannot be less than \(2\). If also \(P(x+z e)-P(x)\le C_1|z|^\gamma\) uniformly, then \(\gamma=2\). In particular if both hypotheses of the direct contact proposition hold in \(n\ge4\), then \(\gamma=\beta=2\). The same argument does not establish this in dimension 3.

**Horizontal support.** Put \(B=K\cap H\) and \(0<a\le A\) with \(aB_2^n\subset K\subset AB_2^n\). By convexity of the gauge in the vertical coordinate, (1) implies \(P(y+ze)>P(y)\) for every horizontal \(y\ne0\) and every \(z\ne0\), not only for small \(z/|y|\): multiply the inequality given by convexity on the segment from \(0\) to \(z\) at any short step of that sign. The case \(y=0,z\ne0\) is immediate. Thus the horizontal projection of \(K\) is \(B\), and any point in a horizontal support face of \(K\) has \(z=0\). In particular \(h_K(u)=h_B(u)\) for \(u\in S_H\).

Uniformly for \(u\in S_H\), any maximizer \(y+ze\) for \(u+se\) has \(z\to0\) as \(s\to0\): a contrary sequence has a limit in a horizontal support face off \(H\). It also has \(|y|\ge a/2\) since \(\langle u,y\rangle\ge h_B(u)-A|s|\). By homogeneity, for these maximizers (1) gives \(P(y)\le1-c_0|z|^\gamma\) with a uniform \(c_0>0\), hence
\[
 h_K(u+se)-h_B(u)\le
 \sup_z(|s||z|-ac_0|z|^\gamma)\lesssim |s|^{\gamma/(\gamma-1)} .
\]
If the upper bound on the gauge increment also holds, fix any \(y_u\) attaining \(h_B(u)\) with \(P(y_u)=1\). For sufficiently large uniform \(D\), the point \((1-D|z|^\gamma)y_u+ze\) belongs to \(K\) for small \(|z|\), by homogeneity and the upper bound. Test it with \(z\) of the sign of \(s\), optimizing \(|s||z|-D h_B(u)|z|^\gamma\), to get the reverse estimate. Constants are uniform on \(S_H\).

**Radial averaging and the old rotational estimate.** Let \(J\) have radial function equal to the average of \(\rho_{K^\circ}\) over rotations fixing \(e\). This average need not be interpreted as a Minkowski sum. Since spherical equator averaging commutes with rotations, \(J\) is a positive dilate of \(IM\), where \(M\) is a positive continuous rotational star body with \(\rho_M^d\) equal to the same average of \(\rho_K^d\), \(d=n-1\). For a rotational body \(L\) write
\[
 \psi_L(s)=\frac{\rho_L((u+se)/\sqrt{1+s^2})}{\sqrt{1+s^2}},\qquad u\in S_H .
\]
For \(J\) this is exactly the average of \(1/h_K(u+se)\) over \(S_H\). The preceding support bounds and the uniform positive lower bound on \(h_K\) transfer to \(\psi_J(0)-\psi_J(s)\): upper order \(O(|s|^{\gamma/(\gamma-1)})\) from (1), and two-sided order with the added upper bound in the gauge.

For \(M\) use [Alfonseca–Kim, Eqs. (3)–(5)](https://arxiv.org/pdf/1304.3359v1#page=4). Up to a positive dimensional normalization, \(\psi_{IM}(0)\) is the integral of \(\psi_M(t)^d\) on \(0<t<\infty\), and \(\psi_{IM}(s)\) cuts it off at \(1/|s|\) and multiplies the integrand by \((1-s^2t^2)^{(n-4)/2}\). Since \(t\psi_M(t)\to\rho_M(e)>0\), in \(n=4\) their difference is exactly the tail integral, asymptotic to a positive constant times \(\rho_M(e)^3s^2/2\). For \(n\ge5\) the tail is \(O(|s|^{n-2})=o(s^2)\). The interior difference, divided by \(s^2\), tends by dominated convergence to \((n-4)/2\) times \(\int_0^\infty t^2\psi_M(t)^d\,dt\), finite and positive: \(1-(1-v)^k\le \max(1,k)v\) for \(0\le v\le1,k>0\). Thus \(\psi_J(0)-\psi_J(s)\asymp s^2\) in all these dimensions. Comparing gives the claimed exclusion and, with two-sided bounds, \(\gamma=2\).

In \(n=4\), the same classical rotational formula also excludes the particular \(\ell_p\) sums with \(1<p<2\) directly from their polars: that sum's polar has a uniform equatorial projected-radial loss of order \(|s|^{p'}=o(s^2)\), still true after averaging. The original study's Eq. (4) is the at-zero formula and Eq. (5) the slope-dependent integral. The ingredient from that paper is the rotational integral and its quadratic asymptotics; it is not a new rotational power-type theorem. The transfer here assumes the polar is an **actual** intersection body of a positive continuous radial body, as guaranteed by BP5, not just an intersection body represented by a nonnegative measure.

This is a companion to the [direct contact relation](README.md). Independently checked by an AI reviewer; not peer reviewed.
