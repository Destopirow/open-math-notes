# Exact log-chain tails under binary separation

Primary question: O. Karakuş and C. Eyüpoğlu, [arXiv:2612.22195v1](https://arxiv.org/html/2612.22195v1), Section 7.1's **unnumbered** “Exact asymptotics” question, [PDF p. 35](https://arxiv.org/pdf/2612.22195v1#page=35), HTML lines 778–783. This is separate from Conjecture 7.3 on dependent multivariate Student priors. They ask for an asymptotic equivalent, with logarithm degree one less than the longest chain of admissible minimizing coordinate sets. This note proves that statement for finite index under the stated strengthened assumption (P) plus two-sided pure-power equivalents. The proof uses their arrangement and ordered-sector idea (Lemma 4.1, Lemma 4.3); the exact coefficient via critical log-gaps and the realization of every minimizing flag are the extra steps.

### Statement and exact assumptions

For data $(x_r,y_r)\in\mathbb R^d\times\{0,1\}$, put $z_r=(2y_r-1)x_r$, $L(\beta)=\prod_rG_r(z_r\cdot\beta)$, with the source's Assumption (F): $G_r$ positive and nondecreasing, at most one, with $G_r(-u)=O_M((1+u)^{-M})$ as $u\to+\infty$ for every $M>0$. For actual binary links $G_r(+\infty)=1$; if one only assumes the stated abstract (F), replace 1 by the strictly positive limit $G_r(+\infty)$ wherever used. These $G_r$ are the oriented link factors, not necessarily equal to each other. There are finitely many observations.

The prior density is $\prod_{i=1}^d\pi_i(\beta_i)$, satisfying (P): $m_i(1+|u|)^{-b_i}\le \pi_i(u)\le M_i(1+|u|)^{-b_i}$ for all $u$, where $b_i=1+a_i>1$ and $0<m_i\le M_i<\infty$. In addition, $\pi_i(u)\sim c_i^\pm|u|^{-b_i}$ at $\pm\infty$, with $0<c_i^\pm<\infty$. No continuity or further expansion on bounded regions is needed. The normalizing constant is $p(y)=\int L\prod_i\pi_i\in(0,1]$. The two signs may have different constants, but this theorem retains the same exponent $b_i$ in the two tails, as in the exact question.

Let $K=\{\beta:z_r\cdot\beta\ge0\ \forall r\}$, $K_S=K\cap\mathbb R^S$, and $\gamma(S)=\sum_{i\in S}b_i-\dim K_S$, dimensions of linear spans. A coordinate set $S$ is admissible for $\ell$ if $\ell\cdot v>0$ for some $v\in K_S$. If any exists, let $\kappa=\min_{S\text{ admissible}}\gamma(S)$ and $m_*$ be the maximum number of members in a strictly increasing chain of admissible minimizers. Then
$
\Pi(\ell\cdot\beta>t\mid y)\ \sim\ C\,t^{-\kappa}(\log t)^{m_*-1},\qquad 0<C<\infty.
\tag{1}
$
The logarithm is natural. There is a finite sum of explicitly specified convergent sector integrals for $C$ below. It includes $p(y)$, the one-sided constants $c_i^\pm$ for growing coordinates, and the actual bounded-coordinate prior and likelihood factors. The chain exponent is purely geometric and index-dependent; $C$ generally is not. If no admissible set exists the same proof gives superpolynomial upper-tail decay, not a finite-index equivalent. Apply the theorem to $-\ell$ for the other tail. The cases $K$ of lower dimension or with lineality, zero design rows, and arbitrary (including zero) $\ell$ are allowed. The finite-index case necessarily has $\ell\ne0$.

### 1. Disjoint cones modulo null sets

Take the finite homogeneous arrangement of the coordinate, margin and target forms $\beta_i,z_r\cdot\beta,\ell\cdot\beta$, ignoring identically zero forms. Its full-dimensional closed chambers cover $\mathbb R^d$. The chosen coordinate orthant makes each chamber pointed, even if $K$ has lineality. In each chamber take the barycentric simplicial subdivision: intersect with $\sum_i|\beta_i|=1$, a linear section on that chamber, and use interior points of all faces to subdivide the resulting compact polytope. Its maximal flags, with the section point of each nonzero face as a ray, yield full-dimensional simplicial cones with pairwise disjoint interiors. This elementary construction can also be made inductively by coning a subdivided boundary to the interior point. Any specified nested chain of nonzero faces extends to a maximal flag (insert intermediate dimensions in the face lattice). Boundary overlaps are Lebesgue null and the target event is empty on chambers with nonpositive target sign.

On each full-dimensional simplicial cone with positive target sign write $\beta=R u=\sum r_j u_j$, $u_j\ge0$, and partition again by the order of these coefficients. Relabel rays inside an order so $u_1\ge\cdots\ge u_d\ge0$. The tied orders have zero Lebesgue measure. The constant Jacobian $|\det R|$ is restored in the final sum. All coordinate absolute values are forms $\sum_j a_{ij}u_j$ with $a_{ij}\ge0$; fix their signs $\epsilon_i$ and let $h_i=\min\{j:a_{ij}>0\}$. Every row of invertible $R$ is nonzero. Likewise each nonzero margin has constant sign and absolute-value form with its own first active index. Set $b_*=$ minimum first active index among negative margins, and $b_*=d+1$ if none. Hence $r_1,\ldots,r_j$ all lie in $K$ exactly for $j<b_*$. Denote the target coefficients by $c_j=\ell\cdot r_j\ge0$, with first positive $p$.

### 2. Exact ordered-sector limit

Set $v_j=\log(1+u_j)$, $v_{d+1}=0$, and $s_j=v_j-v_{j+1}\ge0$. Then $v_j=\sum_{k\ge j}s_k$, and the Jacobian from $s$ to $u$ is $\exp(\sum_jv_j)$. For $S_j=\bigcup_{k\le j}\operatorname{supp}r_k$, let
$
A_j=\sum_{i:h_i\le j}b_i-j=\sum_{i\in S_j}b_i-j>0.
$
Positivity follows from independence of the first $j$ rays, hence $|S_j|\ge j$, and each $b_i>1$. With
$
B(s)= \prod_i\!\left[e^{b_iv_{h_i}}\pi_i\!\left(\epsilon_i\sum_j a_{ij}(e^{v_j}-1)\right)\right] L(Ru),\quad
H(s)= e^{-v_p}\ell\cdot Ru,
$
the unnormalized ordered-sector contribution without $|\det R|$ equals
$
I(t)=\int_{\mathbb R_{\ge0}^d}e^{-\sum_jA_js_j} B(s)\,\mathbf1_{\{e^{v_p}H(s)>t\}}\,ds.
\tag{2}
$
The bracketed factors are uniformly bounded above and below by positive constants: $a_{ih_i}u_{h_i}\le |\beta_i|\le (\sum_j a_{ij})u_{h_i}$, so $1+|\beta_i|$ is uniformly comparable to $e^{v_{h_i}}$. Also $0\le H(s)\le C_\ell:=\sum_jc_j$ and $H(s)\ge c_p(1-e^{-v_p})$. A first bad margin is bounded above by G evaluated at $-c(e^{v_{b_*}}-1)$ for some $c>0$; therefore for arbitrary $M>0$,
$
B(s)\le C_M e^{-M\sum_{j\ge b_*}s_j},
\tag{3}
$
when $b_*\le d$, with the last sum interpreted as 0 otherwise.

If $p\ge b_*$, on the tail event $e^{v_{b_*}}\ge e^{v_p}>t/C_\ell$; (2), (3), and $A_j>0$ give $I(t)=O_M(t^{-M})$ for each $M$. Otherwise define
$
\alpha=\min_{p\le j<b_*}A_j,\qquad J=\{p\le j<b_*:A_j=\alpha\},\qquad m=|J|\ge1.
$
For noncritical $w=(s_j:j\notin J)$ write $z=\sum_{j\ge p,j\notin J}w_j$. In the critical gaps set $U=\sum_{j\in J}s_j$, $s_j=U\,\theta_j$, where $\theta_j\ge0,\sum\theta_j=1$. Use the first $m-1$ barycentric coordinate variables on the standard simplex. The measure on critical gaps is $U^{m-1}dU\,d\theta$ (simplex coordinate volume $1/(m-1)!$; for $m=1$ a point of mass one). Now put $x=U+z-\log t$. Multiplying (2) by $t^\alpha/(\log t)^{m-1}$ gives the integral in $w,\theta,x$ of
$
\mathbf1_{\{U\ge0\}}
\left(\frac{U}{\log t}\right)^{m-1}
 e^{-\alpha x}
 e^{-\sum_{j\notin J}(A_j-\alpha\mathbf1_{j\ge p})w_j}
 B(s)\,\mathbf1_{\{e^x H(s)>1\}},
\quad U=\log t+x-z.
\tag{4}
$
The set $U=0$ is null in this change of variables. For $t\ge e$, on the domain with $U\ge0$ the power is at most $(1+x_+)^{m-1}$ and $x\ge-\log C_\ell$ on the tail event. All coefficients $A_j-\alpha\mathbf1_{j\ge p}$ for $j\notin J,j<b_*$ are strictly positive. For $j\ge b_*$ use (3) with $M$ large enough to make their total effective coefficients positive. Thus (4) is dominated by an integrable product-exponential envelope times $(1+x_+)^{m-1}$, uniform in $t$.

For fixed $w,x$ and an interior simplex point, every critical gap tends to $+\infty$ as $t\to\infty$. The limits $H_\infty(w)$ and $B_\infty(w)$ do not depend on $\theta$ or $x$. To check this explicitly, for each first active index $h$ an absolute-value form has normalized expression
$
e^{-v_h}\sum_{k\ge h}d_k(e^{v_k}-1)=\sum_{k\ge h}d_k\exp(-\sum_{j=h}^{k-1}s_j)-e^{-v_h}\sum_{k\ge h}d_k.
\tag{5}
$
If $h\le\max J$, then $v_h\to\infty$, and each term with nonzero coefficient in the sum of (5) tends to zero exactly when its gap interval contains an index in $J$, otherwise it remains determined by $w$. The sum has limit $D_h(w)\ge d_h>0$. Thus each growing prior bracket tends to $c_i^{\epsilon_i}D_{h_i}(w)^{-b_i}$. If $h>\max J$, the input and entire bracket are unchanged and already depend only on $w$; in particular no continuity of a bounded-coordinate density is needed. A margin with first index $\le\max J$ must be positive, since $\max J<b_*$, so its oriented likelihood tends to $G_r(+\infty)>0$. All other margins are fixed, including identically zero rows. The target has $p\le\max J$ so (5) gives $C_\ell\ge H_\infty(w)\ge c_p>0$. This verifies the strictly positive finite limits. A possible failure of indicator convergence can occur only on the single $x=-\log H_\infty(w)$ for each $w$, a null set by Fubini.

Dominated convergence in (4), integration in $x$ and the simplex volume therefore give
$
I(t)\sim D\,t^{-\alpha}(\log t)^{m-1},\qquad
D=\frac1{\alpha(m-1)!}\int_{w\ge0}
e^{-\sum_{j\notin J}(A_j-\alpha\mathbf1_{j\ge p})w_j}
B_\infty(w) H_\infty(w)^\alpha\,dw.
\tag{6}
$
The integral is positive and finite by the above envelope and (3); in zero remaining dimensions use the value at the empty vector. Equation (6) includes all tie cases, not merely the no-tie leading rate.

### 3. From sector ties to all global minimizing chains

For every $p\le j<b_*$, the first $j$ rays are independent, lie in $K_{S_j}$, and one has positive target. Hence $\dim K_{S_j}\ge j$ and $A_j\ge\gamma(S_j)\ge\kappa$. Equality $A_j=\kappa$ forces both $\gamma(S_j)=\kappa$ and $\dim K_{S_j}=j$. Such equal-rate indices yield strictly nested distinct $S_j$ because their dimensions differ. Thus a sector with $\alpha=\kappa$ has $m\le m_*$. If no admissible $S$ exists there are no sectors with $p<b_*$; the superpolynomial statement follows directly from (3).

Conversely fix any minimizing chain $S_1\subsetneq\cdots\subsetneq S_m$. Each $\operatorname{supp}K_{S_i}=S_i$; otherwise removing the inactive coordinates leaves the same cone and lowers the cost by strictly positive $b_i$'s. Let $d_i=\dim K_{S_i}$. Construct $u_i\in K_{S_i}$ with positive target, all coordinates in $S_i$ nonzero, and every design margin positive unless it vanishes identically on $K_{S_i}$. For the first set, take a generic point in its relatively open positive-target sector: coordinate hyperplanes of active coordinates and hyperplanes of nontrivial margins cannot cover this relative open set. More explicitly, the intersection of the relative interior and positive-target halfspace is nonempty, since a small positive combination of an interior point and any positive-target point lies there. At each later $i$, choose a generic point $w_i$ of that same type in $K_{S_i}$; taking $u_i=u_{i-1}+\delta_i w_i$ with sufficiently small $\delta_i>0$ preserves all earlier nonzero coordinate signs, realizes each newly active coordinate and margin, and preserves positive target. Nested earlier points have zeros wherever the last point does, and compatible signs wherever they do not. The strict inequality $d_i<d_{i+1}$ follows also from equal costs and strict positive weight increments.

Choose a full-dimensional closed chamber $C$ containing $u_m$, taking any sufficiently small generic perturbation to choose signs for forms zero there. Then all $u_i\in C$. For each $i$, every arrangement form zero at $u_i$ vanishes identically on $\operatorname{span}K_{S_i}$ by construction, and every other form has its required strict sign there at $u_i$; $u_i$ is relatively interior in $K_{S_i}$ because all its non-identically-zero defining margins are strict. Therefore $F_i=C\cap K_{S_i}$ has dimension $d_i$. These are nested faces of $C$: one sets the coordinate forms outside $S_i$ to zero, and also every margin with negative sign on $C$ to zero, each a supporting face on this fixed chamber. The $F_i$'s are nonzero (they contain $u_i$) and have positive target somewhere. In the barycentric subdivision choose a maximal flag containing all $F_i$, and order its rays by increasing dimension of their faces. The first $d_i$ rays lie in $F_i$, hence in $K$. Their support union is exactly $S_i$: the last of these rays is in the relative interior of $F_i$, with every active coordinate nonzero, since each signed coordinate is nonnegative on $C$ and $F_i$ has full span in $K_{S_i}$. The same observation gives strictly positive target for that ray. So $p\le d_i<b_*$ and $A_{d_i}=\gamma(S_i)=\kappa$. Choosing a longest chain proves that a sector with $\alpha=\kappa,m=m_*$ exists. This face argument uses all chains at once in their own compatible chambers, not an unsupported comparison across unrelated orthants.

Finally, sum the finitely many disjoint ordered-sector asymptotics. Every sector with larger $\alpha$, or with $\alpha=\kappa$ and smaller $m$, is negligible relative to (1). The desired constant is the sum of $|\det R|D/p(y)$ over those with $\alpha=\kappa,m=m_*$, each strictly positive. Auxiliary subdivision and ray choices affect the summands but not the total.

### 4. Proposition 5.4: an independent soft-to-hard evaluation

For the [source's three logistic rows](https://arxiv.org/html/2612.22195v1#S5.SS3), $(-1,1,1),(1,-1,1),(1,1,-2)$, let $\varphi(u)=1/[\pi(1+u^2)]$, $\sigma(u)=(1+e^{-u})^{-1}$, $b=\beta_1>0,\ w=\beta_2-b,\ z=\beta_3$. Write $m_1=z+w,\ m_2=z-w,\ m_3=2b+w-2z$. Put
$
P_b=\int_{\mathbb R^2}\varphi(b+w)\varphi(z)\prod_i\sigma(m_i)\,dw\,dz,\quad
Q_b=\int_{\mathbb R^2}\varphi(b+w)\varphi(z)\prod_i\mathbf1_{\{m_i\ge0\}}\,dw\,dz .
$
The unnormalized posterior marginal at $b$ is $\varphi(b)P_b$. We compare $P_b$ with $Q_b$, not the two posterior normalizing constants.

On $b+w<b/6$, $2m_1+m_3=3(b+w)-b<-b/2$, so at least one margin is below $-b/6$. The hard term is zero, and the soft term integrated with the prior weights is at most $e^{-b/6}$. Elsewhere $\varphi(b+w)\le 36/(\pi b^2)$. For factors in $[0,1]$, the absolute difference of the two products is bounded by the sum of their individual differences, hence by $\sum_i e^{-|m_i|}$. For each fixed $z$, every $m_i$ has slope $1$ or $-1$ in $w$; the integral of each exponential in $w$ is 2. Thus $|P_b-Q_b|=O(b^{-2})$, uniformly as $b\to\infty$.

The hard region has $0\le z\le2b,\ \max(-z,\,2z-2b)\le w\le z$. At fixed $z$ the exact width is $2z$ for $0\le z\le2b/3$ and $2b-z$ thereafter. Also $b+w\ge b/3$ on this region, by $2m_1+m_3\ge0$. Fix $0<\varepsilon<2/3$. For $z\ge\varepsilon b$ the prior bound on $b+w$ and width at most $2z$ give an $O_\varepsilon(b^{-2})$ contribution. For $z\le\varepsilon b$, $b+w$ lies in $[(1-\varepsilon)b,(1+\varepsilon)b]$. The remaining slice integral is exactly
$
\int_0^{\varepsilon b}2z\varphi(z)\,dz
=\pi^{-1}\log(1+\varepsilon^2b^2)\sim (2/\pi)\log b .
$
Squeezing the $b+w$ prior between its endpoint values and then letting $\varepsilon\downarrow0$ proves $b^2 Q_b/\log b\to2/\pi^2$. Multiplying by $\varphi(b)$ and integrating $b>t$ gives
$
\Pi(\beta_1>t\mid y)\sim\frac{2}{3\pi^3p(y)}t^{-3}\log t.
$
In v1, Proposition 5.4 proved only the two different logarithmic bounds; the precise coefficient was already predicted in the discussion after the proposition (HTML line 628), with numerical evidence in §6.2. The calculation here proves that prediction.

### 5. Attribution and limitations

- The original open question and existing power/log-bounds, examples, simplicial ordered-sector upper bound, and example coefficient prediction are Karakuş–Eyüpoğlu v1. Their Theorem 3.1 already proves the power $\kappa$, not the chain logarithm or the equivalent.
- Terrin–Taqqu, “Power counting theorem in Euclidean space,” 1991, pp. 425–440, [DOI 10.1007/978-1-4612-0459-6_24](https://doi.org/10.1007/978-1-4612-0459-6_24), and Panzer, [arXiv:1908.09820v3](https://arxiv.org/abs/1908.09820v3), published A.I.H.P. D [DOI 10.4171/AIHPD/126](https://doi.org/10.4171/AIHPD/126), provide prior power-counting, ordering and flag-sector methods (Panzer v3 §2.2, notably Proposition 2.9). Berkesch–Forsgård–Passare, [arXiv:1103.6273](https://arxiv.org/abs/1103.6273), M.M.J. 63 (2014), prove Euler–Mellin meromorphic continuation for polynomial data (arXiv Theorem 2.4); v1 already mentions this route. No priority is asserted for simplicial sectors, logarithmic gaps, power counting, or general coalescing-pole theory. The new assertion under audit is the exact posterior equivalent with precisely the optimal support-chain exponent and constructive positive leading coefficient for the stated priors and links. Exact-title / conjecture and topic searches returned only v1 or directly related prior power counting, not a matched solution; this is not an exhaustive priority claim.
- This theorem is not for slowly varying factors in priors, different signed tail powers, one-sided or singular local priors, polynomial link tails, or priors dependent across coordinates. The source's examples already warn about two of these failures; no result here about analytical approximation error rates or statistical Monte Carlo accuracy.
