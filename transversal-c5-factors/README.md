# The C5-factor traversal threshold is asymptotically one half

In [*Spanning Structures in Multipartite Graph Traversals*](https://arxiv.org/html/2608.15005v1#S7), Isabel McGuigan singles out $C_5$ in Question 7.2 as the only cycle whose asymptotic factor-traversal density threshold remained undetermined. We prove
$$
\lim_{r\to\infty}\pi_{5r}(rC_5)=\frac12.
$$
This does not concern the different balanced connectivity theorem of that preprint. In a finite multipartite graph, a traversal takes one vertex per part. A $C_5$ subtraversal is an ordinary (not necessarily induced) cycle in five distinct parts; a factor traversal partitions the chosen vertices into cycles. Each part is weighted to total mass one, and density between two parts is the total product weight of their edges. The threshold is the supremum of the minimum pair density among examples with no required factor.

**中文摘要。** 从 $5r$ 个部中各选一个点，并要求所选点能被分成 $r$ 个五环。渐近来看，每两部之间的最低边密度门槛恰为 $1/2$。新证明先保证每个指定部都有某个点在跨五部的五环中，再用 McGuigan 已证的局部覆盖到完整因子的引理。这里不判断有限 $r$ 的精确门槛。

## Strong local statement

For every ε>0 and sufficiently many parts (indeed $O(\varepsilon^{-2})$ parts suffice for $0<\varepsilon<1/2$), in any graph with all pair densities at least 1/2+ε, **each prescribed part contains some vertex on a C5-subtraversal**. This fits exactly McGuigan's local F-covered hypothesis in Lemma 5.1. We do not claim that every vertex of a prescribed part has this property.

Fix a root part $P$, and let $n$ denote the total number of parts. By averaging pair densities, some vertex v of P has average neighbor mass across the other parts at least 1/2+ε. Thus at least a 2ε fraction of the other parts have neighbor mass at least 1/2: if fraction f have such mass, the average is at most (1+f)/2. Restrict to those parts indexed by I. Write A_i=N(v)∩part i, a_i=mass(A_i)≥1/2.

For j∈I let B_j be the vertices in part j that have neighbors in A_i of at least **three distinct** source parts i∈I∖{j}. Put b_j=mass(B_j). If there is no transversal C5 through v, there are no edges between B_i and B_j for distinct i,j∈I. Indeed for any hypothetical edge x∈B_i to y∈B_j, first choose a source part k≠i,j for an A_k-neighbor a of x. Then choose a source part l≠i,j,k for an A_l-neighbor b of y. Each exclusion removes at most two of the three allowed parts, since an endpoint's own part is already excluded. Then v–a–x–y–b–v uses five distinct parts, contradiction.

The edges from A_i to part j outside B_j are exceptions to a second near-forbidden rectangle. Write e_ij for their weighted mass. On fixing any vertex y∉B_j, there are neighbors in A_i from at most two i∈I∖{j}; each normalized part has mass one, so integrate to obtain Σ_(i∈I∖{j}) e_ij≤2 for each j. In particular for any M-part subset S of I, Σ_(distinct i,j∈S) e_ij≤2M, hence some unordered pair there has e_ij+e_ji≤4/(M−1).

## The weighted missing-edge bound

Fix distinct i,j in I. The rectangle B_i×B_j has no edges. The rectangles A_i×(part j∖B_j) and (part i∖B_i)×A_j contain at most e_ij and e_ji edge mass. The first rectangle is disjoint from the other two, and the latter two overlap in precisely (A_i∖B_i)×(A_j∖B_j). The pair's missing edge mass is at least
  b_i b_j + a_i(1−b_j)+a_j(1−b_i)
  − min(a_i,1−b_i) min(a_j,1−b_j) − e_ij−e_ji,
using the upper bound on the overlap (and subtracting both exception masses even in an overlap, which is safe).

### Direct comparison for unequal masses

For fixed $b_i,b_j$, the expression before exceptions is nondecreasing in $a_i$ and $a_j$ separately. For instance, raising $a_i$ by $\Delta$ increases its positive term by $\Delta(1-b_j)$, while the subtracted product increases by at most $\Delta\min(a_j,1-b_j)\le\Delta(1-b_j)$. Therefore it suffices to set both $a_i,a_j$ to $1/2$. When both $b_i,b_j\le1/2$ the resulting value is $1/2+(1/2-b_i)(1/2-b_j)$. In the mixed case $b_i\ge1/2\ge b_j$ it is $1/2+b_j(b_i-1/2)$; if both are at least $1/2$, it is $(b_i+b_j)/2$. Each value is at least $1/2$.

Now use $S=I$ in the exception-mass count and take a pair with exception sum at most $4/(|I|-1)$. If $2\varepsilon(n-1)>1+4/\varepsilon$, the exceptional sum is strictly less than $\varepsilon$. Its total missing edge mass is therefore strictly greater than $1/2-\varepsilon$, contradicting the density assumption. This proves local coverage in every prescribed part with $O(\varepsilon^{-2})$ parts. It does not assert a polynomial rate in the factor conclusion.

## From local coverage to a factor

Apply [McGuigan’s Lemma 5.1](https://arxiv.org/html/2608.15005v1#S5.SS1) with $F=C_5$ and $\alpha=1/2+\varepsilon$. For every fixed $\varepsilon>0$ the local property just proved holds at all sufficiently large orders, so the factor threshold has limit superior at most $1/2$.

For the known lower bound, use [Badakhshian, Falgas-Ravry and Sharifzadeh, Construction 4.2](https://emis.de/ft/35453), also cited in McGuigan §5.3: give each part two equally weighted colors and connect only across unequal colors. Its pair densities are all $1/2$ and it is bipartite, so it admits no five-cycle. This proves the claimed limit.

The new step is the weighted local five-cycle coverage proof. The packing step is McGuigan's preprint lemma. The statement concerns $C_5$ only and not exact finite-$r$ equality. Research note developed with publicly accessible GPT-6.3 Astra and independently checked; not peer reviewed.
