# A linear rank threshold for optimal anticodes in the root lattices

## The result

Let $A_n=\{x\in\mathbb Z^{n+1}:\sum x_i=0\}$ with
$d(x,y)=\|x-y\|_1/2$. An anticode of diameter at most $D$ is a
set whose pairwise distances are at most $D$.

**Theorem.** For every integer $D\ge3$ and $n\ge2D-1$, put
$r=\lfloor D/2\rfloor$, $s=\lceil D/2\rceil$, $\epsilon=s-r$.
The maximum size is
$$
 M=\sum_{i=0}^r\binom ni\binom ri\binom{n-i+s}s .
$$
All maximizers, and only those, are the sections
$$
 \{x\in A_n:\|x-c\|_1\le D\},\qquad
 c\in\mathbb Z^{n+1},\quad \left|\sum_i c_i\right|=\epsilon. \tag{1}
$$
Thus [Kovačević, Conjecture 7.1](https://arxiv.org/abs/2607.21037)
holds throughout this linear range, with equality cases. Compare
[Schubr, edition 2, Theorem A](https://research.luminaryoddities.org/LO-2026-0226/v/2/files/Anticodes_Root_Lattices.pdf)
which gives earlier high-rank results and a separate
sufficiently-large-diameter result for each fixed rank.
Neither is used here. This is not a proof for every rank and diameter.
The [one-overlap refinement](ONE-OVERLAP.md) reaches the adjacent
rank $n=2D-2$ when $D\ge4$.

中文摘要：在 $A_n$ 根格中，当直径 $D\ge3$、维数 $n\ge2D-1$ 时，证明了最大反码的精确大小并刻画全部极值族。补充证明将 $D\ge4$ 的门槛降到 $n\ge2D-2$。证明不依赖穷举；一般低秩仍未解决。

The argument uses no enumeration or numerical assumptions. Its main
ingredient from outside these notes is the
[Ahlswede–Khachatrian complete intersection theorem](https://doi.org/10.1006/eujc.1995.0092)
(European J. Combin. 18 (1997), 125–136,
[author PDF, theorem on p. 126](https://www.math.uni-bielefeld.de/ahlswede/homepage/public/122.pdf)).
We turn the lattice classes into balanced walks and decompose their
weights into a positive combination of ordinary uniform-set problems.
The same lattice section is optimal in every summand.

## 1. Walks and ordered ends

Use the notation
$$
 m=n+1,\qquad L=D+1,\qquad K=m-1,\qquad h=K-L=m-D-2 .
$$
Here $m\ge2D$, $h\ge1$. The sections (1) have diameter at most $D$
and the displayed size by the stars-and-bars argument at the start of
[the collision note](COLLISION56.md). By [line compression](PREFIX4.md)
(Section 1) and the collision lemma of [that note](COLLISION56.md)
(Section 1), we can assume the family is terminal, contains zero,
and satisfies the following necessary condition. Write
$t=\|x\|_1/2$, $u=\|y\|_1/2$ for the norms of any two members,
possibly equal. Let $p_i$ count the distinct positive positions in
the first $i$ coordinates and $q_i$ the distinct negative ones in
the last $i$. At least one of
$$
 p_i(x)+p_i(y)-i\ge t+u-D,\qquad q_i(x)+q_i(y)-i\ge t+u-D \tag{2}
$$
holds for some $0\le i\le D$. We have $t,u\le D$.

Record the positive-presence bits from the first $D$ positions in
order. Retain the bits through the $(D-t+1)$-st zero inclusive,
discarding everything later. If the stopping zero was not reached,
the $D$ bits already have $t$ ones; append a zero. In either case
complete to a binary word $a$ of length $L$ by appending ones. The
word has exactly $t$ ones, of which the final run of $e$ ones consists
of the appended ones. Thus the prescribed signs concern $t-e$
distinct positive positions. Do the same for negative positions,
reading from the right, obtaining $b$ with $t$ ones and a final run
of $f$ ones. Appending the extra zero in the no-stop case imposes
no condition on a new coordinate. In (2) anything after a stopping
zero is irrelevant: even with $u$ positives of the other word the
surplus is then at most $u-(D-t+1)<t+u-D$. The completed words have
the same property, so either the actual bits or the completed words
give exactly the same test.

With 1 an up step and 0 a down step, form a bridge of length $2L$:
$$
 A=\operatorname{reverse}(\overline a)\, b ,
$$
where the bar complements bits. It starts with $e$ down steps and
ends with $f$ up steps, in both cases the entire run. Its height
$H_A(k)$ at time $k$ is the sum of the steps ($+1$ and $-1$).
Then $H_A(L)=L-2t$; at $L-i$ the height is
$L-2t-i+2p_i(a)$ with $p_i(a)$ the number of ones in the first
$i$ bits of $a$. At $L+i$ the same formula uses the first $i$ bits
of $b$. Consequently (2) is equivalent to
$$
 H_A(k)+H_B(k)>0\quad\text{for some common time }k. \tag{3}
$$
Indeed the two heights have the same parity, and $L=D+1$. Endpoint
times 0 and $2L$ do not witness strict positivity.

In particular every occupied bridge reaches positive height. Conversely
every balanced length-$2L$ bridge that does so specifies one such
class: split it into halves and undo the word operation. The halves
give the same $t$ after undoing, and $t=L$ would give the bridge of
$L$ downs followed by $L$ ups, excluded. The last zero of each word
is exactly its stopping zero, possibly the extra one. A bridge reaching
positive height satisfies $e+f\le D$, since after its $e$ initial
downs and before its $f$ final ups there are just $L-f$ up steps
available.

The terminal candidate centered at $0$ if $D$ is even, or $e_1$
if $D$ is odd, is the union of exactly the classes with
$$
 H_A(L-\epsilon)>0. \tag{4}
$$
For even $D$ this just says $t\le r$. For odd $D$ it says $t\le r$
or $t=r+1$ with first coordinate positive. The corresponding test
at $L+\epsilon$ gives the other orientation, center $-e_m$ when odd.

## 2. Positive decomposition of class sizes

Put $M_0=m-L=h+1$. The number $W_{e,f}$ of lattice points in one
bridge class depends only on $e,f$. We claim that
$$
 W_{e,f}=\sum_{j=0}^{\min(e,f)}
 \binom{m+j-2}{j}\binom{h+e}{e-j}\binom{h+f}{f-j}. \tag{5}
$$

Give each of the $t-e$ prescribed positives and $t-f$ prescribed
negatives one unit. To distribute the remaining $e$ positive units
and $f$ negative ones we can repeat positions, but the two signs
must use disjoint positions. If $e,f\ge1$, the two fixed windows
have lengths $L-e,L-f\le D$ so they are disjoint. The allowed
positive positions exclude the $L-t$ fixed zeros of the positive
window and the $t-f$ prescribed negative positions. The analogous
statement holds at the other end. The overlap of the two allowed
sets is the middle, of size $m-2L+e+f$. Thus, writing
$Z=m-2L+e+f$,
$$
 W_{e,f}=[x^e y^f]\frac{(1-xy)^Z}
 {(1-x)^{M_0+f}(1-y)^{M_0+e}} .
$$
A middle position contributes $(1-xy)/((1-x)(1-y))$ because it
can receive units of either sign but not both. If $e=0$ or $f=0$
the same formula holds by counting the other sign alone. In that
case the possibly formal negative power of $1-xy$ contributes only
its constant term. In particular no disjointness of windows of
length $D+1$ is assumed at $m=2D$.

To verify (5), first expand $(1-xy)^Z$. In term $i$ the coefficient
is $(-1)^i\binom Zi$ times
$$
 \binom{M_0+e+f-i-1}{e-i}
 \binom{M_0+e+f-i-1}{f-i}.
$$
This is exactly the expansion of
$$
 [x^e y^f](1+x)^{L-1}(1+y)^{L-1}(1+x+y)^Z ,
$$
using $1+x+y=(1+x)(1+y)-xy$. The last coefficient also equals
$$
 [v^e w^f]\frac{(1-v)^{L-1}(1-w)^{L-1}}{(1-v-w)^{m-1}}. \tag{6}
$$
Indeed expand the numerator factors as $((1-v-w)+w)^{L-1}$
and $((1-v-w)+v)^{L-1}$. Selecting $v^a w^b$ from the explicit
summands leaves the coefficient of $v^{e-a}w^{f-b}$ in
$(1-v-w)^{-(m-2L+1+a+b)}$, namely the coefficient of
$x^{e-a}y^{f-b}$ in $(1+x+y)^Z$. This follows from the binomial
series with total degree $e+f-a-b$ and $Z=m-2L+e+f$; it holds
also for zero or negative exponents interpreted formally.

Finally use $1-v-w=(1-v)(1-w)-vw$ in (6). The expansion indexed
by $j$ is
$$
 \sum_{j\ge0}\binom{m+j-2}j
 (vw)^j(1-v)^{-M_0-j}(1-w)^{-M_0-j},
$$
whose coefficient is (5). All classes under consideration have
positive weight by $j=0$.

## 3. A lift to uniform intersecting families

Let $\mathcal A$ consist of occupied bridges; they satisfy (3)
pairwise. Fix $0\le j\le r$. Keep the bridges with $e,f\ge j$.
For each, remove $j$ initial downs and $j$ final ups. Set
$$
 b_j=h+j,\qquad T_j=h+2j+1=K-D+2j .
$$
Interleave $b_j$ new up steps arbitrarily with the remaining $e-j$
initial downs, and $b_j$ new down steps arbitrarily with the remaining
$f-j$ final ups. Leave the intervening segment unchanged. It begins
with an up and ends with a down since the original bridge reaches
positive height. The results are length-$2K$ bridges, or $K$-subsets
of $[2K]$ recording their up positions.

There are exactly
$\binom{h+e}{e-j}\binom{h+f}{f-j}$
distinct results per bridge, disjoint across bridges: remove the
first $b_j$ ups and last $b_j$ downs and then reattach the deleted
$j$ steps at each end to recover the input. Denote the resulting
family by $\mathcal G_j$.

At a witness time $k$ in (3), neither path can be in its initial
down run or its final up run, including the boundary times: one
path would then be at the lowest possible height at that time.
So in both lifts, at the same new time $k+h$, the height has
increased by $b_j+j=T_j-1$. The sum of the two lifted heights
is at least $2T_j$. At a time $a$ this means the two up-position
sets together, with multiplicity, contain at least $a+T_j$ positions
in $[a]$. They thus have at least $T_j$ common positions in that
prefix. In particular $\mathcal G_j$ is $T_j$-intersecting.

Combining this with (5) gives the bound for our terminal family $F$:
$$
 |F|\le\sum_{A\in\mathcal A}W_{e(A),f(A)}
     =\sum_{j=0}^r\binom{m+j-2}j |\mathcal G_j|. \tag{7}
$$
There is no missing index since $e+f\le D$.

## 4. Simultaneous optimality and rigidity

For $T=T_j$ put $d=K-T=D-2j$. Here $2\le T\le K$.
The complete intersection theorem gives, among $T$-intersecting
families of $K$-subsets of $[2K]$, exactly the following optimal
families up to permutation:
$$
 \{Z:|Z\cap[\ell]|\ge T+i\},\qquad
 i\in\{\lfloor d/2\rfloor,\lceil d/2\rceil\},\quad
 \ell=T+2i\in\{K-\epsilon,K+\epsilon\}. \tag{8}
$$
Indeed the two adjacent thresholds in the theorem compare $2K$
with $(d+1)(2+(T-1)/i)$ and $(d+1)(2+(T-1)/(i+1))$.
As $2K-2(d+1)=2(T-1)$, the transition is at $(d+1)/2$,
a tie precisely for odd $d$. The case $d=0$ is the singleton bound.

Take the original class collection (4). Every lift satisfies
$H_Z(K-\epsilon)\ge T_j$, since (4) places the path strictly inside
the unchanged segment at that time before lifting. Conversely, a
bridge with $H_Z(K-\epsilon)\ge T_j$ has at least $T_j$ ups before
or at that time and at least $T_j$ downs strictly after it. In
particular these numbers exceed $b_j$. Remove the first $b_j$ ups
and last $b_j$ downs and restore $j$ initial downs and final ups.
The recovered bridge has height at least one at $L-\epsilon$ and is
in (4). The deleted steps fit the interleavings by construction,
since they were the first ups and last downs. Thus the lift of (4)
is the *entire* family (8) with $\ell=K-\epsilon$. This works for
each $j$ at once, and likewise with the plus sign.

Hence the right-hand side of (7) cannot exceed that for (4), which
is exactly $M$ since (4) uses every point of all its classes. This
proves the cardinality assertion.

In equality, all occupied classes are full and each summand is
optimal, in particular $j=0$. We show that the determining block of
(8) for $\mathcal G_0$ must be an initial interval, not just a
permutation of one. Otherwise there are positions $p<q$ with $p$
outside and $q$ inside its block $S$, where $|S|=T+2i$. Construct
two sets in the permuted family as follows. Their common part is a
$T$-subset of $S$ containing $q$. Divide the remaining $2i$ positions
of $S$ evenly between the sets. Outside $S$ choose disjoint parts
of size $K-T-i$ for the two sets, omitting $p$; this is possible
since $2K-|S|=2(K-T-i)+T$. In every prefix the common count minus
the count of positions missed by both sets is strictly below $T$:
before $q$ one common position is still missing, and from $q$ on
$p$ has already been missed. This contradicts the stronger prefix
conclusion of Section 3 (the sum of the two heights must reach
$2T$ somewhere).

It follows that $\mathcal G_0$ is precisely a central threshold
family in the given order. Every bridge has a nonempty lift at
$j=0$, and lifts of distinct bridges are disjoint. The inverse
description above now forces exactly one of the two canonical
collections of original classes. Finally undo each line compression
using the elementary fiber argument in
[Section 3 of the collision note](COLLISION56.md), valid for either
parity. This proves (1) for the original family. $\square$

## Optional finite cross-check

Run `python3 check_linear.py` with assertions enabled. It verifies the weight identity and a few small bridge lifts directly; it is not a premise of this proof.

## Independent audit

The [independent review](linear-rank-and-one-overlap-audit.md) verifies the symbolic proof and the one-coordinate overlap extension. Its [separately written C++17 verifier](verify-root-anticode-linear-audit.cpp) checks the literal support counts up to diameter seven and the central inverses up to diameter five. Compile with `g++ -O3 -std=c++17 verify-root-anticode-linear-audit.cpp -o verify-linear` and run `./verify-linear` with assertions enabled.
