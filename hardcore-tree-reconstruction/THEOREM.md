# The Kesten–Stigum threshold is exact, including equality, for the hard-core broadcast in branching degrees two through five

Research note, December 2026. For $d=5$ the only finite check is the [independently audited cubic contraction certificate](../tree-hardcore-threshold/README.md). For $d=2,3,4$ the required [power potential](POWER-POTENTIAL.md) is analytic. See the [independent proof audit](AUDIT.md).

Let a root have spin $I_o\in\{0,1\}$ with stationary occupancy $\pi=p/(1+p)$, and along each edge broadcast by making the child vacant if the parent is occupied, otherwise occupying it with probability $p\in(0,1)$, independently across children. The tree has $d$ children per vertex (or $d+1$ at the root only, the infinite regular tree). The associated activity is $\lambda=p/(1-p)^{d+1}$. Let $\partial_\ell$ be the vertices of depth $\ell$.

**Theorem.** For each $d\in\{2,3,4,5\}$, reconstruction from the spins on $\partial_\ell$ is possible if and only if $dp^2>1$. At $dp^2<1$ the root's posterior variance decays exponentially in $\ell$; at $dp^2=1$ it tends to zero. Equivalently the exact critical activities are
\[
 14+10\sqrt2,\quad
 \frac{3^{-1/2}}{(1-3^{-1/2})^4},\quad
 16,\quad
 \frac{5^{-1/2}}{(1-5^{-1/2})^6},
\]
respectively, with non-reconstruction at the four equalities. This concerns the stationary hard-core broadcast, not adversarial boundary conditions, free finite-volume hard-core measures, or general asymmetric channels. No claim for $d\ge6$ or of a critical rate.

For context see Suhov and Rozikov, [*A hard-core model on a Cayley tree*](https://doi.org/10.1023/b:ques.0000021149.43343.05), for nonextremality above the Kesten–Stigum bound, and Bhatnagar, Sly and Tetali, [*Reconstruction Threshold for the Hardcore Model*](https://arxiv.org/abs/1004.3531), for major prior non-reconstruction bounds in large branching degree (where the elementary Kesten–Stigum threshold need not be exact). We use the standard second-moment direction above the bound, and prove the lower directions using the tree covariance contraction. [Rozikov–Khakimov, Theorem 4](https://arxiv.org/pdf/1610.04755#page=6) treats this same translation-invariant measure at small degree and gives sufficient extremality bounds strictly below the four Kesten–Stigum activities considered here. [Borgs–Chayes–Mossel–Roch](https://arxiv.org/abs/math/0604366) establish tightness for sufficiently small asymmetry in the general binary channel; their theorem is not used in our proof. We make no absolute claim of priority.

## 1. Local contraction input

In a rooted hard-core measure put $z_v=-\log(1-p_v)$ where $p_v$ is the occupation message from the subtree of $v$ with its parent vacant. Then $\sum_{u\ {\rm child\ of}\ v}z_u=\log[\lambda_v(1-p_v)/p_v]$. Write $\lambda_*=\lambda_*(d)=d^{-1/2}/(1-d^{-1/2})^{d+1}$ and $p_*=d^{-1/2}$. The [power estimate](POWER-POTENTIAL.md) and the [cubic estimate](../tree-hardcore-threshold/THEOREM.md#3-integer-sensitive-contraction) supply a positive function $f(z)$ (a power $z^\alpha$, $0<\alpha<1$, for $d\le4$; the cubic for $d=5$), with $f(0)=0$, $f(z)\asymp z^\nu$ on the field-cap range, and $\nu=\alpha$ or $1$, respectively. Put $w_v=p_v^2/f(z_v)$. Its local contraction is
\[
 Q_v=w_v\sum_{u\ {\rm child\ of}\ v} f(z_u)\le 1,\qquad w_v\le C p_v,
 \tag{1}
\]
if there are at most $d$ children and all fields are at most $\lambda_*$. The ratio is uniformly below one when the cap is $\lambda<\lambda_*$. At $\lambda=\lambda_*$ we need the slightly stronger property
\[
 1-Q_v\ \ge\ c(p_v-p_*)^2. \tag{2}
\]
For the power proof, $Q_v\le R(p_v)$ where $R$ has a unique global maximum one at $p_*$ and $R''(p_*)<0$: the logarithmic derivative has the sign of the difference of the strictly decreasing function $M(p)$ and the fixed power, and $M'(p_*)<0$ by the explicit reciprocal derivative of the power-potential lemma. The endpoints of $R$ tend to zero. For the cubic, in the central interval with at least two optimizing positive coordinates, the proof reduces to $m=4,5,6$. The $m=4,6$ gaps have uniform positive lower bounds there, while $G_5(p_*)=G'_5(p_*)=0$ and $G''_5>3$. Every other case of the cubic proof has uniform relative slack. These facts prove (2). Zeros may be used for deleted children in (1)–(2).

## 2. Occupied-leaf observations and squared covariance flow

On the finite $d$-ary tree of positive height $\ell$, the broadcast law is the hard-core law with field $\lambda$ at interior nonroot vertices, field $p/(1-p)$ at the leaves, and $\lambda(1-p)$ at the root (take $\lambda$ instead at a root with $d+1$ children). This follows by checking that downward messages are $p$ and root odds are $p$. Throughout use the notation $R_h(t)$ for the stationary-prior, $d$-ary rooted tree of height $h$, when the top root also has $d$ children.

Independently at each occupied leaf, reveal that leaf at a rate-one exponential clock; vacant leaves never reveal. Given the observations $\mathcal F_\ell(t)$, remove revealed leaves and all neighbors forced vacant. The remaining measure has fields multiplied by $e^{-t}$ at unrevealed leaves and unchanged elsewhere. This follows since each unrevealed occupied leaf contributes its probability $e^{-t}$ of no reveal. The revealed set alone is sufficient; exact reveal times alter neither posterior nor messages.

Put $R_\ell(t)=\operatorname{Var}(\mathbb E[I_o\mid\mathcal F_\ell(t)])$ and write $\rho_v$ for the current occupancy marginal. Infinitesimal conditional mean decomposition gives
\[
 R_\ell'(t)=\mathbb E\sum_{v\ {\rm unrevealed\ leaf}:\rho_v>0}
 \frac{\operatorname{Cov}(I_o,I_v\mid\mathcal F_\ell(t))^2}{\rho_v}. \tag{3}
\]
Indeed the probability of a reveal at $v$ in time $dt$ is $\rho_v dt+O(dt^2)$, and the change in posterior mean is $\operatorname{Cov}(I_o,I_v\mid\mathcal F_\ell(t))/\rho_v+O(dt)$. With no reveal it is $O(dt)$, and multiple reveals have probability $O(dt^2)$. The finite graph expansion is justified at each finite $t$. Thus $R_\ell$ is nondecreasing, $R_\ell(0)=0$, and $R_\ell(\infty)$ is the root-posterior variance given all leaf spins.

In the remaining component of the root, set $q_{o,o}=1$, and at a descendant $v$ put
\[
 q_{o,v}=\frac{w_o}{w_v}\left(\prod_{z\in[o,v]\setminus\{o\}}p_z\right)^2
 =w_o f(z_v)\prod_{z\in[o,v]\setminus\{o,v\}}p_z^2.
 \tag{4}
\]
Put $q_{o,v}=0$ elsewhere. Summing over the children of any root-component vertex $v$ gives $\sum_{u\ {\rm child}}q_{o,u}=q_{o,v}Q_v$. Let $\Phi_j=\sum_{|v|=j}q_{o,v}$. In particular $\Phi_1\le1$ for $d$ children at the root, or $\Phi_1\le C$ for $d+1$ since $d$ is fixed and $w,f$ bounded. For each occupied-spin marginal along a remaining root path, $\rho_v=p_v(1-\rho_{\mathrm{par}(v)})\ge (1-r)p_v$ with $r=\lambda/(1+\lambda)<1$. Conditioning successively along that path gives
\[
 |\operatorname{Cov}(I_o,I_v\mid\mathcal F_\ell(t))|
 =\operatorname{Var}(I_o\mid\mathcal F_\ell(t))\prod_{z\in[o,v]\setminus\{o\}}p_z.
\]
Consequently the summand in (3) is at most $C q_{o,v}$, since $w_v/\rho_v\le C$ and $\operatorname{Var}(I_o\mid\mathcal F_\ell(t))^2/w_o$ is bounded. For $\ell\ge2$ the root has fixed positive activity and at most $d+1$ bounded child messages, so $w_o$ is bounded away from zero, even after the leaf reveals.

At level $\ell-1$, each remaining child leaf has $p_u=O(e^{-t})$. Thus $Q_v\le C e^{-\nu t}$ there by (1) and $f(z)\asymp z^\nu$. This applies to present vertices of the root component; removed vertices carry no flow. It proves
\[
 R_\ell'(t)\le C e^{-\nu t}\mathbb E\Phi_{\ell-1}. \tag{5}
\]
Below criticality (1) immediately gives $\mathbb E\Phi_{\ell-1}\le C\kappa^{\ell-2}$ for a $\kappa<1$, and we integrate (5). It also follows already that the tail $R_\ell(\infty)-R_\ell(T)\le C' e^{-\nu T}$ uniformly at and below the threshold.

## 3. Averaged flow loss at the threshold

Here $p=p_*$. Fix a vertex at depth $1\le j\le\ell-2$, let $h=\ell-j\ge2$, and fix all observations outside its descendant subtree. Call the variable $Y$ the observations inside it.

First, under the unconditional stationary law on this subtree the posterior occupancy of $v$ based on $Y$ is $\phi(p_v)$, where
\[
 \phi(z)=(1-p)z/(1-pz),\qquad \phi(p)=\pi.
\]
This rescales odds by $1-p$: the prior odds were $p/(1-p)$ for the original message and are $p$ for stationary occupancy. The same likelihood ratio of the hidden boundary is used in either case. Hence $\mathbb E_Y(\phi(p_v)-\pi)^2=R_h(t)$ in the stationary-prior $d$-ary law, and $\mathbb E_Y(p_v-p)^2\ge c R_h(t)$ since $\phi$ is Lipschitz. At height at least two the vertex cannot be forced by any leaf pin; $p_v$ is bounded away from zero and from one uniformly in $t,h$ by fixed activity and at most $d$ bounded child messages. The same is true for $\phi(p_v)$. By Bayes, the distributions of $Y$ conditional on $I_v=0$ and on $I_v=1$ each have density bounded below by a positive constant relative to their stationary mixture. Given the spin of the true parent of $v$, the data inside the subtree are independent of all outside observations. Consequently the distribution of $Y$ conditional on those outside observations is a mixture of the two $I_v$-conditional distributions and has the same lower density bound. From (2),
\[
 \mathbb E[1-Q_v\mid\mathrm{outside}]\ \ge\ c R_h(t). \tag{6}
\]

Second, for these fixed outside observations the ratio of the supremum to the infimum of $q_{o,v}$ as $Y$ varies is uniformly bounded, independent of $t,\ell,j$. All vertices through level $\ell-2$ are present, and $z_v$ varies in a bounded interval with positive lower endpoint. Their activities are fixed and their child messages bounded. In (4), $w_o$ and $f(z_v)$ are therefore bounded above and below by positive constants. For an interior path vertex $u$ at distance $k\ge1$ above $v$, the variation of $\log p_u$ is bounded by $r^{k-1}$ times the variation in $z_v$: the derivative of $\log p_u$ with respect to its path-child log message is $-(1-p_u)$ with magnitude at most one, and the derivative of each log message with respect to its path-child log message has magnitude $p_u\le r$. The outside subtrees are fixed, so the product term in (4) has log variation bounded by the sum of this geometric series. This proves the claimed bounded ratio using only fixed-degree and finite-activity constants.

Multiplying (6) by the infimum of the flow conditional on outside and comparing to its expectation gives
\[
 \mathbb E[q_{o,v}(1-Q_v)]\ge c' R_h(t)\,\mathbb E q_{o,v}.
\]
Sum by levels, starting from $\Phi_1\le C$, and use (5):
\[
 0\le R_\ell'(t)
 \le C e^{-\nu t}\exp\left[-c'\sum_{h=2}^{\ell-1}R_h(t)\right].
 \tag{7}
\]
For $d+1$ children at the root this same inequality holds with its left side interpreted for that root law and its sum still for the $d$-ary stationary-prior law. This is why the local contraction is not needed at the $d+1$-child root.

## 4. The limit in observation time and depth

Let $t_0=\sup\{t\ge0:\ \sum_{h\ge2} R_h(t)<\infty\}$, possibly zero or infinity. The set is an initial interval since each summand is nondecreasing in $t$. For $t<t_0$, $R_\ell(t)\to0$ by summability. For a finite $t_0$ the same holds at $t_0$, by the uniform Lipschitz bound in (7) and approximation from below if $t_0>0$, or by $R_\ell(0)=0$ if $t_0=0$. For each $t>t_0$, the sum in (7) diverges as $\ell\to\infty$; integrate (7) from $t_0$ to any finite $T>t_0$ and use dominated convergence. Thus $R_\ell(T)\to0$ for every finite observation time, and the uniform exponential tail in (5) gives $R_\ell(\infty)\to0$.

For the $d+1$-child root one can conclude immediately at full observation: the $d+1$ branches are independent given the root spin; in each branch the boundary experiment conditional on its first vertex's spin becomes uninformative by the $d$-ary result just proved. Thus the two distributions conditional on the top root spin differ by at most the sum of the $d+1$ component total-variation distances, tending to zero. The link between the criteria used here is elementary: for stationary $\pi\in(0,1)$, the mean absolute deviation of the posterior from $\pi$ is $2\pi(1-\pi)$ times the total-variation distance between boundary laws conditional on root zero and one. Since the posterior deviation is bounded, vanishing in first or second moment is equivalent.

## 5. Standard reconstruction above the bound

Normalize $\psi(I)=(I-\pi)/\sqrt{\pi(1-\pi)}$. The child conditional mean is $-p\psi(I_{\rm parent})$. On the $d$-ary tree the normalized layer sum $M_\ell=(-dp)^{-\ell}\sum_{|v|=\ell}\psi(I_v)$ is therefore a mean-zero martingale of successive layers, with covariance one with $\psi(I_o)$. Conditional independence of children and boundedness of $\psi$ give $\mathbb E(M_\ell-M_{\ell-1})^2\le C(dp^2)^{-\ell}$. If $dp^2>1$ these variances sum finitely, so $\sup_\ell\mathbb E M_\ell^2<\infty$, and Cauchy–Schwarz gives $\mathbb E[\mathbb E(\psi(I_o)\mid I_{\partial_\ell})^2]\ge1/\mathbb E M_\ell^2$ bounded away from zero. For the regular root ignore one child branch to obtain the same lower bound. This finishes both directions.
