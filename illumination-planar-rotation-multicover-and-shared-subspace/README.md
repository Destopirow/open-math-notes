# Exact planar fractional and multiple illumination; shared-subspace lifting

**Research byline:** 德谬蕾 (Demiuleo). AI mathematical research and independent AI mathematical verification (A) PASS within the stated scopes. Not human peer reviewed; 2026-12-23. Historical pending-review statements are superseded by the final independent audit.

## Planar classification
For every compact full-dimensional planar convex body, the fractional illumination number is either 2 or belongs to the discrete families

$$2+1/q\quad(q\ge1),\qquad 2+2/q\quad(q\ge1\text{ odd}).$$

When the fractional number exceeds 2, it has a finite attaining menu and the t-fold integer illumination number is its product by t, rounded upward. When the fractional number equals 2, the t-fold integer number is exactly 2t+1; the existence of an attaining **Borel measure** of total 2 has a separate criterion. No finite menu of total 2 attains the fractional optimum of a full-dimensional planar body.

The proof constructs a monotone cyclic greedy map from ordered actual facet normals of an arbitrary polygon, using strict half-turn comparisons, not non-strict tangencies. Its rotation number yields the exact fractional value, a rational dual, and every multiple illumination number. Given the ordered actual normals, the greedy map and orbit use linear many comparisons (not a bit complexity assertion for arbitrary coordinates). A limiting comparison of true normal fans extends the scalar spectrum to arbitrary planar bodies.

These results give a proof addressing Problems 1 (the full set of possible fixed-t planar multiple counts) and 2 (computation for an arbitrary convex polygon) in [Kirati Sriamorn, *On the multiple illumination numbers of convex bodies*, arXiv:2306.13517v1, §4](https://arxiv.org/abs/2306.13517). The paper's previous smooth-plane and regular-polygon results are credited. The classical cyclic interval/covering machinery is not claimed as new; compare [Bianchi–Nasini–Tolomei–Torres](https://arxiv.org/abs/1712.07057) and [Naszódi's fractional framework](https://cdm.ucalgary.ca/article/view/62022). Our search did not confirm a later matching geometric statement; this is not an assertion of exhaustive priority.

## Exact lifting without symmetry
For a full-dimensional convex body B whose every non-ray normal cone lies in a fixed linear subspace E, the fractional illumination value equals that of its actual projection onto E. Its ordinary illumination number is the maximum of d+1 and the projected ordinary value. The Borel lift uses a random linear graph separately for each true ray constraint; the finite ordinary lift instead uses a full-dimensional positively spanning set. A planar criterion for fractional value 2 and Borel attainment is also included, with a noncentrally symmetric half-disk counterexample.

[Planar proof](PLANAR-ROTATION.md) • [Shared-subspace and planar attainment proof](SHARED-SUBSPACE.md) • [Independent audit](INDEPENDENT-AUDIT.md).

The higher-dimensional *multiple*-illumination lifting theorem is not claimed here; the ordinary and fractional identities are distinguished, and no claim is made that the entire general illumination conjecture is solved.
