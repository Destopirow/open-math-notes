# Excluding Fourier support 48 in dimension ten

**Result.** $\nu(10)\ge51$. Consequently

$$
            D(C_3\oplus C_2^r)=r+10\qquad(34\le r\le39).
$$

The three added exact ranks $37,38,39$ give $47,48,49$. These deductions do not presume which of 41 and 44 is $\nu(9)$, and they do not determine $\nu(10)$ exactly.



**中文摘要。** 十维二元空间上的三元唯一零点傅里叶问题不可能只有 48 个非零系数，因此最少需要 51 项。配合此前 44 项的九维构造，新增确定三个 Davenport 常数：二元秩 37、38、39 时分别是 47、48、49。不声称十维最小项数已精确决定，也不决定二元秩 31–33。

We use the already established [$\nu(9)\ge41$](lower-bound.md) and the [explicit 44-term nine-dimensional witness](signed-spread-construction.md), as well as [Liu, arXiv:2610.38447v1, §4 and Lemma 5.1](https://arxiv.org/pdf/2610.38447v1#page=10). Here $\nu(d)$ means full Fourier support of an $\mathbb F_3$-valued function on the binary $d$-space with the origin as its only zero. The new argument below is symbolic; it does not use the dimension-eight exact value or any search.

## 1. The profiles at 48

Use the usual Fourier-squared identity $f^2=1-\delta_0$. The support size is $0\bmod3$ in even dimension. Every nonzero difference needs a support pair, so $\binom{45}{2}<1023$ implies $n\ge48$. Suppose $n=48$, and let $s_t,o_t$ be same- and opposite-sign unordered pair counts at nonzero $t$. Hyperplane restriction in direction $t$ loses $w_t=s_t+2o_t$ terms, since equal signs merge and unlike signs cancel. This loss is $1\bmod3$, and is at most $48-\nu(9)\le7$. Thus $w_t\in\{1,4,7\}$.

There are $\binom{48}2-1023=105$ pairs in excess of one per direction. An opposite-sign pair cannot be unique, so their number is at most 210 (each direction of multiplicity $r\ge2$ contributes at most $2(r-1)$). The two sign counts are positive multiples of three if mixed, so the only mixed possibility is $3/45$.

**Excluding mixed signs.** Denote the small sign set by $P$, so $|P|=3$. If $w_t=7$, the restriction has support 41. Its count of signs of the original small sign is

$$
                 3-2r_P(t)-o_t+r_Q(t)=10-3(r_P(t)+o_t).
$$

For an admissible odd-dimensional 41-term spectrum, Liu's signed pair bound is $PQ\ge 2\cdot511-\binom{41}2=202$, and each sign count is $1\bmod3$. Thus the displayed count is at least seven; in particular $o_t\le1$ when $w_t=7$. It follows that all cross multiplicities are at most two, and two occur only at $w_t=4$.

Translate $P$ to a three-point subset of its two-space $H$. Each $Q$-coset has at most two points, since any three would generate cross multiplicity three at some position (translate the single missing point of $P$ outside those three). A two-point coset gives two double cross directions; a singleton gives none. In $H\setminus0$ there is one $P$-pair per direction, so $r_Q(t)\le6$ by $w_t\le7$. Accordingly at most eighteen $Q$-cosets are doublets, and at most 36 directions have two cross pairs.

Let $A_i$ count the directions with $w_t=4,o_t=i$, and $B_i$ those with $w_t=7,o_t=i$. Then

$$
  A_0+A_1+A_2+2B_0+2B_1=80,\qquad A_1+2A_2+B_1=135.
$$

The first follows by summing $w_t$, the second by counting cross pairs, and $B_i=0$ for $i\ge2$. Hence $A_2=55+A_0+2B_0+B_1\ge55$, contradicting the bound 36.

## 2. Constant signs: the exceptional subspace

Now all signs are the same, so $w_t=r_t$ is the ordinary unordered difference multiplicity. Put $k_t=(r_t-1)/3\in\{0,1,2\}$; the multiset $B$ of exceptional directions with these multiplicities has total 35. For any nontrivial integer character $\chi$,

$$
       \widehat S(\chi)^2=256-12j_\chi,\qquad
       j_\chi=\sum_{\chi(t)=-1}k_t .
$$

The allowed weights are $0,5,13,16,20,21$, obtained by taking the even squares from 0 to 256. We exclude the odd weights. The corresponding splits of $S$ across the character hyperplane are $(17,31),(19,29),(23,25)$, respectively. Translate one slice back into the 512-element hyperplane and call the smaller odd slice $P$ and the other $Q$. As binary group-algebra elements $P*Q=\mathbf J+T$, where $T$ lists cross directions of multiplicity four (not multiplicity seven), so $|T|\le j_\chi$. Since $P^2=1$ in this algebra and $P$ has odd size, $Q=\mathbf J+P*T$. Thus $512-|Q|\le |P|j_\chi$, impossible in the three cases: respectively $481>85,\ 483>247,\ 487>483$. Therefore the weights are only $0,16,20$.

Let $K$ be the span of $B$, $M=2^{10-\dim K}$, and $e$ the number of doubled directions in the multiset. Weight zero occurs on $M$ characters. From the first moment $\sum j_\chi=35\cdot512$, the counts of 16 and 20 are $640-5M$ and $384+4M$. In the second moment, two distinct directions are jointly negative for 256 characters and two equal ones for 512. Consequently

$$
  256(640-5M)+400(384+4M)
       =35\cdot512+35\cdot34\cdot256+512e .
$$

Hence $5M=80+8e$. Because $M$ is a power of two and $0\le e\le17$, either $M=16,e=0,\dim K=6$, or $M=32,e=10,\dim K=5$.

For each $K$-coset let $a_x=|S\cap x|$. All differences outside $K$ are unique, so two distinct cosets satisfy $a_xa_y\le |K|$. The nonzero directions within $K$ have total multiplicity $|K|-1+105$, so

$$
                      \sum a_x=48,\qquad
                      \sum a_x^2=2|K|+256.                  \tag{4}
$$

Moreover differences within any two distinct cosets, taken separately, form disjoint sets: a shared nonzero difference would give two cross pairs with the same direction outside $K$.

## 3. The case $\dim K=5$

Here $\sum a_x^2=320$. The largest entry $L$ lies from 7 to 17. For $7\le L\le15$, the bound $L^2+\lfloor32/L\rfloor(48-L)$ is below 320 (its maximum on these integers is 291). Thus $L=16$ or 17; equality in the same bound shows the patterns are 16 and sixteen twos, or 17 and thirty-one ones.

In the former pattern the sixteen doublets consume sixteen distinct directions in $K$. The size-sixteen coset has 120 pairs in the remaining fifteen available directions, each with multiplicity at most seven, impossible.

In the latter pattern take a linear splitting $G=K\oplus V$, with $V\cong\mathbb F_2^5$, translate the size-seventeen coset to $K$ and within $K$ arrange $0\in C=S\cap K$. For $v\ne0$ let $F(v)\in K$ be the singleton label in that coset, and set $F(0)=0$. In quotient direction $v\ne0$, the cross pairs from $C$ and that singleton give $F(v)+C$; the other fifteen pairs give exactly its complement by uniqueness. Hence the unordered derivatives of $F$ in direction $v$ run once through $F(v)+D$, where $D=(K\setminus C)\cup\{0\}$ has size sixteen. Fix a binary character $\psi$ of $K$ and set $h(x)=\psi(F(x))$, $\sigma=\sum_{z\in D}\psi(z)$. Then the autocorrelation of $h$ at nonzero $v$ is $2\sigma h(v)$, while at zero it is 32. Each integer Walsh value $T$ of $h$ therefore satisfies

$$
                 T^2=32+2\sigma(T-1),\qquad
                 (T-\sigma)^2-(\sigma-1)^2=31 .
$$

The positive difference of squares is prime, so $|\sigma-1|=15$, giving $\sigma=16$ or $-14$ for every $\psi$. This contradicts integer Parseval for the size-sixteen set $D$ in a 32-element group.

## 4. The case $\dim K=6$

Here $\sum a_x^2=384$, with sixteen cosets. At nontrivial quotient characters $|\widehat S|=16$, hence all $a_x$ are even by inversion (the numerator divided by 16 is three plus a sum of fifteen signs). Their maximum $L$ is at least 8. The possible even maxima are $8,10,12,14,16,18$. If $L=10,12,14$, the remaining entries are bounded by $6,4,4$, respectively, and (4) is impossible by the square-sum bound. If $L=8,16,18$, equality in the upper bound, upper bound, or lower bound on the other entries' squares, respectively, gives the three patterns: six eights; 16 and eight fours; 18 and fifteen twos.

### Six eights

Within an eight-point coset every represented difference has multiplicity one or four, since the differences of different cosets are disjoint and there are no doubled defects. Multiplicity four is exactly a nonzero translation period. If there is a nonzero period, every difference is itself a period: otherwise translation by that period pairs up the unordered pairs freely, giving a positive even multiplicity different from four, impossible. Thus each eight-point coset is an affine three-space or is Sidon (all differences distinct). The six disjoint direction sets cover the 63 nonzero elements of $K$, and have sizes 7 or 28. Thus there are five three-spaces and one Sidon set of size eight.

We show no size-eight Sidon set in a binary six-space can have five pairwise disjoint three-spaces avoiding all its differences. Choose two such complementary three-spaces as axes. Avoiding their directions expresses the Sidon set as a graph of a permutation $F:\mathbb F_2^3\to\mathbb F_2^3$. Each binary component of $F$ is balanced, so its cubic monomial vanishes, and $F$ is quadratic. The polar $B_F$ is nonzero on every independent pair by the Sidon condition. Every nonzero exterior bivector in dimension three is decomposable, so the map $\bigwedge^2 \mathbb F_2^3\to\mathbb F_2^3$ given by $B_F$ is invertible. After an output-linear change and removal of an affine part by an ambient shear, take

$$
                 F(x)=(x_2x_3,x_1x_3,x_1x_2).
$$

For nonzero domain difference $z$, its graph differences $(z,y)$ are precisely those with $z\cdot y=z_1z_2z_3$: $B_F(x,z)$ maps onto $z^\perp$. Hence an avoiding space must have $z\cdot y=1+z_1z_2z_3$ on its vectors with $z\ne0$. This equals the quadratic $\sum z_i+\sum_{i<j}z_i z_j$ there.

A three-space with projected image $W$ in the $z$-space has vertical kernel $W^\perp$ by the displayed constraint and dimension. Two rank-one projections cannot have disjoint vertical kernels. Two rank-two projections either have an identical vertical kernel, or share a nonzero $z$ over which the two fibres are affine lines of distinct directions in the same allowed affine plane, hence intersect. For two full-rank projections, the difference of their two linear graph maps is alternating by the common quadratic identity, and in odd dimension any alternating matrix is singular, so the graphs intersect. Thus there is at most one each of projected ranks one, two, three. A rank-zero space meets any of rank one or two. In all there cannot be five pairwise disjoint such spaces.

### Sixteen and eight fours

Each size-four coset has six distinct directions: multiplicity two would be forbidden since all its directions are disjoint from the other cosets' directions. They consume $8\cdot6=48$ of the 63 directions, leaving only fifteen for the 120 pairs in the size-sixteen coset, impossible even at multiplicity seven.

### Eighteen and fifteen doublets

Translate the large coset to $K$, and call its subset $C$. Let $D$ be the fifteen distinct directions from the doublets; none is a $C$-difference. Fix a nontrivial character $\psi$ of $K$, and let $c=\widehat C(\psi)$ and $k$ be the number of directions of $D$ on which $\psi$ is positive. As the extensions of $\psi$ run over the sixteen quotient characters, the $\widehat S$ values form the Walsh synthesis with constant coefficient $c$ and $k$ coefficients $\pm2$ (others zero), contributed by the doublets. Because the exceptional multiset is contained in $K$, the magnitude of every such value is the same $J=4$ or 8 (weight 0 cannot hold on a nontrivial character of the span). Parseval gives $c^2+4k=J^2$. For $J=4$ the possible $k$ are $0,3,4$; for $J=8$ they are $0,7,12,15$.

The case $J=8,k=12$ has $c=\pm4$. Dividing the synthesis by 8 gives a Boolean sign function on the binary four-space of quotient characters with mean $\pm1/2$, so it differs from the majority sign on just four points. Some nontrivial character is constant on these four points, as their affine span has dimension at most three. That character's unnormalized Fourier coefficient has magnitude eight. On the other hand, the coefficients in the synthesis imply all nonconstant unnormalized coefficients have magnitude zero or four. Contradiction.

Consequently the binary linear code formed by evaluating characters on the fifteen directions of $D$ has possible weights $15-k$ in $\{0,8,11,12,15\}$. Its minimum nonzero weight is at least eight. The length-fifteen binary Griesmer bound gives dimension at most four, as five dimensions would require $8+4+2+1+1=16$. (The bound follows by repeatedly puncturing the positions of a minimum word, losing one dimension and at most half the minimum distance rounded up.) Since $D$ has fifteen distinct nonzero vectors, it is all the nonzero vectors of a four-space in $K$. A set devoid of these differences has at most one point in each of its four cosets. But $C$, which avoids $D$, has eighteen points.

This finishes the exclusion of 48. In the displayed exact Davenport interval, the lower bound uses the 44-term dimension-nine spectrum (at most 43 nonconstant terms after modulation). A zero-sumfree sequence of length $r+10$ would, by restricting its binary selection kernel to dimension ten, have a full Fourier support at most $r+11\le50$ when $r\le39$, contrary to this theorem.

The proof is symbolic. A separate audit checked the hyperplane-loss and mixed-sign bounds, the integer Walsh moments, all five exceptional fiber shapes and the transfer to the three ranks. No computer search or dimension-seven/eight result is used. Keywords: Davenport constant, binary Fourier sparsity, dimension ten, zero-sumfree sequences, Walsh spectra, Sidon sets, binary covering codes.
