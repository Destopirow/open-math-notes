# A collision argument for diameter-five and diameter-six anticodes in every root lattice

**中文摘要。** 将 Kovačević 的根格等直径猜想推进到直径 5、6：所有维数的最大点数和全部取等情形都得到刻画。直径 6 的极值族是半径 3 的球；直径 5 的极值族是以不在根格内的整数点为中心的 ℓ¹ 截面。证明包含适用于更一般直径的碰撞引理和精确分层证书，不宣称任意直径已解决。

In $A_{m-1}=\{x\in\mathbb Z^m:\sum_i x_i=0\}$ put
$d(x,y)=\|x-y\|_1/2$. Let $D\in\{5,6\}$, $r=\lfloor D/2\rfloor$,
$s=\lceil D/2\rceil$ and $\epsilon=s-r$.

**Theorem.** For every $m\ge1$ the largest sets of diameter at most
$D$ have size
$$
 M_D(m)=\sum_{i=0}^{\min(m-1,r)}
 {m-1\choose i}{r\choose i}{m-1-i+s\choose s}.
$$
They are exactly the sections
$$
 \{x\in A_{m-1}:\|x-c\|_1\le D\},\qquad
 c\in\mathbb Z^m,\quad \Big|\sum_i c_i\Big|=\epsilon. \tag{A}
$$
This proves these two diameters of M. Kovačević's
[Conjecture 7.1](https://arxiv.org/abs/2607.21037), together with
the equality cases. See his Theorem 1.1 for rank three and S. Schubr's
[Theorem A, edition 2](https://research.luminaryoddities.org/LO-2026-0226/v/2/files/Anticodes_Root_Lattices.pdf)
for, among other results, high rank relative to diameter and sufficiently
large diameter in each fixed rank. Those results are not assumed in this
proof. We make no claim here for all diameters.

The sections work by the triangle inequality. Negating if needed,
subtract their center to obtain vectors of total sum $-\epsilon$
whose positive and negative masses are at most $r$ and $s$ respectively.
After dropping the last coordinate this is exactly the condition that
the remaining vector have positive and negative masses at most $r,s$:
restoring the coordinate to force sum $-\epsilon$ preserves those bounds.
Select its $i$ positive positions, positive values with sum at most $r$,
and nonpositive values on the rest of total absolute value at most $s$.
This gives the formula by stars and bars. The case $m=1$ is immediate.

## 1. Compression and a sharper end condition

We use only the elementary line compression proved in
[Section 1 of the diameter-four note](PREFIX4.md). On each fiber
with $x_i+x_j$ and all other entries fixed, $i<j$, it centers
the occupied integer values of $x_i$ at $(x_i+x_j)/2$, with larger
values preferred in ties. This preserves size, does not increase
diameter and terminates after finitely many changes. A nonempty
terminal family contains zero. It is closed under:

* swapping $x_i,x_j$ for $i<j$ when $x_i<x_j$;
* moving one unit from a coordinate to another at least two smaller;
* for $i<j$, $x_i-x_j\ge2$, replacing the pair by
  $(x_j+1,x_i-1)$.

The last move is strictly closer to the midpoint. These rules apply
independently to any two members, even to two copies of the same
member.

The following lemma is **not restricted to diameters five and six**.
Put $t(x)=\sum_i\max(x_i,0)=d(x,0)$. Define
$p_i(x)=\#\{j\le i:x_j>0\}$ and $q_i(x)=\#\{j>m-i:x_j<0\}$.
These count distinct positions, not mass. For $x,y$ of norms $t,u$
put
$$
 R_+=\max_{0\le i\le D}\big(p_i(x)+p_i(y)-i\big),\quad
 R_-=\max_{0\le i\le D}\big(q_i(x)+q_i(y)-i\big).
$$

**Collision lemma.** If $m\ge D+1$ and a terminal family has diameter
at most $D$, then for every two of its members, possibly equal,
$$
 \max(R_+,R_-)\ge t+u-D. \tag{B}
$$
In particular the two windows of length $D$ need not be disjoint.

**Proof.** Suppose instead that $R_+,R_-\le h=t+u-D-1$. The empty
prefix gives $h\ge0$. The two bounds then hold for *all* lengths up
to $m$, since for $i>D$ each surplus is at most $t+u-i\le h$.

Call an index with two positive entries a positive collision and one
with neither entry positive a positive hole. Use the analogous words
for negative entries. The positive prefix surplus is the number of
positive collisions minus the number of positive holes in that prefix.
The negative count is read from the right.

**Rearrangement.** If a positive collision at $j$ has an earlier
positive hole, take the nearest such hole $i<j$. If there is a zero at
$i$, swap that zero with the entry at $j$ in the same vector. If not,
both entries at $i$ are negative; swap in either vector. This is an
allowed inversion swap. It preserves each norm. The positive prefix
surplus increases by one only on lengths $i,\ldots,j-1$ and there
it is now at most the old surplus at $j$: there was no intermediate
positive hole and $j$ was a collision. Negative counts do not change in
the zero case. In the other case, reading from the right, the negative
surplus increases by one on suffixes that include $j$ but not $i$.
There was no negative collision strictly between $i$ and $j$ (it
would have been a positive hole), and $j$ was a negative hole.
Thus on each suffix starting at a position strictly after $i$ and
at most $j$, the old negative surplus was at most the old surplus
on the suffix starting at $j+1$ minus one: position $j$ contributed
$-1$ and the intervening contributions were nonpositive. After the
increase by one, the new surplus is at most the old one starting at
$j+1$ (the empty suffix if $j=m$). Both bounds by $h$ survive.

Do the reflected sign-reversed operation if a negative collision has
a later negative hole. Each operation decreases the total number of
colliding indices, so the process stops. Then every positive collision
precedes every positive hole; analogously every negative collision
follows every negative hole. The numbers $c_+,c_-$ of collisions of
the two signs are consequently the respective maximum surpluses,
both at most $h$. Also every positive collision precedes every
negative collision.

**Pairing.** Pair off $K=\min(c_+,c_-)$ collisions of each kind. On
each disjoint pair $i<j$ of a positive and a negative collision do
the third compression move in $x$ alone. Its entries at these two
positions become nonpositive and nonnegative, respectively, while
$y$ retains its signs. Both collisions disappear, with no new ones.
This costs exactly one unit of norm per pair. The new sum of norms
is $T=t+u-K$. There are now collisions of at most one sign, numbering
$k=\max(c_+,c_-)-K\le h-K$. By symmetry suppose that sign is positive.

**Splitting repetitions.** Let $P,Q$ be the current numbers of
positive coordinates of the two vectors, and let $W$ denote their
total same-sign overlap, i.e. the sum of the smaller positive entry
at each collision. Then
$$
 W-k\le E=T-P-Q,\qquad H=m-P-Q+k
$$
where $E$ counts surplus positive units and $H$ counts positive holes.
Every positive hole has a zero in at least one vector, since no
negative collision remains. While the current overlap exceeds $k$
and a hole remains, take a collision with both entries at least two.
Transfer one unit from it in the vector having a zero at the chosen
hole to that zero. This is allowed, costs no norm, uses one hole,
creates no collision, and decreases the number of **surplus units**
by one (it need not decrease the overlap immediately). Either we
stop with overlap $k$, or all $H$ holes have been used and only
$E-H$ surplus units remain. Thus the final overlap is at most
$$
 \max(k,k+E-H)=\max(k,T-m)\le h-K,
$$
where $H,E$ in the bound are the initial splitting-stage numbers;
the final inequality uses $m\ge D+1$. For zero-sum vectors the
distance is the sum of norms minus the total same-sign overlap, by
coordinatewise cancellation. The resulting two members are at distance
at least $T-(h-K)=D+1$, a contradiction. $\square$

## 2. Certificate common to all ranks

We describe finite weighted graphs with a loop at every vertex. The
points of a terminal family lie in classes indexed by the vertices,
with capacities equal to the class sizes. The occupied vertices form
a clique. This is a necessary relaxation only.

Start with all vertices live. In one round take each vertex's closed
neighborhood among the live vertices; remove **simultaneously** those
for which its weight sum is at most $M_D(m)$. If this deletes
everything, look at the first round deleting any occupied vertex.
The whole family lies in that vertex's then-live neighborhood, so
its size is bounded by $M_D(m)$. Equality requires the neighborhood
to be a clique, with all classes completely used, since each weight
is positive. The replay checks every neighborhood where equality is
possible; if it is a clique, it must be one of the following
canonical collections:
* all points of norm at most $r$, for even $D$;
* for odd $D$, all such points and all norm-$r+1$ points positive
  in the first coordinate, or all such points and all norm-$r+1$
  points negative in the last coordinate.

Indeed these collections are exactly (A) with centers $0$ or,
respectively, $e_1,-e_m$. The two odd collections may coincide.
For example, subtracting $e_1$ decreases the unhalved norm by one
when the first coordinate is positive and increases it by one otherwise.

### Signature graphs, $m\ge D+1$

A signature is $(t,a,b)$ with $0\le t\le D$: $a$ records positive
locations within the first $D$ positions and $b$ records negative
locations within the last $D$, reading inward with bit zero at the
end. The edge test is (B), including the self-test to retain a vertex.
For $D+1\le m\le2D$, enumerate all words of length $m$ on
$\{-,0,+\}$ so that overlapping windows are handled literally.
For a word with $p,q>0$ occurrences of the two nonzero signs, the
number of realizations at norm $t\ge\max(p,q)$ is
$\binom{t-1}{p-1}\binom{t-1}{q-1}$. Include zero separately.

For all $m\ge b_0=2D+1$, enumerate all masks with $A=|a|,C=|b|\le t$.
Every retained signature has positive weight. In fact for $t>0$
a missing sign can use a middle coordinate, and if both are absent
from their own windows they can each be placed in the opposite
window. For $t=0$ the unique weight is 1. Otherwise the weight is
$$
 \sum_{p=\max(1,A)}^t\sum_{q=\max(1,C)}^t\sum_{\ell=0}^{p-A}
 {D-C\choose p-A-\ell}{m-2D\choose\ell}
 {m-D-A-\ell\choose q-C}{t-1\choose p-1}{t-1\choose q-1}.
$$
Here $p,q$ are total support sizes. Additional positives are chosen
in the right window off the prescribed negatives and in the middle
($\ell$ of them); additional negatives use the left window and
middle avoiding all positives. Terms with $\ell>m-2D$ vanish and
are skipped. The expression is a polynomial in $m$ of degree at
most $2t-A-C\le D$, since self-compatibility gives $A+C\ge2t-D$.
For the polynomial interpretation of a skipped term the first
$m$-dependent binomial is zero. The bound $M_D$ also has degree
at most $D$ in this range.

Represent the weights and the bound by their Newton coefficients
$(\Delta^j f(b_0))_{j=0}^D$ from evaluations at $b_0,\ldots,b_0+D$.
Here $\Delta f(m)=f(m+1)-f(m)$. Apply the removal test by componentwise
comparison of coefficient vectors. It suffices since
$f(m)=\sum_j\Delta^j f(b_0){m-b_0\choose j}$. A strictly smaller
constant coefficient precludes equality everywhere in this range.
When it ties, check the neighborhood for being a clique and, if so,
for being canonical, regardless of the other coefficients. Thus the
same deletion rounds and equality proof cover infinitely many ranks.

### Individual-point graphs, $2\le m\le D$

Enumerate all points with norm at most $D$ by weak compositions
of their positive and negative parts on disjoint supports. Order
by increasing sum of coordinate squares, breaking ties by decreasing
lexicographic order. All three moves in Section 1 lead earlier;
the third need be added only when $x_i-x_j\ge3$ since at difference
two it is the second move.

For each $x$ take its closure under the three moves, including itself.
A terminal family containing $x$ must contain this entire closure.
For each index subset $I$ and each sign compute the maximum
$H_x^\pm(I)$ of $\pm\sum_{i\in I}z_i$ over the closure: take maxima
over $x$ and over the tables of its immediate children. All entries
are in $[0,D]$ since zero is reachable. The edge criterion is
$$
 H_x^+(I)+H_y^-(I)\le D\quad\text{for every }I.
$$
This is exactly the cross-distance condition for the two closures,
since $d(z,w)=\max_I\sum_{i\in I}(z_i-w_i)$; complements handle
the reverse inequalities. Discard points failing their own test or
having a discarded child. Each remaining point is one vertex of
weight one. The script stores the thresholds $H^\pm\ge k$ as bitsets
for $k=1,\ldots,D$, and tests against the opposite threshold $D+1-k$.

### Replay

Run `python3 collision56.py` (Python 3.10+ standard library). The
following are the counts **removed per round**. The last entry of
each column covers all $m$ from its stated base onward.

| $m$ | $D=5$ | $D=6$ |
|---:|:---|:---|
| 2 | 6 | 7 |
| 3 | 8,4,24 | 9,4,36 |
| 4 | 16,6,6,18,80 | 27,8,9,6,146 |
| 5 | 78,14,26,36,252 | 151,64,30,28,455 |
| 6 | 66,28,44,294 | 450,225,172,1253 |
| 7 | 118,54,106,318 | 236,114,118,982 |
| 8 | 186,102,502 | 384,217,1387 |
| 9 | 260,172,566 | 595,353,1633 |
| 10 | 446,221,599 | 931,528,1886 |
| 11 | from 11: 468,240,560 | 1356,781,2049 |
| 12 | covered | 2048,988,2244 |
| 13 | covered | from 13: 2054,1074,2154 |

## 3. Equality before compression

Suppose one line compression sends a diameter-at-most-$D$ family to
(A) with center $c$, and put $\delta=\sum c_i$. Fix the outside
coordinates at $c$ off the pair $i,j$. In the image the pair of
entries **relative to the center** has sum $-\delta$ and differences
$-D,-D+2,\ldots,D$, since $D$ and $\delta$ have the same parity and
$|\delta|\le D$. The original fiber had $D+1$ points too, and hence
is an interval of $D+1$ consecutive values of coordinate $i$ by the
diameter bound. Consequently it is a translate of the image fiber
by an integer multiple of $e_i-e_j$. Translate $c$ by that same
multiple to obtain $c'$.

For any original point write $v=x-c'$ and
$L=\sum_{k\ne i,j}|v_k|$. The larger unhalved distance to the two
original fiber endpoints is at least $L+|v_i-v_j|+D$, hence
$L+|v_i-v_j|\le D$. Compression preserves occupied outside projections.
The image, centered at $c$, therefore has a point agreeing with $v$
outside the pair and with the same total sum $-\delta$. It follows
that $L+|v_i+v_j|\le D$ too. Taking the maximum gives $\|v\|_1\le D$.
The original family is thus contained in, and by equal size equals,
(A) with center $c'$. Reverse every compression to prove the stated
classification. $\square$


## Independent replay

The [C++17 verifier](verify-root-anticode-collision56-audit.cpp) uses a different overlap count and literal small-rank cut extrema, reproduces all 22 deletion-round records, and checks every equality neighborhood. Run with assertions enabled:

```sh
g++ -std=c++17 -O3 verify-root-anticode-collision56-audit.cpp -o verify-collision56
./verify-collision56
```
