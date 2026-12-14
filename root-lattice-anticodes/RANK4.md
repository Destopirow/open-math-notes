# Maximum anticodes in rank four, at every diameter

Let $A_4=\{x\in\mathbb Z^5:\sum x_i=0\}$ with distance
$d(x,y)=\|x-y\|_1/2$. Write $D=2r+\epsilon$ where
$r\ge0$ and $\epsilon\in\{0,1\}$, and put $s=r+\epsilon$.

**Theorem.** For every integer $D\ge0$, a diameter-at-most-$D$
subset of $A_4$ has at most
\[
 M(D)=\sum_{i=0}^{4}\binom4i\binom ri\binom{s+4-i}{4-i}
\]
points. Equality holds precisely for
$\{x\in A_4:\|x-c\|_1\le D\}$ with $c\in\mathbb Z^5$ and
$|\sum_i c_i|=\epsilon$.

This proves [Kovačević's Conjecture 7.1](https://arxiv.org/abs/2607.21037)
in rank four, including equality. His Theorem 1.1 treats rank three.
[Schubr, edition 2](https://research.luminaryoddities.org/LO-2026-0226/v/2/files/Anticodes_Root_Lattices.pdf)
gives all sufficiently large diameters in each fixed rank (Theorems
4.4 and 4.7) and explicitly covers rank four at diameter four
(Theorem 3.6). Schubr's separate [diameter-three note](https://research.luminaryoddities.org/all-research?edition=1&paper=intersecting-multisets-with-small-deficits-and-diameter-three-anticodes-in-root-lattices) treats all positive ranks at diameter three. The present proof does not assume a large-diameter threshold or any of those overlapping cases. The reduction here confines maximizing
slab parameters to a constant-sized set. Brion's theorem then gives
a single polynomial tail for each profile; a finite exact replay
checks the bound on every tail and every preceding radius.

## 1. Terminal slab systems

The balanced candidates have diameter at most $D$ by the
triangle inequality. The count is the stars-and-bars argument
at the start of [COLLISION56](COLLISION56.md): after shifting the
center and deleting one coordinate, the positive and negative
masses on four coordinates are bounded by $r,s$ (in either
order). Choose the strictly positive positions and their values,
then the nonpositive values on the remainder.

Apply the line compression of [PREFIX4, Section 1](PREFIX4.md)
to any maximum family until it is terminal. This preserves
cardinality, does not increase diameter and terminates. The
terminal family $F$ contains zero and is closed under inversion
swaps and near-swaps. In particular if $i<j$, it permits the swap
of $x_i<x_j$, and the replacement of $x_i-x_j\ge2$ by the
entries $(x_j+1,x_i-1)$ in positions $i,j$.

For a subset $S$ write $h(S)=\max_{x\in F}x(S)$, where
$x(S)=\sum_{i\in S}x_i$. For $i<j$ and $V$ disjoint from
$\{i,j\}$, these moves give
\[
 0\le h(V\cup\{i\})-h(V\cup\{j\})\le1. \tag{1}
\]
For the lower bound, a point attaining the right-hand support
value either has $x_i\ge x_j$ or can be swapped. For the upper
bound, at a point attaining the left-hand value either
$x_j\ge x_i-1$ or the near-swap gives that value minus one
on the right side.

Use the upper bounds $A_i=h(\{i\})$ and
$B_{ij}=h(\{i,j\})$, and extend each singleton and pair range
to the full integer interval ending at that bound and of
width $D$. The slab hull $P$ consists of the integer vectors
of sum zero satisfying these 15 intervals:
\[
 A_i-D\le x_i\le A_i,\qquad B_{ij}-D\le x_i+x_j\le B_{ij}. \tag{2}
\]
Every nonempty proper subset of $[5]$ is a singleton, pair,
or complement of one, so $d(x,y)=\max_S(x(S)-y(S))$ makes $P$
an anticode. It contains $F$, hence maximal size forces $P=F$.
Because $0\in F$, all the upper bounds in (2) belong to $[0,D]$.

Write $A_i=a+\alpha_i$, $B_{ij}=b+\beta_{ij}$. By (1) the
singleton pattern has $\alpha_i=1$ on an initial segment
of length $k\in\{0,1,2,3,4\}$, zero elsewhere. The pair values
$\beta_{ij}$ are in $\{0,1,2\}$, with $\beta_{45}=0$:
one can shift any pair to $\{4,5\}$ in at most two comparisons
as in (1). When two pairs share an index, the earlier pair
in lexicographic order has value zero or one greater than
the later pair. There are exactly 20 such patterns, by testing
the $3^9$ assignments with last entry zero. In particular
$\sum_{j\ne i}\beta_{ij}\le6$ for every vertex, as the
replay also checks. Define
\[
 W=\max_{i<j}\beta_{ij},\qquad
 C=\max_i\left(\sum_{j\ne i}\beta_{ij}-2\alpha_i\right),
 \qquad \alpha_*=\max_i\alpha_i,\qquad R=D/2.
\]
Here $0\le W\le2$, $0\le C\le6$, $0\le\alpha_*\le1$.
All subsequent comparisons use hulls of the form (2), which
have diameter at most $D$ regardless of how their intervals
were obtained.

Reflection together with reversal of the coordinate order,
$x_i\mapsto-x_{6-i}$, replaces
\[
 a\mapsto D-a-\alpha_*,\qquad b\mapsto D-b-W,
\]
and each pattern by its reversed complement of values within
its own range. The transformed patterns still satisfy (1).
This applies to the *chosen* intervals, even if a lower
endpoint in the original hull was not attained.

## 2. A singleton displacement bound

For any maximum hull of this type with upper bounds in $[0,D]$,
\[
 a<\max\{b+W+1,\ R+1,\ D+1-b,\ 2b-R+C/2\}. \tag{3}
\]
Suppose all four weak reverse inequalities hold. Reduce
$a$ by one, keeping the other parameters. Points lost must
have some $x_i=A_i$. All other coordinates are then strictly
negative because $A_i\ge b+W+1$ and $x_i+x_j\le B_{ij}$.
Writing them as negative magnitudes, each is at least
$A_i-B_{ij}$, and they sum to $A_i$. The lost count for this
$i$ is at most $\binom{\sum_{j\ne i}B_{ij}-3A_i+3}{3}$,
with count zero if the upper entry is below 3.

For gains take $x_i=-T_i$ where $T_i=D+1-A_i\ge1$,
and let the other four entries be nonnegative of total $T_i$.
The second and third inequalities ensure $T_i\le a-1$ and
$T_i\le b$. The first ensures the lower pair bounds involving
$i$; all other inequalities are automatic. Each such point
enters the new hull and was excluded by the old lower bound
on $i$. These gains for distinct $i$ are disjoint.
There are $\binom{T_i+3}{3}$ gains for $i$. The fourth inequality
gives $2A_i+D\ge\sum_{j\ne i}B_{ij}$, so
$T_i>\sum_{j\ne i}B_{ij}-3A_i$. The constructed gains strictly
outnumber all losses. This contradicts maximal size and proves (3).

## 3. A pair displacement bound

Suppose $b=R+v$ with $v\ge2$. We claim that reducing $b$
by one in a maximum hull either strictly increases its count
or leaves the integer family **identical**. The former is
impossible, so repeated steps give a representation of the
same family with $b<R+2$.

The few coefficient inequalities used below are checked
uniformly over the 100 pattern pairs ($5$ singleton and $20$
pair patterns). First, the right side of (3) is
$2b-R+C/2$ when $v\ge2$: this amounts to the nonnegative
quantities $v+C/2-W-1,\ 2v+C/2-1,\ 3v+C/2-1$.
They are checked at $v=2$ and increase thereafter.
With $u=a-R$ this gives
\[
 2u\le 4v+C-1. \tag{4}
\]
For a lower bound on $a$, apply (3) to the reflected hull.
Its pair parameter is $b'=D-b-W\le R-2$. Its threshold in
(3) is $D+1-b'$ (using $C'\le6$, $W'\le2$).
Thus $D-a-\alpha_*\le D-b'$, or
\[
 a\ge D-b-W-\alpha_*. \tag{5}
\]

Fix a pair $S=\{i,j\}$ and its complementary triple $T$.
Write $f=\beta_{ij}$ and
\[
 h=C+\alpha_i+\alpha_j-f,\qquad
 c=2f+\sum_{\{k,l\}\subset T}\beta_{kl},\qquad
 z=2-f+W+\alpha_*,\qquad w=R-5v-c.
\]
The letter $h$ in this local calculation is the scalar
displayed here, not the support function in Section 1.
At a lost point with $x(S)=B_{ij}$, the number of choices
for $(x_i,x_j)$ is at most $2a+\alpha_i+\alpha_j-B_{ij}+1$,
bounded by $R+3v+h$ by (4). On $T$, lower bounds of its
three pairs force
\[
 -x_k\ge 2v+f+\beta_{T\setminus\{k\}}\qquad(k\in T).
\]
In particular all three entries are negative. After these
lower bounds on the magnitudes, the residual total to
distribute is $w$ (an integer). If $w<0$ this pair causes no
loss. Otherwise the loss for this pair is at most
\[
 (R+3v+h)\binom{w+2}{2}. \tag{6}
\]
We may sum the losses over all pairs as an upper bound.

To construct gains, take $x_i,x_j$ strictly negative of
combined magnitude $q=D+1-B_{ij}=R-v+1-f$, and the other
three entries nonnegative of total $q$. For $p=i,j$ bound
its negative magnitude by
\[
 K_p=\min\{D-a-\alpha_p,\ D-b-\max_{k\in T}\beta_{pk}\}.
\]
For $k\in T$ require just $x_k\le a+\alpha_k$.
These points meet the new lower bound of $S$ exactly,
and all other pair lower bounds already held in the old
hull by the definition of $K_p$. All new pair upper
bounds hold since $q\le b-1$. Singleton bounds hold by
construction. Thus these new points are disjoint for
different pairs $S$; each violates exactly its pair's
old lower bound.

The number of ways to choose the two negative magnitudes
is $\max(0,\min(q-1,K_i,K_j,K_i+K_j-q+1))$. Every entry in
that minimum is at least
\[
 R-3v+1-h. \tag{7}
\]
For the term $K_i+K_j-q+1$ when both singleton caps are
used, substitute (4) to get (7) directly. For the other
choices substitute (4) in each singleton cap. The resulting
lower bounds minus (7) are eight affine expressions in
$v$, all increasing; the replay checks them at $v=2$.
For the triple entries, (5) and a union bound over the
three caps give at least
\[
 \binom{R-v+3-f}{2}-3\binom z2 \tag{8}
\]
choices. Indeed there are $\binom{q+2}{2}$ unrestricted
choices, and the violation of a cap at least $a$ costs
at most $\binom{q-a+1}{2}\le\binom z2$.

When $w\ge0$, use $R=5v+c+w$ and set
\[
 A=2v+c+1-h,\quad X=4v+c+3-f,\quad B=8v+c+h,\quad
 K=6\binom z2 .
\]
Twice the product of (7) and (8), minus twice (6), is
\[
 P(w)=(w+A)[(w+X)(w+X-1)-K]-(w+B)(w+2)(w+1). \tag{9}
\]
The replay verifies its quadratic, linear and constant
coefficients in $w$ are nonnegative for every allowed $v\ge2$,
and the constant coefficient is strictly positive. It checks
the five patterns for $\alpha$, 20 for $\beta$, and ten pairs,
and, for each coefficient polynomial in $v$, tests its
Newton coefficients at the integer steps of $j=2v-4\ge0$.
Each has degree at most three in $j$, so four evaluations
suffice. The factors (7) and (8) are positive here:
$X\ge9$, $K\le60$, $B>0$, and the strictly positive constant
in (9) then also implies $A>0$. Therefore more points are
gained than lost whenever any pair loses points. If none
does, the old hull is contained in the new one and maximal
size makes them identical. This proves the claim.

For $b\le R-W-2$, apply that claim to the reflected hull
and reflect back. Combined with the direct steps, every
maximum terminal $F$ now has a representation with
\[
 R-W-2<b<R+2,\qquad
 a<\max\{b+W+1,R+1,D+1-b,2b-R+C/2\}, \tag{10}
\]
and the same bound (3) for its reflected parameters.
Steps that alter the representation do not alter $F$.
All new upper bounds remain in $[0,D]$: the direct step
is only made at $b\ge R+2$; reflection preserves this
property of all chosen bounds. The reflected pair
parameter is in the same interval in (10). Applying
(3) to both therefore gives $R-8<a<R+7$.

## 4. Constant profiles and polynomial tails

Set $a=r+a_0,\ b=r+b_0$. For each parity the remaining
possibilities are the 100 patterns above and the finitely
many integers $a_0,b_0$ in (10) and its reflected singleton
bound. For enumeration it suffices to take $-8\le a_0\le8$
and $-W-1\le b_0\le1+\epsilon$, filtering the exact
singleton bounds. There are 2,244 even and 3,122 odd
profiles, counting some infeasible at small $r$ harmlessly.

For fixed profile, in the chart deleting coordinate 5 the
width-$D$ polytope has the form
\[
 P(r)=\{x\in\mathbb R^4:Ux\le r\mathbf1+\gamma\}, \tag{11}
\]
with 30 rows, $\pm\mathbf1_L$ for $\varnothing\ne L\subseteq[4]$.
To find $\gamma$, give a singleton in $[5]$ the upper
offset $a_0+\alpha_i$ and a pair $b_0+\beta_{ij}$;
the offset of a complement is $\epsilon$ minus its paired
offset. This determines the chart's positive and negative
rows. Every offset in the selected profiles lies in
$[-6,7]$.

Here is a finite geometric check that the count of (11)
is an ordinary polynomial of degree at most four for
all integer $r\ge26$. For every nonsingular four-row basis
$H$ set its proposed vertex to
\[
 x_H(r)=rH^{-1}\mathbf1+H^{-1}\gamma_H.
\]
Call $H$ central if $UH^{-1}\mathbf1\le\mathbf1$.
There are 15,040 nonsingular bases, 1,160 central ones.
For each central basis every inequality with positive
linear slack has strictly positive slack at $r=26$.
For each noncentral basis at least one inequality with
negative linear slack is already strictly violated at
$r=26$. These statements hold for all 5,366 $\gamma$
and are verified with integer adjugates in the replay.
Zero-slope slacks are constant. It follows that the
feasible bases and all their active inequalities remain
constant for every $r\ge26$. Two feasible bases
represent the same vertex exactly when each row of one
is tight on the other's vertex, so these duplications are
constant too.

Every feasible vertex has integral slope: $H^{-1}\mathbf1$
is then a vertex of the central polytope $\{Ux\le\mathbf1\}$,
the unit metric ball and convex hull of the roots in the
chart. This also follows from the explicit divisibility
check in the replay. Thus each vertex tangent cone in (11)
is a fixed rational cone translated by $r$ times an
integer vector. By [Brion's theorem](https://numdam.org/articles/10.24033/asens.1572/)
the lattice generating function is the sum of the rational
generating functions of these cones. Specialize at a
generic one-dimensional exponential and take the Laurent
constant term: each fixed cone transform has pole order
at most four, by subdivision into simplicial cones, and
its integer translation multiplies it by an exponential
whose exponent is linear in $r$. This yields a polynomial
of degree at most four in $r$. The polytopes are bounded
and full-dimensional for $r\ge26$ (they contain the ball
of radius $r-7$), so the argument applies throughout.

## 5. Exact count certificate and equality

The replay counts every profile at $r=0,\ldots,30$.
Here are the counting details. A root vector in any of these
hulls has norm at most $30+7$, since every subset upper
bound is at most $r+7$. For a fixed vector and pattern let
$A,L$ be the maximum and minimum of $x_i-\alpha_i$ and
$B,K'$ those of $x_i+x_j-\beta_{ij}$. Membership is
\[
 A-r\le a_0\le L+r+\epsilon,\qquad
 B-r\le b_0\le K'+r+\epsilon.
\]
The two intervals are nonempty once
$m=\max(0,\lceil(A-L-\epsilon)/2\rceil,
\lceil(B-K'-\epsilon)/2\rceil)\le r$. On this condition
the indicator is the product
\[
 \big([a_0+r\ge A]-[a_0-r\ge L+\epsilon+1]\big)
 \big([b_0+r\ge B]-[b_0-r\ge K'+\epsilon+1]\big).
\]
For each of its four terms, histogram the triples of least
radius and two threshold coordinates for all points; obtain
the counts by three-dimensional prefix sums. All operations
are integer.

To group lattice points cheaply, sort their five entries
and use their four nonnegative gaps. Their sum-zero
condition determines the first coordinate as
$-(4g_1+3g_2+2g_3+g_4)/5$; take just the integral possibilities
and check the norm. Each sorted point is considered with
all of its *distinct* coordinate permutations. For a fixed
pattern the offsets in $A,L,B,K'$ from the unweighted
coordinate or pair extrema depend only on the gaps clipped
at 2 and the permutation. Any coordinate or pair-sum gap
which changes by clipping was greater than 2 and remains
at least 2, so any competitor thereby newly at distance
2 can at best tie an extremizer when $\beta$ varies by
at most 2; the singleton assertion uses the smaller
variation of $\alpha$. Thus the replay safely groups
these permutations by offset and multiplicity before the
histogram updates.

The counts at all preceding radii are at most $M(D)$;
the only equality profiles are
\[
\begin{array}{c|c|c|c}
\epsilon&k&\beta_{ij}&(a_0,b_0)\\ \hline
0&0&0&(0,0)\\
1&1&[1\in\{i,j\}]&(0,0)\\
1&4&[5\notin\{i,j\}]&(0,0).
\end{array}
\]
For each profile take forward differences of
$M(2r+\epsilon)-|P(r)\cap\mathbb Z^4|$ at $r=26,\ldots,30$.
The difference is a polynomial of degree at most four by
Section 4 and the binomial formula for $M$. All five
Newton coefficients are nonnegative, strictly positive
in the constant term outside the three canonical profiles.
For those three they are all zero. This proves the bound
and the equality list for every integer $r\ge26$, rather
than continuing an enumeration as diameters increase.

The three canonical terminal hulls are precisely the
balanced sections with center $0,e_1,-e_5$, respectively.
Reverse the line compressions using
[COLLISION56, Section 3](COLLISION56.md), whose fiber
argument works for arbitrary $D$, to get the stated
equality cases in the original lattice. $\square$

**Replay.** Run `python3 check_rank4.py` (Python 3.10+ and
NumPy; no floating point arithmetic or solver). Its finite
domains are the mask pattern table, 1,000 pair displacement
comparisons, 5,366 fixed profiles, the 30 choose 4 possible
bases, and lattice norms up to 37 for the interpolation
and small-radius counts. There is no large-$D$ estimate,
uncomputed threshold, or search over growing diameters.

**Independent audit and replay.** See [rank4-audit.md](rank4-audit.md). The independent [C++17 checker](verify-rank4-anticodes-audit.cpp) counts lattice points via literal coordinate intervals, not the original histogram templates, and independently checks the geometry and polynomial tail. Compile with `g++ -O3 -std=c++17 verify-rank4-anticodes-audit.cpp -o verify-rank4` and run `./verify-rank4` with assertions enabled. No input data required.

中文摘要：完整确定四秩根格 A₄ 在所有非负整数直径下的最大反码点数和全部极值形状。直径为偶数时极值形状是格点球；奇数时是整数中心位于格外的 ℓ¹ 球在根格中的截面。证明将最大集合归约到有限多种区间交，结合整顶点斜率和 Brion 定理得到精确多项式尾，附两套复跑。不声称已解决一般秩或铺砌问题。
