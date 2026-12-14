# The sharp activity threshold for spectral independence and the optimal heat-bath gap on arbitrary trees

Research note, December 2026. The only computer check used is the elementary rational-interval certificate in the accompanying hardcore-tree-threshold.py, described in §3. See the [independent mathematical audit](AUDIT.md) and the accompanying independently written fixed-point verifier.

## 1. Statement and context

Let $G$ be a finite forest, $n=|V(G)|\ge1$, and give an independent set $I$ weight $\prod_{v\in I}\lambda_v$ with $\lambda_v>0$. Write $I_v=1_{v\in I}$. Define the spectral ratio by
\[
 B(G,\lambda)=\sup_{c\ne0}
 \frac{\operatorname{Var}(\sum c_v I_v)}{\sum c_v^2\operatorname{Var}(I_v)}.
\]
This is the largest eigenvalue of the correlation matrix with diagonal one; the zero-diagonal influence convention subtracts one, by similarity using the diagonal of marginal variances. Feasible pinnings delete pinned vertices and any neighbors forced vacant, leaving the same model on a forest. Spectral independence (SI) asks for a uniform bound also after every such pinning, discarding deterministic spins. All upper bounds below apply after pinning. For one-site heat bath with a uniformly random update site, write
\[
 \mathcal D(F)=\frac1n\sum_i\mathbb E\operatorname{Var}(F\mid I_{-i}),
 \quad \gamma=\inf_{\operatorname{Var}F>0}\frac{\mathcal D(F)}{\operatorname{Var}F}.
\]
Indeed each heat-bath operator is conditional expectation.

Set
\[
 p_*=\frac1{\sqrt5},\qquad
 \lambda_*=\frac{p_*}{(1-p_*)^6}=15.67367648\ldots .
\]

**Theorem.**
1. For every $\Lambda<\lambda_*$, uniformly on forests with activities $0<\lambda_v\le\Lambda$, SI holds, $\gamma=\Theta_\Lambda(1/n)$, and $\operatorname{Var}|I|=O_\Lambda(n)$. As $\delta=\lambda_*-\Lambda\downarrow0$, the suprema of $B$ and $\operatorname{Var}|I|/n$ are respectively $\Theta(\delta^{-2})$ and $\Theta(\delta^{-1})$. For these last two statements the lower bounds already hold on trees at the common activity $\Lambda$.
2. At activities bounded by $\lambda_*$, $B=O(\log^2(n+1))$ and $\operatorname{Var}|I|=O(n\log(n+1))$. Both orders are attained along sequences of trees at the common activity $\lambda_*$. The first can be attained in maximum degree six, giving $\gamma=O(1/(n\log^2 n))$ there.
3. For every fixed common activity $\lambda>\lambda_*$, SI is unbounded and $\gamma=o(1/n)$ along trees of maximum degree six. Also, on a sequence of bounded-degree trees (degree bound depending on $\lambda$), with $p$ the unique solution of $\lambda=p/(1-p)^6$ in $(0,1)$ and $\beta=\log_5(5p)>1/2$, we have $\operatorname{Var}|I|=\Theta_\lambda(n^{2\beta})$, and the centered, variance-one size has no standard-normal subsequential limit.

In particular the cut is exact, including failure of a uniform optimal gap at equality. We do not assert an exact critical gap order, a worst-case supercritical variance order, a reconstruction threshold, or an upper bound of order $n\log n$ for total variation mixing.

X. Chen, X. Yang, Y. Yin and X. Zhang, [Spectral Independence Beyond Total Influence on Trees and Related Graphs](https://arxiv.org/abs/2404.04668), SODA 2025, [DOI](https://doi.org/10.1137/1.9781611978322.183), explicitly discuss the critical threshold for optimal spectral gap (preprint p. 5). Their Theorems 7–8 give the range $\lambda<e^2$ for SI and optimal gap and counterexamples to uniform SI at $\lambda>28.15$. Their §5.1 uses an equal-positive-coordinates reduction; their §5.2 uses the regular-tree fixed-point obstruction via R. Restrepo, D. Štefankovič, J. C. Vera, E. Vigoda and L. Yang, *Phase transition for Glauber dynamics for independent sets on regular trees*, SIAM J. Discrete Math. 28 (2014), 835–861, §5. We credit those methods. Below we use a cubic to retain the integer branching constraint, a quantitative five-child bracket construction with control from every level, and an elementary variance localization argument.

## 2. Rooted responses

Root each tree. Write $p_v$ for occupancy at $v$ in its descendant subtree with the parent vacant, and $\rho_v=\Pr(I_v=1)$ in the full tree. Put $x_v=-\log(1-p_v)$. With $u$ ranging over children of $v$,
\[
 t_v=\sum_u x_u=\log\frac{\lambda_v(1-p_v)}{p_v},\quad
 p_v=\frac{\lambda_v}{\lambda_v+e^{t_v}},\quad
 \rho_v=p_v(1-\rho_{\mathrm{par}(v)}).
\]
Use zero marginal for a missing parent. This follows by splitting on occupation of the root of each subtree. In particular, $p_v/(1+\Lambda)\le\rho_v\le p_v\le\Lambda/(1+\Lambda)$.

For $F=\sum c_v I_v$, let $h_v$ be the difference of conditional means of its subtree contribution with $v$ occupied versus vacant. Subtree independence gives
\[
 h=c-Lh,\qquad (Lh)_v=\sum_{u\ \mathrm{child\ of}\ v}p_u h_u .
\]
Revealing spins in parent-before-child order, the conditional-mean martingale increment at $v$ is zero when its parent is occupied, and $(I_v-p_v)h_v$ otherwise. Thus
\[
 \operatorname{Var}F=\sum_v \rho_v(1-p_v)h_v^2. \tag{1}
\]
Both $\rho_v(1-p_v)$ and $\operatorname{Var} I_v$ are comparable to $p_v$ with constants depending only on an activity cap. If $f(x)\asymp x$ throughout the possible log messages, $w_v=p_v^2/f(x_v)\asymp p_v$. Denote weighted Euclidean norm by $\|\cdot\|_w$. By Cauchy–Schwarz at each parent, and disjointness of child lists,
\[
 \|L\|_w^2\le \max_v\frac{p_v^2\sum_{u\ \mathrm{child\ of}\ v} f(x_u)}{f(x_v)}. \tag{2}
\]

## 3. Integer-sensitive contraction

Put
\[
 x_*=-\log(1-p_*),\quad s=\frac{2(1-p_*)}{p_*(1+p_*)}-\frac1{x_*},
 \quad a=\frac9{50},\quad
 f(z)=z[1+s(z-x_*)-a(z-x_*)^2],\quad u_*=x_*+\frac{s}{2a}.
\]
We claim that for $\lambda_v\le\Lambda\le\lambda_*$ the right side of (2) is at most $1-c_0(\lambda_*-\Lambda)$ for an absolute $c_0>0$.

Write $p=p_v,\ x=-\log(1-p),\ t=\sum x_i$ over its children, $X=\log(1+\lambda_*)$, and $T=\log(\lambda_*(1-p)/p)$. We have $0\le x_i\le X<2.82$, $t\le T$, $p<.941$, $X>1$ and
\[
 T-t=\log(\lambda_*/\lambda_v)\ge(\lambda_*-\Lambda)/\lambda_*.
\]
Here and throughout terminating decimals are rationals. The finite checks below use the certificate at the end of this section. In particular $x_*\in(.592,.593)$, $.021<s<.022$, $.65<u_*<.66$, and
\[
 .1z\le f(z)\le 1.001z\quad(0\le z\le 2.82),\quad
 f(z)\ge .9z\quad(0\le z\le .11),\quad
 f'(z)>1/4\quad(0\le z\le1.55),\quad f(z)<1\quad(2.75\le z\le 2.82).
\]
The first two follow by the endpoints and vertex of the concave quadratic $f(z)/z$ extended to zero.

For $p\le .1$, $x\le.11$ and $x\ge p$, so $p^2\sum f(x_i)\le1.001p^2\log(16/p)<.601p$, since $p\log(16/p)$ increases here and $\log160<6$. On $[.1,.425]\cup[.48,.941]$ the certificate verifies $f(x)>1.001 p^2 T$. These give uniform relative slack on the feasible outer range.

It remains to consider $p\in[.425,.48]$. Here $2.8<T<3.1$, $f(x)>.5$, $f(x)>1.001 p^2\cdot2.75$ by the certificate. Thus $t<2.75$ also has uniform slack. For fixed $t\ge2.75$ and fixed finite number of children maximize $\sum f(x_i)$ over $[0,X]$ with this sum, choosing a maximizer with fewest positive entries. For two positive entries of sum $S$, $f(z)+f(S-z)$ is a quadratic in $z$ with quadratic coefficient $a(4u_*-3S)$. If $S\le 4u_*/3<X$, merging the entries into $S,0$ cannot decrease the sum, a contradiction. Otherwise strict concavity forces the entries equal. Hence all $m$ positive entries are equal. For $m=1$, $p^2f(t)<.48^2<.5$. For $m\ge2$,
\[
 m f(t/m)\le m f(T/m)-(T-t)/4.
\]
Since $T/4>u_*>T/6$, the maximum of $m f(T/m)=T[f(T/m)/(T/m)]$ over integers $m\ge2$ is among $m=4,5,6$. Retaining this discreteness matters.

Set $G_m(p)=f(x)-mp^2 f(y)$ with $y=T/m$. Differentiating,
\[
 G'_m=\frac{f'(x)+p f'(y)}{1-p}-2mp f(y),
\qquad G''_m=\frac{f''(x)+f'(x)-f''(y)/m-(1-2p)f'(y)}{(1-p)^2}
 -2m f(y)+\frac{4f'(y)}{1-p}.
\]
The certificate gives $G''_m>3$ throughout this inner interval for all three $m$. At $m=5$, $p=p_*$ gives $x=y=x_*$, $5p_*^2=1$ and $f'(x_*)/f(x_*)=2(1-p_*)/(p_*(1+p_*))$, hence $G_5=G'_5=0$. For $m=4,6$ at $z=.455,.44$ respectively, $G_m(z)>1/3000$ and $|G'_m(z)|<1/100$. Strong convexity gives $G_m(p)\ge G_m(z)-G'_m(z)^2/6>0$. Thus in the last case the additive slack is at least $p^2(T-t)/4$. Since $p\ge.425$ and $f(x)$ is bounded there, this and all the uniform slacks prove the claim, decreasing $c_0$ if necessary.

**Certificate protocol.** Run Python 3 without optimization on hardcore-tree-threshold.py. All operations are rational interval arithmetic with inclusion monotonicity. The enclosure of $1/\sqrt5$ is tested by squaring. For logarithms, invert arguments below one and reduce by powers of two to $1\le z\le2$. With $b=(z-1)/(z+1)$, the first 16 terms of $\log z=2\sum_{k\ge0} b^{2k+1}/(2k+1)$ underestimate by at most $2(1/3)^{33}/[33(1-1/9)]<10^{-16}$. Fewer than 16 reductions, the error for $\log2$ included, plus rounding down to the $10^{-14}$ grid fit the width $2\cdot10^{-14}$ used in the script. The outer two closed intervals are bisected until a positive lower bound is certified (178 accepted pieces); the inner range uses 55 consecutive closed intervals of width $.001$ for three degrees. No floating-point samples or external data are used.

## 4. Spectral and size bounds

Use the weights of §§2–3, writing the norm and inner product without subscripts. At $\Lambda<\lambda_*$, (2) gives $\|(1+L)^{-1}\|\le (1-\|L\|)^{-1}=O(\delta^{-1})$ by summing the finite series, proving $B=O(\delta^{-2})$ by (1). At equality, $\|L\|\le1$. For $r=\lambda_* /(1+\lambda_*)<1$ and $j\ge1$, the rows of $L^j$ have disjoint supports, and each nonzero entry is a product of $j$ downward probabilities, including $p_u$ at its last vertex $u$. Consequently
\[
 \|L^j\|^2\le\max_v w_v\sum_u (L^j)_{vu}^2/w_u\le C n r^{2j-1}.
\]
Choose $J=O(\log(n+1))$ with $\|L^J\|\le1/2$. Factoring the inverse into the first $J$ powers and $(1-(-L)^J)^{-1}$ bounds its norm by $2J$. This proves the critical SI upper bound.

For $c=\mathbf1$ use $H=\sum_{k\ge0}L^k\mathbf1\ge |h|$ coordinatewise, $H_j=\sum_{0\le k<j}L^k\mathbf1$. Then
$\langle\mathbf1,H_j\rangle\le\langle\mathbf1,H\rangle\le Cn$:
sum first by descendant, which has at most one ancestor $k$ steps above, with path factor at most $r^k$ and bounded ancestor weight. Squaring $H=\mathbf1+LH$ yields
\[
 \|H\|^2=\|LH\|^2+2\langle\mathbf1,H\rangle-\|\mathbf1\|^2
 \le (1-c_0\delta)\|H\|^2+Cn.
\]
This proves $O(n/\delta)$ for the size variance. At equality the same calculation gives $\|H_j\|^2\le\|H_{j-1}\|^2+Cn$, and $H=H_J+L^J H$ gives $\|H\|\le2\|H_J\|$. Now (1) gives $O(n\log(n+1))$.

## 5. From the subcritical bound to the gap

We supply the variance localization argument because we need constants independent of degree and of the smallest activity. Fix $\Lambda<\lambda_*$ and any real function $F$ of the finite configuration. Each initially occupied site reveals itself at an independent exponential time of rate one; unoccupied sites never do. Conditional on the record through time $t$, the revealed set $S$ is sufficient. The remaining law deletes $S$ and its neighbors and has fields $e^{-t}\lambda_i$ on the induced forest, by multiplying the probabilities of no reveal at the remaining occupied sites.

Write $V(t)=\mathbb E\operatorname{Var}(F\mid\mathcal F_t)$, and in a conditional law let $\pi_i$ be the remaining marginal. The conditional variance decomposition gives
\[
 -V'(t)=\mathbb E\sum_{i:\pi_i>0\ \mathrm{remaining}}
 \frac{\operatorname{Cov}(F,I_i\mid\mathcal F_t)^2}{\pi_i}. \tag{3}
\]
Indeed in time $dt$ the event of a single reveal at $i$ has probability $\pi_i\,dt+O(dt^2)$, and the conditional mean changes by $\operatorname{Cov}(F,I_i\mid\mathcal F_t)/\pi_i+O(dt)$ on it. With no reveal the mean change is $O(dt)$, and multiple reveals have probability $O(dt^2)$. Apply this to the mean-square change of the conditional mean. All expansions here are for a fixed finite graph and finite time and the state probabilities are smooth.

A bound $\operatorname{Var}(\sum c_i I_i)\le A(t)\sum \pi_i c_i^2$ in every remaining law gives the right side of (3) at most $A(t)V(t)$ by covariance Cauchy–Schwarz with $c_i=\operatorname{Cov}(F,I_i)/\pi_i$. Section 4 gives a fixed finite $A$ for bounded $t$. For large $t$, put $q=\Lambda e^{-t}$ and instead use weights $p_v$. Then $\|L\|^2\le\max_v p_v\sum_{u\ \mathrm{child}}p_u\le q/e$, since $\sum p_u\le t_v$ and $p_v\le q e^{-t_v}$. Formula (1), with $p_v\le(1+q)\rho_v$, permits
$A(t)=(1+q)(1-\sqrt{q/e})^{-2}=1+O(\sqrt q)$.
Hence $e^t V(t)\ge V(0)\exp(-\int_0^t(A(s)-1)\,ds)\ge c_\Lambda V(0)$.

At $t\to\infty$, for fixed $S$ the conditional variance is
$e^{-t}\sum_{i\ \mathrm{remaining}}\lambda_i[F(S+i)-F(S)]^2+O(e^{-2t})$
by expanding over zero, one, or more remaining occupied vertices. Since $S\to I$ almost surely and the graph is finite, the limit of $e^t V(t)$ is
\[
 \mathbb E\sum_{i\in I}[F(I)-F(I-i)]^2
 =\sum_i(1+\lambda_i)\mathbb E\operatorname{Var}(F\mid I_{-i})
 \le(1+\Lambda)n\mathcal D(F).
\]
Here the first expression follows by moving the one-site activity into the probability weight of the larger set, and the next identity by a conditional Bernoulli calculation. This proves the claimed gap lower bound. Conversely testing linear functions always gives $\gamma\le1/(nB)$, since $\mathbb E\operatorname{Var}(I_i\mid I_{-i})\le\operatorname{Var}(I_i)$. In particular $\gamma\le1/n$.

## 6. Core trees with prescribed messages

Fix a common $\lambda>0$, and let $p$ be the unique solution of $\lambda=p/(1-p)^6$ (the right side increases from zero to infinity). Let $x^\dagger=-\log(1-p)$, $g(t)=\log(1+\lambda e^{-t})$, so $g(5x^\dagger)=x^\dagger$ and $|g'|\le r_\lambda=\lambda/(1+\lambda)<1$ on $[0,\infty)$.

Start with two finite terminal trees whose root log messages bracket $x^\dagger$. Given a pair with messages $l\le x^\dagger\le u$, make two new trees by joining a new parent to five copies chosen from the pair, using consecutive counts of the upper type whose sums $5l+k(u-l)$ bracket $5x^\dagger$. Use the exact choice twice if attainable. Since $g$ decreases, the two new messages bracket $x^\dagger$, and their distance is at most $r_\lambda(u-l)$. Iterate $H$ times and take either tree. Its core is a complete five-child tree with terminal roots at depth $H$, and $n\asymp_\lambda5^H$. Every core vertex at depth $j$ has $p_v=p+O_\lambda(r_\lambda^{H-j})$. Along every core path downward the product of the factors $p_v/p$ is comparable to one: these probabilities have a fixed positive lower bound (bounded field and five children or one of two fixed terminals), and the logarithmic errors are bounded by a summable geometric series. All comparisons are uniform for $\lambda$ on a sufficiently small compact neighborhood of $\lambda_*$ if terminal sizes are uniformly bounded and the initial messages stay uniformly positive.

For the SI examples just use a leaf and a star with five leaves: $g(0)>x^\dagger>g(5g(0))$. These trees have maximum degree six. For the size examples, $\lambda\ge\lambda_*$ or sufficiently close from below, take instead a terminal root with $k$ children each a center of a star with $m$ leaves. A star center has log message $z=\log(1+\lambda/(1+\lambda)^m)\to0$ as $m\to\infty$, and size response $1-m\lambda/(1+\lambda)<0$ for $m$ large. Take floor and ceiling of $5x^\dagger/z$ for $k$. The root messages $g(kz)$ bracket $x^\dagger$ with width at most $r_\lambda z$, and both terminal root responses are at least one. Choose $m$ large so that every core vertex has $p_v\ge.43$; this is possible by the width bound at every stage and $p_*>.43$. The same $m$ works on a small compact neighborhood of $\lambda_*$, where the two possible counts are uniformly bounded. For each fixed larger activity a finite $m$ suffices.

## 7. Matching lower orders and non-normality

In the degree-six examples set $c_v=(-1)^j5^{-j/2}$ on core depth $j$ and zero off the core. All terms of $h_v=\sum_k(-L)^k c$ now have the same sign. The path comparison yields
\[
 |h_v|\asymp 5^{-j/2}\sum_{k=0}^{H-j}(\sqrt5\,p)^k .
\]
By (1), the spectral ratio is at least a positive constant times
\[
 \frac{1}{H+1}\sum_{j=0}^{H}\left(\sum_{k=0}^{H-j}(\sqrt5\,p)^k\right)^2.
\]
At $\lambda_*$ this is $\Omega(H^2)$. Just below it, $1-\sqrt5p\asymp\lambda_*-\lambda$ by the nonzero finite derivative of $p/(1-p)^6$ at $p_*$. Taking $H$ at least a sufficiently large multiple of $(1-\sqrt5p)^{-1}$ proves the near-critical lower order. Above it, one can even take coefficients supported only on core depth $H$, equal to $5^{-H/2}$. The denominator is bounded and the root response alone gives $\Omega((5p^2)^H)$. The asserted gap upper bounds follow by §5.

For $|I|$ take the second terminals. At height $r$ above the terminal roots let $s_r$ be the smallest magnitude of the size responses, and $a_r$ five times the smallest $p_v$ at that height. From $s_0\ge1$, $a_r\ge2.15$, and $h_v=1-\sum p_i h_i$, signs alternate by height and $s_{r+1}\ge a_r s_r-1\ge1$. In fact
\[
 s_r\ge\left(\prod_{j<r}a_j\right)
 \left(1-\sum_{\ell\ge1}2.15^{-\ell}\right)\gtrsim(5p)^r .
\]
The last comparison uses the same summable errors, now for the minimum over each level. The corresponding upper bound follows from the maximum at each level, the bounded terminal responses, and iterating $|h_v|\le1+\sum p_i|h_i|$ with the same product comparisons. All core marginals are bounded away from zero and one, and terminal interiors have bounded responses because their sizes are bounded. Summing (1) by height gives
\[
 \operatorname{Var}|I|\asymp 5^H\sum_{r=0}^H(5p^2)^r .
\]
This proves the size lower orders at and just below the threshold, and gives $\Theta_\lambda(n^{2\beta})$ for $\lambda>\lambda_*$.

Finally fix $\lambda>\lambda_*$. The martingale in §2 for the centered variance-one size $Z$ has increments bounded by $C(5p)^{-j}$ at core depth $j$ (there are $5^j$), plus $O(5^H)$ terminal-interior increments with the same bound at $j=H$. A centered conditional increment bounded in magnitude by $b$ has conditional log moment generating function at most $\min(|t|b,t^2b^2/2)$: the second bound follows from the second derivative being variance under a tilt, at most $b^2$. Iterating conditional expectations and splitting the sum at $j=\lfloor\log_{5p}|t|\rfloor$ shows
\[
 \log\mathbb E e^{tZ}\le C'|t|^{\log_{5p}5}\quad(|t|\ge1).
\]
Indeed the linear part sums a geometric progression of ratio $1/p>1$, and the quadratic tail one of ratio $1/(5p^2)<1$. Since $\log_{5p}5<2$, weak convergence to a standard normal along any subsequence would violate this bound for a sufficiently large fixed $t$, by applying bounded continuous truncations to $e^{tZ}$ and then monotone convergence. This completes the proof.
