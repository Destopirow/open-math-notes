# Cut-vertex ownership for property (P), with a block-graph characterization

Let \(G\) be finite, simple and undirected. A witness for property (P) is an invertible real symmetric matrix \(A\) of exact off-diagonal support \(G\) with \(\operatorname{diag}(A^{-1})=0\), equivalently with all its single-vertex principal deletions singular. The diagonal of \(A\) is free. A witness is **regular** if the differential of \(A\mapsto\operatorname{diag}(A^{-1})\) is onto when all supported off-diagonal and diagonal entries may vary. It is **diagonally regular** if the differential is onto just in the physical diagonal directions with all edge weights fixed. Its diagonal Jacobian is \(-A^{-1}\circ A^{-1}\), with entrywise product understood.

**Theorem.** A block graph has (P) if and only if its vertices can be partitioned into edges and triangles. Every such graph has a rational diagonally regular witness. Consequently every same-vertex-set supergraph has (P), and one can realize any batch of sufficiently small prescribed nonzero new edge weights while **keeping the original edge weights of the witness fixed**. A linear-time algorithm decides the block-graph condition and finds a factor. The empty graph is accepted with its invertible \(0\times0\) matrix; isolates in a nonempty graph are obstructions.

The new equivalence is between the matrix condition and a familiar factor condition; the factor itself is not new. The perturbation argument is the usual implicit function theorem, used for perfect-matching graphs by [Arunkumar–Jerisha, arXiv:2608.02107v1](https://arxiv.org/html/2608.02107v1). The edge-addition result here is for block-graph seeds of [Raickwade, arXiv:2612.24884v1, Conjecture 2](https://arxiv.org/html/2612.24884v1), not for arbitrary seeds. What drives both directions is the following exact shared-vertex rule.

## A cut vertex has exactly one owner

Let the pieces \(G_i\) have only one common vertex \(v\), with pairwise intersections exactly \(\{v\}\), their private vertex sets disjoint, and with no edges of \(G\) besides those of the pieces. Then
\[
 G\text{ has (P)}
 \quad\Longleftrightarrow\quad
 \exists i_0:\ G_{i_0}\text{ has (P)}\ \text{and each }G_i-v,\ i\ne i_0,\text{ has (P)}.
\]
Call \(i_0\) the owner. The statement is equally valid with regular witnesses throughout, and with diagonally regular witnesses throughout.

Indeed, let \(A\) witness (P), and let \(B_i\) be the principal matrix on \(G_i-v\). The principal deletion \(A(v)=\bigoplus_i B_i\) is singular. Its nullity is at most one because deleting a row and column from an invertible matrix lowers rank by at most two. Thus its nullity is exactly one, and exactly one \(B_{i_0}\) is singular while all other \(B_i\) are invertible. Eliminate those other blocks by Schur complement; the surviving effective \(A_0\) on \(G_{i_0}\) differs from its principal matrix only in the entry at \(v,v\). Write \(c_i\) for the private-to-\(v\) coupling column of branch \(i\), \(D=\bigoplus_{i\ne i_0}B_i\) and \(W_0=A_0^{-1}\). The owner inverse block is \(W_0\), so it is hollow. The other diagonal blocks of \(A^{-1}\) are
\[
 B_i^{-1}+(W_0)_{vv}(B_i^{-1}c_i)(B_i^{-1}c_i)^T.
\]
At the witness \((W_0)_{vv}=0\). This proves necessity; it also shows that which branch owns \(v\) is determined by the witness. Conversely choose witnesses \(A_0\) and \(B_i\), realize each original nonowner coupling \(c_i\) with arbitrary nonzero weights at its required entries, and set the physical \(a_{vv}\) to \((A_0)_{vv}+\sum_{i\ne i_0}c_i^TB_i^{-1}c_i\). This gives the stated Schur complement, invertibility and hollow inverse. A piece consisting only of \(v\) cannot be the owner, but its empty deletion is allowed.

For regularity, \((A_0,(B_i,c_i)_{i\ne i_0})\) is a smooth local coordinate system using only supported entries. More importantly, it restricts to a local coordinate system on the **fixed-edge, physical diagonal** subspace: the only change of one diagonal coordinate is
\[
(A_0)_{vv}=a_{vv}-\sum_{i\ne i_0}c_i^TB_i^{-1}c_i,
\]
a triangular unit-Jacobian change when all \(c_i\) and other off-diagonal entries are held fixed. In either space the owner output is \(g_0=\operatorname{diag}(W_0)\), and each nonowner output is \(g_i+g_0(v)k_i\), where \(g_i=\operatorname{diag}(B_i^{-1})\) and \(k_i=\operatorname{diag}((B_i^{-1}c_i)(B_i^{-1}c_i)^T)\). At the witness \(g_0(v)=0\). Subtracting the fixed multiples \(k_i\,dg_0(v)\) from the differential rows leaves exactly the direct product of the local differentials on independent coordinate blocks; the coupling variables then contribute zero. Hence pointwise regularity, either full or diagonal-only, is equivalent to the corresponding regularity of the local witnesses. In particular, for \(W=A^{-1}\),
\[
\det(W\circ W)=\det(W_0\circ W_0)\prod_{i\ne i_0}\det(B_i^{-1}\circ B_i^{-1}).
\]
This formula uses the unit triangular coordinate change and unit row operations, with the same permutation of vertices for domain and range. Empty factors are interpreted as \(1\).

## Ownership along a forest of pieces

More generally suppose pieces overlap only at individual shared vertices, and the incidence graph of pieces versus shared vertices is a forest. There is an exact test: assign each shared vertex to exactly one incident piece, retain all private vertices and the owned shared vertices in each piece, and require each of these induced retained pieces to have (P). The union has (P) exactly when such an assignment exists. Replacing (P) by existence of a regular witness, or a diagonally regular witness, gives the same equivalence with that requirement on the retained pieces.

For proof, take a leaf piece of a nontrivial incidence tree; shared-vertex nodes initially have degree at least two. It meets the rest only at its unique incident shared vertex \(v\). Apply the shared-vertex rule to the leaf and rest. If the leaf owns \(v\), apply induction after deleting \(v\) from the rest. If the rest owns \(v\), the leaf loses \(v\) and induction handles the rest, including the choice of which incident piece owns \(v\) there. If the rest contains only one remaining occurrence of \(v\), it is private there and therefore necessarily retained. Each stage reduces the forest, and an induced retained piece can be disconnected or empty without changing the argument. Components with disjoint vertex sets are combined by block diagonal matrices, with independent differentials. This proves all three versions.

## Block graphs, factor, algorithm, and edge additions

Use the usual block-cut forest, with every bridge a two-vertex clique block and each isolated vertex a one-vertex block. In a block graph every retained piece is a clique. The empty clique passes and the singleton fails. For a clique of size \(q\ge2\) choose the rational hollow inverse \(W=J_q-I_q\) of \(A=J_q/(q-1)-I_q\). This \(A\) has exact clique support and is diagonally regular since \(W\circ W=W\) is invertible. Assigning no singleton retained block is therefore exactly the criterion for (P), for regularity, and for diagonal regularity. The construction can be welded with rational edge values and rational diagonal corrections.

Each retained clique of size at least two is partitioned into pairs, with one triangle if its size is odd. Conversely every edge and every triangle of a factor lies in one block. Assign each cut vertex to the block containing its factor piece; every private vertex remains in its only block, and the retained vertices in each block then partition into whole factor pieces and do not form a singleton. Equivalently this is existence of a perfect 2-matching on a block graph: each edge or cycle in a perfect 2-matching lies in one clique block, and its vertices can be repartitioned there into edges and at most one triangle. For related prior treatments of the edges-and-cycles factor, including on block graphs, see [Bagan–Duchêne–Gledel–Lehtilä–Parreau, Algorithmica, Theorem 3.8](https://doi.org/10.1007/s00453-024-01280-x). Tree perfect-matching characterizations and earlier results for specific unicyclic classes remain prior.

For a linear-time test, root each incidence tree at a block and pass feasibility messages from the leaves. Each message is conditioned on the bit saying whether an incident cut vertex belongs to the parent block. At a cut vertex the sum of its ownership bits must be exactly one; the count of child bits need only track \(0,1,\ge2\). At a block, combine its private-vertex count, the parent bit if any, and the child ownership bits, truncating at two; accept zero or at least two. Each incidence costs a constant number of Boolean operations and backtracking recovers the assignment and factor. Use [Tarjan's linear-time biconnected decomposition](https://doi.org/10.1137/0201010) to build the tree. The time statement is for the graph decision and factor, not for bit complexity of constructing a perturbed numerical matrix.

Finally take a diagonally regular witness and use the designated new edge entries as independent parameters, initially zero. The implicit function theorem solves the inverse-diagonal equations by varying **only** the physical diagonal entries of \(A\). Invertibility is open, unrequested missing edges stay zero, and old weights are unchanged. Choose the new entries jointly small and nonzero. No assumption on the new graph's blocks is needed. The derivative remains onto in a small neighborhood. This also proves sufficiency from any spanning edges-and-triangles factor without the block assumption, by starting from a disjoint collection of regular edge/triangle blocks; the necessity proved here is specific to block graphs.

## Scope outside block graphs

The same owner rule applies to arbitrary blocks; in particular if all blocks are split, (P) implies full regularity using the split-core theorem on each induced retained piece. That observation requires the separate split-graph result and does not give the count-only decision algorithm or diagonal-only assertion for arbitrary split blocks.

For a negative boundary example, identify a degree-three vertex of two copies of \(K_4-e\). The resulting chordal graph has minimum degree at least two and every vertex lies in a triangle. Deleting the shared vertex from either piece gives \(P_3\), which lacks (P) by the leaf-neighbor deletion (or the tree perfect-matching criterion). Thus no owner can work and the graph lacks (P). This is not a failure of the edge-addition conjecture, whose premise is that the seed already has (P).

Prior joining results such as [Sharma–Panda, LAA 731 (2026)](https://doi.org/10.1016/j.laa.2025.11.009) add a bridge between *disjoint* graphs. [Arunkumar–Samanta, arXiv:2512.10590v1, Definition 3.1 and Theorem 3.4](https://arxiv.org/html/2512.10590v1) explicitly start with a disjoint union and add edges between designated vertices of different pieces. This is a different operation from identifying a shared vertex, for which only one side can retain ownership. The threaded-union section is cited to v1 (it is not in v2 or v3).
