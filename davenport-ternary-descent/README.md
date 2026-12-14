# Ternary descent for a rank-four Davenport family

**Theorem (computer-assisted).** For all integers $0\le a\le b\le c$,
$$
 \boxed{D(C_2\oplus C_{2\cdot 3^a}\oplus C_{2\cdot 3^b}\oplus C_{2\cdot 3^c})
                    =2(3^a+3^b+3^c)-1.}
$$
$D(G)$ is the least length forcing a nonempty zero-sum subsequence, with repetitions allowed. The standard basis with multiplicities one less than each invariant factor gives the lower bound.

The essential descent is entirely in the lowest ternary digits. Lower ternary ranks are excluded directly. In ternary rank three, a hypothetical minimal zero sum one term above the lower bound is partitioned into triples summing to zero modulo $3H$, where $H$ is the odd-primary component. This gives a smaller counterexample. The finite inputs are included; they do not grow with the exponents.

The covering transfer in §1 is [Chao Liu, Theorem 3.1](https://arxiv.org/pdf/2610.38447v1#page=6). See also [Pop–Rad–Ţurcaş, §§1–3](https://arxiv.org/pdf/2611.20197v1) on Boolean indicator polynomials and rank-three transfer, and [Geroldinger–Yang, Theorem 3.5](https://arxiv.org/pdf/2608.19090) on top group-algebra coefficients. We include what we use. We make no claim of novelty for every individual specialization.

## Scope and literature

The theorem allows arbitrary, independent powers of three in the three displayed slots. In particular, $D(C_2\oplus C_{18}^3)=53$ and $D(C_2\oplus C_{54}^3)=161$. It does not cover a general odd factor, four nontrivial ternary slots, or all rank-four groups. Rank-three cases in Pop–Rad–Ţurcaş are separate. Chao Liu's covering-radius transfer supplies §1, not the characteristic-three case analysis or descent. For contrasting higher-rank families where the basis formula fails, see [Geroldinger–Liebmann–Philipp, Theorem 3.1](https://arxiv.org/abs/1009.5835). Some small cases are established separately, including [rank four and exponent six](../davenport-rank-four-exponent-six/README.md).

中文摘要：对 $0\le a\le b\le c$，这里确定了 $C_2\oplus C_{2\cdot3^a}\oplus C_{2\cdot3^b}\oplus C_{2\cdot3^c}$ 的 Davenport 常数，正好等于标准基构造下界。证明先用二进制覆盖半径限制反例的形状，再把低位三进制标号分组为零和三元组，递降到更小的指数。计算只用于有限情形，不随指数增大。不是一般秩四猜想，也不是 Lean 形式化证明。

**Keywords:** Davenport constant, zero-sum sequences, finite abelian groups, rank four, ternary descent, elementary binary part, covering radius, group algebra, exact replay. **中文索引：** Davenport 常数、零和子序列、秩四阿贝尔群、三进制下降、覆盖半径、计算机辅助证明。

Put $p=3$, let $H$ consist of the nontrivial factors among $C_{3^a},C_{3^b},C_{3^c}$, and let $a_1,\ldots,a_h$ be the positive exponents. Define $d=\sum_i(3^{a_i}-1)$. Thus the desired threshold is $2d+5$, and the group is $E\oplus H$ with $E=C_2^4$.

## 1. Indicator and support

Write $E=\mathbb F_2^4$, $V=H/pH=\mathbb F_p^h$. Elements of $H$ are written $g$ and their images in $V$ as $\bar g$. In $\mathbb F_p[H]$ write $[g]$ for a basis element. Putting $X_i=[e_i]-1$ for standard generators identifies this ring with
$$
 A=\mathbb F_p[X_1,\dots,X_h]/(X_i^{p^{a_i}}:1\le i\le h).
$$
Indeed the displayed powers vanish, and the generators and dimensions agree. The degree-$d$ monomial $M=\prod_i X_i^{p^{a_i}-1}$ equals $\sum_{g\in H}[g]$ by the geometric sum formula in characteristic $p$. Write $L_v=\sum_i v_i X_i$ and
$$
             \Phi(v_1,\ldots,v_d)=[M]\prod_{\nu=1}^d L_{v_\nu}
$$
for the top coefficient, a symmetric multilinear form. The indicator of zero sum of $H$-labels on a Boolean cube is the multilinear polynomial
$$
                 [\, [0]\,]\prod_i(1+x_i([g_i]-1)),
$$
where the outer brackets mean coefficient in the group basis. It has degree at most $d$ since the constant term of each $[g_i]-1$ in the $X$ variables vanishes. Its coefficient on a degree-$d$ squarefree monomial is $\Phi$ applied to the corresponding reduced labels, since $[g]-1$ has linear part $L_{\bar g}$. In particular $\Phi=1$ on every zero-sumfree list of length $d$ in $H$: the indicator then equals $\prod_i(1-x_i)$ on the cube, and $d$ is even.

For a zero-sumfree list of length $L$ in $E\oplus H$, let $K$ be the binary kernel of its matrix of binary labels. On $K$ the indicator just described equals $\delta_0$. Characters $(-1)^{u\cdot x}$ on $K$ are indexed by cosets modulo its orthogonal space, the row code. Their orthogonality works in $\mathbb F_p$ since $|K|$ is a power of two. All Fourier coefficients of $\delta_0$ equal $1/|K|$. Since $x_i=(1-(-1)^{x_i})/2$, every coset must have a representative of weight at most $d$. This is Liu's covering transfer.

For a subset $J\subset E$ call a signing good at level $c$ if
$$
           \sum_{q\in J}\epsilon_q(-1)^{u\cdot q}\le c
                       \quad\text{for all }u\in E.
$$
Take $J$ to be the binary directions of odd multiplicity, including zero if applicable. Signing equal pairs oppositely extends a good signing to a binary word at distance at least $(L-c)/2$ from every codeword. Thus $L=2d+5$ forbids level 3 and $L=2d+6$ forbids level 4.

**Signing lemma.** Every even $J$ admits level 4. If an odd $J$ fails level 3, then $q_*=\bigoplus_{q\in J}q$ lies outside $J$ and $J\cup\{q_*\}$ is either an affine hyperplane avoiding zero or the complement of a two-dimensional linear subspace.

*Proof.* Put $m=|J|$. For $m\le3$ there is nothing to prove. For $m=5$ take any sign word outside the length-five row code, which has dimension at most four. For $m=7$, failure would mean that radius-one balls around at most sixteen codewords cover $2^7$ words. They must be disjoint and the code has dimension four. A three-row parity check then has all seven distinct nonzero columns (minimum distance at least three); these sum to zero, so the all-one word belongs to the code. Thus $J$ is seven points of an affine hyperplane avoiding zero, whose eighth point must be $q_*$.

For larger odd $m$ start with all signs negative. The value of a character is then $2|J\cap L|-m$ for its affine half $L$ on which the character is negative. It is at most $16-m$, so only $m=9,11$ remain.

* If $m=9$ and the signing fails, $J$ contains at least seven points of some such $L$, whose opposite half is the linear space $W$. If $J=L\cup\{r\}$, flip two points of $L$ differing by $r$ (any two if $r=0$). The defining character now has sum 3. Every other nonconstant character balances on $L$; if the flips contribute 4, its value at $r$ is $+1$, contributing $-1$. If $J=(L\setminus\{a\})\cup\{r,s\}$ with $r\ne0$ in $W$, flip $a+r$. The defining character again has sum 3. For any other nonconstant character $\chi$, the sum is $\chi(a)+2\chi(a+r)-\chi(r)-\chi(s)$. This cannot be 5 since $\chi(a)=\chi(a+r)=1$ forces $\chi(r)=1$. The constant character causes no problem.
* If $m=11$ and the signing fails, $J=L\cup R$ with $R$ three points of $W$. They complete to an affine plane $P=R\cup\{\bigoplus R\}$ in $W$. If $0\notin P$, the complementary plane $W\setminus P$ is linear, as required. Otherwise no character is negative on all of $R$ (it would be negative also at their XOR). Flip one point of $L$: the defining character gives 3 and every other nonconstant one gives at most $2+1=3$.

For even nonempty $J$, discard one point, sign the rest at level 3 if possible, and put the discarded point back with either sign. If that fails to apply, the odd assertion leaves only sizes 8 or 12. At size 12 all negatives work. At size 8 any failing deletion gives seven points of an affine hyperplane avoiding zero; the eighth point of $J$ is either the missing point or outside the hyperplane. In the first case flip two negatives to positive, giving level 4. In the second case, writing $J=(L\setminus\{a\})\cup\{r\}$, flip any one point of $L\setminus\{a\}$. The defining character gives $5-1=4$, any other nonconstant one at most $1+2+1=4$. $\square$

This gives the upper bound $2d+6$. For an attempted counterexample of length $2d+5$, append the negative of its sum to obtain a minimal zero sum $U$ of length $N=2d+6$: any proper zero sum containing the appended term has nonempty zero-sum complement. Every deletion from $U$ is zero-sumfree. The direction deleted is $q_*$, so the signing lemma says it has odd multiplicity before deletion. Since this works for every occurrence, every direction used has odd multiplicity, and the full support is one of the two sets in the lemma.

## 2. Descent and lowest digits

Take a counterexample with $a+b+c$ minimal. If $h=0$, five binary vectors must be dependent. When $h=3$, it suffices to partition $U$ into triples with reduced label sum zero. Indeed their sums belong to $E\oplus 3H$ and form a minimal zero sum of length $N/3$. In fact,
$$
           N=2(3^a+3^b+3^c),\qquad N/3=2d'+6,
$$
where $d'$ is defined for $3H$ by subtracting one from each exponent, so deletion of any grouped term gives a smaller counterexample. We use grouping **only** when $h=3$; the lower ranks will be excluded directly.

Here is the coefficient rule used in the finite checks. In the ordinary polynomial ring of linear forms, the degree-$d$ functional extracting the coefficient of $M$ annihilates every formal partial derivative of degree $d$ because all exponents of $M$ are $2\bmod 3$. Conversely, every monomial of degree $d$ whose exponents are not all $2\bmod 3$ is such a derivative up to nonzero scalar. The subspace spanned by these derivatives is invariant under invertible linear coordinate changes by the chain rule. Thus even after an **arbitrary** change of basis in the reduced space, the functional still sees only monomials with all exponents $2\bmod 3$. This does not assume an arbitrary basis change preserves an unequal-exponent truncation ideal.

Suppose the products evaluated by the functional have a common factor which is a cube. After removing that factor we may still use an unknown linear functional supported on monomials with all exponents $2\bmod 3$, since cubes have only exponents divisible by 3. In particular, after removing triples of identical linear factors, for a remaining polynomial $P$ the necessary equation for a prescribed value $b$ reads
$$
       \sum_{e} w_e [X^e]P=b,\qquad
        e_i\equiv2\bmod 3,\quad \sum_i e_i=\deg P.               \tag{1}
$$
The same unknowns $w_e$ are used for all products with the same removed cube and degree. Allowing them to be arbitrary can only enlarge the solution set. All coordinate changes on the affine plane used below come from linear changes of the three coordinates via $(1,u)\mapsto(1,Lu+t)$.

## 3. Twelve binary directions

Write the omitted binary plane as the low two bits, so the twelve directions are in three groups $A,B,C$ of four, indexed within each group by $L=\mathbb F_2^2$. The high two bits take the three distinct nonzero values. Form pairs as before, leaving twelve representatives, now with $d-3$ pair sums $g_\nu$ in the reduced space. For the representatives use $A_i,B_i,C_i$ also for their reduced labels. Put
$$
             T(x,y,z)=\Phi(g_1,\ldots,g_{d-3},x,y,z).
$$

On the binary kernel $K$ of the twelve representatives, sum the indicator for their $H$-labels with that of the added whole pairs, weighting any selected set of pairs $J$ by $(-1)^{|J|}$. Explicitly the function is
$$
 F(x)=\sum_{J\subseteq[d-3]}(-1)^{|J|}
   {\bf1}\left\{\sum_{\ell=1}^{12}x_\ell h_\ell+
                  \sum_{\nu\in J}k_\nu=0\right\},
$$
where $h_\ell,k_\nu$ are the unreduced labels and pair sums in $H$. As $d-3$ is odd, minimality gives $F|_K=\delta_0-\delta_{\mathbf1}$. Signed summation annihilates monomials missing any pair bit. Hence $F$ has degree at most three and a given squarefree cubic has coefficient $-T$. The binary row space of the twelve representatives has dimension four and minimum nonzero weight six: each nonzero linear form has weight eight on $E$, removing zero or two ones on the omitted plane. Each character represented by a triple has only weight-three representatives among all supports of size at most three. On $K$ its Fourier coefficient equals $2/256$. Each equivalent triple contributes $T/8$ by substituting $x_i=(1-(-1)^{x_i})/2$. We conclude that in each row-code coset of triples,
$$
                        \sum T=1.                               \tag{4}
$$

The last identity uses $2/256=1/8$ in $\mathbb F_3$.

**Finite check I.** Consider all symmetric trilinear forms in three dimensions, extending lower-dimensional ones by zero on extra coordinates if necessary. Encode a vector $(x_0,x_1,x_2)$ by $x_0+3x_1+9x_2$. Encode a tensor by its ten ternary digits $T(e_i,e_j,e_k)$ in the order $0\le k\le j\le i<3$ with $i$ outermost, $k$ innermost, least significant first.

The program `trilinear.cpp` enumerates all $3^{10}-1$ nonzero tensors up to invertible coordinate changes. It marks orbits by cycling and swapping coordinates, scaling one coordinate by 2, and adding another basis vector to it. The transvection expansion uses the binomial coefficients for at most three replaced indices. These elementary maps generate the group, although using a subgroup would also be exhaustive. There are 25 orbits.

For each tensor the code groups the 220 triples into 116 cosets by XOR with each of the 16 binary row words. It uses the same ordering $A,B,C$ as the binary integers 4–7, 8–11, 12–15 (low bits as the group index). A weight-six row has two points per group. Consequently the four triples within each group are singleton cosets. So is every triple $A_i,B_j,C_{i+j}$, since their binary XOR is zero and no linear functional is 1 on all three. These triples must all have value 1 by (4). No vector is zero.

We may sort the $A$ vectors and put a minimum of $B$ first. The binary transformations stabilizing the omitted plane include a common linear map on low bits with independent translations in the first two groups and their sum as translation in the third. Every permutation on four points is affine over $\mathbb F_2^2$. The program lists all $A,B$ satisfying their internal equations and these order restrictions, intersects the four transversal constraints on each $C_k$, then fills $C$ one position at a time, checking each remaining equation as soon as all entries are known.

Exactly six outputs survive, all for tensor code 2220. In each the representative multiset consists of two copies each of the six vector codes
$$
                         1,\ 8,\ 12,\ 21,\ 25,\ 16.
$$
They span three dimensions (for instance 1, 8 and 12 are independent), so $h=3$. Every choice of one representative per class can be completed by pairing. Every resulting list has even multiplicity for each vector, regardless of the invertible transformations used in normalization. Changing one representative cannot preserve this property unless its reduced label stays the same. Thus all labels within each binary class are equal modulo $3H$.

Fix one normalization and write $v_1,\ldots,v_6$ for the six displayed vectors. Let $n_i$ be the number of pairs whose members both have reduced label $v_i$, and $m_i=n_i\bmod3$ in $\{0,1,2\}$. Then $\sum m_i\equiv d-3\equiv0\bmod3$ and
$$
                        \sum_i(m_i+1)v_i=0
$$
since the actual total multiplicity is $2n_i+2$. Extracting cubes from the pair product leaves $P=\prod_i L_{v_i}^{m_i}$; the common factor $2^{d-3}$ can be absorbed into the functional. In `digits.py`, function `twelve()`, test (1) on $PX_iX_jX_k$ for each of the ten tensor entries with right sides the digits of 2220. Among all $3^6$ residues subject to the sum restrictions, only $(2,2,2,2,2,2)$ survives. Therefore each actual multiplicity $2n_i+2$ is divisible by three. Triples of identical reduced labels yield the desired descent.

## 4. Eight binary directions: the affine constraint

In each binary class of size $2t_i+1$ form $t_i$ pairs and leave one representative. There are $d-1$ pairs. Denote their reduced sums by $g_1,\ldots,g_{d-1}\in V$. Index the eight representatives by the affine cube $\mathbb F_2^3$ and write their reduced labels as $v_s$. Each affine plane of four representatives sums to zero on the binary side. Group it as one block together with the $d-1$ pair blocks. The $d$ block sums are zero-sumfree in $H$, since four original terms were omitted. Thus
$$
              \lambda(x)=\Phi(g_1,\ldots,g_{d-1},x)
$$
sums to 1 on every plane of representatives. Opposite planes have equal sums, so every nonconstant binary Fourier coefficient of $\lambda(v_s)$ vanishes. All eight values are $1/4$.

Consequently, for every selection $S$ of $t_i$ individual occurrences per class and every occurrence $v$ outside $S$, using the same letters for reduced labels,
$$
                         \Phi(S,v)=2^{-(d-1)}/4.                 \tag{3}
$$
To see this, polarize the pair sums one by one. Outside the class of $v$, a pair slot gives $F(u)+F(w)=c$ for all distinct choices among at least three available occurrences, so each individual gives $c/2$. In the class of the last argument one has $B(u,v)+B(w,v)=c$ for a symmetric bilinear $B$ and all permutations of three distinct available occurrences. The three off-diagonal values must each be $c/2$. Replacing a pair by a single leaves more available occurrences, so the procedure iterates.

Every $S$ spans the reduced space. Indeed a codimension-$k$ subspace can supply at most $d-2k$ linear factors to a nonzero top evaluation: choose it as the span of the first $h-k$ coordinates and use the derivative argument of §2; the remaining $k$ coordinates need at least two factors each. The complement $R$ of $S$ also spans, since it contains another permitted selection. In each class of $R$, at least one member can be removed without lowering the rank. Otherwise all its $t_i+1$ members are independent modulo the span of the other classes. The other classes contain $d-1-t_i$ factors from a permitted selection, but the subspace bound is $d-2(t_i+1)<d-1-t_i$, a contradiction.

Exchange a selected occurrence for such a dispensable residual member in the same class. By (3) the old and new functionals agree on the common residual spanning list. The old functional takes the value (3) on the occurrence exchanged out as well. Thus for every $S$ it is constant on all $U$. If $h=1,2$, $3\nmid N$ and this contradicts the zero total. Hence $h=3$. Expanding the pair slots of $\lambda$ for any pairing gives a sum of $2^{d-1}$ functionals in (3), so $\lambda(v)=1$ on **every** occurrence. This $\lambda$ is unique as the labels span. Choose reduced coordinates with $\lambda(x)=x_0$. All occurrences therefore have the form $(1,u)$ with $u\in\mathbb F_3^2$.

## 5. Eight directions: the finite affine calculation

Use the order $00,01,02,10,11,12,20,21,22$ for the nine affine points, with indices $0,\ldots,8$. Within a fixed pairing, let $s_j$ be the affine parts of the eight representatives $j\in\mathbb F_2^3$. A pair with affine parts $x,y$ has mean $i=-(x+y)$ in the affine plane, and its reduced sum is $-(1,i)$. Let $n_i$ count pair means and $m_i=n_i\bmod 3$ in $\{0,1,2\}$. We have $\sum m_i\equiv d-1\equiv2\bmod3$, and $\sum_i m_i i=\sum_j s_j$ by the total sum (the index $i$ in vector expressions denotes its affine point). Translate to center both sums at zero, possible since $8\not\equiv0$. An invertible linear map of the affine plane is still available.

Write $P=\prod_i L_{(1,i)}^{m_i}$. Extracting the same cube from the positive mean factors, let $\Lambda$ be the unknown functional of (1) at degree $\sum m_i+1$. A necessary condition is $\sum m_i\ge5$, since each exponent needs to be at least two. As $d-1$ is odd, the known values of $\lambda$ give
$$
                   \Lambda(PX_j)=-{\bf1}_{j=0}.               \tag{5}
$$
For any affine plane of four binary representatives, let $u$ be the sum of its four affine parts. Its reduced sum is $(1,u)$ and the opposite plane gives $(1,-u)$. Omit one pair of mean $i$ with $m_i>0$, and keep all other pairs and the two planes as blocks. These $d$ blocks are zero-sumfree by minimality, and $d-2$ is even. Hence, with exactly the same extracted cube,
$$
     \Lambda\!\left(\frac{P}{L_{(1,i)}}L_{(1,u)}L_{(1,-u)}\right)=1.       \tag{6}
$$
We test (5) and (6) separately for each possible $u$, requiring (6) for every $i$ with $m_i>0$. This relaxation is sufficient.

**Finite check II.** The function `eight()` in `digits.py` enumerates the $3^9$ candidates $m$ subject to the sum restrictions, keeping the lexicographic minimum under the 48 invertible linear permutations fixing zero. Solving (5)–(6) over $\mathbb F_3$ gives just three rows (digits are in the above point order).

| Name | $m$ | possible $u$ |
|---|---|---|
| core | 000022022 | 0,1,2,3,6 |
| side | 001122221 | 0 |
| axis | 100122122 | 1,2 |

For clarity, $u$ here runs over the possible sums of any of the fourteen opposite-plane choices, not sums of arbitrary fours. Since the representative mean is zero, these are exactly the seven nonconstant Walsh coefficients of the function $s$ and their negatives: the coefficient for the character positive on a given plane is $(u-(-u))/8=u$ in $\mathbb F_3$.

A local switch constrains each pair. In its binary class take the singleton $r$ and a pair $x,y$ of mean $i$. We can instead make $x$ or $y$ the singleton, changing that one pair mean to $-(y+r)$ or $-(x+r)$. Each changed residue vector before recentering must be in the union of the **affine** permutation orbits of the three rows. The replay constructs these orbits using all 432 invertible affine maps and tests all $9^3$ point triples for each needed mean. It obtains:

* For side, mean 4 is required but cannot have singleton 0. This is impossible since all Walsh coefficients, including the mean, are zero.
* For axis, mean 3 is required but cannot have a singleton in $\{0,1,2\}$. This is impossible since every Walsh coefficient lies on that linear axis, and hence so does every $s_j$.
* For core, each active mean $i\in\{4,5,7,8\}$ requires $x=y=r=i$. For each of the other five means $i$, at most three individual point values $x$ can occur in any such test. They include $i$, and are stable under $x\mapsto-i-x$ by symmetry. Hence they lie in a single affine line through $i$: the only possible pairs are $i,i$ or the two other points of this line.

For every inactive mean, $n_i$ is divisible by three. Any three of its pairs partition into two zero-sum triples of reduced labels. Indeed if there are $k$ pairs of the two other points $v,w$, use $k$ copies of the line $(i,v,w)$ for $k=1,2$ and fill any remainder by identical triples; for $k=0,3$ use identical triples only. For active means the occurrence pairs are identical. Set aside identical triples from each, leaving exactly four copies of each active point (two pairs). Each active point must also occur among the eight singletons.

It remains to partition these 24 points. The replay enumerates the $5^7=78,125$ choices of nonconstant Walsh coefficients in the core row, inverts the transform with zero mean, and keeps the 15,960 assignments containing every active point among the singletons. Adding four copies of each active point gives just eleven count vectors. All partition into zero triples by a direct recursion: take the first available point $i$, try each possible second point $j$, and remove them and the required third $-i-j$ if the counts permit. The recursion reaches the empty list in every case.

Thus the eight-direction case also descends. This contradicts minimality of the exponent sum and proves the theorem. $\square$

## Replay

Use a C++17 compiler with `__builtin_parity`, `__builtin_popcount` and `__builtin_ctz` (e.g. GCC) and Python 3.10 or newer with assertions enabled. Only exact integer operations are used. There are no external datasets or dependencies beyond standard libraries.

```sh
g++ -O3 -std=c++17 trilinear.cpp -o trilinear
./trilinear | python3 digits.py
```

The first program prints all orbit counts and every surviving vector list. The second reads this output, checks its structure, and performs the remaining finite calculations. The [replay log](replay.txt) is only a convenience, not a substitute for rerunning the checks.

For supplementary independent checks, use Node.js:

```sh
node audit-orbits.js
node audit-ordered-hits.js
node audit-twelve-residues.js
node audit-eight-directions.js
```

These separately recompute the 25 tensor-orbit representatives, check the 116 Fourier equations on each of the six ordered witnesses and their binary symmetry, recompute the twelve-direction residue restriction, and rebuild the eight-direction residue calculation and final partitions. See [the audit scope](AUDIT.md) for the relationship between these checks and the complete search.
