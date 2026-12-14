# All unit-ball tilings of the root lattices A₅ and A₈

Let $A_n=\{x\in\mathbb Z^{n+1}:\sum_i x_i=0\}$ have distance
$\|x-y\|_1/2$. Fix the unit ball $T$ centered at zero. A tiling
is a center set $C\subseteq A_n$ such that the translates $c+T$,
$c\in C$, form a partition of $A_n$. No periodicity is assumed.

**中文摘要。** 固定 $A_5$ 或 $A_8$ 根格的单位球，不预设任何周期性。我们证明：凡能只用平移将整个根格无重叠铺满，平移中心都必然是一个子格的陪集。固定瓦片时共有 7,440 或 2,943,360 个中心集；若只按格平移归类，则分别为 240 或 40,320 类。不涉及任意直径或所有秩。

**Theorem.** For $n=5$ or $8$, every such $C$ is a coset of an
index-$p$ sublattice, where $p=n(n+1)+1$.
In the coordinates $\mathbb Z^n$ obtained by dropping coordinate 0, all
of them are exactly
\[
 C=\{x\in\mathbb Z^n:a\cdot x=\sigma\bmod p\},
 \qquad a\in\mathbb F_p^n,\ a_n=1,\quad \sigma\in\mathbb F_p,
 \tag{1}
\]
where the $n+1$ labels $\{0,a_1,\ldots,a_n\}$ have their
$n(n+1)$ ordered nonzero differences distinct. The normalized label sets,
with their order ignored, are enumerated by the attached checker.
In particular the counts are:

| rank | $p$ | sublattices / center sets up to lattice translation | distinct center sets for the fixed tile |
|---:|---:|---:|---:|
| 5 | 31 | 240 | 7,440 |
| 8 | 73 | 40,320 | 2,943,360 |

The final column counts the sets as subsets, not modulo any equivalence.
The sublattice column is also the number of translation classes, not a
count modulo coordinate permutations, reflection or other isometries.

The existence of linear unit-ball tilings from planar cyclic difference
sets goes back to Singer's construction; see
[Schubr, edition 1](https://research.luminaryoddities.org/LO-2026-0226/v/1/files/Anticodes_Root_Lattices.pdf),
Theorems 5.2 and 8.1 and their references. Schubr completely classifies
the center sets in $A_3$ and counts 104 at diameter two. His
[edition 2 abstract](https://research.luminaryoddities.org/all-research?edition=2&paper=maximum-anticodes-balanced-anticode-tilings-root-lattices)
also reports this rank-three classification and a determination
of *which diameters* tile in ranks up to seven. We use his
prime-tile Fourier reduction, but replace the rank-three secant
argument with two-dimensional direction rigidity. This note is
about arbitrary center sets for the single fixed tile at diameter two
in ranks five and eight, not the isodiametric classification of
anticodes, not a determination of all tiling diameters in rank eight,
and not a claim about all ranks.

## 1. From the infinite tiling to a finite graph

Write $e_i$ for the $i$-th standard basis vector in $\mathbb Z^n$,
with $e_0=0$. The tile in these coordinates is
\[
 T=\{0\}\cup\{e_i-e_j:0\le i,j\le n,\ i\ne j\},
 \qquad |T|=p.
\]
Let $\phi=1_C$ and $\tau=1_T$. The tiling condition is
$\phi*\tau=1$ (the constant function). The prime cardinality
argument of Schubr's Theorem 5.2 gives
\[
 \phi*\tau^{*p}=p^{p-1}1,\qquad
 \tau^{*p}\equiv\sum_{u\in T}\delta_{p u}\pmod p.
\]
The second identity is Frobenius in the Laurent polynomial ring
over $\mathbb F_p$. Thus for every $x$ the sum of the $p$ binary
values $\phi(x-pu)$, $u\in T$, is zero modulo $p$; either all
these values are zero or all one. Taking $u=0,e_i$ shows that
$\phi$ is $p\mathbb Z^n$-periodic.

Descend to $G=\mathbb F_p^n$, where the tiling equation still
holds and the mean of $\phi$ is $1/p$. Index Fourier characters
by $v\in\mathbb F_p^n$, so the character at $x$ is
$\exp(2\pi i\,v\cdot x/p)$. For $v\ne0$ to be active in
$\phi$ (to have nonzero coefficient), the Fourier coefficient of
$\tau$ at $v$ must be zero. For that to occur, the $p$ projected
values $v\cdot u$ for $u\in T$ must represent each residue once.
In fact, if $m_i$ counts the projected values equal to residue
$i$, the polynomial $\sum_{i=0}^{p-1}m_i X^i$ vanishes at a
primitive $p$th root and has rational coefficients. It is
therefore a scalar multiple of $1+X+\cdots+X^{p-1}$ and its
coefficient sum $p$ fixes the scalar at one. This is equivalent
to the distinct difference condition on the labels
$(0,v_1,\ldots,v_n)$.

In particular every active nonzero $v$ has $v_n\ne0$. Let $R$
be the union of $S\setminus\{0,1\}$ over all size-$n+1$ subsets
$S\subseteq\mathbb F_p$ containing $0,1$ and with all ordered
nonzero differences distinct. Normalizing $v$ by $v_n$ gives
$v_i/v_n\in R$ for each $i<n$.

For any $w\ne0$ such that $v\cdot w\ne0$ for **all** active
nonzero $v$, every affine line with direction $w$ has exactly
one center: its average of $\phi$ is the constant Fourier
coefficient $1/p$, since all active nonconstant characters average
to zero. Apply this to $w=e_n$. The center set in $G$ is the graph
$x_n=f(x_1,\ldots,x_{n-1})$. Fix $i<n$ and fix all base
coordinates except $x_i$. This slice of the graph has $p$ points
in the $(x_i,x_n)$ affine plane. The vertical direction is
undetermined because it is a function graph. For the direction
$e_i+s e_n$ to occur between two centers, some active nonzero $v$
must satisfy $v_i+s v_n=0$; hence any such slope $s$ is in
$-R$. This argument is valid in every affine slice, regardless
of the values of its fixed coordinates.

## 2. The plane direction obstruction

We use these prime-field theorems on the number of projective
directions determined by a set of $p$ affine points. A noncollinear
set determines at least $(p+3)/2$ directions (Rédei and Megyesi).
Equality implies that the point set is **affinely** equivalent to
the graph of $x\mapsto x^{(p+1)/2}$ (Lovász and Schrijver,
[original paper](https://ir.cwi.nl/pub/10047/10047D.pdf)).
[Gács](https://link.springer.com/article/10.1007/s00493-003-0035-y)
excludes every cardinality from $(p+5)/2$ through
$\lfloor 2(p-1)/3\rfloor$, inclusive. In particular at $p=31$,
the only possible nonlinear case with at most 20 directions has
exactly 17; at $p=73$, already the lower bound alone says that
the only nonlinear case with at most 38 has exactly 38.

We exclude the equality case inside $-R$, accounting also for
the point at infinity of the projective direction line. For the
standard equality graph, Euler's criterion gives $f(x)=x$ on
nonzero squares and $f(x)=-x$ on nonsquares, with $f(0)=0$.
Its two distinguished slopes are $1,-1$; the other slopes are
\[
 z=(u+v)/(u-v), \qquad
 u\text{ a nonzero square},\quad v\text{ a nonsquare}.
\]
They are exactly the $(p-1)/2$ finite slopes $z\ne\pm1$ for
which $(z-1)/(z+1)$ is a nonsquare. Indeed the ratio is $v/u$,
and every nonsquare is realized by $u=1$. In particular the
vertical slope $\infty$ does not occur in this standard graph.

An affine change of the point set induces some element of
$\mathrm{PGL}_2(\mathbb F_p)$ on its directions. If its entire
direction set is contained in the finite slope set $-R$, then
no image may be $\infty$. In particular the two distinguished
slopes have distinct finite images $a,b\in -R$. The quotient
$(s-a)/(s-b)$ on image slopes $s$ is a nonzero constant times
$(z-1)/(z+1)$ on the original slopes: after composing the
Möbius maps, their quotient has its only zero and pole at $1$
and $-1$. Thus all $(p-1)/2$ nondistinguished image slopes
must have **one common nonzero quadratic character** of
$(s-a)(s-b)$. Using the product instead of the ratio does not
change the character. Simultaneously negating $s,a,b$ also
does not change it, so we may check $R$ rather than $-R$.
This is a necessary test for every projective image, even
though the point-set equivalence used above was affine.

The companion script verifies directly from the normalized sets:
\[
\begin{array}{c|rr|rrr}
 n & p & \#S & |R| & \#\{a,b\}\subset R &
 \max_{a\ne b,\,\varepsilon=\pm1}
 |\{s\in R\setminus\{a,b\}:\chi((s-a)(s-b))=\varepsilon\}| \\ \hline
 5&31&10&20&190&12\\
 8&73&8&38&703&24
\end{array}
\]
The required counts would be $15$ and $36$, respectively, so
equality is impossible. Every coordinate slice is a line,
equivalently $f$ is affine in each coordinate separately.

## 3. From the slices to all centers

For each $i<n$ the slope
\[
 \Delta_i(x_{\ne i})=f(x_i=1,x_{\ne i})-f(x_i=0,x_{\ne i})
\]
is in $-R$ and is affine separately in each of the other
variables because both terms are. A nonconstant affine
function of any one of these variables would take every value
in $\mathbb F_p$, contradicting the proper subset $-R$.
Therefore each $\Delta_i$ is independent of each other
variable, hence constant. Varying the base coordinates one by
one now gives $f(x_1,\ldots,x_{n-1})=\sigma+\sum_{i<n}d_i x_i$.
Thus the actual center set has (1) with $a_i=-d_i$ for $i<n$.
Since $T$ and these centers tile, the projections $a\cdot u$
of the tile must give each residue exactly once: the number
of translates covering $x$ is exactly the number of $u\in T$
with $a\cdot u=a\cdot x-\sigma$. Conversely this same argument
constructs a tiling for every vector and residue in (1).

There are $(n-1)!$ distinct assignments of the unlabelled
marks of $S\setminus\{0,1\}$ to $a_1,\ldots,a_{n-1}$.
The last coordinate normalization gives exactly one vector
per distinct linear kernel. A coset determines its kernel
by the set of pairwise differences of its members, so the
$p$ cosets of all the different kernels are distinct. This
gives the two columns of the theorem. $\square$

## Finite replay

Run the stand-alone, no-network checker with ordinary Node.js:
\[
 \texttt{node check-unit-tiling-ranks-5-8.js}.
\]
It constructs the normalized sets, starting with $\{0,1\}$,
by adding potential marks in increasing order and rejecting
a partial set as soon as an ordered difference repeats.
The two residues $\pm d$ contributed by one new pair are
distinct because the prime is odd and the marks differ.
A full set has exactly $p-1$ nonzero ordered differences,
so no further test is needed; the checker nevertheless verifies
each full set's differences again. The two runs try 4,465 and
3,750,970 prospective mark additions and make 190 and 703
quadratic-character pair checks, respectively. No tilings or
ambient finite point sets are enumerated.

**Verification scope.** A separate reviewer checked the analytic reduction, the sharp plane-direction theorems, completeness of the finite search and the conversion from normalized labels to translation classes. Rank-five data were also checked by direct unpruned subset enumeration, and both ranks by a distinct cyclic-distance mask replay. This is a research note, not peer reviewed.

Keywords: root lattices A5 and A8, unit-ball tilings, translational tilings, cyclic planar difference sets, affine-plane directions, prime cardinality, Fourier rigidity.
