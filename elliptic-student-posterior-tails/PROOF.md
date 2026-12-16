# Exact posterior tails for an elliptic Student prior under binary separation

**Abstract.** We prove Conjecture 7.3 of Karakuş and Eyüpoğlu for a genuinely multivariate Student prior. For a specified upper-tail direction that is positive somewhere on the separation cone, the tail is asymptotic to an explicit positive constant times $t^{-(\nu+d-s)}$, where $s$ is the dimension of the cone's span. The conditional law of the scaled tangential displacement and unscaled orthogonal displacement converges in total variation to an explicit product. If that upper-tail direction is nowhere positive on the cone, its tail decays faster than every power. The lower direction is tested separately.

## Model and statement

The primary question is §7.1, Conjecture 7.3, [Karakuş–Eyüpoğlu, arXiv:2612.22195v1](https://arxiv.org/html/2612.22195v1#S7.SS1) ([PDF, printed p. 34](https://arxiv.org/pdf/2612.22195v1#page=34)). In the binary model, fix finitely many signed design vectors $z_i=(2y_i-1)x_i$ in $\mathbb R^d$, and put $L(\beta)=\prod_iG_i(z_i^\top\beta)$. Under Assumption (F), each $G_i:\mathbb R\to(0,1]$ is nondecreasing, and for every $M>0$ there is a finite $C_M$ such that $G_i(-u)\le C_M(1+u)^{-M}$ for all $u\ge0$ uniformly in $i$. For the binary CDF links $G_i(+\infty)=1$. More generally, the same proof works for the formal factor assumption with $g_i^+=\lim_{u\to+\infty}G_i(u)>0$ not necessarily one.

Let $f$ be the $d$-dimensional Student density
$
f(\beta)=\frac{\Gamma((\nu+d)/2)}
 {\Gamma(\nu/2)(\nu\pi)^{d/2}|\Sigma|^{1/2}}
 \left(1+\frac{(\beta-\mu)^\top\Sigma^{-1}(\beta-\mu)}{\nu}\right)^{-(\nu+d)/2},
 \qquad \nu>0,\quad\Sigma>0.
$
Here $\Sigma$ is a scale matrix, not necessarily a covariance matrix, and it need not be diagonal. Even diagonal $\Sigma$ in this multivariate model does not make the coordinates independent. The evidence $p(y)=\int f L$ satisfies $0<p(y)\le1$.

Let $K=\{v:z_i^\top v\ge0\ \forall i\}$, $W=\operatorname{span}K$, $s=\dim W$, and $N=W^\perp$. Use Euclidean Lebesgue measures in orthonormal coordinates on $W,N$, assigning unit mass to the singleton of any zero-dimensional space. Set
$
\alpha=\nu+d-s,\qquad
I_0=\{i:z_i^\top|_W=0\},\qquad
\Psi(w)=\prod_{i\in I_0}G_i(z_i^\top w),\qquad
g_+=\prod_{i\notin I_0}g_i^+.
$
Define for $x\in W\setminus\{0\}$
$
q_\Sigma(x)=
\frac{\Gamma((\nu+d)/2)\,\nu^{\nu/2}}
 {\Gamma(\nu/2)\,\pi^{d/2}|\Sigma|^{1/2}}\,
 (x^\top\Sigma^{-1}x)^{-(\nu+d)/2}.
$
The quadratic form uses the restriction of the *ambient inverse scale* to $W$, not the inverse of the marginal scale on $W$.

**Theorem.** Fix a direction $\ell\in\mathbb R^d$.
* If $\ell^\top v>0$ for some $v\in K$, write $H_\ell=\{x\in K:\ell^\top x>1\}$. Define
$
A_\ell=\int_{H_\ell}q_\Sigma(x)\,d_Wx,\qquad B=\int_N\Psi(w)\,d_Nw .
$
Both are positive and finite. Then
$
\Pi(\ell^\top\beta>t\mid y)\sim\frac{g_+A_\ell B}{p(y)}\,t^{-\alpha}.
$
Also $(P_W\beta/t,P_N\beta)$, conditioned on $\ell^\top\beta>t$, converges in total variation to the product with densities
$
\frac{\mathbf1_{H_\ell}(x)q_\Sigma(x)}{A_\ell}
\quad\text{and}\quad \frac{\Psi(w)}{B}
$
with respect to $d_Wx$ and $d_Nw$, respectively.
* If $\ell^\top v\le0$ for every $v\in K$, then $\Pi(\ell^\top\beta>t\mid y)=O_M(t^{-M})$ for every $M>0$. For $\ell=0$ the event is empty when $t>0$.

Apply the same theorem with $-\ell$ for the lower tail. In the first upper-tail case its logarithmic index is $\alpha$ and the corresponding positive-part moment of order $\alpha$ diverges; in the second case the index is infinite, and every positive-order moment of that positive part is finite. These are separate tests of the two directions. Consequently the absolute moment cutoff is $\alpha$ and the critical absolute moment diverges if $\ell|_W\ne0$; if $\ell|_W=0$, all absolute moments of positive order are finite.

## Proof

**Uniform transverse bound.** Choose $v_0\in\operatorname{relint}K$. Every inequality outside $I_0$ is strict there: a linear functional nonnegative on $K$ and zero at $v_0$ is zero on $W$, by perturbing $v_0$ in both directions in $W$. If a nonzero $w\in N$ had $z_i^\top w\ge0$ for all $i\in I_0$, then $v_0+\varepsilon w$ would satisfy every inequality for small positive $\varepsilon$, contradicting $K\subseteq W$. On the unit sphere in $N$ the continuous function $\max_{i\in I_0}(-z_i^\top w)$ therefore has a positive minimum $c$ whenever $\dim N>0$. Since the other factors are at most one, for every $M$
$
0<L(v+w)\le\Psi(w)\le C'_M(1+\|w\|)^{-M},\qquad v\in W,\quad w\in N.
\tag{1}
$
For $N=\{0\}$, use instead the positive value $\Psi(0)$ and the point-mass convention. Thus $B>0$ and is finite in all cases.

**Admissible direction.** In the upper-tail event, first discard $\|P_N\beta\|>t/(2\|\ell\|)$. By (1) the discarded contribution to unnormalized mass is $O_M(t^{-M})$ for every $M$, since $f$ integrates to one. Write $\beta=t x+w$ with $x\in W,w\in N$. The Jacobian is $t^s$. On the restricted event $\ell^\top x>1/2$, so $\|x\|\ge1/(2\|\ell\|)$. Orthogonality gives $\|tx+w-\mu\|\ge\|tx-P_W\mu\|\ge t\|x\|/2$ uniformly there for large $t$. The positive smallest eigenvalue of $\Sigma^{-1}$ then gives the uniform upper bound $t^{\nu+d} f(tx+w)\le C\|x\|^{-(\nu+d)}$ on this event. At every fixed $x\ne0,w$ the left side tends to $q_\Sigma(x)$.

For $x\in\operatorname{relint}K$, the nonimplicit margins diverge to $+\infty$ and the implicit margins depend only on $w$; hence $L(tx+w)\to g_+\Psi(w)$. For $x\in W\setminus K$, a strictly negative margin forces the likelihood to zero. The relative boundary of $K$ is contained in a finite union of proper hyperplanes in $W$ from the nonimplicit inequalities, or is empty if $K=W$. The hyperplane $\ell^\top x=1$ is also $d_W$-null by admissibility. Thus the rescaled unnormalized density on $W\times N$ with the cutoff tends almost everywhere to $F(x,w)=g_+\mathbf1_{H_\ell}(x)q_\Sigma(x)\Psi(w)$. A common integrable majorant is
$
C\mathbf1_{\{\|x\|\ge1/(2\|\ell\|)\}}\|x\|^{-(\nu+d)}(1+\|w\|)^{-M}
$
for $M>\dim N$, since $\nu+d>s$. Admissibility plus a small perturbation toward $v_0$, followed by scaling, gives a nonempty relatively open portion of $H_\ell$, so $A_\ell>0$. Its finiteness also follows from the bound.

Dominated convergence gives $L^1(d_W\,d_N)$ convergence of the restricted density. The full rescaled unnormalized density is
$
F_t(x,w)=t^{\nu+d}f(tx+w)L(tx+w)\mathbf1_{\{\ell^\top(tx+w)>t\}}.
$
Restoring the omitted part changes the $L^1$-norm by $t^\alpha O_M(t^{-M})=o(1)$ for $M>\alpha$, using the exact Jacobian. Thus $F_t\to F$ in $L^1$. The total mass $\int F=g_+A_\ell B>0$ gives the exact equivalent after division by $p(y)$. The conditional density is $F_t/\int F_t$, with the evidence canceled. Its $L^1$ distance to $F/\int F$ is at most $2\|F_t-F\|_1/\int F_t$, proving total variation convergence to the displayed product.

**Inadmissible direction.** If $\ell\ne0$ is nonpositive on $K$, the polar formula for a finite system of linear inequalities yields $\ell=-\sum_i\lambda_i z_i$, with $\lambda_i\ge0$ and $a=\sum_i\lambda_i>0$. On $\ell^\top\beta>t$ some margin satisfies $z_i^\top\beta<-t/a$. Assumption (F) bounds the likelihood on that entire event by $O_M(t^{-M})$. Integration proves the claim, for any proper prior. The moment statements follow by the tail integral formula and positivity of the leading constant at the critical order.

## Example and scope

For signed rows $(0,1),(0,-1),(1,0)$, logistic link $\sigma$, and $\ell=(1,0)$, the rank-two design has $K=\{(x,0):x\ge0\}$. Then $\Psi(w)=\sigma(w)\sigma(-w)=\sigma'(w)$ integrates to one. For a standard bivariate Cauchy prior, $q_\Sigma(x,0)=(2\pi)^{-1}x^{-3}$, so the positive upper-tail constant after normalization is $1/(4\pi p(y))$. The positive tangential limit has density $2x^{-3}\mathbf1_{x>1}$; the unscaled normal limit is logistic. The negative $\beta_1$ tail and both $\beta_2$ tails instead have all polynomial moments. More generally both sides have first absolute moments under an elliptic Cauchy prior when $s<d$. This covers genuine lower-dimensional quasi-complete separation; a degenerate design where the weak-separation terminology applies even with $s=d$ is controlled by the actual cone dimension, not the label.

[Ghosh–Li–Mitra, Bayesian Analysis 13 (2018), §2.3, Theorem 3, p. 366](https://doi.org/10.1214/17-BA1051) proved the no-separation existence and complete-separation failure of Cauchy posterior coordinate means for logit/probit and explicitly left the quasi-complete case aside. Their [Appendix E](https://arxiv.org/pdf/1507.07170v2#page=50) already obtains the no-separation mean bound without using any special prior density, and Appendix F uses the mass of a full-dimensional separating box for divergence. These two existing first-moment conclusions are not new here. Ordinary elliptical regular variation and conditional cone limits also precede this application; see [Hult–Lindskog](https://doi.org/10.1239/aap/1033662167) and [Resnick](https://doi.org/10.1080/17442500701830423). The exact constant and total variation product specifically identify an unscaled transverse law even when the separating cone is confined to a proper subspace. Vague radial regular variation by itself does not supply this fixed-width profile. We make no analogous claim for coordinate-product priors, polynomial-tailed links, or arbitrary shared-scale mixtures.

*AI provenance: developed with AI assistance and independently checked by another AI agent. Not human peer reviewed.*
