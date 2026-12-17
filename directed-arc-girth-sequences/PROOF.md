# Arc-girth sequences of simple digraphs: uniform exact diameters and a mixed recurrence

A digraph is finite and loopless, with at most one arc of each ordered pair. A **simple digraph** may have opposite arcs; an **oriented graph** may not. The arc-girth \(g_a\) of \(a\) is the length of a shortest directed cycle containing it, or \(\infty\) if none exists. Take weakly connected realizations. With all arc-girths finite such a realization is strong, because each arc lies within an SCC and the underlying graph is connected. Diameter \(D\) is the maximum over ordered pairs. The empty sequence is realized by a singleton and \(D=0\).

The directed realization question is proposed in [Marey–Hilaire, arXiv:2607.25629v4, §7](https://arxiv.org/html/2607.25629v4). Below, the exact uniform realizability and diameter formula and the directed feasibility recurrence are separate results. The recurrence still uses an extremal diameter for a shorter sequence; it is not a general closed formula or an efficient evaluation of that extremum. Its necessity uses Marey–Hilaire's last-visit gluing (Lemma 5.4), adapted to directed distances.

## The mixed bound and its precise equality geometry

For a strong digraph with \(n\) vertices and \(m_g\) arcs of each finite label \(g\),
\[
 D\le n-1\le \sum_{g\ge2}(1-1/g)m_g.
\]
The second inequality is a cycle-space count. Pick an uncovered arc of smallest label \(g\) and one of its shortest directed cycles. Every newly covered arc of this cycle has label exactly \(g\): its label is at most \(g\) by the cycle, and at least \(g\) by minimum among uncovered arcs. Charge each newly covered arc \(1/g\); the new charge per cycle is at most one. The chosen cycle vectors are linearly independent, because each adds a coordinate not used by the earlier vectors. The real incidence kernel of a connected underlying graph with \(m=\sum_gm_g\) arcs has dimension \(m-n+1\), also with antiparallel arcs as separate coordinates. This proves \(\sum_a 1/g_a\le m-n+1\). The familiar fixed-length counterpart in undirected graphs is [Catlin–Grossman–Hobbs–Lai, Corollary 14](https://doi.org/10.1016/0166-218X(92)90002-R), as used by [Zhan, arXiv:2612.11124v1, §1](https://arxiv.org/html/2612.11124v1); we do not claim a new cycle-space principle.

Equality in the order inequality forces every chosen cycle to contribute one, so the cycles are arc-disjoint and partition the arcs. Their cycle–vertex incidence graph is connected and has \(m\) edges and \(n+(m-n+1)\) vertices, and hence is a tree. Thus the cycles are glued at single vertices in a cactus. Conversely such a tree of directed cycles satisfies equality in the order inequality.

Except for the singleton, **diameter** equality with the unrounded real bound requires a diameter path visiting all \(n\) vertices. Such a path through a cactus visits the blocks in a chain, with each internal cycle entered and exited once at its two cut vertices. To visit every vertex of that cycle along the path, the route between these terminals must consist of all but one of its arcs. The omitted closing arc goes **from the exit to the entrance**. Consequently equality holds exactly for a chain of directed cycles admitting one end-to-end order with, on each cycle, a single closing arc from its exit to its entrance. The terminal pair of either end cycle can be chosen to fit the order. There are no other identifications beyond successive terminals. Conversely traversing the long, \(g-1\)-arc route on each cycle in this order gives distance \(\sum_g(1-1/g)m_g\). Thus equality is realizable precisely when \(g\mid m_g\) for each \(g\), in the chosen graph convention. This is not a statement about equality after flooring the bound.

The oriented-cactus geometry is classical: [Alva-Samos–Montellano-Ballesteros, Theorem 8](https://doi.org/10.7151/dmgt.1953) gives the same path of blocks and cut vertices inducing a directed path for maximal rainbow connection on a cactus, in particular the maximal-diameter shape (cf. [Lei et al., Lemma 24 and Theorem 26(c)](https://arxiv.org/abs/1701.04283)). The count above explains its role for arbitrary local labels, and also handles digons in the simple-digraph version. An arbitrary chain of directed cycles need not attain the bound: take three directed \(4\)-cycles, where the middle one's two cut vertices are opposite. Its extreme blocks contribute at most three arcs each and the middle contributes only two, giving \(D=8\) and not the bound \(9\). Even adjacent internal cut vertices must be aligned in the **same** traversal order.

## Uniform arc-girth: exact size and diameter

Fix \(g\ge3\). A nonempty uniform sequence \(g^m\) is realizable exactly for
\[
 m=g\ \text{or}\ m\ge g+2,
 \qquad
 D^*(g^m)=\left\lfloor\frac{(g-1)m}{g}\right\rfloor .
\]
The result holds even in the oriented convention. Sizes below \(g\) cannot contain a directed \(g\)-cycle. At \(m=g+1\), take such a cycle. A \(g\)-cycle through the sole extra arc would complete a directed path of length \(g-1\) in the original cycle. Its closing arc already exists with the same order, contradicting simplicity.

For a permitted size put \(d=\lfloor(g-1)m/g\rfloor,\ k=m-d=\lceil m/g\rceil\). Start with the directed spine \(0\to1\to\cdots\to d\). Add \(k\) distinct backward arcs \(j+g-1\to j\). Choose increasing starts from \(0\) to \(d-g+1\), with successive gaps between \(1\) and \(g-1\), so that the intervals cover all spine cuts. For \(k=1\) this is just the single cycle. For \(k\ge2\) such gaps exist because
\[
 k-1\le d-g+1\le (k-1)(g-1).
\]
Indeed with \(m=qg+r,\ 0\le r<g\), the left slack is \((q-1)(g-2)+r-2{\bf1}_{r>0}\), nonnegative exactly on the asserted sizes \(m\ge g\); the right inequality follows from \(m\le kg\). The backward arcs are not opposites of spine arcs because \(g-1\ge2\). Each added window closes a \(g\)-cycle and every spine arc is covered. Any directed cycle containing a backward arc needs at least \(g-1\) forward increments to compensate that single drop, so no cycle is shorter. The distance \(0\) to \(d\) is \(d\) because no arc advances more than one unit. The preceding upper bound now gives exact diameter and, as a direct consequence, this construction also attains the maximum order \(d+1\).

For \(g=2\) in the simple-digraph convention, all arcs occur in opposite pairs, so exactly the positive even sizes \(m\ge2\) occur; the bioriented path attains \(D^*=m/2\). The oriented convention excludes \(g=2\).

## Finite mixed realizability: the shorter-sequence test

Suppose \(S\) is nonempty and all its finite labels are strictly below \(g\), with \(g\ge3\). Let \(D^*(S)\) be the maximum directed diameter of an \(S\)-realization in the **same** simple or oriented convention. For a realizable finite sequence this maximum is attained, since the number of arcs bounds the number of vertices of a nontrivial weakly connected realization. Then \(S\uplus g^m\) (\(m\ge1\)) is realizable if and only if
\[
 S\text{ is realizable and}\qquad m\ge \max\{1,g-D^*(S)\}.
\]

**Necessity.** Remove all arcs with label \(g\) from a realization. A shorter realizing cycle of an old arc cannot contain any removed arc, so all lower labels persist. The remaining arcs are inside SCCs; joining those components at single vertices yields a realization of \(S\) in the same convention. Joining disjoint strong pieces in a tree at single vertices cannot create a new simple cycle crossing between them or shorten a directed path within a piece: any such excursion must return through the same vertex.

It remains to consider \(m<g\). Take a shortest \(g\)-cycle through an arc of label \(g\). Suppose it uses \(m'\) removed arcs, \(1\le m'\le m<g\). Start the cyclic list immediately after a deleted run, and write its nonempty surviving path segments \(B_i:x_i\to y_i\) in that order, of total length \(g-m'\). If \(B_i,B_j\) lie in the same old SCC and \(i\le j\), replace the forward cycle segment from \(x_i\) to \(y_j\) by a shortest path inside that SCC. The complement of that segment contains the deleted closing run, so the resulting closed directed walk still contains a deleted arc. Its length is at least \(g\), since its decomposition into directed cycles includes an occurrence of such an arc. The replacement has therefore length at least that of the replaced segment, and in particular at least \(\sum_{k=i}^j |B_k|\).

Apply the last-visit construction of Marey–Hilaire: each old SCC that occurs among the segments has a last index \(j\). Unless \(j\) is the final index, identify \(y_j\) with \(x_{j+1}\) in the next SCC, whose last index is strictly later. This produces a tree of vertex joins rooted at the final component. The component route from \(x_1\) to the final \(y_j\) traverses disjoint successive index intervals that partition the list, and the preceding lower bounds add to \(g-m'\) along the route. SCCs not encountered on the cycle can be attached at a vertex without changing this distance. Thus \(D^*(S)\ge g-m'\ge g-m\). This is the directed application of their lemma, not a separately new chaining principle.

**Sufficiency.** For \(1\le m<g\), select an old ordered pair \(y,x\) at distance \(g-m\) along a geodesic in a maximum-diameter prefix. Adjoin a directed ear \(x\to\cdots\to y\) of length \(m\) with fresh internal vertices. If \(m=1\), an old arc \(x\to y\) would already have label \(g\) by the old return distance \(g-1\), and its opposite \(y\to x\) is absent by that distance. Hence this step is valid even for oriented graphs. Any simple directed cycle with a new arc must include the entire ear and an old return path; the shortest such cycle has length \(g\). The old shorter labels are preserved. For \(m=g\) and \(m\ge g+2\), join the relevant uniform realization at a single vertex.

The remaining size \(m=g+1\) is feasible because the prefix is nonempty. Choose an old arc \(y\to v\). Attach a directed \(g\)-cycle at \(v\), and choose its vertex \(x\) at directed distance \(g-2\) from \(v\). Before adding the last arc, the distance \(y\) to \(x\) is exactly \(g-1\) through \(v\). The two vertices lie on opposite sides of the single-vertex join and neither orientation of the new arc is present. Add \(x\to y\), creating new shortest length \(g\) without shortening any prior labels below their values. This closes the sole isolated uniform size gap in the presence of a prefix. Together with the one-sided test for \(m<g\), this is the directed difference from the undirected multiplicity criterion.

If labels \(\infty\) are allowed for weak realizations, feasibility reduces to its finite subsequence: deleting the infinite arcs leaves SCCs and they can be joined at single vertices; conversely append an outward directed path of the required length to add any number of infinite labels. This only concerns realizability; ordered-pair diameter of a non-strong weak digraph can be infinite.
