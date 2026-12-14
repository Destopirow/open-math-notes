# All unit-ball tilings of $A_7$

Let $A_7=\{x\in\mathbb Z^8:\sum_{i=0}^7 x_i=0\}$ have
distance $\|x-y\|_1/2$, and let $T$ be the fixed unit ball
at zero, of diameter two and cardinality $57=3\cdot19$.

**中文摘要。** 固定 $A_7$ 根格的单位球，不预设周期性。凡能仅靠平移无重叠地铺满整个根格，中心集都必为指数 57 的子格陪集。13,440 个线性子格的计数可由既有差集分类推出；这里新增的是排除任何非陪集中心集。按固定瓦片直接计数，共有 766,080 个中心集。

**Theorem.** Every translational tiling by $T$ has its center set
equal to a coset of an index-57 sublattice. The sublattices form one orbit under
permutation of the eight coordinates. Two convenient coefficient lists
for their kernels modulo 57, arising as distinct lifts of the same
mod-19 kernel, are
$$
 (0,19,20,11,43,16,26,55),\qquad (0,19,20,11,24,54,26,36).
 \tag{1}
$$
There are exactly **13,440 distinct sublattices** and
**766,080 distinct center sets** for the fixed tile. The first
count is the number up to translation, not up to coordinate
permutation or other isometries. No periodicity is assumed.

The linear examples and their count are already accessible from difference
sets. [Kovačević, Corollary 3.1](https://doi.org/10.1017/S0004972721001271)
gives the lattice-tiling correspondence, and
[Ćustić–Krčadinac–Zhou, §2](https://doi.org/10.37236/5157)
record 12 cyclic $(57,8,1)$ difference sets up to translation.
Each translation class has eight translates containing zero
(there is no nontrivial translation stabilizer, since $8$ and $57$
are coprime). Labeling the other marks in $7!$ ways and dividing
by the 36 scalar units gives $12\cdot8\cdot7!/36=13440$
linear kernels. Our proof reconstructs the count and, more
importantly, excludes every center set which is not a lattice coset.
[Schubr, edition 1, Theorem 8.1](https://research.luminaryoddities.org/LO-2026-0226/v/1/files/Anticodes_Root_Lattices.pdf)
determines which positive tiling diameters occur in rank seven.
The present theorem is the classification of all center sets
for the one diameter-two tile, not a new existence result for
a linear tiling or an isodiametric theorem.

## 1. A periodic binary envelope for the actual centers

The proof uses [Horák–Kim, Theorem 8 and Corollary 11](https://arxiv.org/pdf/1603.00051v1)
for coprime dilates and [Wang–Wang, §§4.3–4.4](https://arxiv.org/pdf/2609.15081v1)
for the two-prime spectral technique. We include the required
prime-polygon argument in its algebraic form (for general complex
common zeros), then prove a three-frequency rigidity criterion.

Identify $A_7$ with $\mathbb Z^7$ by deleting coordinate $0$,
taking $e_0=0$ and $T=\{0\}\cup\{e_i-e_j:i\ne j\}$.
Write $S_b=\sum_{t\in T}U_{bt}$ for translation sums and
$Q_b(z)=\sum_{t\in T}z^{bt}$ for their Laurent symbols.
If $f$ is an actual tiling indicator, $S_1f=1$ and
$S_bf=1$ for $b>0$ coprime to $57$. At any common zero
$z\in(\mathbb C^\times)^7$ of those $Q_b$, the multiset of
tile values $z^t$ consists either of 19 complete 3-gons or of
three complete 19-gons. A complete $p$-gon means a rotated and
scaled copy $c\mu_p$, $c\ne0$, counted with multiplicity.
Here is the algebraic proof. Group the tile values by equal 57th
powers $\lambda_i$. If the sum of the values in group $i$ is
$a_i$, the equations for $b=1+57k$ give
$\sum_i a_i\lambda_i^k=0$. Taking as many consecutive $k$
starting at zero as there are groups gives an invertible
Vandermonde matrix, so each group sums to zero.
Compare [Kari–Szabados, Lemma 8](https://arxiv.org/pdf/1605.05929v1).
Dividing a group by one of its nonzero values gives a zero sum of
57th roots, with nonnegative integral multiplicities $C_{ij}$
at $\zeta_3^i\zeta_{19}^j$, $0\le i<3,\ 0\le j<19$.
The products for $i<2,j<18$ form a rational basis of
$\mathbb Q(\zeta_{57})$: the prime cyclotomic relations give
spanning and their number equals its degree. Expanding the last
powers and equating coefficients proves
$$
             C_{ij}=C_{i,18}+C_{2,j}-C_{2,18}
$$
for the whole array. Thus $C_{ij}=u_i+v_j$ with integers
$u_i,v_j$; subtract $\min u_i$ from all $u_i$ and add it
to all $v_j$. Both lists are now nonnegative, the latter by
looking at a row with $u_i=0$. This decomposes the group into
full rows and columns, i.e. 19-gons and 3-gons.
Across all groups, $3x+19y=57$ has only the nonnegative
solutions $(19,0)$ and $(0,3)$, as required.

The 3-gon case has $Q_{19}=0$. In the 19-gon case, write
$u_i=z_i^{19}$ with $z_0=1$. Their ratio set has size at most
three and contains all the distinct $u_i$. The multiplicity of
1 among the 19th powers of tile values is
$\sum_a d_a^2-7$, where $d_a$ are the positive label
multiplicities and $\sum d_a=8$. It must be a multiple of 19.
If there are two distinct labels, this count is odd, is at
least $4^2+4^2-7=25>19$, and is less than 57, which
is impossible. If all labels equal 1, $Q_{19}=57$.
If there are three distinct labels, they exhaust their ratio set
and form the group $\mu_3$. Exactly one 19-gon belongs
to each of the three powers, so the total tile-value multiset
is $\mu_{57}$ and $Q_{19}=0$. Consequently on all common
zeros, $Q_{19}\in\{0,57\}$ and
$(z_i^{19}-1)Q_{19}(z)=0$ for each $i$.

The Laurent Nullstellensatz puts some power $m$ of each last
product in the ideal generated by the $Q_b$ with
$(b,57)=1$. Substitute the shifts in their action on
$f-1/57$ and set $F=(S_{19}/57)^m f$.
Then $(U_{19e_i}-I)^mF=0$. Boundedness of $F$ along these
integer lines makes it 19-periodic. Moreover $F\ge57^{-m}f$
by nonnegativity of the smoothing and $0\in T$.

To see that $3F$ is binary, work temporarily on the shift orbit
closure with an invariant probability obtained by averaging
over boxes. Write $\varphi$ for the center indicator there.
The joint spectral measure for $\varphi-1/57$ is supported on
the common zeros of the $Q_b$. By the polygon alternative,
$Q_3Q_{19}=0$ there, whence $S_3S_{19}\varphi=57$ almost
surely; also
$(S_{19}/57)^m\varphi=(S_{19}/57)\varphi$ almost surely
since $Q_{19}/57$ is 0 or 1 there and on constants equals 1.
For almost every configuration, at every shift $x$, the
binary matrix indexed by $a,b\in T$ with entries
$\varphi(x+3a+19b)$ has total 57. Frobenius shows that each
row sum is divisible by 19 and each column sum by 3, as
$S_p\varphi\equiv(S_1)^p\varphi=57^{p-1}1\equiv0\pmod p$
for $p=3,19$. There are thus exactly three nonempty rows and
19 nonempty columns, and their intersections are all ones.
Hence $S_{19}\varphi/19$ is binary at every shift almost surely.

The smoothing is finite and continuous; its image on the orbit
closure lies in the finite shift orbit of the original periodic
$F$. Thus the binary property for $3F$ of a typical image
holds for the actual original $h=3F$ too. This last argument
does not assume recurrence of the original tiling and does not
ignore sparse defects. We have a 19-periodic binary function
$h$ with $S_1h=3$ (by convolution), which contains the
actual support of $f$.

## 2. The allowed Fourier directions of the envelope

Descend $h$ to $\mathbb F_{19}^7$; its mean is
$\mu=1/19$. Any active nonzero Fourier normal $v$ makes
$Q_1$ vanish. The integer polynomial of the 57 projected
residues is a multiple of $1+X+\cdots+X^{18}$, so every
residue occurs exactly three times. In the eight labels
$(0,v_1,\ldots,v_7)$, the zero residue has one origin term;
there is exactly one pair of repeated labels, accounting for
the other two terms. Subtract their common value from all
labels, which represents the same functional on $A_7$.
The other six labels are distinct and nonzero. No two are
opposites, since differences to or from the two copies of zero
would then contribute at least four to one nonzero residue.

Let $\mathcal D$ be the list of all such projective directions
of threefold uniform projection, before restricting to the
active ones. The checker constructs all of it:

1. Choose six of the nine pairs $\{a,-a\}$ and one mark
   per chosen pair ($5376$ cases), append two zero marks, and
   check the projected residue counts. The six surviving
   mark sets are the scalar orbit of
   $\{1,5,7,11,16,17\}$.
2. Permute the eight labels of this one representative in
   all $20160$ distinct ways. In each subtract label 0
   and normalize by dividing the remaining vector by its
   first nonzero entry. This gives exactly $6720$ distinct
   projective directions. The coordinate permutation group
   is transitive on these directions by construction.
3. Check **no projective trisecant mixes repeated pairs**.
   Take the representative
   $$
         \beta=(0,1,11,5,16,7,17)
         \quad\text{with reference label }\beta_0=0 .
   $$
   For each other normalized $v\in\mathcal D$ and each
   $c\in\mathbb F_{19}^\times$, normalize $\beta+cv$.
   If it is in $\mathcal D$, all three directions'
   repeated pairs must be $\{0,1\}$. The checker confirms
   all $120942=6719\cdot18$ tests, with 26 hits and no
   mixed repeated pairs. These are all nonendpoint points
   on lines with first endpoint $\beta$; transitivity
   gives the assertion for each first endpoint.
4. For directions of repeated pair $\{0,1\}$, the possible
   ratios $v_3/v_2$ are
   $$
                  R=\{4,5,6,7,9,11,16,17\}. \tag{2}
   $$
   They are nonzero and finite because the two marked
   coordinates differ from the repeated mark zero.
   Permuting the six distinct marks gives the same ratio
   set for any two different such coordinates.

## 3. Binary rigidity from the repeated-pair decomposition

Group the active frequencies of $h$ by their repeated pair
$r$ (an unordered pair of original coordinate labels), writing
$$
                           h=\mu+\sum_r H_r
$$
with real, mean-zero summands. The orthogonal projection onto
frequencies vanishing on $e_i-e_j$ averages on the lines
in that root direction. Every active frequency has exactly one
repeated pair, so the projected function is exactly
$m_r=\mu+H_r$ for $r=\{i,j\}$. Being the average of $h$
over 19 values, it takes values in
$\{0,\mu,2\mu,\ldots,1\}$.

A triple product of nonconstant group components integrates to
zero unless all three group indices agree. Indeed any three
nonzero constituent frequencies summing to zero either lie on
one projective point, or are three distinct points on one line;
the latter case has a single repeated pair by §2. Orthogonality
among distinct groups and $h^2=h$ therefore give
$$
       \mathbb E H_r^3=(1-2\mu)\mathbb E H_r^2
$$
by multiplying $h^2=h$ by $H_r$ and averaging.
Equivalently
$\mathbb E[(m_r-\mu)m_r(1-m_r)]=0$.
The integrand is nonnegative on the displayed set of allowed
multiples of $\mu$, and is positive except at $0,\mu,1$.
Thus $m_r$ takes only those three values.

Pick an active group, relabeling its repeated pair as $\{0,1\}$.
On the quotient by the root direction $e_1$, a basis is
$e_2,\ldots,e_7$. All active normals of this group evaluate
nonzero at each of these basis vectors. Hence every coordinate
line in the quotient has mean $\mu$ for $m_r$. If such a
line contains one value $\mu$, its sum of 1 precludes any value
1, so the line is all $\mu$. The set $m_r=\mu$ is invariant
under each basis direction, thus is empty or the full quotient.
Full would say the group is inactive. Therefore $m_r$ is binary.
As it is the average of the original binary $h$ along the
collapsed root lines, $h=m_r$. In particular all active
directions of $h$ have this one repeated pair.

Now in the six-dimensional quotient, every line parallel to
$e_2$ has exactly one point of $h$, giving the graph of a
function over the five other coordinates. In a plane with
axes $e_k,e_2$, $k=3,\ldots,7$, the slice of the graph
has 19 points. Its vertical direction is absent and any other
determined slope $s$ must satisfy $s=-v_k/v_2$ for some
active $v$: otherwise averaging over $e_k+s e_2$ would
give exactly one center on each such line. By (2) this slice
has at most eight directions, below the Rédei–Megyesi minimum
of $(19+3)/2=11$ for a noncollinear 19-point set
([Lovász–Schrijver, Theorem 1](https://ir.cwi.nl/pub/10047/10047D.pdf)).
Thus it is a line.

The graph function is affine in each coordinate separately.
Its slope in a given coordinate, computed by subtracting its
values at 0 and 1 there, is also separately affine in the
other coordinates and always lies in the proper subset $-R$.
Any nonconstant affine restriction in an individual coordinate
would attain all 19 values, so each slope is constant.
Consequently $h$ is an affine hyperplane indicator modulo 19.
In particular the **actual** centers are contained in an affine
coset $H$ of $L=\ker(\beta\bmod19)$ for some
$\beta\in\mathcal D$.

## 4. Triple tiles in the index-19 sublattice

Translate $H$ to $L$, and permute labels to the representative
$\beta=(0,1,11,5,16,7,17)$ above. For each $s\in\mathbb F_{19}$,
the tile part $T_s=\{t\in T:\beta(t)=s\}$ has three members.
Select its first member $t_s$ in the checker ordering
($0$ first, then roots lexicographically by ordered labels).
Since the actual centers lie in $L$, restricting the tiling
equation to every coset of $L$ says that they tile $L$
simultaneously by each triple $T_s-t_s$.

Prime-cardinality Frobenius gives period $3(t-u)$ for $t,u$
in the same $T_s$. These within-triple differences generate
$L$. In the integer basis
$$
 e_1,\ e_3-11e_2,\ e_4-5e_2,\ e_5-16e_2,\ e_6-7e_2,\
 e_7-17e_2,\ 19e_2
$$
the checker constructs all 19 triples and checks the following
seven within-triple differences have determinant $-1$
(rows, in the displayed order):
$$
\begin{pmatrix}
0&-1&1&0&1&0&0\\
0&1&1&-1&0&0&0\\
1&0&0&0&0&0&0\\
0&0&0&-1&0&1&0\\
0&-1&0&-1&1&0&-1\\
0&-2&1&0&0&1&0\\
0&0&-1&0&1&1&1
\end{pmatrix}.
$$
The centers are therefore $3L$-periodic. In $L/3L$,
the nonconstant Fourier normals must map all 19 triples
bijectively to $\mathbb F_3$. Testing the $1093$ normalized
nonzero vectors yields exactly
$$
             (1,1,0,2,0,0,2),\qquad (1,1,2,1,0,2,2).
$$
A binary function of mean $1/3$ with its nonconstant Fourier
support in their two distinct projective directions depends on
just one. To see this directly, write the function as
$1/3+a(u)+b(v)$ in the two independent coordinates. If both
$a,b$ vary, then two values of $a$ yield a fixed nonzero
difference between two binary values for every $v$; the
difference must be $1$ or $-1$ and pins both binary values,
contradicting variation in $b$. For one direction, the mean
selects one of three residues. Conversely all those residues
give a tiling, by the triple test.

The two mod-3 normals extend to $\mathbb Z^7$ in the
ordinary coordinate basis as $(1,2,2,1,1,2,1)$ and
$(1,2,2,0,0,2,0)$ modulo 3 (evaluate on the basis of $L$).
Combining each with $\beta$ modulo 19 gives (1).
If $D_1,D_2$ are the unordered lists there, then
$D_2=11D_1+19$ modulo 57. Multiplication by the unit 11
does not change a kernel, and adding a common constant to its
eight marks does not change the form on $A_7$.
The lists therefore give a single global coordinate-permutation
orbit, even though their original ordered forms give two distinct
refinements of the fixed mod-19 kernel.
There are $6720$ possible index-19 kernels $L$, each with
two distinct index-three sublattices from the mod-3 normals.
These sublattices modulo 19 have the same image as $L$
because they contain $3L$ and 3 is invertible modulo 19,
so no center set is counted for two different cosets $H$.
There are 19 choices of $H$ for each $L$ and three residue
choices for each mod-3 normal inside $H$. Hence the counts are
$6720\cdot2=13440$ and $6720\cdot19\cdot2\cdot3=766080$.
$\square$

**Replay.** Run $\texttt{node check-unit-tiling-rank7.js}$.
The finite parts are the 5376 mark tests, the projective
trisecant test, the eight ratios, the determinant and the two
mod-3 normals. The script also directly checks the
difference-set property and the affine equivalence of the two lists in (1). It does not
enumerate candidate center sets.

Research note produced with publicly accessible GPT-6.3 Astra and independently proof-checked. Not peer reviewed.
