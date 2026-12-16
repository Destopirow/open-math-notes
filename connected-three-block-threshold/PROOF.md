# Sharp edge bound for a connected three-vertex inseparable set

[Devine, arXiv:2612.22879v1, §7 Problem 7.2](https://arxiv.org/html/2612.22879v1) asks whether degree bounds forcing \(k\)-blocks also force a connected \((<k)\)-inseparable set of at least \(k\) vertices. We answer its \(k=3\) case, also the \(k=3\) case of [Carmesin–Diestel–Hamann–Hundertmark, Problem 1](https://arxiv.org/pdf/1305.4557v4#page=5).

**Theorem.** For every \(n\ge2\), the maximum number of edges in a finite simple \(n\)-vertex graph without a connected \((<3)\)-inseparable set of at least three vertices is
\[
 \left\lfloor\frac{3n-4}{2}\right\rfloor.
\]
Inseparability is in the ambient graph: no deletion of at most two other vertices separates a pair in the set. Connected means the set induces a connected subgraph. No maximality of the set is required.

In particular, for unrestricted nonempty simple graphs the sharp average-degree and minimum-degree guarantees are both 3, as for the existence of an ordinary 3-block. The equality examples for the edge and average-degree claims are Devine's known construction at \(k=3\); the new part is the upper bound with induced connectivity. The only possible positive case at \(n=3\) is the triangle; the edge formula starts at \(n=2\), not at the single isolated vertex.

## 1. Reduce to a path and use the real edges of a skeleton

A connected induced set of order at least three contains a length-two path on distinct vertices. The three vertices of a path \(u,v,w\) are inseparable precisely when its endpoints \(u,w\) are: the edges settle the other two pairs. Thus it suffices to forbid these triples.

For a simple 2-connected block \(H\) of order at least three, use its reduced SPQR tree with Q nodes suppressed into the real edges. We use the standard description from triconnected decomposition ([Hopcroft–Tarjan](https://doi.org/10.1137/0202012), [Gutwenger–Mutzel, §2](https://doi.org/10.1007/3-540-44541-2_8)). Each tree edge pairs two virtual edges, each real edge occurs exactly once, S skeletons are cycles, P skeletons consist of at least three parallel edges between two terminals, and R skeletons are simple 3-vertex-connected graphs of order at least four. There are no S–S or P–P links. Since \(H\) is simple, a P skeleton has at most one real edge. The decomposition glues pairs of terminals by two-vertex sums and deletes the paired virtual edges. Therefore, with \(v_t\) and \(r_t\) denoting the vertex count and real edge count in skeleton \(t\),
\[
 n_H-2=\sum_t(v_t-2),\qquad e(H)=\sum_t r_t .
\]
An expanded virtual edge has a path between its terminals; for one skeleton, different such expansions intersect only at their shared skeleton endpoints. These are standard properties of the decomposition. They follow from taking the branches of the skeleton node in the tree of two-vertex sums, each attached at only its own pair. Existence of a path also follows recursively because removing the one parent edge from an S, P or R skeleton leaves a path between its ends, and its remaining virtual edges can be expanded farther down the branch.

The following observations assume no connected inseparable triple in \(H\).

- Every pair of vertices of an R skeleton is \((<3)\)-inseparable in \(H\). Three internally disjoint paths in the skeleton lift through the distinct virtual-edge expansions. For adjacent endpoints, include the edge separately and use Menger in the skeleton with that edge removed: deletion of any other single vertex leaves a 2-connected skeleton before the edge is removed, so the edge is not a bridge there. Thus all **actual** edges of \(H\) with both ends in an R skeleton form a matching; otherwise two incident actual edges give a forbidden triple. This counts the real edges of this skeleton and also a real edge of any neighboring P skeleton attached across the corresponding virtual pair.
- The two terminals of a P skeleton are \((<3)\)-inseparable, since its distinct parallel edges expand to internally disjoint terminal paths. Thus the endpoints of every virtual S side are inseparable by its R or P neighbor.
- An S triangle has at most one side that occurs as an actual edge of \(H\). If it had two, they would form a path and its remaining endpoint pair would be inseparable, as it is either an actual edge or a virtual S side. In particular that S node has degree at least two in the tree. A neighboring P node with a real edge makes the associated S side an actual edge. Only this implication, not a converse characterization of all such sides, is needed.

## 2. Charge the real edges

Write the excess \(e(H)-3(n_H-2)/2\) as \(\sum_t[r_t-3(v_t-2)/2]\). Remove all R nodes and all P nodes with an R neighbor from the SPQR tree. Assign the one real edge, if present, of each removed P node to exactly one adjacent R. These assigned edges and each R node's own real edges are distinct and form a matching inside that R skeleton. The assigned edge belongs to a distinct virtual-edge position there, and an edge is not assigned again to another R. Thus each R contributes at most
\[
 \lfloor v_t/2\rfloor-3(v_t-2)/2\le-1.
\]
The removed P nodes contribute nothing else.

All remaining nodes are S or P; each remaining P still has all its original neighbors, which are S nodes. Use \(d_t\) for the degree in the **original** SPQR tree. For each retained P with degree \(d\) and \(r\in\{0,1\}\) real edges, keep \(1-d/2\) at P and give
\[
 \eta=(1+r)/d-1/2
\]
to each S neighbor; these charges sum to \(r\). The minimum size of a P skeleton gives \(d\ge3-r\). Hence if \(r=0\) the credit is negative, and if \(r=1\) it is at most \(1/2\); a positive credit necessarily comes from a distinct actual side of the S skeleton.

For an S cycle with \(v\) vertices, original degree \(d\), and \(a\) neighbors removed, its initial excess is \(3-v/2-d\). If \(v\ge4\), the total after credits is at most \(3-v/2-d+(d-a)/2\le1-d/2-a/2\). If \(v=3,d=2\), its single real side rules out any further actual side, so all credits are nonpositive and excess is at most \(-1/2\). If \(v=3,d=3\), at most one credit can be positive, so excess is at most \(-1\). These last two bounds are \(1-d/2-1/2\) in each case.

If there were no R, the budgets sum to at most \(\sum_t(1-d_t/2)=1\). Otherwise, for each retained tree component there are \(b\ge1\) original links to removed nodes, all at S nodes. Summing \(1-d_t/2\) over that component gives \(1-b/2\). A boundary S saves at least another \(1/2\) by the preceding estimates, so every retained component contributes at most zero. In either case \(e(H)\le3(n_H-2)/2+1\).

## 3. Cutvertices, singletons, and sharpness

A triple inseparable in a block remains so in the full graph: adding vertices and edges cannot create a separator for a previously inseparable pair. The block bound thus applies to every block of a counterexample. A bridge with its endpoints also satisfies \(e(H)\le 3(n_H-1)/2-1/2\), with equality. For any connected component with \(n_C\ge2\) vertices, the block-cutvertex tree gives \(\sum_H(n_H-1)=n_C-1\); summing block bounds yields \(e(C)\le3n_C/2-2\). A singleton contributes no edges. Sum over components to conclude \(e(G)\le3n/2-2\) whenever at least one component has an edge. If there are no edges, the bound is immediate for \(n\ge2\); integrality gives the floor.

For sharpness take exactly [Devine's Construction 3.1 and Lemma 3.2 at \(k=3\)](https://arxiv.org/html/2612.22879v1#S3): two vertices with a common real edge, \(\lfloor(n-2)/2\rfloor\) internally disjoint **length-three** paths between them, and a leaf at either endpoint if \(n\) is odd. This graph has the stated number of edges and is already 3-block-free. Indeed, any inseparable triple would need an internal or leaf vertex, which is inseparable only from its actual neighbors by the degree bound. A leaf has only one neighbor. The two neighbors of a path internal vertex are not inseparable: the other internal vertex has degree two and is not adjacent to the first terminal. The edge count tends to average degree 3 as \(n\to\infty\), and the even-order examples for \(n\ge4\) have minimum degree 2. For the fixed-order minimum-degree statement, cycles of every length \(n\ge4\) supply the same lower witness, while at \(n=3\) minimum degree 2 forces a triangle.

Carmesin–Diestel–Hamann–Hundertmark's Theorem 4.6 already supplied a connected **maximal** 3-block in the 2-connected minimum-degree-3 subcase. Their Example 6 and Devine's construction supply old sharpness for the relevant thresholds. We assert neither a connected maximal block in general, nor a result for \(k\ge4\).

AI research agents developed and independently checked this work. It has not been peer reviewed by humans.
