# Every three-dimensional Ehrhart period sequence is realized convexly

**Joint periods and face indices:** [a separate theorem](JOINT-PERIODS-AND-INDICES.md) characterizes simultaneous realization of both sequences.

**All dimensions:** [the later general theorem](ALL-DIMENSIONS.md) extends the result below to arbitrary dimension. This page retains the original dimension-three proof.

For every triple of positive integers $r,s,p$, there is a **convex rational three-polytope** with Ehrhart-period sequence $(r,s,p,1)$, where the entries are the *least* periods of the constant, linear, quadratic and cubic coefficient functions. This resolves the three-dimensional convex realization question in [Tyrrell B. McAllister, *Rational polytopes with Ehrhart coefficients of arbitrary period*, JCAM 390 (2021), DOI 10.1016/j.cam.2020.113155](https://doi.org/10.1016/j.cam.2020.113155) (Remark 5.1 in the journal article; see also [the preprint's nonconvex construction](https://arxiv.org/html/2002.03257#S5)). McAllister's Theorem 1.2 allows nonconvexity. Theorem 1.1 already covers all convex period sequences in dimension two and the sector $(r,s,1,1)$ in dimension three. The complementary pentagon used in our baseline is [McAllister–Moriarity's](https://doi.org/10.1016/j.jcta.2017.03.002). We make no novelty claim for either old sector, or for higher dimensions. Targeted searches for arbitrary convex period sequences and the three-dimensional specialization found no later resolution. The only specialized geometric input below is the independently checked [three-dimensional companion](convex-3d-penultimate-only.md) constructing the convex $(1,1,p,1)$ baseline via its lattice trapezoid and McAllister–Moriarity's complementary pentagon.

**中文摘要：** 三维凸有理多面体中，Ehrhart 准多项式的常数项、一次项和二次项系数的最小周期可以彼此独立地指定。三次项是体积，周期恒为 1。本证明先单独构造二次项周期，再通过格多面体支架拼接有理帽；有限的整数权重配平只留下所需的一次项周期，最后可单独指定常数项周期。结论是任意三维周期序列，不是任意指定准多项式，也不声称覆盖更高维。

**Keywords:** Ehrhart quasipolynomial, least coefficient periods, arbitrary period sequences, convex rational three-polytopes, McAllister Remark 5.1, period collapse, lattice trapezoid, divisor cancellation, convex gluing.

## 1. A menu of exact arithmetic caps

For a lattice polygon F with $E_F(n)=A n^2+b n+1$, use integral horizontal coordinates $(u,v)$, let W be its lattice projection length on u, and let G be an interior lattice segment of length g in the primitive v-direction. A roof, denoted $C(F,G;s)$, is the convex hull of F at height 0 and G at lattice height $1/s$, with no horizontal motion. Here $s\ge2$. Its horizontal section at integer height j after n-fold dilation is
$$
 (n-sj)F+sjG,\qquad 0\le j\le\lfloor n/s\rfloor.
$$
For integers $a,c\ge0$, $E_{aF+cG}=E_F(a)+cg(Wa+1)$: at each of the $Wa+1$ projected integer u's the real v-fiber is nonempty, and adding the lattice segment increases the integer fiber count by exactly cg, even when the fiber initially contains no integers. Integer coordinates ensure that each projected integer corresponds to an ordinary integer lattice of v. Thus, with $S_i(n)=\sum_{j=0}^{\lfloor n/s\rfloor}(n-sj)^i$, the count equals
$$
 (A-gW)S_2(n)+(b-g+ngW)S_1(n)+(1+ng)S_0(n).
\tag{1}
$$
For $\rho=n\bmod s$ in $\{0,\ldots,s-1\}$, let
$$
 f_0(\rho)=1-\rho/s,\quad f_1(\rho)=\rho/2-\rho^2/(2s),\quad
 f_2(\rho)=\rho^2/2-\rho^3/(3s)-s\rho/6.
$$
These are the respective remainders of $S_i$ after subtracting polynomials (by the differences when n is decreased by s and the initial values at $n=\rho$). Write $\beta=b-g$, $\gamma=A-gW$. The degree-zero periodic coefficient of (1), modulo constants, is $f_0+\beta f_1+\gamma f_2$; the degree-one periodic coefficient is $g(Wf_1+f_0)$; higher coefficients are constant. On replacing $C(F,G;s)$ by its **integer h-fold dilation**, constant coefficient phases become $h\rho\bmod s$, and the linear coefficient acquires the factor h. Dilation by a nonunit h is explicitly allowed in this recipe; the height is then $h/s$, and the roof still has an integral base $hF$.

## 2. A finite input recipe for exact cancellation at degree zero

For every $s\ge2$ we specify finitely many roofs whose sum of periodic coefficient functions is nonconstant **only** at degree one, where its least period is s.

Take all $h=1,\ldots,s-1$, with M roofs of each integer dilation h, where M is chosen below. The degree-zero part from $f_0$, relative to $\rho=0$, is
$$
 -\frac M2(s-\gcd(s,\rho))
 =-\frac M2\sum_{\substack{d\mid s\\d\nmid\rho}}\varphi(d).
\tag{2}
$$
Indeed the residues $h\rho\bmod s$ run through the multiples of $\gcd(s,\rho)$ with equal multiplicities if $h=0$ is included, and the omitted $h=0$ contributes no difference. For each divisor $a>1$ of s define the subgroup $\mathcal H_a=(s/a)\mathbb Z/s\mathbb Z$. The exact sum is
$$
 \sum_{h\in\mathcal H_a} f_1(h\rho\bmod s)
 =\frac{s}{12a}\big(a^2-\gcd(a,\rho)^2\big)
 =\frac{s}{12a}\sum_{\substack{d\mid a\\d\nmid\rho}} J_2(d),
\tag{3}
$$
where $J_2(d)=d^2\prod_{\ell\mid d,\ \ell\ {\rm prime}}(1-\ell^{-2})$. The first equality is the sum of the quadratic $f_1$ over an equally repeated grid; the second uses $\sum_{d\mid n}J_2(d)=n^2$, by classifying pairs of residues by their joint gcd with n.

Solve the triangular system over the rationals
$$
 \sum_{\substack{a\mid s\\d\mid a}} Y_a=\frac{\varphi(d)}{2J_2(d)}
 \qquad(d\mid s,\ d>1),
$$
in decreasing order of the divisors. Put $x_a=12aY_a/s$, and choose as M a common positive denominator of these finitely many numbers. For $h=1,\ldots,s-1$, set the **desired sum of the beta values** of the M original, unscaled roofs at scale h to be
$$
 \beta_h=\sum_{\substack{a\mid s,\ a>1\\h\in\mathcal H_a}} Mx_a\in\mathbb Z.
\tag{4}
$$
Since $h$ and $s-h$ lie in precisely the same subgroups, $\beta_h=\beta_{s-h}$. Equation (3) and the triangular system make the resulting $f_1$ contribution **exactly cancel** (2).

For the concrete inputs, let the common F be a sufficiently large integral dilation, by K, of the trapezoid
$$
 T=\{(u,v):0\le v\le 8,\ -v/8\le u\le1\}.
$$
It has $A=12K^2,\ b=6K,\ W=2K$. At a horizontal lattice level $u$ nearest $K/2$, place all segments along v with endpoints between $K/2$ and $15K/2$, rounding inward. Every positive integer length near $6K$ within $\max_h|\beta_h|$ is available, and these segments are at distance $\ge c K$ from the edge of F for all sufficiently large K with an absolute $c>0$. For each h, take M−1 copies with $g=b$ and one with $g=b-\beta_h$. All lengths are **positive integers**. For paired $h,s-h$ choose the entire unscaled menu of F and G's identical, and then dilate each member by its specified integer h. Their summed gamma values are therefore identical before substitution of $h\rho$. Since $f_2(s-\rho)=-f_2(\rho)$, with $f_2(0)=0$ and also zero at $s/2$ when defined, all $f_2$ contributions cancel, including the possible self-pair $h=s/2$. This completes the exact cancellation at degree zero. K can still be increased arbitrarily while keeping the finite arithmetic inputs exact.

The linear coefficient of the sum has **least period s**, not merely a period dividing s. To see this at a primitive frequency, use $\zeta=e^{2\pi i/s}$; for any nontrivial $z$ with $z^s=1$ one has
$$
 \sum_{\rho=0}^{s-1} f_0(\rho)z^\rho=\frac1{1-z},\qquad
 \sum_{\rho=0}^{s-1} f_1(\rho)z^\rho=\frac{z}{(1-z)^2}.
$$
These follow by differentiating the finite geometric sum for the first and second power sums. The first has real part $1/2$; the second is real at most $-1/4$. At frequency $\zeta$, a roof with $\gcd(h,s)>1$ has **zero** coefficient since both of its functions have period a proper divisor of s. A roof with $\gcd(h,s)=1$ substitutes $z=\zeta^{h^{-1}}$, and the real part after multiplying by its positive factor $h g$ is strictly negative because $W>2$. There is at least one unit roof (h=1). Thus the coefficient cannot cancel, proving exact s. For $s=1$ the menu is empty.

If a constant period $r\ge2$ is requested, add one more roof with the same F and top a lattice point deep inside it, at lattice height $1/r$ with no extra dilation. Its series is $\operatorname{Ehr}_F(z)/(1-z^r)$, so only its constant coefficient can be periodic. The numerator of $\operatorname{Ehr}_F(z)$ over $(1-z)^3$ is $1+(B+I-3)z+Iz^2$, where B is lattice boundary count and I is interior count. For $B>4$ this numerator cannot vanish at a primitive r-root: check $r=2$ via $4-B$, $r=3,4,6$ via the respective degree-two cyclotomic polynomials, and all other $r>2$ by degree. A simple primitive pole gives exact period r. For $r=1$ omit this roof. No cancellation with the segment menu is possible because that menu has already canceled its entire degree-zero periodic part.

## 3. A lattice scaffold supporting the entire finite menu

We now place the roofs of §2 on one convex rational body, adding only lattice pieces apart from the roofs. The proof works for any finite number of roofs of the stated form, with possibly different fixed h and heights; **we use only the menu above**, whose planar shapes are all fixed integer dilations of K times T and whose segments can be kept at depth proportional to K.

Take a convex rational baseline $H_0$ with $(1,1,p,1)$ and a lattice facet $F_0$, from the companion construction; use integer-affine coordinates in which the facet lies at global height $z=0$ and the body lies below. In the baseline for $p\ge2$ use the lattice facet $x+y=q$ whose four vertices are listed in the companion. Its outward normal is primitive integral, and the chart is given by a unimodular change and integral translation. For $p=1$ a lattice cube suffices. Fix a point in the relative interior of $F_0$. For all large N with $\gcd(N,p)=1$, use the baseline $NH_0$, translating the chart to keep its lattice facet at $z=0$. Choose a lattice horizontal point $c_N$ within bounded distance of the scaled fixed point in its facet (round in lattice plane coordinates). There are fixed constants giving order-N slack at $c_N$ for every nonbase facet of $NH_0$, and all its horizontal coordinates relative to $c_N$ are $O(N)$.

Choose a fixed lattice polygon $D$ containing the horizontal origin in its interior with as many pairwise nonadjacent edges as the finite number of roofs. Such polygons exist, for example by including as a convex lower chain sufficiently many consecutive lattice points $(j,j^2)$, and closing it with a high horizontal edge beyond its endpoints, then translating an interior lattice point to zero. Use every other edge in the lower chain, so the closed chosen edges are pairwise disjoint. Form the lattice truncated pyramid
$$
 P_*=\operatorname{conv}\big((2D,0),(D,1)\big).
$$
It has disjoint chosen side facets $S_i^*$: every horizontal section of $P_*$ is a positive scaling of D and keeps the chosen edge segments disjoint. Fix a small $\epsilon_0>0$ depending on the baseline margin. Enlarge D integrally before fixing $P_*$ so that its support function $h_D(u)$ is at least $C\|u\|/\epsilon_0$ for a sufficiently large constant C relative to the baseline diameter. At a positive integer height $d_0=\lfloor\epsilon_0 N\rfloor$ above the baseline, put $P_R=RP_*+(c_N,d_0)$ with an integer $R\ll N$. The scales are chosen rigorously below.

For all sufficiently large N relative to R, every vertex of $P_R$ lies strictly inside every nonbase facet halfspace of $NH_0$, since its coordinates differ from $c_N$ by $O(R)+\epsilon_0 N$ and $c_N$ has the stated order-N slack. The side inequalities of $P_R$, for outward facet normals $u$ of D, have the form
$$
 u\cdot(x-c_N)+h_D(u)(z-d_0)\le 2R h_D(u).
\tag{5}
$$
Every vertex of $NH_0$ satisfies these with slack at least a constant times N, since $z\le0$, $d_0\ge \epsilon_0 N/2$, and the horizontal diameter bound is overcome by the choice of $h_D(u)$. The top plane of $P_R$ also contains $NH_0$ on its inner side. Bridge the lattice facet of $NH_0$ and the lattice base of $P_R$ by their convex hull $M_0$. Then
$$
 K_0=\operatorname{conv}(NH_0\cup P_R)=NH_0\cup M_0\cup P_R .
$$
Indeed a segment between the two original bodies crosses the lower base level in the facet of $NH_0$ (its other supporting inequalities hold at both endpoints), and the upper base level in that of $P_R$ by its other supporting inequalities. The middle segment lies in the bridge. All lattice pieces here have only their lattice bases as intersections. By strictness of (5) on $NH_0$, the chosen side facets $S_i$ of $P_R$ remain disjoint facets of $K_0$.

Work near each $S_i$ in an integer-affine chart with signed lattice height $z_i=0$ on its supporting plane and $z_i>0$ outward, using its primitive integral normal. Translate the horizontal origin to a lattice point within bounded distance of the scaled center of $S_i^*$. All choices of charts before translating are fixed (there are finitely many). The old original vertices $NH_0$, in this chart, have $z_i\le-cN$ and horizontal coordinates $O(N)$, by (5). Vertices of $P_R$ outside $S_i$ have $z_i\le-cR$ and horizontal coordinates $O(R)$, because P_* is fixed. Constants c may be replaced by a common smaller positive constant. Likewise the center of any chosen *other* facet has height $\le-cR$ in this chart, since the selected faces are disjoint. The base $S_i$ itself contains and is contained in centered horizontal balls of radii $cR$ and $CR$, respectively, for all large R.

At each side, attach a *two-stage body*: a lattice frustum from $S_i$ at height 0 to its prescribed target lattice base $F_i$ at integer height $d_i=\lfloor\epsilon R\rfloor$, then the desired rational roof with base $F_i$ at that top height and upper layer $G_i$ at height $d_i+\tau_i$. Here $F_i=hF$ and $G_i=hG$ for a menu member at h, with $\tau_i=h/s$, or they are $F$ and the interior point with $\tau_i=1/r$. The horizontal positions may be translated by lattice vectors and are chosen to lie a bounded multiple of K from the chart origin. All $h,s,r$ are fixed in advance. Let $M_i$ be the lattice frustum and $C_i$ the rational roof.

Here are explicit compatible choices and support checks.
1. Fix a common $\epsilon>0$ small, depending only on the fixed side charts and face separations, so that a displacement of size $O(\epsilon R)$ from the center of $S_i$ leaves height at most $-cR/2$ relative to any other chosen face. This is possible by the strict fixed separation of the centers. The vertices of $F_i$ and $G_i$ placed at heights $d_i,d_i+\tau_i$ have displacement $O(K+\epsilon R+1)$, with fixed diagram constants, so satisfy this property for $R\gg K$. For $R\gg K$, in every horizontal support direction $u$ the difference $h_{S_i}(u)-h_{F_i}(u)$ is between $c'R\|u\|$ and $C'R\|u\|$. Choose $\epsilon$ also so small that $c'/\epsilon$ multiplied by the lower bounds for negative height ($cN$ or $cR/2$) exceeds the corresponding horizontal diameter constants (rescaled by N or R). These choices depend on $P_*,H_0$ and chart constants, not on K,R,N.
2. Make the base scale K sufficiently large, possible after §2's arithmetic, so that for every i and u
$$
 \frac{h_{F_i}(u)-h_{G_i}(u)}{\tau_i}
       \ \ge\ \frac{h_{S_i}(u)-h_{F_i}(u)}{d_i}.
\tag{6}
$$
The left side is bounded below by a positive constant times $K\|u\|$ because the segment or point is uniformly deep in F (scaling by h multiplies the left numerator and $\tau_i$ together); the right side is bounded above by $2C'\|u\|/\epsilon$. Then take R arbitrarily large relative to K, and N arbitrarily large relative to R subject to the coprimality condition, so all stated scale inequalities hold. Floors and nearest lattice points only produce bounded errors.
3. In this chart the horizontal sectional support functions of the two stages are the respective linear interpolations of $h_{S_i}$ to $h_{F_i}$ and $h_{F_i}$ to $h_{G_i}$. This follows because each stage is a convex hull of two parallel layers and each intermediate section is their correctly weighted Minkowski sum. Inequality (6) says that for each u the support as a function of height is piecewise linear concave. Hence $D_i=M_i\cup C_i$ is convex: a convex combination of points from any two sections satisfies all the horizontal support inequalities of the intermediate section. For $z_i\le0$, the backward extension of the first (frustum) support line is no higher than the corresponding roof line, by (6). This first line reads
$$
 u\cdot x \le h_{S_i}(u)+\frac{-z_i}{d_i}\big(h_{S_i}(u)-h_{F_i}(u)\big).
\tag{7}
$$
It contains all of $K_0$: on $S_i$ this is its own support inequality, and for the other vertices of $P_R$ and $NH_0$ the extra slack in (7) is at least a constant times $R/\epsilon$ or $N/\epsilon$, respectively, by the negative-height and width bounds. The same line contains the **other attached bodies** $D_j$. Their base vertices lie in $P_R$; the rest of their vertices, at the target or roof levels, have horizontal coordinates $O(R)$ in chart i and height at most $-cR/2$, by step 1.

Thus $K=K_0\cup\bigcup_i D_i$ is convex. For a segment joining a point of $D_i$ to a point below its base in $K_0$ or another body, the crossing of $z_i=0$ is in $S_i$ by (7), so the terminal part above the base is in $D_i$ and the crossing is in $K_0$. For a segment joining two bodies, their two crossings occur in order with the middle part in $K_0$: each crossing lies in $K_0$, hence is below the other base plane, and each body lies strictly below every other base plane. This also shows that different $D_i$'s are disjoint; each meets $K_0$ just in its lattice base $S_i$. The two stages within a body intersect in the lattice $F_i$, and $M_i$ is lattice. These affine charts, frusta and shifts all use integer changes of coordinates, integer heights for the frusta and integer translations. Therefore inclusion-exclusion, applied to the indicated lattice contacts, gives
$$
 E_K\equiv E_{NH_0}+\sum_i E_{C_i}
$$
modulo polynomials. The lattice scaffold, bridges and intermediate frusta have not changed any coefficient periods.

The menu makes the degree-zero period exactly r, the degree-one period exactly s, and leaves the degree-two period of the baseline equal to p, as desired.

## Scope and replay

The proof establishes the full $(r,s,p,1)$ convex three-dimensional classification with no search or computational assumption. `node verify-divisor-cap-weights.js` checks the exact finite rational/whole-number cancellation recipe for s from 2 through 60 (1,829 residues) as regression only. The scaffold argument is geometric in dimension three and the cap arithmetic uses the specific quadratic Ehrhart degree of a planar base. Neither is asserted to settle higher-dimensional arbitrary convex period sequences.

See [the audit overview](AUDIT.md) for proof scope and exact regression commands.

The [separate all-dimensional construction](one-arbitrary-coefficient-all-dimensions.md) realizes one prescribed nonleading period with every other coefficient constant. It does not settle simultaneous arbitrary periods above dimension three.
