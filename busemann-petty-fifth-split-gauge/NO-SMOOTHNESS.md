# Classification without factor smoothness, including \(p=1,\infty\)

Let two nonzero orthogonal subspaces carry arbitrary origin-symmetric convex bodies \(A,B\) with interior in their subspaces. Form their orthogonal \(\ell_p\) sum \(K\) for \(1\le p\le\infty\), with the maximum of the two gauges for \(p=\infty\). Then \(h_K(w)\operatorname{vol}_{n-1}(K\cap w^\perp)\) is constant over unit normals if and only if \(p=2\) and both factors are ellipsoids. This is a result for the exact split class, not a solution to Problem 5 for arbitrary convex bodies.

The [smooth-factor proof](README.md) already derives the zero-density identity. For finite \(p\), take independent \(X,Y\) with densities proportional to \(\exp(-g_A^p),\exp(-g_B^p)\); for \(p=\infty\) use the independent uniform measures. The same slice formula applies, immediately so for the uniform product. For unit directions \(u,v\) in the factors, let \(f_u\) be the density of \(u\cdot X\), \(Y_v=v\cdot Y\), and \(q\) the conjugate of \(p\). Divide the BP5 identity by the support function **before** averaging over \(u\) with normalized spherical measure \(\sigma\):
\[
 \mathbb E F(-tY_v)=C\int (h_A(u)^q+|t|^q h_B(v)^q)^{-1/q}\,d\sigma(u),
 \qquad F(s)=\int f_u(s)\,d\sigma(u),
\]
with the standard maximum or sum interpretations at the endpoints. Here \(C>0\) does not depend on direction, and the weight within the integral matters.

For finite \(p\), \(F\) is the marginal density of the rotation-averaged \(X\), whose radial profile is \(G(r)=Z^{-1}\int \exp(-r^p g_A(\theta)^p)\,d\sigma(\theta)\). The gauge on the sphere is bounded above and bounded away from zero; no angular derivatives occur. For factor dimension \(d\ge2\) and \(1<p<\infty\), differentiate this radial marginal twice through its \((d-1)\)-dimensional slice. The local dominating power is \(|z|^{p-2}\), integrable even for \(d=2\); the tail is exponential. In particular
\[
 F''(0)=\int_{\mathbb R^{d-1}}\frac{G'(|z|)}{|z|}\,dz<0.
\]
Evenness and bounded \(F\) justify the second-order expansion under expectation (bound the rare complement of a fixed neighborhood of zero using the moments of \(Y_v\)). Its negative quadratic coefficient is \(F''(0)\mathbb E Y_v^2/2\). The right-hand side has a nonzero leading term at order \(|t|^q\), with coefficient \(-C h_B(v)^q\int h_A^{-q-1}\,d\sigma/q\). Hence \(q=2\), and the coefficients identify \(h_B^2\) with a positive multiple of the covariance quadratic form. Swap the factors to identify \(A\); a one-dimensional factor is automatically an ellipsoid. If both are one-dimensional, the marginal is \(\mathrm{const}\cdot e^{-c|s|^p}\); its leading term after mixing is of order \(|t|^p\), forcing \(p=q=2\).

For \(p=1\), the support in the averaged integral is the maximum of \(h_A(u)\) and \(|t|h_B(v)\), hence constant for sufficiently small \(t\). But the radial profile, and therefore its central marginal, strictly decreases away from zero, making the expectation strictly smaller for \(t\ne0\). For \(p=\infty\), the radialized uniform density is a positive mixture of ball indicators with radii bounded above and away from zero (use the radial function of \(A\)). The projected ball profiles are multiples of \((r^2-s^2)_+^{(d-1)/2}\) near zero, or locally constant in dimension one. They give a uniform \(O(t^2)\) change in the expectation since \(Y_v\) is bounded. The right-hand side now has a strictly negative linear \(|t|\) term. These contradictions exclude both endpoints. The converse is the usual central-section identity of an ellipsoid.

This proof does not smooth the bodies or assume an approximation preserves the BP5 equality. Near-ball theory and earlier special cases, including possible endpoint exclusions by exposed faces, are not claimed here. The proof uses the factorization to move the direction average before differentiating and to recover factor covariance. AI-assisted research with independent AI verification; not human peer reviewed.
