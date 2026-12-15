# Self-averaging of a graphon connectivity law given the realized host

Independently checked note. This is a statement about the uniform order of the edges of one **actual sampled host**, not one conditional only on latent types. Neither Conjecture 5.1 nor 5.2 is asserted here.

## Statement

Fix a connected graphon $W:[0,1]^2\to[0,1]$, write $d(x)=\int W(x,y)\,dy$, $w=\int d(x)\,dx$, and assume $F(t)=\Pr(d(X)\le t)=o(t)$ at zero for uniform $X$. Given iid types $X_1,\ldots,X_n$, sample the independent Bernoulli host edges with means $W(X_i,X_j)$, and then order the realized edges of $H$ uniformly. Let $T$ be the first connected index (infinite if absent), and $L(C)=\mathbb E e^{-Cd(X)}$. Take deterministic $C=C_n$ with $\mu_n=nL(C)\to\theta\in(0,\infty)$, and set $m=\lfloor wnC/2\rfloor$ and $\zeta_n=nL(2C)$.

On the joint law of the host and its types, write
$$
Q_H=\Pr(T\le m\mid H),\qquad P_X=\prod_{i=1}^n(1-e^{-Cd(X_i)}).
$$
Then $\mathbb E(Q_H-P_X)^2\to0$, and
$$
\operatorname{Var}Q_H=e^{-2\theta}\big(\exp(\zeta_n)-1\big)+o(1).
$$
The variance is over realized hosts, and the conditional probability in $Q_H$ is only over their independent uniform edge orders. $P_X$ is a type-based proxy, not the definition of the conditioning. No limit for $\zeta_n$ is assumed. Self-averaging at one exactly calibrated mean-one sequence already implies self-averaging at every fixed finite positive critical mean, and is equivalent to rapid variation of $L$. No almost-sure or uniform-over-all-hosts claim is made.

## Shared-host and synthetic replicas

Since $F(t)\le Kt$ globally, $CL(C)=\int_0^\infty e^{-y}CF(y/C)\,dy\to0$; also $d>0$ almost everywhere, so $C\to\infty$ and $p=C/n\to0$. Give each of at most two real replicas independent uniform priorities on the same $H$, retaining those at most $p$. The terminal Bernoulli edges are not resampled. A synthetic replica instead flags each vertex independently given the types, with probability $\exp(-Cd(X_i))$ and using randomness independent of the host and priorities given the types.

Fix $r$ marked vertices with prescribed nonempty required replica sets $S_i$. Let $u_i,v_i$ count real and synthetic requirements, so $u_i+v_i=|S_i|\le2$. Given the $r$ inside types $x_i$, an exterior vertex of type $y$ contributes
$$
\prod_{i=1}^r[1-W(x_i,y)(1-(1-p)^{u_i})].
$$
This is the same terminal edge when $u_i=2$. Averaging over $y$, fixed-order Bonferroni gives $1-pD+O_r(p^2D)$, where $D=\sum u_i d(x_i)$; use $\int W(x_i,y)W(x_j,y)\,dy\le\min(d(x_i),d(x_j))$. Independently sampled exterior types give the $(n-r)$-fold power, namely $\exp[-CD+O_r((p+1/n)CD)]$. On each inside edge count the union of its real requirements, only once per replica. The factor from all those edges lies in $[(1-p)^{2\binom r2},1]$. Synthetic flags contribute exactly $\exp[-C\sum v_i d(x_i)]$.

Write $y=Cd$ and $R=4\log(1/p)$. An exponent perturbation of $O_r(p+1/n)$ changes $nL(sC)$ by $o(1)$ absolutely for $s=1,2$: on $y\le R$ the ratio is $1+o(1)$, and the $n$-scaled tail at exponent at least $3y/4$ is $O((n/C)(1+R)e^{-3R/4})=o(1)$ by the bound $F(t)\le Kt$. An extra perturbation of order $n^{-1/8}$ is harmless too. Since $nL(sC)$ is bounded, the resulting intersection probability satisfies
$$
n^r\Pr(\text{all prescribed marks})=\prod_i nL(|S_i|C)+o(1).
$$
Let $Z$ count vertices marked in at least one replica. Inclusion–exclusion at each selected vertex gives $\mathbb E(Z)_r=(2\mu_n-\zeta_n)^r+o(1)$ for the double experiment, regardless of the real/synthetic mix. The single experiment gives $\mu_n^r+o(1)$. Finite Bonferroni for $Z=0$, then sending the truncation length to infinity at bounded means, gives $\exp(-2\mu_n+\zeta_n)+o(1)$ for all three double voids and $\exp(-\mu_n)+o(1)$ for a single void. In particular, the shared-host overlap gives $nL(2C)$, not $nL(C)^2$.

Let $Q_{\rm clock}$ be the conditional probability given $H$ that there are no isolates in the real replica at $p$. Given $(H,X)$, a real replica depends only on $H$ and its priorities, and a synthetic replica only on $X$ and its flags. The three double voids are exactly $\mathbb E Q_{\rm clock}^2$, $\mathbb E(Q_{\rm clock}P_X)$ and $\mathbb E P_X^2$. Equal asymptotics give the $L^2$ approximation. The exact identities $\mathbb E P_X=(1-L(C))^n$ and $\mathbb E P_X^2=(1-2L(C)+L(2C))^n$ then give the variance.

## From priority to discrete edge index

For each real replica use the same order and priorities. At $p_\pm=p(1\pm n^{-1/8})$, the retained counts bracket $m$ with probability $1-o(1)$: their means are $w(n-1)C(1\pm n^{-1/8})/2$, the variance is $O(nC+nC^2)$, and the gap on each side is of order $n^{7/8}C$. Indeed disjoint pair indicators are independent and overlapping pairs have covariance $p_\pm^2\operatorname{Var}(d(X))$. Both outer no-isolate probabilities tend to $e^{-\theta}$ by the same perturbation bound. By monotonicity the probability that the $p$-clock and the $m$-prefix give different no-isolate verdicts is $o(1)$, bounded by the difference of the outer probabilities and the bracket failure. The prefix is capped at the terminal count when necessary. [The original Theorem 1.4](https://arxiv.org/html/2611.33540v1) shows that on a path the connectivity and no-isolate hitting indices agree and are finite, except with probability $o(1)$. This also applies simultaneously on both real paths by a union bound. Conditional expectation and boundedness give $\mathbb E(Q_H-Q_{\rm clock})^2=o(1)$.

## One exact anchor and rapid variation

Let $C_{n,b}$ solve $nL(C_{n,b})=b$ for fixed $b>0$ (and $n>b$). On the mean-one sequence, the variance tends to zero iff $L(2C_{n,1})/L(C_{n,1})\to0$. Given arbitrary $u\to\infty$, put $t=1/L(u)$, $n_-=\lfloor t\rfloor$, and $n_+=\lceil t\rceil$. Then $C_{n_-,1}\le u\le C_{n_+,1}$, so
$$
0\le\frac{L(2u)}{L(u)}
 \le \frac{n_+}{n_-}\,\frac{L(2C_{n_-,1})}{L(C_{n_-,1})}\longrightarrow0.
$$
The **smaller floor anchor** bounds the numerator from above; the **larger ceiling anchor** bounds the denominator from below. The ceiling-to-floor prefactor tends to one. Conversely this all-$u$ limit implies $nL(2C_n)\to0$ at every $nL(C_n)\to\theta\in(0,\infty)$, hence self-averaging there.

Under the exponential tilt of $d$ at $u$, $L((1+a)u)/L(u)$ is the $a$-th moment of $e^{-ud}\in[0,1]$. Vanishing at one positive $a$ is equivalent to vanishing at every positive $a$; this is rapid variation. For completeness, the marginal CDF at the exact anchor $b$ tends to $e^{-b}$, and means 0 and infinity can be squeezed against arbitrary fixed $b$ by monotonicity. Rapid variation yields $nL((1+\eta)C_{n,1})\to0$ and $nL((1-\eta)C_{n,1})\to\infty$ for each fixed $\eta\in(0,1)$, giving multiplicative concentration. Conversely, a concentrating deterministic multiplicative scale must be asymptotically the same as each $wnC_{n,b}/2$, as the CDF there has a limit strictly between zero and one. Hence for each fixed $\lambda>1$ and $b>0$, eventually $\lambda C_{n,1}\ge C_{n,b}$, implying $nL(\lambda C_{n,1})\le b$. Let $b\downarrow0$ and repeat the floor/ceiling extension. The marginal sharpness equivalence is not counted separately as a new result of this host-conditional argument.

## Rank-one example: a nonconstant Poisson product

Take $W(x,y)=x^\alpha y^\alpha$, $0<\alpha<1$, and $\beta=1/\alpha>1$. Since $d(x)=x^\alpha/(1+\alpha)$, the elementary gamma integral gives $nL(jC)\to\theta j^{-\beta}$ for each fixed integer $j\ge1$. The host variance tends to $e^{-2\theta}[\exp(\theta 2^{-\beta})-1]>0$. Moreover independently compute
$$
\mathbb E P_X^k
=\left(1+\sum_{j=1}^k(-1)^j\binom{k}{j}L(jC)\right)^n
\longrightarrow
\exp\left(\theta\sum_{j=1}^k(-1)^j\binom{k}{j}j^{-\beta}\right).
$$
The Poisson generating functional identifies these as the moments of $\prod_{y\in\Pi}(1-e^{-y})$ for a Poisson process of intensity $\theta y^{\beta-1}dy/\Gamma(\beta)$ on $(0,\infty)$. There are finitely many points near zero, none at zero, and $\sum_{y>1}e^{-y}$ has finite expectation, so the product is well-defined and positive almost surely. Compact-support moment uniqueness on $[0,1]$ gives the law of the limit, which transfers from $P_X$ to $Q_H$ by $L^2$. For $\alpha=1/2$ and $\theta=1$ the variance is $e^{-2}(e^{1/4}-1)$.

## Priority

The same-model original v1 already proves the annealed hitting-time equality, one-replica isolation moment estimates, and an annealed sufficient condition for sharpness. [Penrose 1507.07132v2](https://arxiv.org/html/1507.07132v2) has one-graph annealed Poisson approximations under its small-sup/homogeneity conditions. [Lubetzky–Steif, Thms 1.4 and 3.6](https://arxiv.org/pdf/1306.6373) already imply vanishing variance for homogeneous-host thinning via the equivalent pair-retention correlation $p(1-w)/(1-wp)$. No equivalent full realized-host $L^2$ and variance result was found. The scoped result is the conditional-host degree-product reduction, its variance criterion, and nonconstant limit examples. See independent private audit and exact finite replay.