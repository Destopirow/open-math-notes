# Exact Gaussian cut geometry for tree graph states

Extend the [original ATG Gaussian integral on path graph states](README.md) to a tree with arbitrarily placed planar vertices. For a nonempty connected edge-subtree \(S\), write \(D_S\) for the Minkowski difference of the convex hulls of its two bipartite vertex classes, and \(\Delta(S)=\tfrac12[\operatorname{perim}(\operatorname{conv}(D_S\cup\{0\}))-\operatorname{perim}(D_S)]\). The exact integral is
\[
  \sum_{S\ \mathrm{connected},\, |E(S)|\ge1}(-1)^{|E(S)|-1}\Delta(S).
\]

**Pointwise tree identity.** At a threshold cut the retained crossing graph is a forest. Its graph-state binary cross rank is the maximum matching size: a matching witnesses a nonzero minor because in a forest any perfect matching on a fixed vertex subset is unique, and any nonzero minor supplies a matching. Root the original tree and let \(x_e\in\{0,1\}\) mark whether \(e\) crosses. For a vertex \(v\), in its retained rooted subtree let \(M_v\) be the matching number, let \(U_v\) be the optimum when \(v\) must remain unmatched, and put \(f_v=M_v-U_v\). Because \(U_v=\sum_w M_w\) over children, \(f_v\in\{0,1\}\) is the Boolean OR of the events \(x_{vw}(1-f_w)=1\). Hence
\[
 f_v=1-\prod_{w}(1-x_{vw}(1-f_w)),\qquad M_{\rm root}=\sum_v f_v .
\]
Expand over disjoint child variables. A monomial in \(f_v\) chooses branches attached to \(v\) and a possibly empty connected continuation in each. For \(j\) chosen branches the OR sign is \((-1)^{j+1}\); a chosen nonempty descendant factor contributes minus its \(f_w\), giving sign \((-1)^{|E(S)|-1}\) in total. Each nonempty connected subtree is counted once, at its highest vertex. Its monomial requires every edge to cross the **same** threshold; this is precisely alternation between the two color classes, so the Gaussian/Cauchy calculation in the path paper gives \(\Delta(S)\).

**Term counts and a representation obstruction.** If the original tree has \(\ell\) leaves, each subtree has at most \(\ell\) leaves: extend its leaves outward to different original leaves in disjoint branches where needed. A subtree is determined by the minimal connected paths joining its leaf set. There are thus at most \(\sum_{j=2}^{\ell}\binom nj\) nontrivial terms. Conversely the unique multilinear expansion on Boolean crossing indicators has all the displayed connected terms nonzero. Any crossing pattern can be realized by propagating signs on a tree. For universality after Gaussian integration itself, place vertices on one of two points according to those signs. Every nonempty concurrence term then has value the common point distance exactly when all its edges cross, and zero otherwise. Thus the same basis obstruction follows after integration. A full binary tree of maximum degree three has exponentially many connected subtrees by varying its outer leaf edges above a fixed connected core. This is **not** a hardness claim for algorithms or other formula bases: regrouping a star already gives just one convex-hull term.

## A shorter formula for caterpillars

Let \(v_1,\ldots,v_s\) be the spine, and let \(C_i\) be the convex hull of \(v_i\) and its pendant leaves. A spine vertex is active at a cut if it has a crossing leaf edge. In a maximum matching, move each active spine vertex to one of its own available leaves: an unmatched such vertex would improve the matching, and otherwise exchanging its spine match for its leaf preserves cardinality without displacing any earlier leaf match. What remains is the crossing matching problem on the unmarked spine with the **original** edges, not edges added across removed vertices. The contribution of the active events integrates to \(\tfrac12\sum_i\operatorname{perim}(C_i)\).

For each contiguous spine edge interval \([i,j]\), let \(D_{ij}\) be the Minkowski difference of the convex hulls formed by alternating unions of \(C_i,\ldots,C_{j+1}\). If all spine edges in the interval cross and none of its vertices is active, each entire \(C_i\) stays on its center's side. The two alternating cluster hulls are separated by the one common threshold. Integrating the signed path expansion thus gives
\[
 \tfrac12\sum_{i=1}^{s}\operatorname{perim}(C_i)
 +\tfrac12\sum_{i\le j<s}(-1)^{j-i}
 [\operatorname{perim}(\operatorname{conv}(D_{ij}\cup\{0\}))-\operatorname{perim}(D_{ij})].
\]
There are \(O(s^2)\) geometric terms independent of the number of leaves per spine vertex; this is not a comparison of total running time to an optimized geometric sweep. For centers \((0,0),(2,0)\), two left leaves \((0,\pm1)\) and one right leaf \((2,1)\), the two star half-perimeters sum to 3. The difference segment has perimeter 6, and adding the origin gives perimeter \(3+\sqrt8+\sqrt5\), yielding \((3+\sqrt8+\sqrt5)/2\) rather than the independent-edge value 5.

This is a direct evaluation of the original Gaussian cut observable, not an asymptotic graph-state rank result. Graph-state cut rank, tree matching recursion, Möbius inversion and convex perimeter geometry are classical. AI-assisted research with independent AI verification; not human peer reviewed.
