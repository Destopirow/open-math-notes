# Property (P) on split graphs and edge additions from split seeds

All graphs are finite, simple and undirected, and all matrices are real symmetric. For a graph \(G\), property (P) means that there is an invertible matrix \(A\) whose off-diagonal support is exactly \(E(G)\) and such that every principal deletion \(A(i)\) is singular. By the cofactor identity this is equivalent to \(\operatorname{diag}(A^{-1})=0\); diagonal entries of \(A\) are free. Call a witness **regular** if
\[
 A\longmapsto \operatorname{diag}(A^{-1})
\]
has surjective differential on the real linear space with zeros at the forbidden off-diagonal positions, allowing all current edges and all diagonals to vary.

**Theorem.** Let \(G\) be a split graph. Repeatedly delete a leaf (a degree-one vertex) and its neighbor, in any order, until no leaf remains. Then \(G\) has property (P) exactly when the remainder has no isolated vertex; the empty remainder is accepted. Every such \(G\) has a regular witness. In particular every same-vertex-set supergraph of a split graph with (P) has (P), whether or not the supergraph is split. The extension assertion also applies whenever a graph strips to a split graph with (P).

This proves the split-seed case of [Raickwade, arXiv:2612.24884v1, Conjecture 2](https://arxiv.org/html/2612.24884v1), which asks for **every** one-edge addition at each noncomplete (P) seed (Definition 1.4); Conjecture 3 asks only for existence of one such edge. The theorem does not address arbitrary seeds. [Howlader–Raickwade–Sivakumar, Theorem 2.3](https://doi.org/10.1016/j.laa.2025.02.024) already gives the leaf-and-neighbor equivalence, restated as Raickwade's Theorem 2.2(i). [Arunkumar–Jerisha, arXiv:2608.02107v1](https://arxiv.org/html/2608.02107v1) already proves (P) for all graphs with a perfect matching using the implicit function theorem. [Arunkumar–Pahari–Samanta, arXiv:2608.10661v1, Theorems 3.2 and 4.2](https://arxiv.org/html/2608.10661v1) prove join and \(H\)-join constructions from existing (P) factors of suitable orders, not the classification of arbitrary split graphs. The contribution is the leafless split-core test and the regular realizations that make the old perturbation principle applicable to all these seeds, including those without perfect matchings.

## 1. Leaf reduction and lifting

For completeness, let \(p\) be a leaf, \(h\) its neighbor, \(Q\) the matrix on the remaining vertices, and \(B=A^{-1}\). If \(B\) is hollow (zero on the diagonal), \((AB)_{pp}=1\) gives \(B_{hp}=1/A_{ph}\). Then \((AB)_{ph}=0\) gives \(A_{pp}=0\), and \((AB)_{p,r}=0\) gives \(B_{h,r}=0\) for all remaining \(r\). On the remaining block \(QB_{RR}=I\), so \(Q^{-1}=B_{RR}\) is hollow. Conversely, given an invertible witness \(Q\), order vertices as \(p,h,R\) and set
\[
 A=\begin{pmatrix} a&b&0\\b&d&c^T\\0&c&Q\end{pmatrix},\qquad
 b\ne0,\quad a=0,\quad d=c^TQ^{-1}c,
\]
where \(c\) has exactly the required incidences to \(h\). The leading two-by-two Schur complement is \(\begin{pmatrix}0&b\\b&0\end{pmatrix}\); its inverse is hollow, with \(hh\) entry zero. Thus the bottom inverse block is \(Q^{-1}\) and \(A\) is a witness.

If \(Q\) is regular, keep \(b,c\) fixed and use the local coordinates \(a,\tilde d=d-c^TQ^{-1}c,Q\). The first two inverse diagonal outputs depend only on \(a,\tilde d\); their two-by-two Jacobian has diagonal zero and off-diagonals \(-1/b^2\). On the submanifold \(a=\tilde d=0\), the remaining outputs equal \(\operatorname{diag}(Q^{-1})\). The full Jacobian is consequently surjective. This also holds on the empty remainder using the \(0\times0\) invertible matrix, determinant \(1\), and the vacuous map to \(\mathbb R^0\). A nonempty graph with an isolate has no witness: the isolate is a scalar block and its inverse diagonal entry cannot vanish. Thus leaf reduction preserves (P), and lifting preserves regularity.

## 2. Schur chart

A leafless split remainder with no isolates has a clique on \(q\) vertices and an independent part \(I\); each vertex of \(I\) has at least two clique neighbors. Use
\[
 A=\begin{pmatrix}D&C\\ C^T&H\end{pmatrix},\qquad
 A_0=H-C^TD^{-1}C,\qquad B_0=A_0^{-1},
\]
initially with \(D\) diagonal invertible and \(c_i^T\) the rows of \(C\). If \(B_0\) is hollow and \(d_i=-c_i^TB_0c_i\ne0\), the core inverse block is \(B_0\), and the \(i\)-th independent inverse diagonal entry is \(d_i^{-1}+d_i^{-2}c_i^TB_0c_i=0\). Thus \(H=A_0+C^TD^{-1}C\) constructs a witness **provided all required edges remain nonzero and no forbidden positions are filled**.

In the coordinates \((D,A_0)\) with \(C\) fixed, the core outputs are independent of \(D\), and the independent outputs have diagonal Jacobian entries \(1/d_i^2\) with respect to \(D\) at the witness. The core directions from changing the diagonal of \(A_0\) have Jacobian \(-B_0\circ B_0\), with \(\circ\) entrywise multiplication. Thus an invertible \(B_0\circ B_0\) suffices for regularity when changing \(D\) in the chart creates no forbidden core entries. If the core is a clique all symmetric \(A_0\) directions are allowed, so one can alternatively realize an arbitrary core linearization \(v\) by taking \(\delta A_0=-A_0\operatorname{Diag}(v)A_0\). Neither argument assumes the diagonal directions of the **physical** matrix \(A\) suffice for every witness.

## 3. Leafless split cores

The cases \(q\le1\) give only the empty graph under the no-isolate/no-leaf assumptions. We handle all larger cliques.

**At least four clique vertices.** Choose a generic hollow invertible symmetric \(q\times q\) matrix \(B_0\) and generic allowed entries of \(C\). The permitted entries of \(C\) and of \(B_0\) can all be chosen nonzero. Invertibility of \(B_0\) (and of \(B_0\circ B_0\), if desired) is witnessed by blocks of edges and, at odd size, one triangle. For every row \(i\), the quadratic \(c_i^T B_0c_i\) is not identically zero, since its support has at least two entries. It remains to show that the clique edges in \(H\) are not forced to disappear.

Fix a clique pair \(k,l\). If some row has both \(k,l\) and a third neighbor, then \(-c_{ik}c_{il}/(c_i^TB_0c_i)\) depends nontrivially on that row's third variable: its numerator is independent of that variable and the denominator has a generic nonzero linear coefficient in it. Other contributions do not involve that variable. Otherwise the participating rows all have support exactly \(\{k,l\}\); if there are \(m_{kl}\) such rows then
\[
 H_{kl}=(B_0^{-1})_{kl}-\frac{m_{kl}}{2(B_0)_{kl}}.
\]
If \(m_{kl}=0\), use a block hollow \(B_0\) with \(kl\) its own edge block, and matching edges and possibly one triangle on the remaining vertices, to show \((B_0^{-1})_{kl}\) is not identically zero. If \(m_{kl}>0\), an identity would require \((B_0)_{kl}(B_0^{-1})_{kl}\equiv m_{kl}/2\). Put \(k,l\) in distinct blocks of an invertible hollow packing (edge blocks for even size; one triangle and edges for odd size, which is at least five). The product is zero on that packing, a contradiction. These evaluation matrices need only be invertible, since the rational identity in this last step has already been multiplied by \((B_0)_{kl}\). There are finitely many conditions, each a nonzero polynomial after clearing invertible denominators, so a simultaneous real choice exists (and can be taken rational). The clique permits the full Schur chart.

**Two clique vertices.** Each independent row sees both vertices. With \(B_0=\left(\begin{smallmatrix}0&1\\1&0\end{smallmatrix}\right)\) and rows \((1,1)\), \(H_{12}=1-|I|/2\), nonzero unless \(|I|=2\). For that exception use \(D=0,\ C=\left(\begin{smallmatrix}1&1\\1&2\end{smallmatrix}\right)\) and \(H=C^T\left(\begin{smallmatrix}0&1\\1&0\end{smallmatrix}\right)C\); \(H_{12}=3\). The inverse has top block \(-\left(\begin{smallmatrix}0&1\\1&0\end{smallmatrix}\right)\), bottom block zero, and cross block \(C^{-T}\). The entrywise square of this cross block is \(\left(\begin{smallmatrix}4&1\\1&1\end{smallmatrix}\right)\), invertible, so the square of the entire inverse entrywise is invertible by block elimination. This witness is regular already in the physical diagonal directions. The exceptional graph has a perfect matching, so its existence alone was previously known.

**Three clique vertices.** If any independent row sees all three, varying its third coordinate as above works for every pair. If none does, write \(m_{kl}\) for the multiplicities of rows of each two-neighbor type. A hollow three-by-three invertible matrix with all three off-diagonals nonzero has \((B_0^{-1})_{kl}=1/(2(B_0)_{kl})\) for \(k\ne l\). Thus the plain clique chart works if no \(m_{kl}=1\). If some \(m_{kl}=1\), rename that pair \(1,2\) and move its unique neighbor \(z\) into a four-vertex core. In order \(z,1,2,3\), prescribe
\[
 B_0=
 \begin{pmatrix}
 0&s&1-s&t\\s&0&0&\beta\\1-s&0&0&-\beta\\t&\beta&-\beta&0
 \end{pmatrix},
 \qquad t\beta\ne0 .
\]
The cross block for the partition \((1,2)\mid(z,3)\) has determinant \(-\beta\) and the leading block is zero, so \(B_0\) is invertible. Also \(B_0(0,1,1,0)^T=e_z\); the \(z\) row of \(A_0=B_0^{-1}\) is therefore exactly \((0,1,1,0)\), with \(z3\) the only forbidden off-diagonal edge in the core. Solving \(B_0x=y\) gives hub entries
\[
 (A_0)_{12}=(2s-1)t/\beta,\qquad
 (A_0)_{13}=(1-s)/\beta,\qquad
 (A_0)_{23}=-s/\beta .
\]
The remaining independent rows see only hubs of type \(13\) or \(23\). Use entries one on their support. Their Schur diagonals are respectively \(-2\beta,+2\beta\), and the corrected \(H\)-entries at \(12,13,23\) become
\[
 (2s-1)t/\beta,\qquad
 (1-s-m_{13}/2)/\beta,\qquad
 (-s+m_{23}/2)/\beta.
\]
Choose \(t=\beta=1\) and avoid the three listed vanishing values of \(s\). The row and column of \(z\) are unaffected by the Schur correction, even as \(D\) varies, so the \(z3\) position remains forbidden throughout the chart. Finally the squared cross block for \((1,2)\mid(z,3)\) is
\[
 \begin{pmatrix}s^2&\beta^2\\(1-s)^2&\beta^2\end{pmatrix},
\]
whose determinant is \(\beta^2(2s-1)\ne0\); its leading block is still zero. Thus \(B_0\circ B_0\) is invertible and the chart proves regularity at the exceptional core too.

## 4. All designated new edges at once

At a regular witness on \(n\) vertices choose \(n\) allowed-entry coordinates whose columns span the differential. Give the designated new edges their own independent real parameters, initialized at zero. The other missing entries are held at zero; all unused allowed coordinates are fixed at their witness values. The finite-dimensional implicit function theorem varies the selected \(n\) coordinates so that the inverse diagonal remains zero for **every sufficiently small vector of new parameters**. By shrinking the neighborhood, invertibility and all old nonzero entries persist. Choose all designated new values nonzero. This constructs the exact requested supergraph even if it is not split; the old derivative minor persists as well by continuity. The argument is local in edge weights and does not prescribe arbitrarily large entries.

For a small example beyond perfect matching, in the exceptional three-hub chart take \(m_{13}=m_{23}=2,\ s=2,\ t=\beta=1\). The eight-vertex graph has five independent vertices (including \(z\)) and three hubs, so no perfect matching. Its integer core in order \(z,1,2,3\) is
\[
 H=\begin{pmatrix}0&1&1&0\\1&1&3&-2\\1&3&5&-1\\0&-2&-1&0\end{pmatrix},
\]
with the two rows of each of the types described above. The exact determinant is \(16\) and all principal one-deletion determinants vanish. If the type-\(13\) vertices are \(a_1,a_2\) and the type-\(23\) vertices \(b_1,b_2\), adding **both** \(a_1b_1,a_2b_2\) produces a non-split graph: \(a_1,1,2,b_1\) induce a four-cycle. The theorem gives (P) for this supergraph, not merely for the seed. An independent checker verifies the seed's determinant, support and differential, along with the other small fixtures.
