# A single prescribed Ehrhart coefficient period, convexly in every dimension

**Theorem.** For every dimension $N\ge1$, degree $0\le i\le N-1$, and positive integer p, there is a convex rational $N$-polytope whose Ehrhart coefficient function in degree i has least period p and whose other coefficient functions are constant. This solves the single-nontrivial-period sector of [Tyrrell B. McAllister, Remark 5.1, JCAM 390 (2021), DOI 10.1016/j.cam.2020.113155](https://doi.org/10.1016/j.cam.2020.113155), in every dimension. McAllister's 2021 Theorem 4.1 realizes the same period profiles by potentially nonconvex constructions; its convex Theorem 1.1 already gives arbitrary degree-zero/degree-one periods together and is not claimed anew. [McAllister–Rochais, EJC 25 (2018), DOI 10.37236/6059](https://doi.org/10.37236/6059) also give convex pure degree one and nonconvex examples for the penultimate degree. The independently verified [three-dimensional result](https://github.com/Destopirow/open-math-notes/tree/f1deeb2bc27360ee2c420f0bf268fcdcbf3dcb8e/convex-ehrhart-periods) treats all triples in dimension three; no new priority is asserted there. This note does **not** claim simultaneous arbitrary coefficient periods in higher dimensions.

Write $E_K(u)=\#(uK\cap\mathbb Z^{\dim K})$ for the Ehrhart counting function, and $E_K\equiv E_{K'}$ if their difference is a polynomial. Full polytopes in a lower-dimensional lattice hyperplane will always use its induced lattice. For p=1 any lattice polytope suffices. Henceforth $p\ge2$.

**中文摘要：** 对任意维数、任意一个非最高次项，以及任意正整数周期，都能构造凸有理多面体，使该项系数的最小周期恰为指定值，其他各项系数全部恒定。证明用两个格平行体的 Ehrhart 函数差只余最高次项，再接互补的棱锥和格桥以保持凸性。这不等于高维所有系数的周期可同时任意规定。

**Keywords:** Ehrhart quasipolynomial, single prescribed least period, convex rational polytopes, lattice parallelotope, lattice zonotope, McAllister convex period question, complementary pentagon, Ehrhart series.

## 1. A thick lattice lift that changes exactly the top coefficient

For any $i\ge2$, $q\ge1$ and integer $L\ge2q+1$, we construct a lattice $i$-parallelotope A in coordinates $(x,z)$ projecting onto a lattice $(i-1)$-parallelotope B in z-space, with fibers containing $[-q,q]$, such that
$$
 E_A(u)-E_B(u)=L(L+1)^{i-1}u^i.
\tag{A}
$$
Put $b=i-2$ and $v'=((L+1),(L+1)^2,\ldots,(L+1)^{b+1})$. Let B be the Minkowski sum of the segments with generating vectors $e_1,\ldots,e_b,v'$ in $\mathbb R^{b+1}$. Let A be the translated Minkowski sum of the segments with generators $(L,0),(0,e_1),\ldots,(0,e_b),(1,v')$, translated by $(-q-1,0)$. Thus for fixed $z\in B$, if $\tau(z)\in[0,1]$ is its $v'$ coefficient, the A-fiber is
$$
 [-q-1+\tau(z),\ L-q-1+\tau(z)].
$$
We take $L=2q+1$ below, giving right endpoint $q+\tau(z)$.

We use the independent-generator case of [Stanley's lattice zonotope count, as stated by Stanley](https://math.mit.edu/~rstan/transparencies/ehrhart1.pdf#page=44). For completeness, partition a dilated lattice parallelotope by the subset of coefficient coordinates fixed at their upper endpoint u, with all other coordinates in the half-open interval $[0,u)$. An integer translation leaves a half-open face; partitioning the remaining intervals into u unit shifts gives $u^{|I|}$ times the lattice index of the generators $I$ in their saturated span. That index is the gcd of the maximal minors by Smith normal form. Sum over the subsets $I$ not fixed at their upper endpoints.

Let $B_0=(1+u)^b$ be the contribution of subsets not containing $v'$. The contribution W of subsets containing $v'$ is
$$
 W=\sum_{j=1}^{b}(L+1)^j u^j(1+u)^{b-j}+(L+1)^{b+1}u^{b+1}.
$$
Indeed, if j is the first unselected standard-coordinate index, the gcd of the remaining coordinates of $v'$ is $(L+1)^j$, and one has selected the j−1 preceding standard vectors plus $v'$. If every standard vector is selected, the gcd is the final coordinate $(L+1)^{b+1}$. Thus $E_B=B_0+W$. In A, a subset without $(L,0)$ has gcd one: if the lift $(1,v')$ is selected, the x-row and the corresponding standard rows give a unit minor. Subsets containing $(L,0)$ have gcd L times the corresponding projected gcd, by expansion on that column. Consequently
$$
 E_A=(1+u) B_0+Lu E_B,\qquad
 (1-Lu)W=(L+1)u B_0-L(L+1)^{b+1}u^{b+2},
$$
the second by the finite geometric sum. Substitution gives (A). For $i=1$ take B to be a point, $\tau=0$, and $A=[-q-1,q]$ (again $L=2q+1$). Then $E_A-E_B=Lu$, the same formula. The argument uses no cyclic-polytope hypotheses.

## 2. The complementary pieces to be glued

Set $q=p^2-p+1$, let $\ell=[-1/p,0]$, and let $P$ be the planar pentagon with vertices $(\pm q,0),(\pm(q-1),1),(0,q/p)$. The complementary identity $E_P\equiv - E_\ell$ is [McAllister–Moriarity's planar construction, DOI 10.1016/j.jcta.2017.03.002, §4](https://doi.org/10.1016/j.jcta.2017.03.002), in the coordinates of [McAllister 2021, §3](https://arxiv.org/html/2002.03257#S3). One can verify it by their two lattice shears: cut the pentagon into the middle triangle from $w=(0,q/p)$ to its base endpoints and the two lateral triangles. On the right wedge use the integral unimodular skew fixing $(q,0),w$ along vector $(-p,1)$ that sends $(q-1,1)$ to $(0,p)$; reflect for the left wedge. The images, together with the middle triangle, cover the lattice triangle with apex $(0,p)$ and base endpoints $(\pm q,0)$, and count the half-open vertical segment $(q/p,p]$ additionally. The segment is an integral translate of $(1/p,1]$, whose count is $u-\lfloor u/p\rfloor$. Thus $E_P+E_\ell$ is a polynomial. Explicitly the skew on the right is $X\mapsto X-\det(r,X-(q,0))r$ with $r=(-p,1)$.

For integer $k\ge0$, write $\Delta^k Q$ for the k-fold unit lattice pyramid over Q, with respective new lattice apex coordinates. Its Ehrhart series multiplies by $(1-w)^{-k}$ in the formal series variable w. This proves $E_{\Delta^k P}\equiv -E_{\Delta^k \ell}$. Also
$$
 \operatorname{Ehr}_{\Delta^k\ell}(w)=\frac1{(1-w)^{k+1}(1-w^p)}.
\tag{B}
$$
Thus the only nonconstant periodic coefficient of $\Delta^k\ell$ is the degree-zero coefficient; its least period is exactly p because of a genuine simple pole at a primitive p-th root. This already proves the theorem for $i=0$ by $k=N-1$. For $i\ge1$ put $k=N-i-1$ and take the A,B from §1. Let $\boldsymbol t\in\mathbb R^k$ have nonnegative coordinates and sum at most 1, and set $\sigma=1-\sum t_j$; when k=0 set $\sigma=1$. In coordinates $(x,z,y,\boldsymbol t)$, use the two translated product pieces
$$
 W=A\times\Delta^k \ell\ \text{translated down by }D,\qquad
 Q=B\times\Delta^k P,\qquad D=q+1 .
$$
Here $(x,z)$ belong to A and $(y,\boldsymbol t)$ to the left pyramid, whereas z belongs to B and $(x,y,\boldsymbol t)$ to the right. The integral top facet of W at $y=-D$ is $A\times\Delta^k\{0\}$; the integral bottom facet of Q at $y=0$ is $B\times\Delta^k[-q,q]$ in these coordinates. Let M be their convex hull (the lattice bridge). We show $W\cup M\cup Q$ is itself convex.

## 3. Convexity in the bridge and both products

Keep $z\in B$, $\boldsymbol t\in \Delta^k$ fixed and put $\lambda=-y/D$. On the bridge $0\le\lambda\le1$. The horizontal x-fiber is exactly the closed interval with endpoints
$$
 U=q\min(1,\lambda+\sigma)+\min(\lambda,\tau),\qquad
 V=-q\min(1,\lambda+\sigma)+\max(-\lambda,\tau-1).
\tag{C}
$$
Indeed a bridge point is the $\lambda$-weighted left facet plus the $(1-\lambda)$-weighted right facet. The maximum feasible right simplex weight $(1-\lambda)\sigma_R$ is $\min(1-\lambda,\sigma)$ (split the simplex barycentric masses with specified totals). Independently, $\lambda\tau_L$ ranges from $\max(0,\tau-1+\lambda)$ to $\min(\lambda,\tau)$ by splitting B's parallelotope coordinates. On the right the x-fiber is $[-q\sigma_R,q\sigma_R]$; on the left it is $[-q-1+\tau_L,q+\tau_L]$. Maximizing the common right width and the appropriate independent left endpoint yields (C). The fiber is an interval because the bridge is convex.

Extend the formulas in (C) as functions of all real $\lambda$. Then U is concave (a sum of two minima of affine functions), V is convex (a sum of two maxima). Intersect the inequalities $V\le x\le U$ with the domain $z\in B,\boldsymbol t\in\Delta^k,\ -D-\sigma/p\le y\le q\sigma/p$ and the two right-pentagon side inequalities
$$
 |x|\le q\sigma-y,\qquad |x|\le \frac{q-1}{q-p}(q\sigma-p y).
\tag{D}
$$
This is a convex rational polytope. For $\lambda\ge1$, (C) gives exactly the A-fiber $[-q-1+\tau,q+\tau]$, and both (D) are redundant since $y\le-D$ and $D\ge q+1$. For $0\le\lambda\le1$, (C) gives the bridge and implies $|x|\le q\sigma+(q+1)\lambda$. Both (D) are again redundant because $-y=D\lambda$ and $(q-1)/(q-p)\ge1,\ pD\ge q+1$. For $y\ge0$ (so $\lambda\le0$), (D) are precisely the pyramid-over-pentagon fiber. The first line in (D) implies (C): its upper bound $q\sigma-y$ is at most each of $q+\lambda,q+\tau,q(\lambda+\sigma)+\lambda,q(\lambda+\sigma)+\tau$, and its lower bound $-q\sigma+y$ is at least each of $-q-\lambda,-q+\tau-1,-q(\lambda+\sigma)-\lambda,-q(\lambda+\sigma)+\tau-1$. These comparisons use $D\ge q+1$, $0\le\tau,\sigma\le1$, and $y\ge0$. This proves the required three-piece convex decomposition in every dimension, including $i=1$ and $k=0$.

The bridge M and its two facet intersections are lattice polytopes, and the two product pieces are disjoint. Inclusion-exclusion, the complement identity and (A) now give
$$
 E_{W\cup M\cup Q}(u)
 \equiv E_A(u)E_{\Delta^k\ell}(u)+E_B(u)E_{\Delta^k P}(u)
 \equiv L(L+1)^{i-1} u^i E_{\Delta^k\ell}(u).
$$
By (B), the only nonconstant coefficient is in degree i and has least period p. The construction uses full-dimensional pieces; all cases were covered. The argument does not require the higher-dimensional ideal Prouhet–Tarry–Escott systems used in older nonconvex constructions.

## Reproduction of sample instances

`node verify-single-coefficient-slices.js` counts integer coordinate slices directly in six instances of dimensions 4–6. It verifies the polynomial remainder after subtracting the explicit periodic term for 54 sample dilations. This check is independent of the use of the zonotope formula in the proof. The all-dimensions conclusion is analytic, not inferred from those samples.

**Independent verification.** A second proof review rebuilt the generator-subset indices and the telescoping identity, the primitive-root pole argument, and the simplex and parallelotope decomposition of the bridge. It checked every branch of the global halfspace description, the two integral interfaces, and the boundary choices $i=0$, $i=1$, $i=N-1$, and $p=1$. The original convex degree-zero/degree-one cases and the three-dimensional result above are credited, not claimed anew.
