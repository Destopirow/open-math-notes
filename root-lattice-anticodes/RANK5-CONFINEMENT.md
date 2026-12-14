# Constant-offset enclosure reduction in rank five

This is a **reduction, not an isodiametric result**. It confines
a proof of Kovačević's Conjecture 7.1 for $A_5$ to finitely many
slab profiles. This companion proves only the reduction; the complete rank-five theorem and equality classification are in [RANK5.md](RANK5.md). Compare the rank-four method in [RANK4.md](RANK4.md).

## Profiles

Write $D=2r+\epsilon$, $R=D/2$. Compress a largest family $F$.
Let $h(S)=\max_{x\in F} x(S)$. As in the rank-four proof, when
$T$ is obtained from $S$ by moving an index earlier,
$0\le h(T)-h(S)\le1$. Use $A_i=a+\alpha_i=h(\{i\})$,
$B_{ij}=b+\beta_{ij}=h(\{i,j\})$ and their associated integer
intervals of width $D$. Here $\alpha$ is an initial block
of ones, possibly empty; $\beta$ has minimum zero, maximum
$W\le2$, and satisfies the ordered replacement inequalities.
For each triple $T$, write $\delta_T=h(T)-h(T^c)$ and saturate
its width using an upper endpoint closest to $R$ among the floor and ceiling of $R+\delta_T/2$. For odd $D$ and
$\delta_T=0$, choose the upper integer if $1\in T$, the
lower integer otherwise. Denote this endpoint by $R+c_T$.
The opposite endpoint in the complementary inequality is
$R+c_{T^c}=R-c_T$. Rounding preserves enclosure since the
two feasible integer endpoints $h(T),D-h(T^c)$ surround the
midpoint, and the complement receives the opposite rounding.

The resulting slab hull equals $F$: it contains $F$ and is
an anticode by singleton, pair and triple bounds. The ordered
replacement rule gives 48 normalized pair patterns and
130 normalized raw triple patterns. The saturated triple
patterns, including their images by reversing coordinate order
and negating, number seven per parity. All have $|c_T|\le3/2$;
in even parity $|c_T|\le1$. The counts and all pattern
properties used below can be checked by listing each subset
size's labels in reverse lexicographic order, requiring its
value between each later adjacent label and that label plus
one, with the last entry zero.

Set $\lambda=3/2$, $\alpha_*=\max\alpha_i$ and
$C=\max_i(\sum_{j\ne i}\beta_{ij}-3\alpha_i)$. In an optimal
hull with all chosen singleton/pair uppers in $[0,D]$,
\[
 a<\max\{b+W+1,\, D+1-b,\, R+1+\lambda,\,
                      (5b-D+C)/3\}. \tag{1}
\]
Indeed, if the four lower thresholds are met, reduce $a$
by one. An old point lost at $x_i=A_i$ has five strictly
negative other coordinates, with magnitudes at least
$A_i-B_{ij}$. Their residual sum is $\sum_{j\ne i}B_{ij}-4A_i$.
Construct entering points with $x_i=A_i-D-1$ and the other
five entries nonnegative of total $D+1-A_i$. All
singleton and pair constraints follow from the first three
thresholds, and the triple constraints hold because the
positive and negative masses are at most $R-\lambda$.
The fourth threshold ensures that the entering total to
distribute strictly exceeds the residual on lost points,
so counting weak compositions proves (1). The gains are
disjoint across indices. The same argument applies to the
reflected parameters
\[
 a'=D-a-\alpha_*,\qquad b'=D-b-W.
\]

## High pair parameter

Put $u=a-R$ and $v=b-R$. Suppose $2v=V\ge17$. We prove that
reducing $b$ by one cannot remove a point from an optimal
hull; if it removes no points, the resulting hull must
also be the same family, by maximality. The first three
thresholds in (1) are dominated by $(5b-D+C)/3$ in this
range, giving $3u\le 5v+C-1$. Reflection in (1) gives
$a\ge R-v-W-\alpha_*$, since $D+1-b'$ dominates the other
three thresholds on the reflected side.

Consider a pair $S=\{i,j\}$ and its complementary four-set
$T$. Write $f=\beta_{ij}$,
\[
 c_0=3f+\sum_{k\in T}c_{T\setminus\{k\}},\quad
 H=2(C-1)/3+\alpha_i+\alpha_j-f+1,\quad
 d_p=\max_{k\in T}\beta_{pk}\ (p=i,j).
\]
At a lost point $x(S)=b+f$, the four other coordinates are
strictly negative: their magnitudes are at least
$v+f+c_{T\setminus\{k\}}$, by the lower bounds on triples.
Their residual sum is $w-c_0$ for $w=R-3v$.
For the pair itself there are at most $R+2u-v+
\alpha_i+\alpha_j-f+1$ choices. Thus the loss for this
pair is bounded by a pair-split count times
$\binom{w-c_0+3}{3}$ (zero when $w<c_0$).
The same point may be counted as a loss at several pairs;
summing is an upper bound.

For gains require both coordinates on $S$ strictly negative
of combined magnitude $q=R-v+1-f$, with their maxima
\[
 K_p=\min(D-a-\alpha_p,\ D-b-d_p)\quad(p=i,j).
\]
The complementary four coordinates are nonnegative of total
$q$, with \(x_k\le a+\alpha_k\). Only the old lower pair bound
at $S$ fails, so gains for different pairs are disjoint.
All triples obey their bounds because $q\le R-\lambda$.
Pair uppers hold since $q\le b-1$; the caps $K_p$ ensure
cross pair lowers already imposed by the old hull.

Split into two cases. If $a\ge R-v+1$, the nonnegative four
coordinates automatically meet singleton caps. The count
of negative splits is at least $R-\frac73v+1-H$. This follows
by substituting $3u\le5v+C-1$ into the four positive-composition
bounds $q-1,K_i,K_j,K_i+K_j-q+1$. In the last bound
the two singleton caps give the claimed lower bound directly;
the alternatives using cross caps, and the first three
terms, give affine improvements verified at $V=17$.
The upper estimate for lost pair splits is $R+\frac73v+H$.
In the following lower comparison, a negative estimate
for gained splits may be retained safely as a lower bound.

If $a\le R-v$, both $K_p=R-v-d_p$. The count of their splits is
at least $R-v-\max(f,d_i,d_j,d_i+d_j-f)$. The estimate for
lost splits is $\max(0,w+\alpha_i+\alpha_j-f+1)$.
The number of complementary nonnegative allocations is
at least $\binom{q+3}{3}-4\binom{3-f+W+\alpha_*}{3}$,
by the union bound on violations of the four singleton
upper bounds and $a\ge R-v-W-\alpha_*$.

The replay tests that these lower estimates summed over $S$
strictly exceed the corresponding total upper estimates on
losses whenever any loss is possible. It is enough to take
$w\ge\min_S c_0$. For $\min c_0\le w<\max c_0$ it tests each
integer $w$, using Newton coefficients at $V=17,\ldots,21$
for the polynomial in $V$. For $w\ge\max c_0$, the estimates
with falling factorials are a difference polynomial of degree
at most three in $w$ (the quartic terms cancel); it tests
Newton coefficients in both variables. All 4,032 combinations
pass. The low-case split lower estimate is nonnegative in the
entire checked region, and its lost-split maximum is in its
affine branch on the polynomial tail.

Thus the same optimal family can repeatedly reduce a high
$b$ until $b<R+8.5$. Reflection deals with a low $b$.
One may consequently use a representation with
\[
 -W-8.5<b-R<8.5
\]
and both the direct and reflected bounds (1), with no
change in the optimal terminal family. A full rank-five
proof still needs to bound the cardinalities of the remaining
fixed-displacement profiles for every radius and to check
all equality cases. Counting no further diameters is part
of this reduction.
