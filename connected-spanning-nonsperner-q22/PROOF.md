# A 46-vertex answer to Smith–Tomon Question 22

**The connected spanning-subgraph poset need not be Sperner**, even for a simple 2-vertex-connected planar graph of maximum degree 8. We exhibit a 46-vertex, 73-edge example. Its largest edge-count level has 14,865,053,610,147,840 elements, but there is an antichain of 14,951,124,754,759,680 elements.

[Smith–Tomon, arXiv:1511.08246v2 §5, Question 22, PDF p. 17](https://arxiv.org/pdf/1511.08246v2#page=17), [journal DOI](https://doi.org/10.1016/j.jcta.2017.03.003), asks about connected subgraphs on the **entire** vertex set of a fixed connected host, ordered by edge inclusion. The authors expected a negative answer. Their Theorem 2 concerns the complete host for sufficiently large order and is not contradicted. [Jacobson–Kézdy–Seif (1995)](https://doi.org/10.1007/BF01111746) concerns connected **vertex-induced** subgraphs with variable vertex sets (including a tree counterexample); that result does not answer Question 22.

## Host and exact counting

Take ten terminals $v_0,\dots,v_9$. For each $i=1,\dots,9$, put four internally vertex-disjoint paths of length two between $v_{i-1}$ and $v_i$, using new vertices at every path. Add the edge $e=v_0v_9$. Thus $|V|=10+36=46$, $|E|=72+1=73$; interior terminals have degree 8, the two end terminals have degree 5, and the other vertices have degree 2. The graph is simple. For a plane drawing put $v_i=(i,0)$ and the four internal vertices in the $i$-th bundle at $(i-1/2,j)$, $1\le j\le4$. Draw all path edges as segments; distinct bundles occupy disjoint open vertical strips, and edges within a strip meet only at their incident vertices. Draw $e$ below the horizontal axis. Removing one path-internal vertex leaves every terminal link in the underlying ten-cycle present. Removing a terminal leaves the remaining terminal links of the ten-cycle connected, and each internal vertex on an affected bundle is still attached to its other terminal. Thus the host is 2-vertex-connected.

Work with deletion sets $D\subseteq E$ for which $G-D$ is connected. Edge complement reverses order and preserves the largest level size. For each two-edge path there can be no more than one deleted edge: two would isolate its internal vertex. Deleting one edge gives two choices. Within one bundle the generating polynomials for an intact terminal connection and for a split terminal connection are, respectively,
$
A(x)=(1+2x)^4-(2x)^4=1+8x+24x^2+32x^3,\qquad B(x)=(2x)^4.
$
In the split case every internal vertex belongs to one endpoint's component. Thus once this local condition holds, connectivity of the full spanning subgraph is exactly connectivity of the terminal graph. If $e$ is deleted, the terminal graph is a path and no bundle can split. If $e$ remains, the terminal graph is a cycle with one missing link per split and is connected exactly when at most one bundle splits. Consequently the ordinary deletion-rank polynomial and the polynomial for the statistic $W(D)=|D|+\mathbf1_{\{e\in D\}}$ are
$
F(x)=(1+x)A(x)^9+9B(x)A(x)^8,\qquad
T(x)=(1+x^2)A(x)^9+9B(x)A(x)^8 .
$
$W$ is strictly increasing under strict inclusion, so every fiber is an antichain. In particular $W=23$ takes the feasible sets of size 23 avoiding $e$ and those of size 22 containing $e$. A smaller set in the latter class cannot be contained in a larger set in the former class, since it contains $e$.

Evaluating all coefficients gives the **unique** rank maximum $[x^{23}]F=14{,}865{,}053{,}610{,}147{,}840$, and $[x^{23}]T=14{,}951{,}124{,}754{,}759{,}680$, a gap of $86{,}071{,}144{,}611{,}840$. Thus the width exceeds the largest edge-count level; we do not assert the exact width.

### Short exact coefficient certificate

An independent way to compute the integers counts the $r$ two-edge paths from which an edge is deleted. A chosen path has two choices; a bundle splits if all four of its paths are chosen. For $q=0,1$, write $Z_q(r)$ for the number of these assignments with at most $q$ full bundles. Inclusion–exclusion gives
$
Z_0(r)=2^r\sum_{j=0}^9(-1)^j\binom9j\binom{36-4j}{r-4j},\quad
Z_1(r)=2^r\sum_{j=0}^9(-1)^j(1-j)\binom9j\binom{36-4j}{r-4j}.
$
Here out-of-range binomial coefficients and $Z_q(r)$ outside $0\le r\le36$ are zero. The second weight follows from the binomial transform of the indicator for zero or one full bundle. Equivalently, for $s$ actually full bundles, the sum $\sum_j(-1)^j(1-j)\binom{s}{j}$ is 1 for $s=0,1$ and zero for $s\ge2$. The equations $[x^k]F=Z_1(k)+Z_0(k-1)$ and $[x^k]T=Z_1(k)+Z_0(k-2)$ check every rank, for example with this executable Python code:
~~~python
from math import comb

def C(n, k):
    return comb(n,k) if 0 <= k <= n else 0

def Z(q, r):
    if r < 0 or r > 36:
        return 0
    return 2**r * sum(
        (-1)**j * (1-j if q == 1 else 1) * C(9,j) * C(36-4*j,r-4*j)
        for j in range(10)
    )

F = [Z(1,k) + Z(0,k-1) for k in range(74)]
T = [Z(1,k) + Z(0,k-2) for k in range(74)]
assert F.index(max(F)) == 23 and F.count(max(F)) == 1
assert max(F) == 14865053610147840 < T[23] == 14951124754759680
assert sum(F) == sum(T) == 87308678732031250
~~~

### Scope

This is a concrete finite counterexample. Neither 46 vertices nor maximum degree 8 is asserted minimal. Equivalently, $M(G)^*$ has a non-Sperner independent-set inclusion poset: its independent sets are subsets of the complements of spanning trees, exactly the feasible deletion sets. The same example can be represented by the graphic matroid of a planar **multigraph**, via the plane dual; in the displayed embedding, the two edges through a degree-two internal vertex give parallel dual edges. No conclusion for simple graphic matroids is claimed. The argument does not use any product or limit theorem.
