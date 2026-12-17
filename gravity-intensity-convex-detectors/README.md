# Exterior gravity intensity on convex detectors

Let a fixed bounded convex \(C^2\) detector \(\Omega\subset\mathbb R^n\), \(n\ge3\), enclose two nonnegative finite mass distributions, each at least distance \(d>0\) from its boundary. Let \(D=\operatorname{diam}\Omega\), take Newton potentials \(U_i\) vanishing at infinity, and measure only \(\lvert\nabla U_i\rvert\) on the boundary. If \(H\) is the exterior capacitary potential with boundary value one and zero limit at infinity, put \(c_\Omega=\min_{\partial\Omega}(-\partial_\nu H)>0\) for the outward normal. Then
\[
 \|U_1-U_2\|_{L^\infty(\mathrm{ext}\,\Omega)}
 \le \frac{D}{d\,c_\Omega}
 \big\||\nabla U_1|-|\nabla U_2|\big\|_{L^\infty(\partial\Omega)} .
\]
This requires neither mass normalization nor available signed normal data.

For each detector point \(x\) and source point \(y\), the ball of radius \(d\) about \(y\) lies on the inner side of the supporting plane at \(x\), so \((x-y)\cdot\nu(x)\ge d\) and \(|x-y|\le D\). Positivity of the source and the kernel formula give \(-\nu\cdot\nabla U_i\ge (d/D)|\nabla U_i|\). If \(w=U_1-U_2\) has positive maximum \(M\), it occurs at a detector point \(x\). The exterior comparison \(w\le MH\) is an equality there, so \(\partial_\nu w(x)\le-M c_\Omega\), and the tangential derivative vanishes. At that point,
\[
 \big| |\nabla U_1|^2-|\nabla U_2|^2\big|
 = |\partial_\nu w|\,|\nu\cdot(\nabla U_1+\nabla U_2)|
 \ge M c_\Omega(d/D)(|\nabla U_1|+|\nabla U_2|).
\]
The final sum is nonzero at this point, so cancellation is legitimate. Exchange the fields to bound the negative part. Hopf's lemma and compact boundary regularity give \(c_\Omega>0\).

**An ellipsoidal detector.** If the detector semiaxes are in \([a,A]\), it lies inside the tangent ball of radius \(A^2/a\) at each boundary point. To see this in centered coordinates, write its defining form as \(x^{\mathsf T}Qx=1\) and use \(|z-x|^2\le2A^2 Qx\cdot(x-z)\) for any interior \(z\), with \(\|Qx\|\le1/a\). Comparing exterior capacitary potentials gives \(c_\Omega\ge(n-2)a/A^2\). Thus the constant is at most \(DA^2/((n-2)da)\), also for a genuinely nonspherical detector.

**A shape class where the transfer is quantitative.** For uniform ellipsoidal sources of given common positive density and semiaxes in a fixed positive bounded interval, the Hausdorff distance between two sources is bounded by a constant times the observed intensity discrepancy. On a sphere enclosing the detector, potential harmonics of degrees 0, 1, 2 extract mass, dipole, and trace-free second moment with bounded linear norms. Dividing by mass and centering controls the centers and the trace-free part \(B\) of each shape matrix \(S\) (normalized covariance is \(S/(n+2)\)). The mass determines \(\det S\) at known density. On the segment between the two uniformly positive matrices, differentiating log determinant gives
\[
 \Delta\log\det S=\int_0^1\operatorname{tr}(S_t^{-1}\Delta B)\,dt+
       \Delta\tau\int_0^1\operatorname{tr}(S_t^{-1})\,dt,
 \qquad S=B+\tau I.
\]
Thus the trace term and the full shape matrix are controlled, and so is the support function. Arbitrarily varying unknown source densities are not covered; same-mass [confocal ellipsoids](https://arxiv.org/abs/1309.2042) are a classical nonuniqueness. This is a finite-dimensional shape estimate, not uniqueness of arbitrary positive sources.

[Backus](https://doi.org/10.1093/qjmam/21.2.195) and [Backus Effect II](https://academic.oup.com/gji/article/137/3/816/614965) already supply the intensity and polarity framework and the boundary-extremum gradient argument. Here a fixed convex detector and separated positive sources supply a global polarity cone, and the capacitary comparison yields the explicit linear constant. No universal priority is claimed. See [the harmonic-cutoff supplement](HARMONIC-CUTOFF.md) for controlled nonlinear shape classes.

AI-assisted research, independently checked by a separate AI researcher; not human peer reviewed.
