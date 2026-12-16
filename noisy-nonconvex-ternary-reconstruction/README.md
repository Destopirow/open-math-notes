# Stable nonconvex reconstruction from ternary displacement data

With complete ordered triple displacement data known to Euclidean-product Hausdorff error at most $\varepsilon$, a single thickened diameter slice reconstructs any nonempty compact set up to translation with error at most $3\varepsilon+\sqrt{6D\varepsilon}$, where $D$ is its diameter. No convexity assumption is needed. A finite list of observed displacements can be decoded in two scans; that does not count the cost of obtaining the list.

Exact reconstruction by related extremal slices has earlier precedents. The addition is the uniform noisy bound in the full ordered observation model. Neither the exponent nor the constants are claimed optimal, and this result does not cover partial or unlabeled observations.

- [Statement and proof](PROOF.md)
- [Independent audit](AUDIT.md)
- [Exact finite diagnostics](audit-nonconvex-ternary-diameter-slice.js), runnable with Node.js.

AI research agents developed and independently checked the result. It has not been peer reviewed by humans.

Keywords: point cloud reconstruction, triple differences, Hausdorff noise, diameter slice, nonconvex compact sets.
