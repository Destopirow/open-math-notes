# Sparse nonnegative simultaneous lattice tiles


**中文摘要。** 任意给定的有限个满秩格都存在非负、紧支撑的共同铺砌函数，其非零值集合的体积至多为各格余体积之和；采用闭本质支撑时，能做到至多再加任意小的正数。由此肯定回答原论文第 3 问在维数至少 2 的情形；不声称一维已得次线性体积。

**Keywords:** simultaneous lattice tiling, support volume, Kolountzakis–Papageorgiou Question 3, nonnegative fractional tiles, extreme points, Følner sets, compact support, sparse linear-programming solutions.

## Results and the original question

Let $\Lambda_1,\ldots,\Lambda_N$ be any full-rank lattices in $\mathbb R^d$, with covolumes $v_i>0$. There is a bounded, nonnegative, compactly supported measurable $f$ of integral 1 which tiles by each $\Lambda_i$ and satisfies
$$
|\{f\ne0\}|\le \sum_i v_i. \tag{1}
$$
In fact, for every $\varepsilon>0$, there is such an $f$ whose **closed essential support** has volume at most $\sum_i v_i+\varepsilon$. It can be chosen piecewise polynomial on a finite semialgebraic partition of a bounded domain. The first assertion uses a convex extreme point; the second uses finite blocks that nearly exhaust the relevant sets and explicitly avoids identifying the volume of a measurable set with the volume of its closure.

This gives an affirmative answer to **Question 3 in every dimension $d\ge2$** of M. N. Kolountzakis and E. Papageorgiou, *Functions Tiling with Several Lattices*, J. Fourier Anal. Appl. **28** (2022), article 68, [DOI](https://doi.org/10.1007/s00041-022-09962-2), [arXiv:2106.11701v2](https://arxiv.org/pdf/2106.11701v2#page=7), §2.2. That question allows arbitrary $\Lambda_i$ with $1/2\le v_i\le2$ and seeks volume $o(N^d)$, while either assertion gives $O(N)$ and $f\ge0$. The paper explicitly uses $|\operatorname{supp}\mathbf 1_E|=|E|$ for a measurable common fundamental domain $E$, i.e. the volume of a set carrying the nonzero function, modulo null sets, in this discussion. Independently, the second assertion proves the same answer under the stricter closed-support convention. In $d=1$ the uniform general result here is linear, **not** a resolution of the question's universal $o(N)$ version.

Here tiling means $\sum_{\ell\in\Lambda_i}f(x+\ell)=1/v_i$ for almost every $x$ (the constant follows from integral 1). Write $D_i$ for a bounded half-open fundamental parallelepiped of $\Lambda_i$ and $T_i f(x)$ for that sum on $D_i$. The ordinary convolution $f_0=\ast_i(v_i^{-1}\mathbf 1_{D_i})$ supplies a bounded nonnegative solution of these identities and has compact support contained in a polytope $K_0$. The identities follow by periodizing the $i$-th factor and integrating against the remaining factors. We always take all modifications to be zero outside $K_0$.

## 1. Local kernel when too many variables are available

Let $K\subset\mathbb R^d$ be measurable, bounded, and satisfy $|K|>\sum_i v_i$. We claim that there is a nonzero bounded measurable real function $h$ supported on $K$ with $T_i h=0$ for all $i$.

The group $\Gamma=\Lambda_1+\cdots+\Lambda_N$ is an abstract finitely generated torsion-free abelian group, hence has a $\mathbb Z$-basis $\gamma_1,\ldots,\gamma_r$ (not necessarily real-linearly independent). Let $F_Q=\{\sum_j n_j\gamma_j: 0\le n_j<Q\}$. Write
$$
S_i=\Lambda_i\cap(D_i-K).
$$
This is finite, since both $D_i$ and $K$ are bounded. For a base point $x\in\mathbb R^d$, use the list of variable indices $V(x)=\{g\in F_Q:x+g\in K\}$. Include the linear equation that the coefficients in each occupied $\Lambda_i$-coset sum to zero, for every $i$. An occupied coset has its unique representative in $D_i$, of form $x+g+s$ with $g\in F_Q$ and $s\in S_i$. The number of possibly nonempty rows for $i$ is consequently at most the number of $u\in F_Q+S_i$ with $x+u\in D_i$.

Integrate over $x$ with Lebesgue measure. The integral of the variable count is $|F_Q||K|$ and the integral of the upper bound on total row count is $\sum_i |F_Q+S_i|v_i$. For each finite nonempty $S_i$, $|F_Q+S_i|/|F_Q|\to1$: use the coordinate boxes and a fixed finite integer bound on all shifts. If $S_i=\varnothing$, its term is just zero. Thus for large $Q$ the variable count exceeds the row bound on a positive-measure set. Among the finitely many possible $V(x)$, choose a pattern $V$ on a positive-measure subset where the rank is smaller than $|V|$. All its rows are equivalence classes under $g-g'\in\Lambda_i$, so the matrix depends only on $V$, not $x$. Fix a nonzero real vector $(c_g)_{g\in V}$ in its kernel.

Take a measurable subset $A$ of positive measure in the set of these base points contained in a sufficiently small ball; then the sets $A+g$, $g\in V$, are pairwise disjoint (a nonzero finite set of pairwise distances has positive minimum; the singleton case is automatic). Set $h=\sum_{g\in V}c_g\mathbf 1_{A+g}$. Its support lies in $K$, disjointness makes it nonzero, and for each $i$ and each class $C$ of $V$ modulo $\Lambda_i$, all functions $T_i\mathbf 1_{A+g}$ with $g\in C$ are equal because they differ by a $\Lambda_i$ translation. Their coefficient sum is zero. This proves the claim and controls any overlaps after periodization without needing points of $A$ to lie in different $\Gamma$-orbits.

## 2. The exact measure bound for the nonzero set

On the finite-measure space $K_0$, let $\mathcal C$ be all nonnegative $L^\infty$ functions (extended by zero elsewhere) which satisfy $T_if=1/v_i$ a.e. for every $i$. It is nonempty by $f_0$. Any of its elements is bounded above by $\min_i 1/v_i$: each nonnegative summand is at most the periodization constant, using a conull set and its countable translates. Thus $\mathcal C$ lies in a fixed closed ball in $L^\infty(K_0)$.

The nonnegative cone is weak-* closed by testing against nonnegative $L^1$ functions. For each $i$, $T_i$ is weak-* continuous into $L^\infty(D_i)$: for $g\in L^1(D_i)$, pair against the pullback $g(x\bmod\Lambda_i)$ on $K_0$, which is $L^1$ because only finitely many translates of $D_i$ intersect $K_0$. In particular the prescribed equations are weak-* closed. Banach–Alaoglu and Krein–Milman give an extreme point $f$ of this nonempty compact convex set. Integrating a periodization gives its integral 1.

If $|\{f>0\}|>\sum_i v_i$, some $K=\{x\in K_0:f(x)\ge\eta\}$ with $\eta>0$ has strictly larger measure. Apply §1, scale $h$ so $0<\|h\|_\infty<\eta$, and take $f\pm h$. Both are nonnegative, with the same periodizations as $f$, and they are distinct. Their average is $f$, a contradiction. This proves (1). The proof in fact works inside the measurable support of any initial bounded nonnegative compactly supported simultaneous tile, by restricting the weak-* convex set to functions vanishing a.e. outside that set.

## 3. Finite blocks giving the closed-support bound

Here the construction starts from the piecewise-polynomial convolution $f_0$ above. For completeness, the standard box-spline justification is that the convolution is the pushforward density of a uniform cube under the linear transformation given by the columns of the parallelepiped basis matrices. After using any invertible block of $d$ columns to eliminate $d$ coordinates, the density is a constant times the volume of a bounded polytope in the remaining coordinates with fixed normal vectors and right sides affine in $x$. Candidate vertices are affine functions of $x$ on the regions where they are feasible. Partition by all the relevant affine comparisons and, if needed, signs of determinants of candidate vertex tuples. On the resulting finite semialgebraic regions a fixed vertex triangulation gives a polynomial volume. Degenerate regions of measure zero may be redefined. This is also the usual box-spline piecewise-polynomial theorem.

Fix $0<\eta<1/2$ and let $F=F_Q$ as above. In this section use $S_i=\Lambda_i\cap(D_i-K_0)$. For each $j=1,\ldots,r$, choose a real linear functional $w_j$ such that for all $i$
$$
w_j(\gamma_i)=b_{ji}+\frac{\mathbf 1_{i=j}}{Q}+e_{ji},
\quad b_{ji}\in\mathbb Z,\quad |e_{ji}|<\frac{\eta}{2rQ^2}.
\tag{2}
$$
This is the continuous Kronecker approximation theorem: the image of $w\mapsto(w(\gamma_i)\bmod1)_i$ is dense in $\mathbb R^r/\mathbb Z^r$ because a character annihilating it would give an integer relation among the $\gamma_i$. Equivalently, the annihilator of the closure is trivial.

For $\theta=(\theta_1,\ldots,\theta_r)\in[0,1)^r$, put
$$
A_\theta=\left\{x:\{w_j(x)-\theta_j\}\in
  [\eta/Q,(1-\eta)/Q)\text{ for all }j\right\}.
$$
For $g=\sum_i n_i\gamma_i$ in $F$, the phase vector of points in $A_\theta+g$ lies in the product of boxes $[n_j/Q,(n_j+1)/Q)$ modulo 1. Indeed the total error in (2) in each coordinate has absolute value less than $\eta/(2Q)$ and cannot cross the margins. Consequently the translated sets for distinct $g\in F$ are disjoint. For any fixed point $y$, Haar-uniform $\theta$ gives
$$
\Pr_\theta(y\in A_\theta+g)=q_0/Q^r,\quad
\Pr_\theta(y\in U_\theta)=q_0,\qquad
q_0=(1-2\eta)^r,\quad
U_\theta=\bigcup_{g\in F}(A_\theta+g).
\tag{3}
$$
The first identity is the volume of a product of phase intervals and holds for any fixed translation $g\in\mathbb R^d$, not just $g\in F$; the second uses disjointness for $g\in F$.

For each $x\in A_\theta$, consider the finite variable list $V(x)=\{g\in F:x+g\in K_0\}$. For every $i$ and every occupied $\Lambda_i$-coset, require that the nonnegative new variables in it have sum exactly equal to the sum of $f_0(x+g)$ in that coset from this block. Take a feasible nonnegative solution with linearly independent supported columns of its zero-one incidence matrix. Such a solution exists: $f_0$ on the block is feasible; if the supported columns are dependent, move along a kernel vector supported there to make a positive coordinate zero while remaining nonnegative. The vector has both signs because the columns all have sum $N>0$. Iterate finitely. The resulting number of positive values is at most the total number of rows, and therefore at most the count of $u\in F+S_i$ with $x+u\in D_i$, summed over $i$.

Define $f_\theta$ by these new weights on the blocks, and equal to $f_0$ on $\mathbb R^d\setminus U_\theta$. This is single-valued: a point in $U_\theta$ has a unique representation $x+g$ with $x\in A_\theta$, $g\in F$. For each coset of each $\Lambda_i$, only finitely many points in $K_0$ contribute, and the disjoint blocks partition those points together with the tower complement. Each block preserves its contribution to that coset, so all periodizations are preserved. This argument does not require that the coset belong to only one block. Outside $K_0$ both functions are zero.

All choices may be made measurably and piecewise polynomial. The finite matrices depend only on the membership pattern $V(x)$; for each pattern enumerate the linearly independent column subsets in a fixed order. A solution supported on each such subset is a fixed linear function of the right-hand side if in its column span, hence feasibility is a finite system of linear equalities/inequalities in that right-hand side. Select the first feasible subset, including the empty case when the right-hand side is zero. The right-hand sides are piecewise polynomial in $x$. Within the bounded region $K_0-F$ of relevant $x$, all the phase conditions for membership in $A_\theta$ are finite unions of polyhedral conditions, since each $w_j(x)$ is bounded there. Together with the finite semialgebraic partition for $f_0$, this proves that the nonzero set of $f_\theta$ is bounded and semialgebraic (up to irrelevant null boundaries). The closure of a bounded semialgebraic set has the same Lebesgue measure as the set; e.g. apply finite cell decomposition, since its boundary has dimension less than $d$. Thus we can bound the closed essential support by bounding the measure of its nonzero set.

Integrate the row-count upper bound over $A_\theta$. The contribution from $u\in F$ is at most $\sum_i v_i$: for fixed $i$ the sets $D_i\cap(A_\theta+u)$, $u\in F$, are disjoint. By (3) and Fubini the expected remaining boundary contribution is at most
$$
\frac{q_0}{Q^r}\sum_i v_i |(F+S_i)\setminus F|.
$$
The tower complement retains nonzero values only in $K_0\setminus U_\theta$; its expected measure is $(1-q_0)|K_0|$. First choose $\eta$ small and then $Q$ large, making the sum of these last two quantities less than $\varepsilon$ (finite sets $S_i$ are fixed and $F_Q$ are Følner). Some $\theta$ therefore has their actual sum at most $\varepsilon$. For that $\theta$, the closed essential support has volume at most $\sum_i v_i+\varepsilon$, as desired.

## 4. Prior art and boundaries

- The original Question 3 is about arbitrary fixed families in a given dimension; it does not ask only for examples with many algebraic relations. The proof here assumes neither pairwise trivial intersections nor commensurability nor a direct sum. It uses only the finitely generated abelian nature of the translations.
- D. Speegle, *From Fractional to Set Tilings for Pairs of Lattices*, 2026, [DOI](https://doi.org/10.1007/s43670-026-00126-7), rounds a fractional simultaneous tile for **two** lattices with integer levels to an indicator inside its support, possibly nonmeasurable; the paper gives a three-lattice obstruction to indicator rounding. Here the resulting tile stays fractional, is measurable, has real levels $1/v_i$, and works for any finite list. We do not assert any set rounding.
- J. Grebík and M. N. Kolountzakis, *Common Tiles from Fractional Tiles for Two Lattices*, [arXiv:2611.31136v1](https://arxiv.org/html/2611.31136v1), give a measurable common indicator tile for two equal-volume lattices in the prescribed Minkowski sum. This is stronger for that case and does not address arbitrary families or levels.
- M. M. Etkind and N. Lev, *Functions Tiling Simultaneously with Two Arithmetic Progressions*, [DOI](https://doi.org/10.1112/plms.12570), give sharp support-measure results for two one-dimensional progressions, including $\alpha+\beta$ for possible $L^1$ tiling levels when $\alpha/\beta$ is irrational. Their two-family statements are consistent with (1); they are not asymptotic estimates for arbitrary numbers of lattices.
- K. Lai, *Common Tiling Functions with Small Support*, [arXiv:2608.24879v2](https://arxiv.org/html/2608.24879v2), gives optimal diameter for suitably chosen equal-volume families and a perturbative result for planar families. The present result bounds volume for the exact arbitrary input family; it does not assert a new diameter guarantee.
- In a finite abelian group the corresponding basic-solution count is standard finite-dimensional linear algebra; it also gives the commensurate lattice case via a finite quotient. The measurable Følner localization and the finite phase-tower argument extend that counting mechanism to genuinely noncommensurate Euclidean lattices. Targeted searches for Question 3, fractional support reduction, extreme points, and all three cited later papers found no earlier explicit solution of this arbitrary-family volume bound. The proof and the scope of these citations were independently checked. No search establishes absence of all prior art.
