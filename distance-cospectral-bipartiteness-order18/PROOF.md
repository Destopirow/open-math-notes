# An 18-vertex distance-cospectral pair of opposite bipartiteness

There are two connected simple graphs of order 18 with identical distance spectra, one bipartite and one containing a triangle. This reduces the order of the explicit witness in [Gong–Wang–Wang, arXiv:2608.17311v1, Theorem 3.1](https://arxiv.org/pdf/2608.17311v1#page=4) from 61 to 18, giving an upper bound for the minimum-order question in their §5. It is not a minimum-order theorem. The separate §5 question on all positive solutions of Eq. (3.3) concerns their $P_4$–paw quartic system and is not addressed.

**Graphs.** Replace each vertex $i$ of a core by an independent set of the stated size; replace every indicated edge by all edges between the two sets. Both core lists use indices starting at zero.

| Graph | Core edges | Cell sizes |
|---|---|---|
| $G$ | $03,04,13,24$ | $3,2,1,6,6$ |
| $H$ | $03,04,05,13,14,25,35$ | $1,3,4,3,3,4$ |

The core of $G$ is the path $1,3,0,4,2$, with bipartition $\{0,1,2\}\sqcup\{3,4\}$, and $H$ contains the core triangle $0,3,5$. Connectivity, simplicity and these properties lift since all cells are nonempty. The diameters are respectively $4$ and $3$ (the core diameters, as every pair within a single cell is at distance $2$). The edge counts are $54$ and $56$.

**Exact spectrum.** For a connected core $F$ on $r>1$ vertices with cell sizes $m_i$, write $M=(D(F)+2I)\operatorname{diag}(m_i)$, where $D(F)$ is the ordinary shortest-path distance matrix. On vectors constant on each cell, the full matrix $D(F[m])+2I$ acts as $M$; on the complementary subspace where every cell sum vanishes it is zero. This is the independent-set blow-up reduction of Gong–Wang–Wang, Lemma 2.2, in the [Choudhury–Khare graph blow-up framework](https://arxiv.org/abs/2105.12111).

In the displayed vertex order the two reduced matrices are
$
M_G=\begin{pmatrix}6&4&2&6&6\\6&4&4&6&18\\6&8&2&18&6\\3&2&3&12&12\\3&6&1&12&12\end{pmatrix},\qquad
M_H=\begin{pmatrix}2&6&8&3&3&4\\2&6&12&3&3&8\\2&9&8&6&9&4\\1&3&8&6&6&4\\1&3&12&6&6&8\\1&6&4&3&6&8\end{pmatrix}.
$
Summing principal minors by size with alternating signs gives $\det(xI-M_G)=P(x)$ and $\det(xI-M_H)=xP(x)$, where
$
P(x)=x^5-36x^4+48x^3+1824x^2-7056x+3456.
$
It follows that the common shifted characteristic polynomial is $x^{13}P(x)$. Thus the unshifted characteristic polynomial is $(\lambda+2)^{13}P(\lambda+2)$, and both shifted matrices have rank $5$. The independent replay constructs the two full graphs, computes distances by breadth-first search, and verifies the shifted polynomial by exact integer determinants at 19 distinct values.

**Scope.** Gong–Wang–Wang give the first construction credited here answering Koolen–Hayat–Iqbal's bipartiteness question. [Heysse, arXiv:1606.06782v1, §4](https://arxiv.org/pdf/1606.06782v1#page=16) previously reported no such pair through order ten, as Gong–Wang–Wang note; the replay here does not reproduce that enumeration. No exclusion of orders $11$ through $17$ or inference from restricted core searches is made.
