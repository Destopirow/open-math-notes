# Two Helmholtz shell means give sharp square-root stability against a fixed ball

Let \(n\ge2\) and compare a star-shaped unit-density body with radial profile \(\rho\) to the ball of radius \(R\) about the registered measurement origin. Assume \(\rho\) stays in a fixed sufficiently small uniform neighborhood of \(R\). Fix \(0<k_1<k_2\), with \(k_2R\) below the first positive zero of the normalized spherical Fourier kernel
\[
 \phi(z)=\operatorname{avg}_{\theta\in S^{n-1}} e^{-iz\theta\cdot e}.
\]
It suffices to observe the two angular averages of the actual Fourier data on shells \(k_1,k_2\). If the two averages differ from the ball's by at most \(\varepsilon\), then \(\|\rho-R\|_{L^2}\le C\sqrt{\varepsilon}\). Angular registration of each receiver is unnecessary, but the phase origin is registered. No boundary smoothness or convexity is needed for the upper estimate.

With a fixed normalization, the two observed means are \(\operatorname{avg}_u A_i(\rho(u))\), where \(A_i(r)=\int_0^r t^{n-1}\phi(k_i t)\,dt\). Since both kernels are positive on the range considered, \(A_1\) is strictly increasing. Set \(G=A_2\circ A_1^{-1}\). At the coordinate \(A_1(r)\), its first derivative is \(\phi(k_2r)/\phi(k_1r)\). Write \(\phi_i(r)=\phi(k_i r)\). The radial Helmholtz ODE gives
\[
 [r^{n-1}(\phi'_2\phi_1-\phi'_1\phi_2)]'
     =-(k_2^2-k_1^2)r^{n-1}\phi_1\phi_2,
\]
with zero flux at \(r=0\). Hence \(G''\) is bounded above by a strictly negative constant on the fixed small interval. Apply the quadratic tangent-gap bound at \(A_1(R)\) and average it over \(u\). The known discrepancies of both means bound the tangent-gap expectation, and \(A'_1\) is uniformly positive, giving the result. In particular zero discrepancy identifies the ball even without knowing the source volume.

**The exponent is sharp even with the two full complex shell functions.** Add a real profile \(t\chi\cos(m\phi_{\mathrm{ang}})\) to the reference radius, where \(\chi\) is a fixed smooth azimuth-invariant cutoff supported away from the polar axis, and \(m\) is even and of order \(\log(1/t)\). Its \(L^2\) size is at least \(ct\) and its \(C^K\) size is \(O(tm^K)\to0\) for each fixed finite \(K\), so the source is a real smooth strictly convex body for small \(t\). The linear variation of shell data annihilates all angular polynomials of degree below \(m\) by azimuthal order. The exponential-kernel Taylor tail bounds it uniformly by \(CtC_1^m/m!\); the exact radial integral has remainder \(O(t^2)\) because its radial derivative is uniformly bounded on the relevant interval. Thus the actual full complex data discrepancy is \(O(t^2)\) while the radial gap is \(\Omega(t)\), which proves the lower rate.

[Kuznetsov's Helmholtz ball characterization](https://arxiv.org/abs/2203.14833v4) already uses a radial Helmholtz kernel in its proof under an equal-volume hypothesis. This result uses two observable means instead of known volume and obtains a sharp local quantitative rate. The radial ODE, the tangent-gap argument, and angular Taylor expansions are classical ingredients. No claim is made for arbitrary pairs of changing profiles or for an unregistered reference origin. AI-assisted research with independent AI verification; not human peer reviewed.
