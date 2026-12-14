# Small ranks for the diameter-four theorem

This appendix uses the notation, compression and two necessary closure
moves in Section 1 of [the ordered-prefix proof](PREFIX4.md). It does
not use the prefix lemma, whose dimension hypothesis need not hold here.

**Theorem.** For $1\le m\le9$ the diameter-four maximum in $A_{m-1}$
is $B(m)=1+m(m-1)(m^2-m+6)/4$. For $4\le m\le9$ a terminal family
of that size has no point of norm greater than two. Together with the
ordered-prefix proof this proves the size assertion of Kovačević's
Conjecture 7.1 at $D=4$ in every rank. The new range relative to
Schubr's Theorem 3.6 cited there is $5\le n=m-1\le254$, including
$5\le n\le8$ from this appendix. The low-rank overlaps are included
to keep the computation independent.

The case $m=1$ is immediate. In the rest, work in a terminal family.
It contains zero, so each member belongs to
$V=\{x:\sum x_i=0,\ \sum\max(x_i,0)\le4\}$. Generate $V$ by taking
a weak composition of $t$ on all $m$ positions for its positive part
and a weak composition of the same $t$ on the remaining positions
for its negative part, $1\le t\le4$, and including zero. Each vector
is generated once. Order by increasing sum of squares and then by
decreasing lexicographic order. Both allowed moves go strictly
earlier in this order and stay in $V$:

1. interchange $x_i,x_j$ if $i<j$ and $x_i<x_j$;
2. if two entries differ by at least two, transfer one unit from
   the larger to the smaller.

Let $C(x)$ be the set consisting of $x$ and everything reachable
by these moves. We only use the implication that the presence of
$x$ forces all of $C(x)$, not its converse. For each coordinate
subset $I$ put $z(I)=\sum_{i\in I}z_i$ and
$$
 H_x^+(I)=\max_{z\in C(x)}z(I),\qquad
 H_x^-(I)=\max_{z\in C(x)}-z(I).
$$
Compute both arrays by taking maxima over $x$ and the corresponding
arrays for all its immediate children. They are between 0 and 4,
since cancellation reaches zero. The criterion for two closures to
have all their cross-distances at most four is
$$
 H_x^+(I)+H_y^-(I)\le4\qquad\text{for all }I. \tag{2}
$$
Indeed $d(z,w)=\max_I(z(I)-w(I))$ on the zero-sum lattice;
complementing $I$ gives the reversed criterion automatically.
Discard $x$ if any child was discarded or if (2) fails at $x=y$.
Consequently every point of a terminal family survives and every
pair in it passes (2). In the script, for signs $+$ and $-$ and
thresholds $k=1,2,3,4$, the sets $\{I:H_x^\pm(I)\ge k\}$ are
stored as bitsets. Taking maxima is bitwise union. A violation of
(2) is an intersection at thresholds $k$ and $5-k$.

Write $N(x)$ for the set of surviving points compatible with $x$
under (2), including $x$. Order the surviving outer points (norms
3 and 4) by increasing $|N(x)|$, breaking ties by their index in
the earlier square-sum order. If $x$ is the first outer point
present, every other member must be in $N(x)$ after excluding $x$
and all earlier outer points. The largest bound obtained this way
(including $x$) is in the column headed “first”. For $5\le m\le9$
it is already strictly below $B(m)$.

For completeness the replay refines this bound in the smallest
dimensions as necessary. At a node with $a$ chosen outer points
and remaining candidate set $P$, prune if $a+|P|$ is at most the
target ($B$ for $m=2,3$, $B-1$ otherwise). If not, check first
the case of no more outer points by counting the inner candidates.
For each possible next outer point $y$ in order, recurse with
$a+1$ and $P\cap N(y)$ minus $y$ and all earlier outer points.
These branches exhaust all possibilities. No joint compatibility
of the inner candidates has to be assumed for this upper bound.

| $m$ | $|V|$ | surviving norm 3 | surviving norm 4 | first | nodes | $B(m)$ |
|---:|---:|---:|---:|---:|---:|---:|
| 2 | 9 | 1 | 1 | 5 | 2 | 5 |
| 3 | 61 | 9 | 6 | 21 | 22 | 19 |
| 4 | 309 | 36 | 6 | 56 | 105 | 55 |
| 5 | 1251 | 80 | 2 | 123 | 82 | 131 |
| 6 | 4251 | 174 | 10 | 236 | 184 | 271 |
| 7 | 12559 | 382 | 30 | 422 | 412 | 505 |
| 8 | 33111 | 728 | 69 | 708 | 797 | 869 |
| 9 | 79459 | 1272 | 139 | 1125 | 1411 | 1405 |

The node count includes each first-outer node and all pruned nodes.
All tests can be replayed with `python3 small4.py` (standard library,
no input files or external solver). The all-inner case is bounded
by $B(m)$, and the ball itself realizes this value. $\square$
