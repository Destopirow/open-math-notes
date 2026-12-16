# The same capped Schrödinger joint distribution is globally Lipschitz

This is a quantitative strengthening of [Malavolta–Nieuwboer–Ramachandran–Walter, arXiv:2609.14519v1](https://arxiv.org/html/2609.14519v1#S4), Theorem 4.5. Their original theorem gives $5N\delta^{1/8}$ in total variation for the same joint distribution. Their feasibility, uniqueness and hidden-variable axioms are retained unchanged, and no claim is made about the uncapped model. The estimate below is global, including changes in which reference entries vanish and which capacities are active.

**Theorem.** Let $(\rho,U),(\rho',U')$ be density-matrix/unitary pairs of dimension $N$, and write $p=\operatorname{diag}\rho$, $q=\operatorname{diag}(U\rho U^*)$ and correspondingly $p',q'$. Put
$
 B=\|p-p'\|_1+\|q-q'\|_1,\qquad
 \eta=\|U-U'\|_{\max},\qquad
 \delta=\max(\|\rho-\rho'\|_{\max},\eta),
$
where the maximum norm is entrywise. For the **original** optimizer $P=P_{\mathrm{CST}}(\rho,U)$ and its primed counterpart,
$
\begin{split}
 \|P-P'\|_{\max}&\le(N+\tfrac32)B+(6N+2)\eta,\\
 \operatorname{TV}(P,P')&\le(N^2+\tfrac N2-\tfrac14)B+6N^2\eta.
\end{split}
$
In particular these are at most $8N^{5/2}\delta$ and $7N^{7/2}\delta$, respectively, for $N\ge2$. For $N=1$ both vanish. No optimal dimension dependence is claimed. The perturbation exponent $1$ cannot be increased: take $N=2$, $U=U'=I$, and $\rho,\rho'$ diagonal with respective diagonals $(1/2,1/2)$, $(1/2+h,1/2-h)$ for $0<h<1/2$. The only feasible plans are those diagonal matrices, so both output distances are exactly $h=\delta$. This excludes a locally uniform $O(\delta^{1+\epsilon})$ for any $\epsilon>0$, even at fixed $N=2$. Even if just $U$ is perturbed at fixed state, the same exponent is forced: in the original paper's qubit family $\rho=|+\rangle\langle+|$ and $U(a)=\left(\begin{smallmatrix}a&\sqrt{1-a^2}\\\sqrt{1-a^2}&-a\end{smallmatrix}\right)$, relative to $U(0)$ we have $\delta=a$ for $0<a<1$. The change of the first output marginal is $a\sqrt{1-a^2}$, a lower bound for TV, and the maximum entry difference is at least half of it. This checks sharp order even across a change of reference support and uses no special optimizer formula.

## Same objective and admissible set

Definition 4.1 in the cited paper minimizes $\sum_{j,i:w_{ji}>0}P_{ji}\log(P_{ji}/w_{ji})$ over nonnegative matrices with column sums $p_i$, row sums $q_j$, and caps $C_{ji}=2w_{ji}\sqrt{p_iq_j}$, with $w_{ji}=|U_{ji}|$. The paper's Lemma 4.1 guarantees feasibility. A zero reference forces a zero entry. Because every feasible entry is also bounded by $p_i,q_j$, the constraint-only replacement
$
 c_{ji}=c(w_{ji},p_i,q_j),\qquad c(w,a,b)=\min(a,b,2w\sqrt{ab})
$
does not change the admissible set, or the cost when $w$ is kept as its reference. In particular, we do **not** use the clipped cap as the new reference.

For fixed $b,w$, write $k=2w\sqrt b$. When $k=0$ the function vanishes. Otherwise $\min(a,k\sqrt a)$ equals $a$ through $a=k^2$ and has derivative at most $1/2$ on the square-root branch $a>k^2$. It is continuous across the switch, and taking the minimum with $b$ preserves the $1$-Lipschitz bound. Interchanging $a,b$ gives the other marginal estimate. The dependence on $w$ is $2\sqrt{ab}$-Lipschitz. This establishes the needed global bound, including zero marginals and changes of the active branch.

## A two-optimizer estimate

Consider feasible box-constrained flows $Ax=b,\,0\le x\le c$ and $Ay=b',\,0\le y\le c'$ on the same finite directed graph with $V\ge2$ vertices, where $A$ is outflow minus inflow. Let $x,y$ minimize their respective costs $\sum_e w_e\Phi_e(x_e/w_e)$ and $\sum_e w'_e\Phi_e(y_e/w'_e)$, with continuous strictly convex $\Phi_e$ on $[0,M_e]$ for $M_e>0$, and $c_e\le M_ew_e,\ c'_e\le M_ew'_e$ for finite $M_e$. A zero weight forces zero flow and contributes zero cost. Put $d_e=\max(|c'_e-c_e|,M_e|w'_e-w_e|)$ and $D=\sum_e d_e$.

Direct nonzero differences according to the sign of $y-x$. For an arc with $y_e>x_e$, retain it if both references are positive, $x_e<c_e$, and $x_e/w_e<y_e/w'_e$. For a negative difference reverse the roles of the two instances. Place all discarded signed differences in a vector $\tau$. For a positive difference, $w'_e>0$ necessarily. If $w_e=0$ or the old cap blocks the move, $y_e-x_e\le c'_e-c_e$. In the remaining discarded case $y_e/w'_e\le x_e/w_e$, and $y_e-x_e\le M_e|w'_e-w_e|$. Negative differences obey the same bound. Thus $\|\tau\|_1\le D$ and $\|\tau\|_{\max}\le\max_e d_e$, with the empty maximum set to zero.

A directed cycle of retained differences would admit an infinitesimal cycle transfer from $y$ to $x$ along that signed direction. Both flows still meet their own balances and box bounds: on an arc with $y_e>x_e$, one increases $x_e<c_e$ and decreases $y_e>0$; the other sign is symmetric. Choose the magnitude $\varepsilon>0$ small enough that the intervals traversed by the normalized amounts on each arc are strictly ordered and disjoint. The change in the sum of the two costs on an arc is $\varepsilon$ times the smaller secant slope minus $\varepsilon$ times the larger one. It is strictly negative by strict convexity. This includes entropy at its zero endpoint and does not take a derivative there. The cycle would contradict the two optima.

The retained flow is therefore acyclic, with divergence $b'-b-A\tau$. Its nonnegative magnitudes decompose into source-to-sink paths of total weight $\|b'-b-A\tau\|_1/2$, and length at most $V-1$. There are no leftover circulations. In particular, an individual arc carries at most that total path weight. Adding $\tau$ and using $\|A\tau\|_1\le2\|\tau\|_1$ gives
$
 \|y-x\|_1\le\tfrac{V-1}2\|b'-b\|_1+V D,\qquad
 \|y-x\|_{\max}\le\tfrac12\|b'-b\|_1+D+\max_e d_e .
\tag{A}
$

## Application and constants

Take $V=2N$, $b=(p,-q)$, $\Phi(s)=s\log s$ with $0\log0=0$, and
$
 M_{ji}=2\max(\sqrt{p_iq_j},\sqrt{p'_iq'_j}).
$
Then $M_{ji}\le2$, $\sum_{j,i}M_{ji}\le4N$, and $\||U|-|U'|\|_{\max}\le\eta$. The clipped cap bounds show that
$
 |c'_{ji}-c_{ji}|\le |p'_i-p_i|+|q'_j-q_j|+2\sqrt{p_iq_j}\eta,
$
so $D\le NB+6N\eta$ and $\max d_e\le B+2\eta$. Substitute into (A), recalling $\operatorname{TV}=\|P-P'\|_1/2$, to obtain the mixed bounds. Diagonal extraction contracts the Hermitian trace norm, and the trace-norm difference of $U\rho'U^*$ and $U'\rho'U'^*$ is at most $2\eta N$ by the two-term product expansion. Since $\|\rho-\rho'\|_{\rm trace}\le N^{3/2}\delta$, we have $B\le (N^{3/2}+3N)\delta$. The stated rounded bounds follow for $N\ge2$.

The result is for the unconditional joint law $P_{\mathrm{CST}}$. It is not a claim about the conditional matrix in the paper's (4.2). For instance, for the fixed real unitary $U=\left(\begin{smallmatrix}3/5&4/5\\4/5&-3/5\end{smallmatrix}\right)$ and state $\operatorname{diag}(\epsilon,1-\epsilon)$, the first conditional column tends to $(1/2,1/2)$, not the convention $(9/25,16/25)$ at $\epsilon=0$. Indeed, all caps are redundant for sufficiently small positive $\epsilon$: the first-column caps divided by its marginal tend to infinity, while the second-column caps divided by their row marginals tend to 2. The unconstrained positive entropy solution has cross ratio $(3/4)^2$ by differentiating the one-dimensional transportation fiber. The second column tends to $(16/25,9/25)$, so the cross-ratio identity forces the first conditional column limit just stated.

## What is borrowed

Signed residual-flow path/cycle exchange is classical; see [Ahuja–Magnanti–Orlin, Network Flows working paper §5.10](https://dspace.mit.edu/bitstream/handle/1721.1/49424/networkflows00ahuj.pdf#page=153) for supply and capacity perturbations of linear-cost flows, and [Raskhodnikova–Smith, arXiv:1504.07912v1, §4.1, Thm. 4.3 and Lemmas 4.5–4.7](https://arxiv.org/pdf/1504.07912v1#page=12) for a joint comparison of two quadratic flow selections in their node-neighbor model. MNRW's own Lemma 4.3 already uses an acyclic discrepancy and the same path-length factor to move one arbitrary in-cap matrix toward feasibility with fixed caps. Here the two flows are the actual optimizing pair with changes in both caps and reference; the new conclusion claimed is the global first-order perturbation exponent for their unchanged CST model. Standard exchange and flow decomposition are not claimed as inventions, nor is an abstract novelty or priority claim needed for (A).

## Optional dimension refinement

The same retained graph admits more efficient charging for these particular caps. For $y=P'_{ji}>x=P_{ji}$, necessarily $p'_i,q'_j,w'_{ji}>0$. At an old active cap take $\alpha=\min(1,p_i/p'_i,q_j/q'_j)$. Termwise monotonicity and the geometry of the square root give
$
 c(w,p_i,q_j)\ge\alpha c(w,p'_i,q'_j)
 \ge \alpha \bigl(y-2\sqrt{p'_iq'_j}|w'-w|\bigr),
$
where $w=w_{ji},w'=w'_{ji}$. Thus
$
 0<y-x\le
 y\Bigl(\frac{(p'_i-p_i)_+}{p'_i}+\frac{(q'_j-q_j)_+}{q'_j}\Bigr)
 +2\sqrt{p'_iq'_j}|w'-w|.
\tag{B}
$
The case $w=0$ is already old-cap active. In the other discarded case the normalized comparison $x/w\ge y/w'$ gives $y-x\le (y/w')|w'-w|$, bounded by the last term alone. Negative differences swap the instances and use $x$ instead of $y$. In the sum of (B), the positive arcs charge marginal gains according to the actual $P'$ flow, with total at most $\sum_i(p'_i-p_i)_++\sum_j(q'_j-q_j)_+$; the negative arcs similarly charge the losses according to $P$. These give at most $B$ together. The reference terms have sum at most $4N\eta$. On a single arc the first two terms together are at most $B/2$, since each vector of marginal differences sums to zero. Thus $\|\tau\|_1\le B+4N\eta$ and $\|\tau\|_{\max}\le B/2+2\eta$. Using these two actual charges in the same path argument proves the optional bounds
$
 \|P-P'\|_{\max}\le2B+(4N+2)\eta,\qquad
 \operatorname{TV}(P,P')\le (\tfrac32N-\tfrac14)B+4N^2\eta .
$
Consequently the uniform orders in $\delta$ can be improved to $O(N^{3/2}\delta)$ and $O(N^{5/2}\delta)$; no matching dimension lower bound is asserted.
