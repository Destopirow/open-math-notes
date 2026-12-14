# Maximum anticodes in rank five, at every diameter

Let $A_5=\{x\in\mathbb Z^6:\sum_{i=1}^6 x_i=0\}$ with distance
$d(x,y)=\|x-y\|_1/2$. Write $D=2r+\epsilon$,
$\epsilon\in\{0,1\}$, $s=r+\epsilon$.

**Theorem.** At every integer diameter bound $D\ge0$, the
maximum anticode cardinality in $A_5$ is
$$
 M_5(D)=\sum_{j=0}^5\binom5j\binom rj\binom{s+5-j}{5-j}.
$$
The maximizing families are precisely the balanced sections
$\{x\in A_5:\|x-c\|_1\le D\}$ where $c\in\mathbb Z^6$ and
$|\sum_i c_i|=\epsilon$.

This proves [Kovačević's Conjecture 7.1](https://arxiv.org/abs/2607.21037)
in rank five, with equality cases. The fixed-rank result in
[Schubr, edition 2, Theorems 4.4 and 4.7](https://research.luminaryoddities.org/LO-2026-0226/v/2/files/Anticodes_Root_Lattices.pdf)
gives this for sufficiently large $D$ in every fixed rank;
no unspecified threshold or asymptotics from that paper are
used here. The proof combines a finite displacement reduction
with a composition upper bound. The upper bound, not the exact
lattice point count of the general slab, is polynomial in
the radius after an explicit start. Neither lattice-point
enumeration nor a search over increasing diameters is needed.

**中文摘要：** 对根格 $A_5$ 的任意非负整数直径，确定最大反码的精确大小和全部取等情形。极值集合恰为平衡的整数 ℓ¹ 球截面。证明用常数位移有限化、符号扇区的组合计数上界和有限差分比较，不是全维数猜想的解。有限证书是可复现的整数计算，不是 Lean 形式化。

**Keywords:** Kovačević isodiametric conjecture, root lattice A5, maximum anticode, asymmetric Manhattan distance, balanced simplex difference, equality classification, finite-difference proof.

## 1. Reduce to fixed displacement profiles

Compress an optimal family using [PREFIX4, Section 1](PREFIX4.md).
Cardinality is preserved and diameter does not increase.
The method in [RANK5-CONFINEMENT](RANK5-CONFINEMENT.md) encloses
this terminal optimal family in a slab system and changes the
enclosure without changing the family. We recall the exact
output of that reduction. The chosen singleton and pair uppers are
$$
 A_i=a+\alpha_i,\qquad B_{ij}=b+\beta_{ij},
$$
where the six $\alpha_i$ are an initial block of ones of length
$k=0,\ldots,5$ followed by zeros, and $\beta$ is one of the 48
normalized pair patterns. The twenty chosen triple uppers are
$R+c_T$ at $R=D/2$; they come from one of the seven rounded
triple patterns in each parity, including reflection. Write
$a=r+a_0,\ b=r+b_0$. Every nonempty proper subset of $[6]$ has
bounds
$$
 r+g(S)-D\le x(S)\le r+g(S),\qquad
 g(S^c)=\epsilon-g(S).
$$
For singletons the offset is $a_0+\alpha_i$, for pairs it is
$b_0+\beta_{ij}$, and for triples it is $\epsilon/2+c_T$.
The corresponding reflected parameters also satisfy the
singleton bound (1) of RANK5-CONFINEMENT. In addition,
$$
  -W-\tfrac{17}{2}< b-R<\tfrac{17}{2},\qquad
  W=\max\beta_{ij}.
$$
Since $W\le2$ and $C\le10$ in that singleton bound, these
inequalities in both orientations imply $-18\le a_0\le18$,
$-14\le b_0\le12$. The replay tests this integer box filtered
by the exact singleton and pair inequalities above, using
534,100 even and 477,988 odd profiles. For each profile it
only needs radii with every chosen upper endpoint in $[0,D]$,
a property preserved throughout the enclosure reduction.

## 2. A composition upper bound

For a point of positive norm $t$ let $P,N\subseteq[6]$ be its
strictly positive and strictly negative supports, respectively.
These are disjoint and nonempty. Let $Z$ be their complement
and $z_i=|x_i|$ on $P\cup N$. Each side's magnitudes sum to
$t$. Put $m=\min_S g(S)$ and, for $L\subseteq P\cup N$, use
$$
 G_L=\min_{Y\subseteq Z} g((P\mathbin{\triangle}L)\cup Y),
$$
where any empty or full set in the minimum can be omitted.
We will use only $L=\varnothing$ and singleton $L$ for the
appropriate support sizes below. The exact subset constraints
require
$$
 \sum_{i\in L} z_i\ \ge\ t-r-G_L.
$$
Indeed the subset sum at $(P\mathbin{\triangle}L)\cup Y$
is exactly $t-\sum_{i\in L}z_i$. Changing membership of a
zero coordinate does not affect it.

At every legitimate radius, $r+m\ge0$. The core ball of
radius $r+m$ meets every bound. Above that core, write
$t=r+\ell$ and require $\ell\le G_\varnothing$.
Impose the singleton inequalities only: require
$z_i\ge \max(1,\ell-G_{\{i\}})$, with minimum just 1
when that sign side consists only of $i$. In that case the
sum on the left of the inequality is already $t$, so the
constraint is automatic from nonnegative upper endpoints.
All inequalities for $|L|\ge2$ may be discarded for an
upper bound.

Writing $p=|P|,\ n=|N|$ and $s_P,s_N$ for the sums of the
respective singleton minima, the contribution bound in this
shell and sign sector is
$$
 \binom{r+\ell-s_P+p-1}{p-1}
 \binom{r+\ell-s_N+n-1}{n-1}.
$$
A binomial is zero if its top is smaller than its nonnegative
bottom. Sum over $\ell=m+1,\ldots,G_\varnothing$, then over
the 602 ordered sign support pairs, and add the ball size
$M_5(2(r+m))$. Call the result $U(r)$. It bounds the full
width-$D$ slab cardinality for every legitimate radius.

For a fixed profile, every shell term is a product of
binomials with upper entries affine in $r$ of slope one and
fixed lower entries $p-1,n-1$. Its zero cutoff is crossed at
an explicitly known radius. Once all cutoffs have been
crossed, $U(r)$ is an ordinary polynomial of degree at most
five: each shell product has degree at most four, and the
core ball polynomial has degree five. This also gives an
exact recipe for the start of the polynomial regime, without
an estimate for a Brion threshold.

## 3. Exact comparison and equality

The C++ checker reconstructs every profile, forms the above
terms (combining identical binomial products), and checks
$M_5(2r+\epsilon)-U(r)$ at all legitimate radii before the
polynomial regime. Each noncanonical profile then needs
exactly six evaluations for the degree-five polynomial
tail. All six Newton coefficients there are nonnegative
and the constant coefficient is strictly positive.
The largest polynomial starting radius is 92. Across the
noncanonical profiles the smallest finite checked deficit is
1, and the coordinatewise minimum Newton coefficients are
$(65,46,18,3,0,0)$. This gives strict inequality for every
noncanonical profile at every allowed diameter.

The three canonical profiles are the central ball for even
$D$ and the two sections centered at $e_1,-e_6$ for odd $D$.
Equivalently their offsets on proper nonempty subsets are
respectively $0$, $[1\in S]$, and $[6\notin S]$. Their
diameter follows by the triangle inequality and their exact
cardinality is $M_5(D)$ by stars and bars, as in
[COLLISION56](COLLISION56.md), after translating their center
and dropping one coordinate. They are therefore the only
maximal terminal families. The inverse-compression fiber
argument of [COLLISION56, Section 3](COLLISION56.md) applies
at arbitrary $D$ and gives exactly the stated maximizing
families in the original lattice. $\square$

## Replay

* `node check_rank5_confinement.js` reconstructs the shape
  patterns and tests the 4,032 local aggregate comparisons
  establishing the size-independent parameter window.
* `g++ -O3 -std=c++20 check_rank5_shell.cpp -o check_rank5_shell && ./check_rank5_shell`
  verifies all 1,012,088 profiles, including the three
  canonical ones counted separately. It uses only exact
  integer binomial calculations and finite differences.

* The [independent audit](RANK5-AUDIT.md) explains the symbolic checks and includes a separate sample verifier: `node verify-rank5-sample-audit.js`.
