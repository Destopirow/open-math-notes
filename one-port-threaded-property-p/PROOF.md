# Exact transfer of property (P) for arbitrary one-port threaded unions

Graphs are finite, simple and undirected. Property (P) means there is an invertible real symmetric matrix of exact off-diagonal graph support with hollow inverse, equivalently with all one-vertex principal deletions singular. The empty graph has (P). Take disjoint graphs \(G_i\), each with one distinguished vertex \(b_i\), and a graph \(H\) on their index set. The **threaded union** consists of the disjoint graphs and the edges \(b_i b_j\) for \(ij\in E(H)\). No vertices are identified.

**Theorem.** This union has (P) if and only if there is a subset \(U\subseteq V(H)\) such that
\[
 H[U]\text{ has (P)},\qquad
 G_i-b_i\text{ has (P) for }i\in U,\qquad
 G_i\text{ has (P) for }i\notin U.
\]
With such a choice, the thread edges with at least one endpoint indexed outside \(U\) can have arbitrary preassigned nonzero real weights. The thread edges inside \(U\) use a chosen witness for \(H[U]\); their weights are not freely prescribed by this theorem.

This gives a necessary and sufficient transfer criterion for the one-port problem raised in [Arunkumar–Samanta, arXiv:2512.10590v1, Definition 3.1 and Remark 3.18](https://arxiv.org/html/2512.10590v1). Their Theorem 3.4 proves sufficiency when the pieces have (P) and removing the bridges of \(H\) leaves cycles and isolated vertices. The research question appears at the end of §3.5; v2/v3 do not contain that threaded-union section. The case of a bridge already has earlier results: [Sharma–Panda, LAA 731, Theorem 5.3](https://doi.org/10.1016/j.laa.2025.11.009) gives the positive bridge join of two (P) graphs, recovered in [Raickwade v1, Proposition 5.4](https://arxiv.org/html/2612.24884v1); [Arunkumar–Samanta, arXiv:2608.09869v2, Proposition 1.5](https://arxiv.org/html/2608.09869v2) gives the two-state necessity at a bridge (both pieces, or both pieces with their incident endpoints deleted, have (P)). Neither a bridge nor the arbitrary thread relation is the operation of welding at an identified cut vertex. The result here is the transfer through **any** thread graph, including dense and cyclic threads and mixtures of the two local conditions. It is not a universal recognition algorithm for unrestricted \(H\) and \(G_i\), nor a multiple-port theorem.

## Necessity

Let \(A\) witness the union. Write \(D_i=A[G_i-b_i]\) and let \(U\) consist of the indices where \(D_i\) is invertible. If \(D_i\) is singular, its nullspace has dimension one and the root-coupling functional does not vanish on a nonzero null vector: otherwise a vector in \(\ker D_i\) perpendicular to that coupling would extend by zero to \(\ker A\), since other gadgets are connected only at \(b_i\). Thus the bordered principal matrix \(L_i=A[G_i]\) is invertible. Indeed its kernel equations force the root coefficient to be zero by pairing the inner equation with \(\ker D_i\), and then the private vector vanishes by the root equation. The root inverse diagonal of \(L_i\) is zero by the principal cofactor formula.

Since the only off-block couplings of \(L_i\) use its root, eliminating \(L_i\) gives **no** Schur correction on the remaining matrix. That principal remainder is therefore invertible with hollow inverse (the corresponding principal block of \(A^{-1}\)). In the reverse elimination, the principal inverse block on \(G_i\) is \((L_i-\tau_i e_{b_i}e_{b_i}^T)^{-1}\), where \(\tau_i\) is the root-only Schur correction from the invertible remainder (zero if the remainder is empty). It is hollow and only a diagonal position changed. Hence \(G_i\) has (P) for every \(i\notin U\). This does not require the entire principal matrix \(L_i\) of the original witness to be hollow-inverse.

Now eliminate all such indices. The remaining matrix is unchanged on its retained vertices, and its inverse is the principal block of \(A^{-1}\). Eliminate also the invertible \(D_i\) for \(i\in U\). The resulting matrix on roots has exact off-diagonal support \(H[U]\): each interior elimination changes only its own root diagonal. Its inverse is hollow by restriction. For each active interior the corresponding block of the inverse before this second elimination is
\[
 D_i^{-1}+(S^{-1})_{ii}(D_i^{-1}c_i)(D_i^{-1}c_i)^T ,
\]
where \(S\) is the effective root matrix and \(c_i\) is the root-to-private coupling column. Since \((S^{-1})_{ii}=0\), this shows \(D_i^{-1}\) is itself hollow. The two remaining requirements follow.

## Sufficiency and exact weights at inactive ports

Choose witnesses \(D_i\) for the active interiors and \(S\) for \(H[U]\); the root-to-private couplings \(c_i\) can be any fixed values of exact required support. Make the active root diagonal equal to \(S_{ii}+c_i^T D_i^{-1}c_i\), so \(S\) is its effective Schur complement. The resulting active matrix \(A_{\rm act}\) is invertible with hollow inverse by the formulas above.

For \(i\notin U\), let \(L_i\) be a full-gadget witness and \(L=\bigoplus_{i\notin U}L_i\). Let \(R\) be the inclusion matrix of the inactive root coordinate vectors on this block, and \(Q\) the corresponding inclusion of active root vectors on \(A_{\rm act}\). Then \(R^TL^{-1}R=0\) as an entire matrix: different columns have disjoint gadget support and each diagonal is zero. Use cross coupling \(V=R W Q^T\), with \(W\) equal to the prescribed inactive–active thread matrix. Set
\[
 Z=W Q^TA_{\rm act}^{-1} Q W^T,\qquad
 M=L+R T R^T ,
\]
where the off-diagonal entries of \(T\) supply the prescribed inactive–inactive thread weights (zero at nonedges), and \(\operatorname{diag}T=\operatorname{diag}Z\). The matrix \(L^{-1}R T R^T\) has square zero, so direct multiplication gives
\[
 M^{-1}=L^{-1}-L^{-1}R T R^T L^{-1},\qquad
 M^{-1}R=L^{-1}R,\qquad R^TM^{-1}R=0.
\]
This uses no inverse of \(T\). Eliminating \(M\) from \(\begin{pmatrix}M&V\\V^T&A_{\rm act}\end{pmatrix}\) gives exactly \(A_{\rm act}\). The inverse's remaining diagonal block is
\[
 L^{-1}+L^{-1}R(Z-T)R^T L^{-1}.
\]
Each row of \(L^{-1}R\) has at most one nonzero entry because there is a single root per disjoint gadget. Since \(Z-T\) has zero diagonal, the correction has zero diagonal. This completes the proof with all the prescribed weights valid. Either set of blocks may be empty. In particular, if every \(G_i\) has (P), choosing \(U=\varnothing\) gives (P) for arbitrary \(H\) and **all** prescribed nonzero thread weights; no regularity assumption on the input witnesses is needed.

If the local witnesses for some valid \(U\) are regular (surjective inverse-diagonal differential on their supported coordinates), their disjoint union on active interiors, active roots and full inactive gadgets is a regular (P) spanning seed; adjoining the other desired edges sufficiently small by the familiar IFT produces a regular witness on the full union. This last consequence is only an existence statement, not a claim about regularity at arbitrary fixed weights or necessity of regular local witnesses.

## Exact scope of the matching corollary

Once the local Boolean predicates are given, call an index **mandatory** if \(G_i\) fails (P) but \(G_i-b_i\) passes, **forbidden** if only \(G_i\) passes, and **optional** if both pass. An index with both failing makes the union impossible. Let \(H_{\rm allow}\) be \(H\) with the forbidden vertices removed. A matching in \(H_{\rm allow}\) saturating all mandatory vertices is always sufficient: take its endpoints as \(U\), and \(H[U]\) has a perfect matching and hence (P), by [Arunkumar–Jerisha, arXiv:2608.02107v1](https://arxiv.org/html/2608.02107v1). This is also necessary when every induced allowed subthread has (P) only if it has a perfect matching. For example this holds for bipartite \(H_{\rm allow}\) whose connected components each have cycle rank at most four, by [Arunkumar–Samanta, arXiv:2608.09869v2, Theorems 1.3–1.4](https://arxiv.org/html/2608.09869v2); induced subgraphs cannot increase the component cycle-rank bound. In these restricted cases the last step after the local predicates are known is an ordinary maximum-weight matching (give an edge one unit of weight for each mandatory endpoint). This is not a running-time assertion for the local (P) tests.

The unrestricted bipartite matching equivalence is **false**. The same prior work, §4.2, gives \(G_{3,2}\), a ten-vertex connected bipartite graph of cycle rank five having (P) but no perfect matching. Take \(H=G_{3,2}\) and every module a singleton: all indices are mandatory since the singleton fails and its deletion is empty, but the union equals \(H\) and has (P). The same obstruction to the proposed matching test works with nontrivial modules, taking each a \(P_3\) rooted at a leaf. For contrast, \(P_3\) rooted at its center has neither local predicate: its deletion is two isolated vertices. Thus the choice of root cannot generally be ignored.

As a small mixed example, take \(H=K_4\), two inactive \(K_2\)'s and two active copies of \(P_3\) rooted at leaves. The active thread is a \(K_2\); only the active private parts pass (P) at their indices. The accompanying exact checker tests an integer witness with unequal signed prescribed thread weights, and separately replays the known \(G_{3,2}\) counterexample without floating point.
