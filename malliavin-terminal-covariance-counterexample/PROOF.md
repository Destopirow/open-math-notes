# A counterexample to the necessity of the localized lower Malliavin covariance bound in Banek v1

Independently checked version. The counterexample concerns only the claimed necessity of Theorem 4(5)(a) in Tadeusz Henryk Banek, [arXiv:2612.22042v1 (14 December 2026)](https://arxiv.org/abs/2612.22042v1), §2.2. In particular it is not a proposed corrected characterization or an audit of the contraction-algebra normalization or of the paper's separate results.

## 1. Which implication is false?
In the theorem as written, the left side is that the chaos expansion gives the unique strong solution and a continuous flow of homeomorphisms to an autonomous, locally elliptic scalar equation with locally Lipschitz $b,\sigma:\mathbb R\to\mathbb R$ and linear growth. No global Lipschitz or global derivative bound is included. The theorem states an equivalence. Its necessity proof assumes $b,\sigma\in W^{1,\infty}_{\rm loc}$, local ellipticity and linear growth, then explicitly asserts a deterministic $C_t\ge c_{R,t}>0$ on $\{|X_t|<R\}$, where $C_t=\int_0^t(D_sX_t)^2ds$. It does not assume this bound on the left. See the fixed PDF [pp. 5–7](https://arxiv.org/pdf/2612.22042v1#page=5), and [HTML §2.2](https://arxiv.org/html/2612.22042v1#S2.SS2), lines 115–118, 157–165 and 172.

Using the paper's explicit identification of $\star$ with pointwise multiplication in the necessity proof (PDF p.7, HTML l.168), condition (5)(a) requires
$
 \mathbb E[\chi_R(X_t)C_t^{-2k}]\le c_{R,t}^{-2k}\mathbb E[\chi_R(X_t)]
 \qquad(k=1,2,\dots)
$
with $c_{R,t}>0$ independent of $k$ and $\chi_R$. For a fixed cutoff of positive mass this precisely bounds the essential supremum of $C_t^{-1}$ under the probability measure proportional to $\chi_R(X_t)d\mathbb P$, by the limit of its $L^{2k}$ norms. The paper also explicitly makes this inference in the reverse proof (HTML l.192). We will violate the displayed inequality at $R=t=1$ for one cutoff, while retaining all finite negative moments.

## 2. An explicit bounded smooth equation and controlled paths
Fix $0\le\psi\le1$ smooth with compact support in $(-1/4,1/4)$ and equal to 1 on $[-1/8,1/8]$. Take $X_0=0,\ \sigma(x)=1$ and
$
 b'(z)=-\sum_{n\ge2}n^2\psi(n^4(z-n)),\qquad
 b(z)=\int_0^z b'(u)\,du.
$
The bumps are disjoint and locally finite. Their total integral magnitude is $\|\psi\|_1\sum_{n\ge2}n^{-2}$; $b$ is bounded, smooth and nonincreasing. Its $j$-th derivative has growth at most $C_j(1+|z|^{4j-2})$ for $j\ge1$, by differentiating at most one bump. In particular $b$ is not globally Lipschitz, which is not required by the statement. The unit diffusion coefficient is globally uniformly elliptic.

On an arbitrary continuous input $w$ with $w(0)=0$ the equation $X_t=x+w(t)+\int_0^t b(X_s)ds$ has a unique global solution: subtract $w$, solve the locally Lipschitz ordinary differential equation, and use the bound $\sup_{u\le T}|X_u|\le |x|+\|w\|_\infty+T\|b\|_\infty$. On every bounded range of inputs and starting points, local Grönwall gives continuity in the uniform norm. For fixed $w$, the maps of starting points are strictly increasing (two paths coinciding would coincide backwards by ODE uniqueness), onto by the bounded drift displacement, continuous and have continuous inverses. They give the asserted continuous flow, also from any starting time by using Brownian increments. In particular no stopping construction changes the global SDE.

For $0\le s\le t$, differentiation gives $D_sX_t=\exp(\int_s^t b'(X_u)du)$; it is zero for $s>t$. Section 3 justifies the differentiation with these coefficients. Hence $D_sX_t\le1$. Put $a=1/4,\ \delta_n=1/(4n)$, and let $\gamma_n$ be the piecewise affine path starting at 0, reaching $n$ at $a$, staying at $n$ until $1-\delta_n$, and returning to 0 at 1. Its exact continuous driver is $w_n(t)=\gamma_n(t)-\int_0^t b(\gamma_n(s))ds$. Wiener measure has full support in the sup norm on continuous paths starting at zero (alternatively the driver is Cameron–Martin, and the ball about zero has positive Wiener measure). Continuity of the solution map at $w_n$ therefore gives positive probability to the event $E_n=\{\|X-\gamma_n\|_\infty<1/(16n^4)\}$. This requires no uniform estimate of its probability.

On $E_n$, $|X_1|<1/4$ and the plateau has $b'(X_u)=-n^2$ throughout. No drift derivative on the transit legs is positive. Splitting the covariance integral at $a$ and $1-\delta_n$, with $L_n=1-\delta_n-a$, gives
$
 C_1\le a e^{-2n^2L_n}+\frac{1-e^{-2n^2L_n}}{2n^2}+\delta_n
       \le \frac{1}{4n}+\frac{7}{10n^2}<\frac1n.
$
Indeed $L_n\ge 5/8$, $e^{-v}\le (1+v)^{-1}$ and $a/(2n^2L_n)\le1/(5n^2)$. Thus the essential infimum of $C_1$ even on $\{|X_1|<1/4\}$ is zero. Choose $\chi_1=1$ on $[-1/4,1/4]$, nonnegative and supported compactly in $(-1,1)$. For any proposed $c>0$ choose $n$ with $1/n<c/2$; the left side of (5)(a) is at least $\mathbb P(E_n)(2/c)^{2k}$, which for all sufficiently large $k$ exceeds its right side. The proof uses exactly this order of choice (fixed $c$, then $n$, then $k$).

On the other hand $M=\sup_{u\le1}|b'(X_u)|\le C(1+\sup_{u\le1}|X_u|^2)$ has all finite positive moments by the bounded drift and the Brownian maximum. Pathwise
$
 C_1\ge \int_0^1 e^{-2M(1-s)}ds
       =\frac{1-e^{-2M}}{2M}\ge (1+2M)^{-1},
$
with the continuous value at $M=0$. Therefore $C_1^{-1}$ has all finite moments, so even the intended inverse powers used in (5)(a) are well-defined. This distinguishes the advertised deterministic endpoint bound from ordinary Malliavin nondegeneracy or finite inverse moments.

## 3. Ordered chaos input and endpoint conventions
To prove differentiability with the unbounded $b'$, choose smooth $0\le\varphi\le1$ of compact support, equal to 1 on $[-1,1]$, and use $b_j'=\varphi(\cdot/j)b'$, $b_j(0)=0$. Each truncation is $C_b^\infty$, retains $b_j'\le0$, has $\|b_j\|_\infty\le\|b\|_\infty$, and has the same polynomial derivative envelopes uniformly in $j$ by the product rule. On $\{\|W\|_\infty+T\|b\|_\infty<j\}$ the solutions coincide with $X$ on $[0,T]$, because their coefficients coincide throughout that path range.

For the truncated equations use the ordinary bounded-coefficient Malliavin derivative. The first derivative has the stated exponential form with $b_j'$. More explicitly, let $Y_I(t)$ be the mixed Malliavin derivatives indexed by a finite labelled set $I$ of derivative times, and $r_I=\max_{i\in I}s_i$. For $|I|\ge2$ and $t\ge r_I$,
$
 Y_I(t)=\int_{r_I}^t e^{\int_v^t b_j'(X^{(j)}_u)du}
    \sum_{\substack{\pi\ {\rm a\ partition\ of}\ I\\|\pi|\ge2}}
       b_j^{(|\pi|)}(X^{(j)}_v)\prod_{B\in\pi}Y_B(v)\,dv .
$
This is the linear variation-of-constants formula after removing the one-block term in the chain rule. Before $r_I$ the derivative is zero; at $r_I$ only a singleton derivative has initial value 1. By induction the exponential bound 1 and derivative envelopes bound every fixed rank uniformly over the times and $j$ by a polynomial in $1+\|W\|_\infty$ on $[0,T]$; by the chain rule the same is true for $b_j(X^{(j)}_t)$. On the above eventual-no-exit events the derivative formulae also coincide for all sufficiently large truncations. Dominated convergence and closedness of the derivative establish $X_t,b(X_t)\in\bigcap_{q,p<\infty}\mathbb D^{q,p}$ (for $p=1$ use the $p=2$ convergence), including the displayed first derivative. These formulas are continuous on each ordered closed time simplex with the convention of approaching the upper boundary from inside that simplex. The polynomial integrable bounds show that expected derivatives share this continuity.

Denote by $g_n(t_1,\ldots,t_n;s)$ the expected $n$-fold Malliavin derivative of $b(X_s)$, with $g_0(s)=\mathbb E b(X_s)$. Stroock's formula for **ordered simplex integrals** yields these coefficients without a factorial (the symmetric full-cube coefficient would divide by $n!$). Put
$
 f_0(t)=\int_0^t g_0(s)ds,\qquad
 f_n(t_1,\ldots,t_n;t)={\boldsymbol1}_{\{n=1\}}+
       \int_{t_n}^{t}g_n(t_1,\ldots,t_n;s)ds \quad(n\ge1,\ t_n<t).
$
To justify the formula, extend the ordered kernels for $b(X_s)$ by zero outside the $s$-simplex but inside a fixed $T$-simplex. The bounded orthogonal chaos projections commute with the $L^2(\Omega)$ Bochner integral $\int_0^t b(X_s)\,ds$; the iterated integral isometry then identifies the projected kernel with the displayed ordinary integral. The extra first-chaos term is $W_t$. The kernels are continuously $t$-differentiable in their domains, and have the one-sided terminal boundary needed in [Definition 1, Eqs. (2)–(4), PDF p.4](https://arxiv.org/pdf/2612.22042v1#page=4). At positive $t_n=t$, $f_1(t;t)=1$ and $f_n(\cdot,t;t)=0$ for $n\ge2$, producing $\Sigma_t=1$; terminal time differentiation produces $B_t=b(X_t)$. The $t=0$ initial condition for $n\ge1$ is the zero element of $L^2(\Delta_n(0))$ because this simplex is empty; it is not an assertion that the positive-time terminal trace of $f_1$ tends to zero. In the common $T$-simplex the extended kernels tend to zero in $L^2$, as follows from the Itô isometry and $\|X_t\|_2\to0$.

Consequently this is an admissible smooth Wiener chaos input, not just a diffusion chosen outside the theorem's scope. Parseval gives the three summability claims. Under the same pointwise interpretation, the required coarse moment growth follows from $|X_t|\le |W_t|+t\|b\|_\infty$ and Gaussian moments $O_t(C^k k^k)$; the two coefficients are bounded. $B_t=b(X_t)$ and $\Sigma_t=1$ satisfy the projection and autonomy properties by Fourier uniqueness of finite signed measures, and the coefficient growth estimates hold pointwise. For comparison, (5)(b) vanishes, and the expression tested in (5)(c) is $b'(X_t)C_t$, bounded by $t\sup_{[-R,R]}|b'|$ on the cutoff support (zero when $R=1$). This does not assert any common $c_{R,t}$ satisfying (5); no choice can satisfy (a).

## 4. Priority, scope, and checks
The distinction between all-order inverse moments and deterministic positive lower bounds is classical. Compare the actual finite-$p$ conclusions of [Norris, *Simplified Malliavin calculus* (1986), §4, Theorem 4.2 and its smallest-eigenvalue estimate](https://www.numdam.org/item/SPS_1986__20__101_0.pdf#page=26). The statement here is not presented as disproving a classical Hörmander/Kusuoka–Stroock estimate. Standard variational equations, Stroock's formula, and Wiener support are prior inputs; see also [Cristina Anton, arXiv:2405.19482v1, Eq. (23) and Thm. 3.1](https://arxiv.org/pdf/2405.19482v1#page=11) for much more general all-order differentiability with a monotone relatively unbounded drift. Our proof works directly by bounded smooth truncations and checks the terminal chaos representatives additionally. The Banek submission history shows only v1 and a targeted search did not locate an earlier reading of this exact counterexample or a posted correction; this is not an exhaustive priority claim or an author-approved erratum. The narrowed result is a concrete counterexample to the stated necessity in the pinned version. None of the sufficiency direction, its possible repairs, a general iff for endpoint covariance, or the algebra's independent formal normalization is claimed here.

The accompanying short BigInt replay independently verifies the rational control-certificate inequalities and disjoint/tube widths for $2\le n\le10{,}000$; it is only a finite diagnostic for the algebraic bounds and uses no simulation. The analytic proof above handles all $n$, support, and all $k$.
