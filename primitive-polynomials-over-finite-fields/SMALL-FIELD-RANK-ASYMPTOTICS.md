# Small-field Erdős rank sums: eventual increase and a cubic correction at q=2

Define
$$
a_k(q)=\sum_{\substack{F\in\mathbb F_q[X]\ {\rm monic}\\\Omega(F)=k}}
       \frac{q^{-\deg F}}{\deg F},\qquad k\ge1,
$$
where $\Omega$ counts irreducible factors with multiplicity.

**Theorem.** For $q=2,3,4$, $a_k(q)$ eventually strictly increases to $1$ from below. At $q=3,4$, the leading deficit is a positive constant times $2^{-k}$ with an exponentially smaller error. At $q=2$, for an explicit $C>0$ the expansion is
$$
a_k(2)=1-C\binom{k+3}{3}2^{-k}
        +O(k^2\log(k+2)\,2^{-k}).
$$

**中文摘要。** 对两个、三个、四个元素的有限域，按不可约因子个数分层计算的 Erdős 加权和，最终都从下方严格递增到 1。三元域和四元域的首个差值是正常数乘 $2^{-k}$；二元域却多了一个三次因子，故不是原文数值讨论所猜测的 $O(2^{-k})$。本稿不判断从哪一层开始单调，也不判断全局最小层。

### Background

[Gómez-Colunga, Kavaler, McNew and Zhu, arXiv:2007.02301, §6.3](https://arxiv.org/pdf/2007.02301#page=19) observed the increasing tail numerically for $q=2,3,4$ and suggested that the deficit was $O(2^{-k})$. Our theorem proves the eventual behavior analytically, and the cubic factor disproves that literal estimate for $q=2$. This is separate from the numbered Conjecture 6.2 for $q\ge5$ (formalized in [PR #128600](https://github.com/lefttosolve2/open-math-agents/pull/128600)), and from the [all-primitive-set inequality](README.md) at the first layer.

## 1. Euler product and its regularization

Let $\pi_q(d)$ count monic irreducibles of degree $d$ and let $P$ run over the monic irreducibles. For $t>0$ put
$$
E(z,t)=\prod_P(1-zq^{-\deg P}e^{-t\deg P})^{-1}
       =(1-e^{-t})^{-z}H(z,t).
$$
For $|z|<q$, the logarithm of $H$ is
$$
z\sum_{d\ge1}\left(\frac{\pi_q(d)}{q^d}-\frac1d\right)e^{-td}
 +\sum_P\sum_{j\ge2}\frac{(zq^{-\deg P}e^{-t\deg P})^j}{j}.
$$
The identity $\sum_{d\mid n}d\pi_q(d)=q^n$ gives
$\pi_q(d)=q^d/d+O_q(q^{d/2})$ by Möbius inversion. Therefore both correction series, with up to two $t$ derivatives, converge uniformly for $0\le t\le1$ and on compact $z$-disks of radius below $q$. For the double sum this follows from a geometric majorant with factors at most $O(q^{-2\deg P})$ times polynomial degree factors; powers of $j$ from differentiation are harmless on such a disk. We also have $E(1,t)=(1-e^{-t})^{-1}$ by counting all monic polynomials by degree, so $H(1,0)=1$.

Write $G(z,t)=t^zE(z,t)$. This has the stated $t$ regularity at zero: the factor $(t/(1-e^{-t}))^z$ is smooth there. Initially for $|z|<1$, integrating $e^{-t\deg F}$ termwise under absolute domination gives
$$
F_q(z):=\sum_{k\ge1}a_k(q)z^k=\int_0^\infty(E(z,t)-1)\,dt.
$$
Subtracting two Taylor terms yields the exact regularization
$$
\begin{aligned}
F_q(z)={}&\frac{G(z,0)}{1-z}+\frac{G_t(z,0)}{2-z}-1\\
&+\int_0^1t^{-z}\bigl[G(z,t)-G(z,0)-tG_t(z,0)\bigr]\,dt
 +\int_1^\infty(E(z,t)-1)\,dt .
\end{aligned}
$$
Off singularities of $G$, the small-$t$ bracket is locally uniformly $O(t^2)$ and the large-$t$ tail decays exponentially. Thus the representation continues meromorphically to $\Re z<3$ in the relevant Euler-product regions. In particular at $z=1$ the principal part is $1/(1-z)$.

## 2. Three- and four-element fields

For $q=3,4$, the regularization has only its indicated poles in $|z|<q$, $\Re z<3$. At $t=0$ we have $G(z,0)=H(z,0)$ and
$$
G_t(z,0)=B(z):=H_t(z,0)+\tfrac{z}{2}H(z,0).
$$
Let
$$
C_q=\sum_{d\ge1}\left(\frac{d\pi_q(d)}{q^d-2}-1\right).
$$
Differentiating the correction series at $z=2$ and combining the single and double sums gives $H_t(2,0)/H(2,0)=-2C_q$, so $B(2)=H(2,0)(1-2C_q)$. In detail, the single-sum term is $2\sum_d(1-d\pi_q(d)q^{-d})$ and the double-sum term is $-\sum_d 4d\pi_q(d)q^{-2d}/(1-2q^{-d})$.

The $d=1$ term of $C_q$ is $2/(q-2)$. The contribution from any later $d$ is at least $-(1-d\pi_q(d)q^{-d})$. By the irreducible identity, the sum of these possible deficits is at most
$$
\sum_{d\ge2}\sum_{\substack{e\mid d\\e<d}}q^{e-d}
=\sum_{e\ge1}\frac{q^{-e}}{1-q^{-e}}\le\frac{q}{(q-1)^2}.
$$
This gives $C_3\ge5/4$ and $C_4\ge5/9$. In both cases $B(2)<0$ since $H(2,0)>0$.

Remove the two principal parts $1/(1-z)$ and $B(2)/(2-z)$. Cauchy's estimate on $|z|=R$ for any $2<R<3$ now gives
$$
a_k(q)=1+B(2)2^{-k-1}+O_{q,R}(R^{-k}).
$$
Since $B(2)<0$, both the eventual sign of the deficit and the positive consecutive difference follow.

## 3. Two-element field: the collision at z=2

Omit the two degree-one irreducibles from the Euler product and denote the result by $E_0(z,t)$. Put $J(z,t)=t^zE_0(z,t)$. Its Euler correction is obtained from the logarithm of $H$ above by subtracting $ze^{-t}$ from the single sum and starting the double sum only at $\deg P\ge2$. As the double sum now has minimum degree two, $J$ and its first two $t$ derivatives on $0\le t\le1$ extend locally uniformly to $|z|<4$. Let $C=J(2,0)>0$, given by this convergent Euler correction. The full regularization uses
$$
G(z,t)=J(z,t)(1-ze^{-t}/2)^{-2}.
$$
Since the additional denominator can vanish only at $z=2e^t$, the earlier meromorphic continuation is valid on $|z|<3$ slit along $[2,\infty)$, with the pole at $z=1$ already identified.

Write $\delta=1-z/2$. In each fixed dented sector $|\arg\delta|\le\pi-\eta$, $\eta>0$, the denominator $|1-ze^{-t}/2|$ is bounded below by a positive constant (depending on $\eta$) times $|\delta|+t$ for $0\le t\le1$. This follows by writing it as $e^{-t}|e^t-1+\delta|$. Consequently $G(z,0)=O(|\delta|^{-2})$ and
$$
\frac{G_t(z,0)}{2-z}
 =\frac{J_t(z,0)\delta^{-2}-zJ(z,0)\delta^{-3}}{2\delta}
 =-C\delta^{-4}+O(|\delta|^{-3}).
$$
To bound the regularized small-$t$ integral, split at $t=|\delta|$. Below that point the bracket is $O(t^2|\delta|^{-4})$ by the second derivative bound; its integral is $O(|\delta|^{-3})$. Above it, the three bracket terms separately have sizes $O(t^{-2})$, $O(|\delta|^{-2})$, and $O(t|\delta|^{-3})$. Their integrals are $O(|\delta|^{-3})$, $O(|\delta|^{-3})$, and $O(|\delta|^{-3}\log(1/|\delta|))$ respectively. The factors from $\Re z-2=O(|\delta|)$ are uniformly bounded on the upper piece and in the integrated lower estimate. All remaining terms are analytic or of smaller order near $2$. Therefore, in a $\Delta$-domain of radius greater than $2$,
$$
F_2(z)-\frac1{1-z}
=-C(1-z/2)^{-4}+O\bigl(|\delta|^{-3}\log(1/|\delta|)\bigr).
$$
[Flajolet–Odlyzko, *Singularity analysis of generating functions*, Theorem 2](https://algo.inria.fr/flajolet/Publications/FlOd90b.pdf), applied after scaling $z=2u$, gives the coefficient estimate in the theorem. The consecutive difference of the leading deficit has positive order $k^3 2^{-k}$ in $a_{k+1}-a_k$, dominating the difference of the errors. This proves eventual strict increase.

Research note produced with publicly accessible GPT-6.3 Astra and independently proof-checked. Not peer reviewed. No external computational result is a premise of this asymptotic proof.

Keywords: finite-field Erdős rank sums, Banks–Martin conjecture, small finite fields, Euler–Mellin expansion, cubic correction, eventual monotonicity, arXiv:2007.02301, 有限域秩层, 渐近单调.
