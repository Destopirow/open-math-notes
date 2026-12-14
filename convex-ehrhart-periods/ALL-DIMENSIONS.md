# Every admissible Ehrhart coefficient-period sequence, convexly

**Theorem.** For every dimension $N\ge1$ and every sequence of positive integers $(p_0,\ldots,p_{N-1},1)$, there exists a full-dimensional **convex rational** polytope in $\mathbb R^N$ whose Ehrhart quasipolynomial has exactly those least coefficient periods.

This answers the question posed in [T. B. McAllister, *Rational polytopes with Ehrhart coefficients of arbitrary period*, J. Comput. Appl. Math. 390 (2021), 113155, Remark 5.1](https://doi.org/10.1016/j.cam.2020.113155). His Theorem 1.2 constructs a rational polytopal ball; asking for convexity is precisely Remark 5.1 in the journal version (the arXiv HTML v1 does not display that remark). His Theorem 1.1 had already shown the result when only degrees 0 and 1 may be nonconstant. [McAllister–Rochais, EJC 25 (2018), #P1.64](https://doi.org/10.37236/6059), available also as [arXiv:2601.22992](https://arxiv.org/abs/2601.22992) uploaded in 2026, is the 2018 article, not a separate newer proof. Beck–Sam–Woods handle descending divisibility profiles. We use the independently verified [convex three-dimensional theorem](https://github.com/Destopirow/open-math-notes/tree/f1deeb2bc27360ee2c420f0bf268fcdcbf3dcb8e/convex-ehrhart-periods) for $N=3$. Higher dimensions use one very long interval per extra rooftop direction and just **one** trapezoid; the earlier lower-half attempt used one trapezoid per direction and is not an input. The geometric input for $N\ge4$ is the separately proved [primitive-normal lattice scaffold](primitive-normal-lattice-scaffold.md).

**中文摘要。** 任意维数的凸有理多面体，其 Ehrhart 准多项式的每个非首项系数都可独立指定任意正整数作为最小周期。首项是体积，始终为常数。这回答了 McAllister 2021 年论文 Remark 5.1 的凸性问题；它没有任意指定系数值。新构造用整数权重在各阶消掉多余周期，再用格多面体支架把有限个有理帽拼成凸多面体。

**Keywords:** Ehrhart quasipolynomial; convex rational polytope; arbitrary Ehrhart period sequences; least coefficient period; McAllister Remark 5.1; period collapse; lattice scaffold; Bernoulli polynomials; Vandermonde; Ehrhart coefficient periods.

We write $E_P(n)$ for the Ehrhart quasipolynomial and $\operatorname{Ehr}_P(z)=\sum_{n\ge0}E_P(n)z^n$ for its generating series. Equality of quasipolynomials modulo ordinary polynomials preserves exact least coefficient periods: on each class of a common period, equality of values at infinitely many integers gives equality of polynomial coefficients. Lattice interfaces can be omitted from such identities by inclusion-exclusion. The absolute leading coefficient is always constant, justifying the only necessary condition $p_N=1$.

## 1. Periodic summation and the divisor matrix

Fix a period $s\ge2$ and write $\rho=n\bmod s$ in $0,\ldots,s-1$. If $a=n-sj$ and $0\le j\le\lfloor n/s\rfloor$, the periodic part of summing $a^u$ over j, normalized to vanish at $\rho=0$, is

$$
 f_u(\rho)=-\frac{s^u}{u+1}\big(B_{u+1}(\rho/s)-B_{u+1}(0)\big).
\tag{1}
$$

Indeed the Bernoulli-polynomial sum is $\frac{s^u}{u+1}(B_{u+1}(n/s+1)-B_{u+1}(\rho/s))$. In particular $f_0=-\rho/s$; adding 1 to this normalization would only add a polynomial to any formula. Write $\mathcal{F}(P)(\rho)$ for this linear transform of a polynomial in $a$. For odd $u$, $f_u(s-\rho)=f_u(\rho)$. For positive even $u$, $f_u(s-\rho)=-f_u(\rho)$, since $B_{u+1}(0)=0$ for odd $u+1>1$. Both identities hold modulo s, including zero, with the stated normalization.

For $b\mid s,\ b>1$, put $\mathcal H_b=(s/b)\mathbb Z/s\mathbb Z$. For odd $u>0$, Bernoulli multiplication gives

$$
 \sum_{h\in\mathcal H_b}f_u(h\rho\bmod s)
   = \frac{s^u B_{u+1}(0)}{(u+1)b^u}
      \sum_{\substack{e\mid b\\ e\nmid\rho}} J_{u+1}(e).
\tag{2}
$$

The same formula at $u=0$ yields $-\frac12\sum_{e\mid b,\ e\nmid\rho}\varphi(e)$; for positive even u the group sum vanishes. In (2), if $g=\gcd(b,\rho)$, the Bernoulli phase sum before normalization is $b(g/b)^{u+1}B_{u+1}(0)$; subtracting b times the value at zero and using $b^{u+1}=\sum_{e\mid b}J_{u+1}(e)$ gives the sign and all factors displayed. Here $J_v(e)=e^v\prod_{\ell\mid e,\ \ell\text{ prime}}(1-\ell^{-v})$.

The functions $\chi_e(\rho)=1_{e\nmid\rho}$, $e\mid s,\ e>1$, form a basis of the functions depending only on $\gcd(s,\rho)$ and vanishing at zero, by triangular divisor incidence. For a polynomial $P(a)$, in this basis the columns $\{\sum_{h\in\mathcal H_b}\mathcal F(P)(h\rho)\}_{b>1,b\mid s}$ form a triangular matrix supported at $e\mid b$. If, in a family $P=P_K$, its largest **odd** degree U has a nonzero leading coefficient $\sim c K^q$, while every lower odd coefficient and the constant term are $o(K^q)$, the scaled matrix $K^{-q}$ times this matrix has a triangular limit with nonzero diagonal, by (2), since $B_{U+1}(0)\ne0$ and $J_{U+1}(b)>0$. Even coefficients do not matter. In particular, its inverse is $O(K^{-q})$ for fixed s. This argument works with either sign c; it does not assume any positivity of the inverse.

We will also need Fourier nonvanishing for the coefficient we preserve. At a nonzero frequency t, normalize the discrete transform by $s^{-1}$, with positive exponential in the transform. For $u\ge1$, the absolutely convergent Bernoulli Fourier series gives

$$
 \widehat f_u(t)=\frac{s^u u!}{(2\pi i)^{u+1}}
       \sum_{\substack{m\in\mathbb Z\setminus\{0\}\\m+t\equiv0\bmod s}}
       m^{-(u+1)}.
\tag{3}
$$

For odd u this is a nonzero **real** number of sign $(-1)^{(u+1)/2}$, independent of the nonzero frequency t. For positive even u its real part is zero. For $u=0$ the finite geometric derivative gives $\widehat f_0(t)=1/[s(1-\exp(2\pi i t/s))]$, with real part $1/(2s)$. At a primitive frequency the functions $f_u(h\rho\bmod s)$ for nonunit h contribute zero, since their period divides $s/\gcd(s,h)<s$. For unit h the nonzero frequency in (3) is just permuted. These formulas justify all sign claims without an assumption on complex cancellation.


## 2. A roof menu for a pure period in any degree below the penultimate degree

Work in $N=d+1\ge4$, fix $1\le J\le d-1$, and fix $s=p_J>1$. The construction yields a finite multiset of roofs whose combined periodic contribution in degree $J$ has exact period $s$, and whose other coefficient contributions are constant. Individual roofs can have nonconstant lower coefficients; it is the positively weighted menu that cancels those.

Take a large positive integer $K$, write $g=K^3,\ g_0=6K,\ b=d-J-1\ge0$, and set

$$
  B(a)=1+Ka,\quad D(a)=1+2Ka,\quad C(a)=B(a)^b.
$$

Let the lattice base be the product of the trapezoid

$$
 T_K=\{(u,v):0\le v\le 8K,\ -v/8\le u\le K\}
$$

with $J-1$ intervals of length $g+K$ and $b$ intervals of length $K$. The total dimension is $2+(J-1)+b=d$. There are two roofs, at height $1/s$. In the trapezoid direction of $v$ their lengths are $g_0\pm K$; put them with central coordinate within one unit of $v=4K,\ u=K/2$, at integral $u$ with integral endpoints. In each long interval use an integral subinterval of length $g$ centered up to an error of one unit. In each remaining direction choose a lattice point near the midpoint. Each roof projects at distance $\ge cK$ from the boundary in every support direction, with $c>0$ depending only on $d$, not on $K$. Indeed all factors have every boundary at distance $\Omega(K)$; the long boxes use a margin of $K/2+O(1)$. Take K large enough for the depth-to-height bound of the scaffold lemma, even after an integer dilation, which scales both depth and height by the same factor.

In the $n$-th dilate, the section at integer height $j$ has horizontal polytope $aF+(n-a)G_\pm$, $a=n-sj\ge0$. Pick's theorem gives $E_{T_K}(a)=1+6Ka+12K^2a^2=1+g_0 a D(a)$. Projection along $v$ gives $D(a)$ nonempty lattice fibers. In a nonempty real interval the number of integers equals floor of the upper endpoint minus ceiling of the lower endpoint plus one, even when that number is zero. Appending an integer length segment thus adds exactly that length for every such fiber, and a lattice translate does not change anything. The trapezoid contribution is exactly $1+g_0 nD(a)\pm K(n-a)D(a)$. Each long interval contributes $1+(g+K)a+g(n-a)=B(a)+gn$, and the $b$ leftover coordinates contribute $C(a)$. Thus the section count is

$$
 C(a)(B(a)+gn)^{J-1}\{1+g_0nD(a)\ \pm K(n-a)D(a)\}. \tag{4}
$$

This also holds for the apex layer $a=0$ if present. Apply the summation transform (1) to each power of $a$ in (4); its remaining terms are plain polynomials in $n$. Consequently there are no periodic terms of degree greater than $J$.

Separately write $P_l^0(a)$ and $P_l^1(a)$ for the coefficient of $n^l$ in the baseline and the sign correction of (4), respectively. Invalid binomial coefficient terms are simply absent (so no negative exponents are used):

$$
\begin{aligned}
P_l^0&=C\left[\binom{J-1}{l}g^l B^{J-1-l}
       +\binom{J-1}{l-1}g^{l-1}g_0D B^{J-l}\right],\\
P_l^1&=KC D\left[\binom{J-1}{l-1}g^{l-1}B^{J-l}
       -\binom{J-1}{l}g^l a B^{J-1-l}\right].
\end{aligned} \tag{5}
$$

The degree-l contribution of an actual dilation $h$ of a positive/negative roof at $\rho=n\bmod s$ is $h^l\mathcal F(P_l^0\pm P_l^1)(h\rho\bmod s)$. This dilation phase applies before taking any pair of signs or residues.

For $0\le l<J$, put $U_l=d-l$ if $d-l$ is odd and $U_l=d-l-1$ if even. Thus $U_l\ge1$. The second term of $P_l^1$ has degree $d-l$ and, for every $1\le u\le d-l$, coefficient at $a^u$ exactly $-c_{u,l}K^{3l+u}$ with $c_{u,l}>0$: apart from $a$ all factors are positive products of $B,D$, and the prefactor is $K g^l$. Its constant term is zero. The first term, when present, has the same possible maximum degree but coefficient at $a^u$ of size $O(K^{3l+u-2})$. Thus the highest odd coefficient is nonzero of negative leading sign and order $K^{3l+U_l}$, and lower odd coefficients and the constant have strictly lower order. This is all the divisor matrix (2) needs; its diagonal sign can depend on $U_l$, and it need not have a positive inverse.

In $P_l^0$ the first term has $a$-degree at most $d-l-2$; its highest odd contribution is order at most $K^{3l+U_l-2}$, and its constant term is order $K^{3l}$. The second term has degree at most $d-l$ with coefficient at $a^u$ of order $O(K^{3l+u-2})$. Since positive even powers vanish in a subgroup sum and $U_l\ge1$, the whole group sum of $\mathcal F(P_l^0)$ is $O(K^{3l+U_l-1})$, uniformly across the finite divisor/phase indices. This includes $d=J+1,l=J-1,U_l=1$: there the constant term of the first baseline summand is exactly $g^l$, still one power of K smaller. The scales in (5), specifically $g=K^3$ and the trapezoid difference $\pm K$, are needed for the uniform small perturbation.

## 3. Strictly positive actual multiplicities with no backflow between degrees

Use positive integers $h$ with baseline multiplicities $m_h$ given by

$$
 z^s(1+z+\cdots+z^{s-1})^{2J+2}=\sum_h m_h z^h.
$$

The support is every integer in a positive interval of length $1+(2J+2)(s-1)$, hence each residue appears at least $J+1$ times. Each $m_h>0$ on this support. At every nontrivial $s$-root of unity the polynomial has a zero of multiplicity $2J+2$; applying $(z\,d/dz)^l$ for $0\le l\le J$ and inverting the finite Fourier transform gives

$$
 \sum_{h\equiv r\pmod s}m_h h^l=M_l>0
$$

independent of $r$. Initially split all multiplicities half to each sign. For $0\le l<J$, solve

$$
 M_l\sum_{r\bmod s}\mathcal F(P_l^0)(r\rho)
       +\sum_{r\bmod s}z_{r,l}\mathcal F(P_l^1)(r\rho)=0
 \qquad\text{for all }\rho\bmod s. \tag{6}
$$

Use $z_{r,l}=\sum_{e\mid s,\ e>1,\ r\in\mathcal H_e}x_{e,l}$. The left baseline belongs to the space of functions used in (2), and the second sum gives its triangular divisor matrix for $P_l^1$. Divide this matrix by $K^{3l+U_l}$; by (2) and §2 it tends to an invertible triangular matrix. In a fixed finite-dimensional matrix norm all inverses of these normalized matrices are bounded for all sufficiently large K, jointly for $0\le l<J$. Their right sides have size $O(1/K)$ after the same division. Thus $x_{e,l}$ and $z_{r,l}$ are rational and $O(1/K)$, with common constants depending only on $d,J,s$. Set $z_{r,J}=0$; there is no need to satisfy any equality in the residue $r=0$, since all its phases vanish.

In each nonzero residue $r$ choose $J+1$ distinct actual positive dilations $h$ with $m_h>0$, fixed independently of K. Choose a rational mean $v_h$ of the two signs at each selected h by imposing

$$
 \sum_{h\equiv r\pmod s}m_h h^l\,v_h=z_{r,l}\quad(0\le l\le J)
 \tag{7}
$$

and setting unselected $v_h=0$. This matrix is an ordinary Vandermonde on the distinct actual h's, with column factors $m_h$; its inverse is a fixed matrix independent of K. The maximum over the finite residues of these inverse norms is finite. Thus all $v_h=O(1/K)$ with one common constant. Take K large enough that $|v_h|<1/2$ simultaneously. The positive rational weights $m_h(1+v_h)/2,\ m_h(1-v_h)/2$ now satisfy the desired equations, and one common denominator clears them into positive integer counts of actual caps. There is no recursive backflow: every degree's moment is prescribed simultaneously, including the zero correction moment in degree J. In particular, pairing h and $-h$ by naked cap counts, which would lose the powers $h^l$, is not used. All low-degree periodic terms cancel exactly by (6)–(7).

In degree $J$ the only remaining periodic contribution is the phase sum of $P_J^0=g^{J-1}g_0 C D$ with positive weights $m_h h^J$. Its $a$-degree is $b+1=d-J\ge1$; the highest odd power has a positive coefficient of order $K^{3(J-1)+1+U}$, where U is that highest odd degree. Every lower odd power and the constant term have strictly lower K-order, and the positive even powers do not contribute to the real part. At any primitive frequency the nonunit residues give zero, and every unit residue has the same nonzero sign in that real part for sufficiently large K, by (3). This is uniform over the finitely many units and frequencies. At least one unit residue is present. Thus the sum has a nonzero primitive Fourier coefficient, and since its period divides s it has **exactly** least period s. This finishes the pure degree-J menu.

## 4. The degree-zero roof and the penultimate baseline

**Degree zero.** For $p_0=r>1$, use the box $F=[0,K]^d$ with a lattice point roof near its center at height $1/r$. Its generating series is $\operatorname{Ehr}_F(z)/(1-z^r)$, because the horizontal layers are integral translates of $aF$, $a=n-rj$. At a primitive $r$-root $\zeta\ne1$, the numerator as rational function is a polynomial in K with nonzero constant term $1/(1-\zeta)$: the constant-in-K term of $E_F(n)=(1+Kn)^d$ is 1. Choose a large K outside its finitely many zeros for all primitive roots and meeting the depth bound. Other than at 1 the poles are simple, so only the degree-zero coefficient can be periodic, and the primitive pole gives exact period r. If $r=1$, omit it.

**Penultimate degree $d=N-1$.** This is a short self-contained specialization of the separate pure-degree construction. If $p_d=1$ use an integral box $H$ as baseline. Otherwise set $p=p_d$, $q=p^2-p+1$, $L_0=2q+1,\ c=L_0+1,\ b'=d-2$. Let $B$ be the lattice $(d-1)$-parallelotope generated by the first $b'$ coordinate vectors and $v'=(c,c^2,\ldots,c^{b'+1})$, in coordinates denoted $z$. Let $A$ be the $d$-parallelotope generated by $L_0e_x,\ (0,e_j)\ (1\le j\le b'),\ (1,v')$, translated by $(-q-1,0)$. Its projection is $B$, and at a fixed $z\in B$ with coefficient $\tau\in[0,1]$ of $v'$ its horizontal x-fiber is $[-q-1+\tau,q+\tau]$.

Here $E_A(n)-E_B(n)=L_0 c^{b'+1}n^{d}$. For proof, count any lattice parallelotope generated by independent vectors by splitting the allowed coefficients into upper endpoints and half-open unit cells; a chosen subset of independent vectors contributes $n^k$ times its lattice index, which is the gcd of its $k$-minors by Smith normal form. Put $B_0=(1+n)^{b'}$. The subsets without $v'$ contribute $B_0$ to $E_B$. Among subsets with $v'$, the first unselected coordinate $j$ controls the gcd of the nonzero minors, which is $c^j$; hence their contribution is $W=\sum_{j=1}^{b'} (cn)^j(1+n)^{b'-j}+(cn)^{b'+1}$. For A, subsets without $L_0e_x$ contribute $(1+n)B_0$ by the initial coordinate 1 of $(1,v')$; subsets with it contribute $L_0 n E_B$. From the geometric-series identity $(1-L_0 n)W=cn B_0-L_0c^{b'+1} n^{b'+2}$ the asserted difference follows.

Use the known complementary pair $\ell=[-1/p,0]$ and $P=\operatorname{conv}\{(\pm q,0),(\pm(q-1),1),(0,q/p)\}$, with $E_P\equiv-E_\ell$ modulo polynomials from [McAllister–Moriarity (2017)](https://doi.org/10.1016/j.jcta.2017.03.002); see also equation (2) in [McAllister–Rochais (2018)](https://arxiv.org/html/2601.22992v1#S2). Put $A\times\ell$ down by an integer $D_0>1$ in y and put $B\times P$ above the lattice frustum joining their horizontal bases. The union is convex: for $-D_0\le y\le0$ and $z\in B$, split the coefficient $\tau$ of $v'$ between the two bases. With $\lambda=-y/D_0$, its mass on the A-side can vary over $[\max(0,\tau-1+\lambda),\min(\lambda,\tau)]$; the other B basis coefficients are independently splittable. This gives exactly the two bridge bounds

$$
 \max(-q+y/D_0,-q+\tau-1)\le x\le\min(q-y/D_0,q+\tau).
$$

Globally impose these two pairs, $z\in B,\ -D_0-1/p\le y\le q/p$, and the pentagon bounds $|x|\le q-y,\ |x|\le(q-1)(q-py)/(q-p)$. For $y\le-D_0$ the bridge bounds reduce to A's x-fiber, and the pentagon bounds are redundant. On the bridge the pentagon bounds are redundant because the first is weaker than the symmetric bridge bound, and the second is larger at $y=0$ and grows faster for negative y. For $y\ge0$, the pentagon bounds are stricter than the bridge bounds (with $0\le\tau\le1$). Thus these affine inequalities describe exactly the claimed union, proving convexity. Moreover $x=q-y$ is strict on the first two pieces at $y<0$, since $D_0>1$ and $|x|\le q-y/D_0$ there, and at $y=0$ its slice is already the common interface. Its face is exactly $B\times[(q,0),(q-1,1)]$, an integral facet. The lattice frustum and interfaces do not affect periodic coefficients, so $E_H\equiv (E_A-E_B)E_\ell$, with least period p only in degree d because $E_\ell(n)=\lfloor n/p\rfloor+1$.

## 5. Combination and small dimensions

For $N=d+1\ge4$, take the penultimate baseline just described. For each $1\le J\le d-1$ with $p_J>1$, independently fix its integer roof menu; choose the point roof only when $p_0>1$. Every cap can be made to meet the scaffold depth condition by increasing its K before fixing the list. Thereafter fix the total number of copies, choose the reference scaffold and its small frustum fractions, then the primitive-normal parameter $T$, the lattice scaffold dilation $R$, and only then a sufficiently large baseline dilation $L\equiv1\bmod p_d$. This order is essential and is permitted by the scaffold lemma. It gives a convex rational polytope, and after subtracting an ordinary polynomial its Ehrhart function is the sum of the baseline and all fixed menus. The baseline's coprime dilation preserves its exact period, and the other terms have disjoint periodic coefficient degrees. This proves the result for $N\ge4$. In $N=3$ use the cited independently verified three-dimensional construction; in $N=2$ use McAllister's Theorem 1.1; $N=1$ is the interval $[0,1/p_0]$.

## Reproduction

The proof is analytic. The optional exact scripts [verify-roof-phase-arithmetic.js](verify-roof-phase-arithmetic.js) and [verify-roof-menu-independent.js](verify-roof-menu-independent.js) test lattice layers, strict positivity, lower-degree cancellation and the target period on representative input sizes. Run each with Node.js, without external packages. These are arithmetic regressions, not a substitute for the geometric proof. The note and checks were prepared using publicly available GPT-6.3 Astra and independently checked by a separate reviewer using AI. That audit checked the arithmetic cancellation, exact least period, the integral penultimate baseline, and the full primitive-scaffold construction. This is a research note, not a journal-refereed paper.
