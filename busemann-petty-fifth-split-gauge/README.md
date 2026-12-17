# Busemann–Petty Problem 5 for orthogonally split gauges

**Stronger result:** [The classification holds without factor smoothness, including the endpoint exponents](NO-SMOOTHNESS.md).

Let \(A\subset E\) and \(B\subset F\) be origin-symmetric convex bodies with interior in nonzero subspaces, with \(E\perp F\) and gauges \(g_A,g_B\) of class \(C^2\) away from zero. For \(1<p<\infty\), put
\[
 K=\{(x,y):g_A(x)^p+g_B(y)^p\le1\}.
\]
Suppose \(K\) satisfies the condition in Problem 5: \(h_K(w)\operatorname{vol}_{n-1}(K\cap w^\perp)\) is constant for unit \(w\). Then \(p=2\) and both factors are ellipsoids. Conversely, these factors give an ellipsoid and satisfy the condition. This is a global result within an exact split class; it is not a classification of arbitrary near- or far-from-ball bodies. No smoothness of the combined gauge on the factor axes is assumed.

**Zero-density formulation.** Let \(X,Y\) be independent with densities proportional to \(e^{-g_A^p}\) and \(e^{-g_B^p}\). For unit \(w\), the density at zero of the projection of \((X,Y)\) in direction \(w\) is a direction-independent constant times \(\operatorname{vol}_{n-1}(K\cap w^\perp)\): use coarea and radial scaling of the sublevel sets in that hyperplane. Let \(u,v\) be unit normals in the two factors, let \(f_u\) be the density of \(u\cdot X\), set \(Y_v=v\cdot Y\), and put \(q=p/(p-1)\). Duality of the two-component \(\ell_p\) norm gives \(h_K(u,tv)=(h_A(u)^q+|t|^q h_B(v)^q)^{1/q}\). Projected density and support scale with opposite degrees, so the unit-normal factor cancels. The condition becomes
\[
 \mathbb{E}f_u(-tY_v)\,(h_A(u)^q+|t|^q h_B(v)^q)^{1/q}
     =f_u(0)h_A(u).
\]

**Quadratic split.** When \(p=2\), the squared gauge has bounded Hessian off the origin by homogeneity. Differentiating the slice integral for \(f_u\) twice is justified by Gaussian domination; the slice-coordinate origin is a null set in dimension at least two, and dimension one gives a Gaussian directly. The second derivative is bounded, so the quadratic expansion under the expectation is dominated by a multiple of \(Y_v^2\). Evenness removes the linear term. Comparing \(t^2\) gives
\[
 f_u''(0)\mathbb E Y_v^2=-f_u(0)\frac{h_B(v)^2}{h_A(u)^2}.
\]
For each fixed \(u\) the right-hand side is strictly negative. Thus \(h_B^2\) is a positive constant times the covariance quadratic form of \(Y\), which is positive definite because the density has full support. This identifies \(B\) as an ellipsoid. Exchange the factors to identify \(A\). An ellipsoid satisfies the condition by the linear change-of-variables formula for central section area and the transformation law for its support function.

**Other exponents.** If the total dimension is at least three, use a factor of dimension at least two to define \(f_u\). The Hessian of its smooth-off-zero source density is bounded by
\[
 C(r^{p-2}+r^{2p-2})e^{-c r^p},\qquad r=|x|.
\]
For \(1<p<2\), in slice coordinates \(x=z+su\) the singular term near the origin is bounded by \(C|z|^{p-2}\), integrable even in a one-dimensional slice. Away from the origin the tails dominate; this gives a uniform \(C^2\) projection near zero. The other factor only needs finite moments, which its exponential tails give. A local Taylor expansion under the expectation follows by splitting into a neighborhood of \(-tY_v=0\) and its rapidly decaying complement. If \(p>2\) then \(q<2\), so the nonzero \(|t|^q\) term from the support contradicts the \(O(t^2)\) change in the even density. If \(1<p<2\) then \(q>2\), so the identity forces \(f_u''(0)=0\) for every \(u\).

The latter is impossible: the direction average of the projected density is the projection of the spherical average \(G(|x|)\) of the source density by rotation invariance. Its radial derivative \(G'(r)\) is strictly negative for \(r>0\), since \(g_A(r\theta)=rg_A(\theta)\). The second derivative of its projection at zero is the integral of \(G'(|z|)/|z|\) over the perpendicular plane, finite by the bound just proved and strictly negative. If both factors have dimension one, use the exact form \(f_u(s)=f_u(0)e^{-c|s|^p}\); the change under mixing has nonzero leading order \(|t|^p\), whereas the support changes at order \(|t|^q\). These exponents agree only at \(p=2\).

**Context and limitations.** [Alfonseca, Nazarov, Ryabogin and Yaskin](https://arxiv.org/abs/2101.08384) prove local rigidity near the Euclidean ball with no split hypothesis (in their stated dimensions). The argument here replaces near-ball assumptions by an exact product structure; it does not assert novelty for individual classical \(\ell_p\) bodies, for the coarea formula, or for norm duality. It makes no claim for \(p=1,\infty\), nonsmooth factors, correlated source models, or arbitrary convex bodies. The reusable part is the mixing-order and covariance test, which requires an actual product source.

AI-assisted research, independently checked by a separate AI researcher; not human peer reviewed.
