# Direct Gaussian cut integration for planar path graph states

We evaluate the Gaussian cut observable defined in the December 11, 2026 OpenAI arithmetic tensor geometry preprint (the section “Integrating the cut bounds”). In particular this uses the original integral, not a corollary or an assumption equating the observable with an asymptotic spectral point.

Let a path graph state on vertices \(1,\ldots,n\) over the complex numbers be placed at points \(x_i\in\mathbb R^2\). For each contiguous subpath \(I\) of \(\ell\ge1\) edges, let \(A_I,B_I\) be the convex hulls of its two alternating vertex sets, and put \(D_I=A_I-B_I\) (Minkowski difference). Then the normalized Gaussian cut integral is
\[
 \sum_I(-1)^{\ell(I)-1}\,
 \frac{\operatorname{perim}(\operatorname{conv}(D_I\cup\{0\}))
                  -\operatorname{perim}(D_I)}{2}.
\]
The perimeter of a segment is twice its length and that of a point is zero.

**Pointwise cut rank.** For a bipartition, phases within each side only multiply rows or columns of the flattening by nonzero scalars. The remaining matrix is \((-1)^{x^{\mathsf T}By}\), where \(B\) is the binary cross adjacency. Rows are characters indexed by \(B^{\mathsf T}x\); distinct characters are orthogonal, so the log-base-two rank is \(\operatorname{rank}_{\mathbb F_2}B\), as in [Hein–Eisert–Briegel](https://arxiv.org/abs/quant-ph/0307130). On a path, the crossing edges split into runs; a run of \(r\) edges has binary rank \(\lfloor(r+1)/2\rfloor\). Indeed, maximal matching size gives the rank: a matched square minor has a unique perfect matching because a forest has no alternating cycle, and larger minors cannot be nonzero without a matching. Also
\[
 \sum_{\ell=1}^{r}(-1)^{\ell-1}(r-\ell+1)=\lfloor(r+1)/2\rfloor .
\]
Thus the log cut rank is a signed sum of indicators that every edge in a subpath crosses the same physical threshold cut.

**Integrating one subpath.** For a Gaussian direction \(g\), all its edges cross precisely when the threshold separates the alternating sets in one of the two orders. The total threshold length is \([-h_{D_I}(g)]_++[-h_{D_I}(-g)]_+\), with \(h_D\) the support function. In the original observable, integrate over thresholds, average over standard \(g\in\mathbb R^2\), and multiply by \(\sqrt{2\pi}/2\). Since the mean Gaussian radius is \(\sqrt{\pi/2}\), this yields \(\tfrac12\int_{S^1}[-h_{D_I}(u)]_+\,du\) using angular arc length. The support function of \(\operatorname{conv}(D_I\cup\{0\})\) is \(\max(h_{D_I},0)\). Cauchy's perimeter formula gives exactly the stated half-perimeter gain. All cuts and subpaths involved are finite, so the signed sum and averaging can be interchanged.

**A square example.** Put four successive vertices along three adjacent sides of the unit square. Single edges contribute 3. Either two-edge interval contributes the positive correction \(1-\sqrt{2}/2\) before its negative sign: its three-vertex path has log rank one on every nontrivial cut and hence Gaussian cut integral equal to half its right-isosceles triangle perimeter. For the length-three path, its alternating convex hulls are the opposite diagonals, which intersect, so its correction is zero. The answer is \(3-2(1-\sqrt{2}/2)=1+\sqrt2\), not the value 3 obtained from three independent shared indices.

The [pinned OpenAI source](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/Arithmetic-tensor-geometry-December-11-2026/build/main.tex) already defines the Gaussian normalization and treats shared-index and perimeter cases, with Zhou and Bryant–Tupper credited there. Graph-state cut rank and convex perimeter geometry are classical. The calculation here is for planar path graph states and makes no assertion for general graphs, characteristic two, or the asymptotic spectrum. AI-assisted research with independent AI verification; not human peer reviewed.
