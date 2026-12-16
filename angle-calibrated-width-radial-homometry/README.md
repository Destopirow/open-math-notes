# Angle-calibrated joint width–radial laws do not determine a smooth symmetric convex body

AI-assisted result with independently checked geometry and exact finite counts; not human peer reviewed.

**Theorem.** For every n≥2 there are two noncongruent origin-symmetric bodies in Rⁿ with positive curvature and C∞ boundary, arbitrarily close to the Euclidean unit ball in every prescribed finite C^k norm, with the following property. Write \(Y_K(u)=(w_K(u),\rho_K(u))\) for the one-dimensional projection length (width) and the radial function from the symmetry center (half the length of the central chord). For every fixed ordered pair \(a,b\in S^{n-1}\), and a single Haar-uniform \(R\in SO(n)\), the joint Borel laws of \((Y_K(Ra),Y_K(Rb))\) agree for the two bodies. In contrast, one fixed ordered triple of directions has different joint laws. No section areas, projections onto planes, off-center chords, or absolute orientations are asserted to coincide.

The proof starts in dimension three, then the [dimension argument](DIMENSIONS.md) treats all higher dimensions and the different signed-angle orbit in dimension two.

## Smooth, symmetric realization of the marked patterns in dimension three

Take \(A=\{0,1,3,7\}\) and \(B=\{0,1,4,6\}\) in \(\mathbb Z/12\). For \(\lambda=\pi/12\) let
\[
p_j=(\sin\lambda\cos(\pi j/6),\sin\lambda\sin(\pi j/6),\cos\lambda),\qquad S_D=\{\pm p_j:j\in D\}.
\]
Both sets of four residues have exactly one unordered pair at each shortest cyclic distance \(d=1,\ldots,6\). Write \(c_d=\cos^2\lambda+\sin^2\lambda\cos(\pi d/6)\). In either eight-point pattern the ordered dot-products \(+c_d\) and \(-c_d\) for \(d=1,\ldots,6\) each occur four times, and \(1,-1\) each occur eight times. All products within a cluster are positive and all products across the two clusters negative. Any orthogonal equivalence consequently takes a full four-point cluster onto a full cluster; after possibly applying \(-I\), the isometry preserves the upper latitude plane, as three distinct points on this circle are not collinear. It must act as a circle rotation or reflection. But the two sorted gap multisets, (1,2,4,5) and (1,2,3,6), differ.

Use geodesic caps \(U_p\) of common radius \(r=1/1000\), and a nonnegative smooth rotationally symmetric bump \(\phi_p(u)\) supported in the closed cap of radius \(r/2\), positive near p with its unique maximum at p. One example is \(\exp(-1/(p\cdot u-\cos(r/2)))\) where \(p\cdot u>\cos(r/2)\) and zero elsewhere. The caps are disjoint: among distinct centers the dot product is at most \(c_1<1-1/128\). For a common sufficiently small \(\varepsilon>0\), let
\[
h_D=1+\varepsilon\sum_{p\in S_D}\phi_p.
\]
The operator \(\nabla_S^2 h_D+h_DI\) is positive definite by smallness in C², so \(h_D\) is the support function of a smooth, positively curved convex body. For example the one-homogeneous extension is convex since its Hessian is positive on directions transverse to rays, while lines through the origin have increasing slopes since \(h_D>0\). Its gradient at a unit normal is the unique support point \(X_D(u)=h_D(u)u+\nabla_S h_D(u)\). The derivative along tangents is \(\nabla_S^2h_D+h_DI>0\), giving the smooth Gauss parametrization and positive curvature. The supports are even, so the bodies are origin-symmetric and \(w_D=2h_D\). The distinct patterns are recovered as the sets of global maxima of these supports. A bounded body with nonempty interior has at most one center of symmetry, since two centers would give a nonzero translation symmetry. Thus there can be no isometry between the two bodies, including translations. As \(\varepsilon\to0\), the support and the boundary in radial parametrization converge in each fixed C^k norm to their sphere counterparts.

## Both marks are local in the same directional cap

The change from unit normal to unit radial direction is the smooth diffeomorphism \(T_D(u)=X_D(u)/|X_D(u)|\). Indeed the boundary has a unique point on each positive ray, and its tangent plane is transverse to that ray since \(X_D(u)\cdot u=h_D(u)>0\). The map fixes the exterior of the union of the caps and, near each cap boundary, fixes a collar. Injectivity prevents cap interiors from mapping to the fixed exterior; connectedness and the fixed collar then force each open cap into itself. Surjectivity forces it onto that same cap. Moreover within \(U_p\) the rule for \(X_D\) is precisely that for the one-bump support \(1+\varepsilon\phi_p\). The same cap argument applies to that support, so the radial functions there are precisely the same one-bump functions too. Therefore \(Y_D\) has the common background \(y_0=(2,1)\) outside its caps and the same rotationally symmetric two-component mark in every cap (rotated to its center). This statement is stronger than knowing the widths alone.

## Two canonical directions, one rotation, arbitrary Borel law

Fix the ordered probe pair \(a,b\). For a bounded Borel test \(F\), decompose \(F(x,y)\) into \(F(y_0,y_0)\), the two one-slot corrections to the background, and the residual
\[
F(x,y)-F(x,y_0)-F(y_0,y)+F(y_0,y_0).
\]
At \(x=Y_D(Ra)\), \(y=Y_D(Rb)\) this residual vanishes unless both directions are in caps; the disjointness lets it be summed over all ordered center pairs, allowing the same cap twice. For each center pair \((p,q)\), its expectation depends only on \(p\cdot q\): a simultaneous rotation carrying the ordered centers to any other ordered pair with that product preserves the mark profiles and Haar measure. In R³ an ordered pair orbit of SO(3) is determined by its dot product, also when the two directions agree or are opposite. The one-slot corrections depend only on the number of caps. The ordered dot-product histograms are equal, so all expectations agree. In particular take indicators to obtain equality of the full joint Borel laws for each fixed input angle, with no average over angles.

## One triple separates

Use the ordered probes \(p_0,p_1,p_3\) from \(A\), whose shortest-difference multiset is \(\{1,2,3\}\). The four triples from \(B\) have respectively \(\{1,3,4\}\), \(\{1,5,6\}\), \(\{2,4,6\}\), \(\{2,3,5\}\). The template's three dot products are positive and strictly less than 1, so a center triple with matching Gram data could be neither repeated nor split between clusters. No B triple qualifies. More quantitatively the minimum positive gap between any two distinct \(c_0,\ldots,c_6\) is
\[
\sin^2(\pi/12)(1-\sqrt3/2)=(7-4\sqrt3)/8>1/128.
\]
There is an even larger gap from the negative products. Replacing each of two unit vectors by a center at distance \(<r\) changes the dot product by at most \(2r<1/128\), since chord distance is at most angle. Thus the three B caps cannot be hit at the prescribed Gram matrix. In A, rotations near the identity hit all three positive supports, an open set of positive Haar measure. The event that all three widths exceed 2 therefore has positive probability for A and zero for B.

For comparison, the calibrated pair observation is genuinely stronger than the joint single-direction marginal on the same body class: the four-point pattern \(\{0,1,2,3\}\) with antipodes has the same single-direction mark law, but lacks a pair at shortest cyclic distance 6. Its joint \(w>2\) pair event at the angle of the pair \(p_1,p_7\) differs from A, by the identical finite-gap argument.

## Earlier work

The residue pair is the classical Z-related pair explicitly printed in [Mandereau–Ghisi–Amiot–Andreatta–Agon (2011), §1 and Fig. 1](https://doi.org/10.1080/17459737.2011.608819); homometry itself goes back to [Patterson](https://doi.org/10.1103/PhysRev.65.195). [Thom, arXiv:2511.12773v4, §3 Theorem 4](https://arxiv.org/html/2511.12773v4#S3) uses local truncations and counts of planar configurations for equality of measures of full unoriented affine plane sections of polytopes, not these two marks at calibrated angles. [Kim–Yaskin–Zvavitch (2017), Proposition 2 and the following polar construction](https://doi.org/10.1112/jlms.12007) gives earlier one-direction width or radial marginal phenomena, not their joint angle-conditioned law. [Kakarala–Mao (2010), Fig. 1](https://iacl.ece.jhu.edu/proceedings/cvpr2010/papers/1059.pdf) gives spherical functions with identical harmonic magnitudes separated by bispectral invariants. The present scope is a simultaneous two-mark law for actual smooth symmetric convex bodies, equal at every fixed angle, with one specified triple that separates this pair; it asserts neither novelty of homometry nor completeness of triple observations.

[Companion reconstruction theorem](TRIPLE-ANCHOR-RECONSTRUCTION.md): full triple laws suffice in three dimensions when the joint width–radial marks distinguish three critical anchors with the stated plane-angle condition. That companion gives exact reconstruction. See the [Wasserstein stability supplement](TRIPLE-WASSERSTEIN-TO-REFLECTION-DATA.md) for conditional stability from full triple laws under uniform anchor isolation. Neither result asserts finite-sampling recovery.

[Three-reflection reconstruction](TRIPLE-ANCHOR-REFLECTION-GROUP-AND-GENERICITY.md): all three pairs give an exact injectivity criterion for the reduced reflection sums and a sufficient criterion for the full laws. Includes rational-angle examples and a residual reference class; the noninjective example concerns the sums only.
