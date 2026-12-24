# Independent AI audit, 2026-12-24

**Pass on the stated theorem; not external peer review.** The argument is an existence construction for common moments, not prescribed moment interpolation or general nonuniqueness at a known vertex budget.

- Strict facet separation is exactly (L_a(x)+|x|^2=|x-a|^2-(d-1)\delta^2). If centers differ by more than (2\sqrt{d-1}\delta), the other corner distances are strictly larger than the circumscribed facet radius. The distant anchor simplex strictly satisfies all upper supporting inequalities and its horizontal extremal vertices and uniquely deepest vertex persist.
- A point initially in the relative interior of one facet strictly satisfies every other facet inequality. For small positive height it sees only this facet. The new ridge-side planes are continuous at height zero because each ridge plus the interior base point is affinely independent. Each other facet center strictly satisfies the limiting side inequalities, hence one uniform positive height works for the finite list of ordered pairs and all ridges. Sequential convex hull addition proves the entire union and interior disjointness; strict exposing functionals prove all original vertices persist. The apex normal of its own facet strictly exposes it. Vertical projection bounds Hausdorff error by height.
- The affine shear has triangular linear part with diagonal ones and maps the entire base and apex exactly. Degree in scalar shift is at most twice the total input polynomial degree; determinant is one. Rational simplex integration gives all rational moments. The signed (2k+1) finite difference annihilates every polynomial through degree (2k).
- The universal vertices of the threshold-distance graph are exactly the anchors (the top cluster has at least two vertices). Their distances are distinct, their simplex spans the ambient space, so any congruence is identity. This is valid in dimension two too. Distinct selected apices give distinct bodies.
- For (z^{k+1}), the coefficient of degree (2k+1) vanishes by reflection; only the top coefficient survives the difference. Integration over the step box yields factorial times the product of steps times the middle-abscissa expression. Choosing successive step scales sufficiently small makes the resulting block differences strictly superincreasing in reverse block order. The common nonzero cap-volume factor cancels. No circular dependence on the choice of cap widths or height.

## Separate finite check
A separate exact integer planar construction used coordinates scaled by (D=2^{40}) horizontally and (D^2) vertically, anchor coordinates ((-20,-400),(20,-400),(3,-800)), block starts (1/32,1/16), and first steps (2^{-16},2^{-24}), respectively. Each block uses (2k+1) doubling steps; corners are displaced by (1/D) from center on the parabola, apex is the parabola center itself (height (1/D^2)). Independent monotone-chain hull construction and oriented-simplex monomial integration were compared with sum of base and individual cap moments, with exact BigInt numerators under the common factorial and coordinate denominators. Every original vertex and selected apex remained a true hull vertex. Over all four choices for each k:

| k | base vertices | exact integral comparisons through k+1 | distinct next vertical moments |
|---:|---:|---:|---:|
|0|11|12|4|
|1|35|24|4|
|2|131|40|4|
|3|515|60|4|

All lower moments agreed; all four next moments distinct in each case. This sanity check does not substitute for the dimension-independent argument.

## Literature and extension
Kousholt and Schulte, [Reconstruction of convex bodies from moments](https://arxiv.org/abs/1605.06362), gives sufficient finite-moment uniqueness conditions and density of uniquely determined bodies. That does not conflict with constructing exceptional collisions with an increasing number of vertices. Gravin, Lasserre, Pasechnik and Robins, [The inverse moment problem for convex polytopes](https://arxiv.org/abs/1106.5723), reconstructs with a number of axial moments growing with the vertex count. Gravin et al., [On moments of a polytope](https://arxiv.org/abs/1210.3193), studies the rational generating function and inverse moment problem with a prescribed vertex set. Classical Prouhet finite differences and the shear are standard ingredients; no firstness claim.

Transfer: the independent-cap device could be used to design exact finite-moment nonidentifiability witnesses for other affine polynomial observations, with the number of required finite differences set by their degree along a volume-preserving local transformation. A smooth analogue with genuine uniformly strict convexity and isometry rigidity is worth investigating independently; arbitrary prescribed convex moment targets remain open here.
