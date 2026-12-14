# Unique global minima of small-field Erdős rank sums

Let $a_k(q)$ denote the sum of $q^{-\deg F}/\deg F$ over monic polynomials $F\in\mathbb F_q[X]$ with exactly $k\ge1$ irreducible factors counted with multiplicity. For $q=2,3,4$ the unique global minimal ranks are, respectively, **4, 6, 9**.

**中文摘要。** 在二元域、三元域和四元域中，按不可约因子个数划分的 Erdős 加权和，各自唯一的全局最小层分别是第 4、6、9 层。解析尾界排除第 65 层及以后；前 64 层用独立的整数区间程序核验。本结论不确定严格递增从第几层开始。

[Gómez-Colunga, Kavaler, McNew and Zhu, arXiv:2007.02301, §6.3 and Appendix A](https://arxiv.org/pdf/2007.02301#page=19) predicted these minima from computations. Their table and the present check agree. Neither the published table nor its error formulas are inputs to our proof. See the [companion asymptotics](SMALL-FIELD-RANK-ASYMPTOTICS.md) for eventual, rather than immediate, monotonicity.

## Analytic exclusion of all ranks k≥65

For every prime power $q\ge2$,
$$
|a_k(q)-1|<10^5(2/3)^k.
$$
Write $E(z,t)=(1-e^{-t})^{-z}H(z,t)$ using the [Euler correction of the companion note](SMALL-FIELD-RANK-ASYMPTOTICS.md#1-euler-product-and-its-regularization). Put $J(z,t)=t^zE(z,t)$, so $J(z,0)=H(z,0)$. For $|z|\le3/2$, the logarithm of $H$ and its first $t$ derivative obey, uniformly for $t\ge0$,
$$
|\log H|\le3+(9/2)\log 2,\qquad |\partial_t\log H|\le12.
$$
Indeed, the sum of the deficits $D_d=1-d\pi_q(d)/q^d$ is at most $\sum_{e\ge1}q^{-e}/(1-q^{-e})\le q/(q-1)^2\le2$. Thus the linear correction and its first derivative each have modulus at most $3$. For the remaining series take $y=|z|q^{-\deg P}e^{-t\deg P}\le3/4$. The sums over powers $j\ge2$ are bounded by $y^2/[2(1-y)]$ and $y^2/(1-y)$, respectively, with an additional factor $\deg P$ for the derivative. The bounds $\sum_P q^{-2\deg P}\le\log2$ and $\sum_P\deg P\,q^{-2\deg P}\le1$ give the stated constants.

In particular $|H|<500$. On $0\le t\le1$, use $1\le t/(1-e^{-t})\le e^t$ and $0\le\partial_t\log(t/(1-e^{-t}))\le1$ to get $|J|<2500$ and $|J_t|<33750$. On $t\ge1$, the original Euler product gives
$$
|\log E|\le
 \frac{3/2}{1-(3/4)e^{-1}}[-\log(1-e^{-t})]\le4e^{-t},
$$
so $|E-1|\le4e^{4/e}e^{-t}<20e^{-t}$. The first inequality uses $\pi_q(d)\le q^d/d$, just as in the two correction bounds.

Subtract the single pole and use $H(1,0)=1$. On $|z|<\min(q,2)$ the analytic function
$$
\begin{aligned}
F_q(z)-\frac1{1-z}
={}&\frac{H(z,0)-1}{1-z}
+\int_0^1 t^{-z}[J(z,t)-J(z,0)]\,dt -1\\
&+\int_1^\infty(E(z,t)-1)\,dt
\end{aligned}
$$
has modulus below $2\cdot501+2\cdot33750+1+20<10^5$ on $|z|=3/2$. Apply Cauchy's coefficient bound. For $k\ge65$ it gives $|a_k(q)-1|<10^{-6}$.

## Independent finite comparison

The [integer enclosure derivation](RANK-MINIMA-ENCLOSURE.md) and [standalone checker](verify-rank-minima-audit.js) enclose all 192 values for $q=2,3,4$, $1\le k\le64$. Run the checker with Node.js. The finite minima and the respective runners-up occur at $(4,5)$, $(6,7)$ and $(9,8)$. All winning upper endpoints are less than $0.999999$, so none of $k\ge65$ can tie or beat a winner. For orientation, the minimum values are about $0.956237343$, $0.994968797$ and $0.999781890$; comparisons use outward integer intervals, not these rounded displays.

The analytic tail and independent certificate were produced with publicly accessible GPT-6.3 Astra, checked separately, and replayed exactly before posting. Research note; not peer reviewed.

Keywords: finite-field Erdős rank minima, Banks–Martin sequence, global minimum, small finite fields, arXiv:2007.02301, exact integer interval certificate, 有限域秩和, 全局最小层.
