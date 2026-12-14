# Diameter-four anticodes in the root lattice: an ordered-prefix proof in ranks at least nine

## Statement and scope

Write $m=n+1$ and $A_n=\{x\in\mathbb Z^m:\sum_i x_i=0\}$, with
$d(x,y)=\frac12\sum_i|x_i-y_i|$. An anticode of diameter at most $D$
is a subset in which every pair has distance at most $D$. Such a subset is
finite, since it lies in a finite-radius ball about any one of its points.

**Theorem.** If $m\ge10$, the maximum cardinality of an anticode of
diameter at most four in $A_{m-1}$ is
$$
 B(m)=1+\frac{m(m-1)(m^2-m+6)}4.
$$
It is attained by the radius-two ball. In the compressed normal form
defined below this is the only maximizer. The proof here does **not**
infer uniqueness before compression.

This is the $D=4$, $n\ge9$ part of M. Kovačević,
[An Isodiametric Theorem and Lattice Diameter-Perfect Codes in
$A_3$](https://arxiv.org/abs/2607.21037), Conjecture 7.1.
His Theorem 1.1 covers rank three. S. Schubr,
[Maximum anticodes and balanced-anticode tilings in the root lattices
$A_n$, edition 2, Theorem 3.6](https://research.luminaryoddities.org/LO-2026-0226/v/2/files/Anticodes_Root_Lattices.pdf),
reports the diameter-four result in rank four and in ranks at least 255,
as well as results at other diameters. In particular, the range 9–254
here is not covered by that theorem. The argument below is independent
of those claims and does not use an asymptotic estimate or an external
computation. No assertion about priorities beyond the cited sources is
needed.

## 1. Compression in the root directions

Line-compress a nonempty family in the direction $e_i-e_j$, $i<j$.
Fix every coordinate outside the pair, so that $s=x_i+x_j$ is fixed too.
Replace the occupied $x_i$ values in this fiber by the same number of
integers nearest to $s/2$, breaking ties in favor of the larger value.
Thus the new values form an interval of integers. In the coordinate
$z=x_i-s/2$ its midpoint is either 0 or $1/2$.

To compare two fibers, use sums $s,s'$ and coordinates $z,z'$.
Their contribution to the unhalved distance is
$$
 |x_i-y_i|+|x_j-y_j|=\max\{|s-s'|,2|z-z'|\}.
$$
If their sizes are $a,b$, the maximum old $|z-z'|$ is at least
$(a+b-2)/2$, by taking opposite endpoints. After compression this maximum
equals $(a+b-2)/2$ plus 0 or $1/2$, according to whether the two new
midpoints agree or differ. All old and new absolute differences belong
to the same lattice $\mathbb Z+(s-s')/2$. Therefore the new maximum
is the least member of that lattice at least $(a+b-2)/2$; it cannot
exceed the old maximum. This includes comparison of a fiber with itself.
The outside coordinates were fixed for each fiber, so diameter cannot
increase. Cardinality is unchanged.

Repeat any compression that changes the family until none does.
The sum of the squares of all coordinates of all points decreases under
any change other than replacements at equal distance from the midpoint.
If unchanged, some tie has instead been resolved by increasing $x_i$
and decreasing $x_j$; the sum of $\sum_i i x_i$ over the family then
strictly decreases. Only finitely many families satisfy the initial
square-sum bound, so termination follows. Use the **same** order
$1,\ldots,m$ throughout.

In a terminal family every point remains a member after either operation:

* interchange $x_i,x_j$ if $i<j$ and $x_i<x_j$;
* transfer one unit from a coordinate to a coordinate at least two
  smaller, in either direction.

These are respectively a preferred tie and a move toward the midpoint.
In particular, canceling one positive and one negative unit repeatedly
shows that $0$ belongs. Write
$t=t(x)=\sum_i\max(x_i,0)=d(x,0)$. Every member has $t\le D$.

## 2. A necessary condition for every diameter

Suppose now $m\ge2D+2$. For $0\le i\le D$, put
$$
 p_i(x)=\#\{j\le i:x_j>0\},\qquad
 q_i(x)=\#\{j>m-i:x_j<0\}.
$$
These count distinct coordinates, not units. For two points define
$$
 R_+(x,y)=\max_{0\le i\le D}(p_i(x)+p_i(y)-i),
 \quad R_-(x,y)=\max_{0\le i\le D}(q_i(x)+q_i(y)-i).
$$

**Prefix lemma.** For every two members $x,y$ of a terminal anticode,
including $x=y$, writing $t=t(x)$ and $u=t(y)$, one has
$$
 \max(R_+(x,y),R_-(x,y))\ \ge\ t+u-D. \tag{1}
$$

Proof. Suppose otherwise, and put $h=t+u-D-1\ge0$. The blocks of
the first and last $D+1$ coordinates are disjoint. In the first block
mark all positions except the positive positions of $y$, then mark
also the first $h$ positive positions of $y$ there (all if fewer).
In any prefix of length $i\le D$ there are
$i-\max(0,p_i(y)-h)\ge p_i(x)$ marked positions. In the entire block
there are at least $D+1-(u-h)=t$ since $h\le u$. Take the first $t$
marked positions as $S$. Thus $S$ contains at most $h$ positive
positions of $y$ and has at least as many positions in every prefix as
the positive support of $x$. Reflect and change signs to obtain $T$
in the last block with the corresponding suffix property for negative
positions. The next argument proves that the vector with $+1$ on $S$,
$-1$ on $T$ and zero elsewhere belongs to the terminal family.

First prescribe as positive locations the first $|\{j:x_j>0\}|$
positions of $S$, as negative locations the last $|\{j:x_j<0\}|$
positions of $T$, and zeros elsewhere. In the ordered alphabet
$-<0<+$, the desired sign word has at least as many pluses and at
most as many minuses as the current word in every prefix. It is
obtainable by swapping inverted pairs, carrying their full integer
entries with them. Here is a direct verification. At the first
mismatch the desired symbol is larger. For a current zero and desired
plus, swap with the next plus: the plus surplus of the target is at
least one up to that position, exclusive. For a current minus and
desired plus, swap with the next non-minus; both relevant surpluses
are at least one until then. For a current minus and desired zero,
swap with the next zero. Until then, the target has at least one
more zero and at least as many pluses in each affected prefix, hence
at least one fewer minus. In every case the prefix inequalities are
preserved and the word increases lexicographically; the required later
symbol exists by equal total counts. This proves attainability.
Now split each surplus positive unit from an entry at least 2 into a
vacant slot of $S$, and do the sign-reversed operation for $T$.
Both are allowed transfers. The resulting simple signed vector is
as claimed.

Delete $h$ of its positive units and $h$ of its negative units, including
all same-sign coincidences with $y$ and filling each deletion count
arbitrarily. This is possible since $h\le t$ and paired cancellations
are allowed. The remaining vector $z$ has no same-sign coincidence
with $y$, so $d(z,y)=t-h+u=D+1$, a contradiction. This proves (1).
Only the two length-$D$ ends are tested in (1); the extra position
on each side was used solely to construct a witness. $\square$

## 3. Diameter four: the finite certificate

A signature is $(t,a,b)$ where $a,b$ are four-bit masks of the
positive locations in the first four coordinates and the negative
locations in the last four, reading inward from each end (bit zero at
the end). Use $|a|,|b|$ for bit counts. Two signatures are called
compatible if (1) holds. Every signature present is self-compatible,
and all signatures present are pairwise compatible. We only need
necessity. For each $0\le t\le4$ enumerate all mask pairs with
$|a|,|b|\le t$, retaining self-compatible signatures. The respective
counts are $1,25,121,125,31$. For example at $t=3$ a mask on at
least one side must contain both first positions or three of the
first four positions. There are 5 such masks among the 15 masks with
at most three bits, giving $15^2-10^2=125$. At $t=4$ one side must
be the full mask, giving $16^2-15^2=31$.

For $t\ge1$ the number of all points with a given signature is
$$
 W_m(t,a,b)=
 \sum_{s=\max(1,A)}^t\ \sum_{j=\max(1,C)}^t\
 \sum_{h=0}^{s-A}
 {4-C\choose s-A-h}{m-8\choose h}{m-4-A-h\choose j-C}
 {t-1\choose s-1}{t-1\choose j-1},
$$
where $A=|a|$, $C=|b|$ and inadmissible choices contribute zero.
For $t=0$ the weight is 1. Indeed, with $s$ positive and $j$ negative
coordinates, choose the additional positive coordinates in the last
block outside the prescribed negatives and in the middle ($h$ of them).
Then choose the additional negatives in the first block and the
middle, avoiding all positives. The last two factors assign nonzero
multiplicities. If $h>m-8$ skip that term. The resulting weights are
polynomials of degree at most $2t-A-C$: the two factors involving $m$
have total degree $h+j-C$, and a skipped term already has zero first
$m$-dependent factor. Self-compatibility ensures $A+C\ge2t-4$ for
$t\ge3$, so every used polynomial has degree at most four.

Order the outer signatures ($t=3,4$) lexicographically by
$$
 (-t,\ |a|+|b|,\ a,\ b)
$$
using ordinary integer mask values. If any is present, let $x$ be
the first one present. Every point has some self-compatible signature
$y$ which is compatible with $x$, and $y$ is either inner ($t\le2$)
or is $x$ or later in the order. Sum $W_m(y)$ over those mutually
disjoint signature classes to obtain an upper bound $U_x(m)$. We do
not require all the included classes to be jointly attainable.

The inner classes form the radius-two ball. Its size is $B(m)$:
the norm-one layer has $m(m-1)$ points; the norm-two layer has
$m(m-1)+2m{m-1\choose2}+{m\choose2}{m-2\choose2}$, according as
each sign has one or two locations. Any two points of this ball are
at distance at most four.

Let $f_x(m)=B(m)-U_x(m)$ and $\Delta f(m)=f(m+1)-f(m)$. The table
gives the **columnwise minima** of $\Delta^j f_x(10)$ within each
group, not necessarily attained in the same row.

| first outer norm | rows | $j=0$ | 1 | 2 | 3 | 4 |
|---:|---:|---:|---:|---:|---:|---:|
| 3 | 125 | 23 | 157 | 91 | 20 | 2 |
| 4 | 31 | 1051 | 626 | 250 | 53 | 5 |

The accompanying standard-library script `prefix4.py` verifies all
entries by the displayed sums at $m=10,11,12,13,14$ and ordinary
subtraction. Since each polynomial has degree at most four,
$$
 f_x(m)=\sum_{j=0}^4\Delta^j f_x(10){m-10\choose j}>0
 \qquad(m\in\mathbb Z,\ m\ge10).
$$
Thus any outer point forces a strict deficit. Without one, the
terminal family is contained in the radius-two ball. This proves
the theorem. $\square$
