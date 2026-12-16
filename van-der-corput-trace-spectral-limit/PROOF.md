# Fixed-index spectral convergence for binary van der Corput sequence graphs

## Scope and earlier work

The result concerns the unit-square trace form with two dyadic odometer side identifications and the exact sequence **multigraph** on the first $4^m$ binary van der Corput terms starting at index zero. [Steinerberger, arXiv:2008.01153](https://arxiv.org/abs/2008.01153) introduced the graph construction. [Korssjoen–Li–Steinerberger–Tripathi–Zhang, arXiv:2012.04625v2, §§1.2, 2.2](https://arxiv.org/html/2012.04625v2#S2.SS2) and [Steinerberger's Dagstuhl question, §4.4](https://drops.dagstuhl.de/storage/04dagstuhl-reports/volume13/issue08/23351/DagRep.13.8.106/DagRep.13.8.106.pdf#page=21) drew attention to the emerging geometry. [Chowdhury–Clément–Horwitz, arXiv:2511.00311v2, Thm. 1.5 and §2.3](https://arxiv.org/html/2511.00311v2#S2.SS3) already gave the exact $4^m$-vertex graph embedding and its dyadic seam geometry, including the two final edges. No new embedding or resolution of that older geometric question is claimed.

[Finski, arXiv:2001.04862v1, Thm. 1.1 and §3.2](https://arxiv.org/html/2001.04862v1) established fixed-index finite-difference spectral convergence and related interpolation identities on a **fixed** compact half-translation surface with a finite square tiling and cone-type singularities. That theorem does not directly cover the graphs below, where matching data use arbitrarily small side pieces. The increment here is the low-spectrum limit with an explicitly defined trace domain and a proof by exact cell averaging and boundary trace matching. There is no assertion identifying this domain or its operator with any operator on a punctured or completed translation surface. There is also no conclusion for other prefixes, for eigenvalue indices growing with $m$, or for rates, heat traces, or determinants.

## Exact graph and limit

Set $L=2^m$, $N=L^2=4^m$, $h=1/L$, $m\ge1$. Let $G_N$ be the union of the two cycles on $i=0,\ldots,N-1$, one in index order and one in increasing binary radical-inverse order, both with cyclic wrap. Forget directions but retain one edge for each forward slot. In particular the first and last labels have two parallel edges. The graph is 4-regular; write $\lambda_j(G_N)$, indexed starting at zero and counted with multiplicity, for the eigenvalues of the unnormalized $4I-A$, where $A$ counts multiplicities.

Write $R_m$ for reversal of exactly $m$ bits. Map a label $i=aL+b$ to the grid cell $(x,y)=(R_m(a),b)$. The radical-inverse rank is $R_m(b)L+R_m(a)$. Thus adding one to the index moves up one cell unless $y=L-1$, in which case it sends the exiting cell to $(T_m(x),0)$, and adding one to the rank moves right one cell unless $x=L-1$, in which case it sends the exiting cell to $(0,T_m(y))$. Here $T_m(j)=R_m((R_m(j)+1)\bmod L)$. These are all edges, with each slot counted once. Coordinates differ from the earlier embedding by an interchange of axes; it is only the edge incidences that are used, not the lengths of the drawn edges.

For $k\ge1$, define $T$ on the half-open interval $I_k=[1-2^{1-k},1-2^{-k})$ by translation through $3\cdot2^{-k}-1$, with image $J_k=[2^{-k},2^{1-k})$. This gives a measure-preserving bijection modulo null sets, the binary dyadic odometer. At level $m$, a dyadic cell not at the right endpoint has a first zero among its first $m$ binary digits. The displayed translation flips the initial string of ones and this zero without changing the remaining digits, hence induces $T_m$. For the final level-$m$ cell, the intervals $I_k$, $k>m$, partition it and their images partition the first cell up to a null set. In particular the last cell is sent to the first as a measurable set, not by one translation within the cell.

Let $Q=(0,1)^2$. Put
$
V=\{u\in H^1(Q):\ \operatorname{Tr}u(1,y)=\operatorname{Tr}u(0,T(y)),\
                    \operatorname{Tr}u(x,1)=\operatorname{Tr}u(T(x),0)
                      \ \text{a.e. on the respective sides}\}.
$
The nonnegative form $\mathcal E(u)=\int_Q|\nabla u|^2$ with domain $V$ is closed and dense in $L^2(Q)$: trace into side $L^2$ is continuous, composition by $T$ is unitary on that space, and $V$ contains $C_c^\infty(Q)$. The form norm is the $H^1$ norm, so its operator has compact resolvent by Rellich. Its eigenvalues are $0=\Lambda_0<\Lambda_1\le\Lambda_2\le\cdots$, counting multiplicity. The kernel consists exactly of constants.

**Theorem.** For every fixed $j\ge0$,
$
\lim_{m\to\infty}N\lambda_j(G_N)=\Lambda_j .
$
The same proof works for two possibly different measure-preserving bijections modulo null sets, one for each pair of sides, provided that each sends the cells of every dyadic partition bijectively onto those cells modulo null sets. This separate formulation needs no differentiability of the maps.

## Proof

View a grid vector $v$ as the step function $P_hv$, constant on each cell. Then $\|P_hv\|_2^2=h^2\sum_c|v_c|^2$ and
$
 \mathcal E_h(v)=\sum_{\text{forward slots }c\to c'}|v_{c'}-v_c|^2.
$
The associated eigenvalues in the step-function inner product are $h^{-2}\lambda_j(G_N)=N\lambda_j(G_N)$: the numerator is the usual graph quadratic form, with each undirected edge counted once including multiplicities. For Mosco convergence in the fixed space $L^2(Q)$, extend $\mathcal E_h$ by $+\infty$ off the step space and $\mathcal E$ by $+\infty$ off $V$.

**Recovery.** For any $u\in V$, let $v_h$ be the cell averages of $u$; $P_hv_h\to u$ in $L^2$. For $0\le s\le h$, move a point a distance $s$ horizontally. If it exits the right edge, re-enter on the left at transverse coordinate $T(y)$. For fixed $s$ this map $\Phi_s$ preserves area: the ordinary and wrapped strips map onto disjoint complementary strips modulo null sets, and $T$ preserves transverse measure. The full step $\Phi_h$ maps each cell to its specified forward neighbor in measure, including wrapped cells. The restrictions of $u$ to almost every horizontal normal line are absolutely continuous with endpoint values equal to the Sobolev traces; this is true also for the paired line since $T$ preserves measure. If a path crosses an edge, the two endpoint values agree by hypothesis. On each path the one-dimensional integral formula and Cauchy–Schwarz give
$
 |u(\Phi_h(z))-u(z)|^2\le h\int_0^h|\partial_xu(\Phi_s(z))|^2\,ds .
$
Apply Jensen to the endpoint averages on a source cell, then sum over cells and use area preservation for each $s$. The horizontal edge energy is at most $\int|\partial_xu|^2$; the vertical argument gives the other coordinate. Thus $\mathcal E_h(v_h)\le\mathcal E(u)$ for every $h$. No density of smooth functions satisfying the seam constraints is needed.

**Compactness and weak liminf.** On the rectangle of grid centers, split each elementary center square along its southwest–northeast diagonal, interpolate affinely on each triangle, and extend to $Q$ by clamping coordinates to the center rectangle. Call the result $I_hv$. Each right triangle contributes one half times the squared difference across each of its two perpendicular legs. Every interior lattice side off the center rectangle's boundary is counted twice with coefficient one half; those on its boundary are counted once. Along a clamped half-width strip the tangential slope of a boundary center edge contributes another one half exactly, and the clamped corners are constant. Therefore
$
 \int_Q|\nabla I_hv|^2=\mathcal E_{h,\mathrm{int}}(v)\le\mathcal E_h(v).
$
Here the interior sum excludes all seam slots. Also $\|I_hv-P_hv\|_2^2\le C h^2\mathcal E_{h,\mathrm{int}}(v)$: at a point of a cell the interpolant is a convex combination of adjacent center values at most two lattice edges from that cell's center; bound each difference by the sum of the corresponding squared axis differences, integrate on the cell, and note each edge has only boundedly many adjacent cells. Hence bounded norm and energy give, after a subsequence, $I_hv\rightharpoonup u$ in $H^1$ and $P_hv\to u$ in $L^2$.

At one side let $b_h$ denote the piecewise-constant outer row of $P_hv$ at that side. Between consecutive tangential centers the trace of $I_hv$ is linear and $b_h$ switches values at the midpoint. Direct one-dimensional integration gives
$
 \|b_h-\operatorname{Tr}I_hv\|_{L^2(\mathrm{side})}^2
       =\frac h{12}\sum_{\mathrm{center\ edges\ along\ that\ row}}|v_{c'}-v_c|^2.
$
The two terminal half intervals have zero discrepancy. The four row functions consequently converge weakly to the respective traces of $u$. If $b_h^1,b_h^0$ are opposite rows, exact coarsening gives $\|b_h^1-b_h^0\circ T\|_2^2=h\mathcal E_{h,\mathrm{seam}}$, where the latter sum is for this pair only. The right side tends to zero, and the composition operator is bounded for weak limits, so both trace constraints pass to $u$. In particular $u\in V$, and weak lower semicontinuity gives $\mathcal E(u)\le\liminf\mathcal E_h(v)$. For an arbitrary weakly $L^2$-convergent sequence of step functions, apply this argument along a subsequence with energy approaching the finite liminf; its strong limit equals its prescribed weak limit. This is the weak Mosco inequality.

**Min–max.** For the upper bound average the first $j+1$ continuum eigenfunctions. The averaging map converges uniformly on the unit sphere of their finite-dimensional span, and the recovery estimate applies to every linear combination, so the discrete min–max limsup is at most $\Lambda_j$. For the lower bound, take the first $j+1$ normalized discrete eigenvectors along a subsequence realizing the liminf. Their energies are bounded by the upper bound. The compactness result gives simultaneous strong limits, which remain orthonormal. For each linear combination the preceding liminf bound is at most the limiting upper energy bound $ \liminf_m N\lambda_j(G_N)$ times the squared norm, along this same subsequence. The continuum min–max principle on their $j+1$-dimensional span proves the reverse inequality.

## Finite certificates and first gap

For every $m\ge1$ and $0\le j<N$, the method gives the one-sided estimate
$
 \Lambda_j\ \ge\ \frac{N\lambda_j(G_N)}{1+\lambda_j(G_N)/\pi^2}.
$
Indeed the mean-zero Neumann Poincaré inequality on each cell yields $\|P_hv_h\|_2^2\ge \|u\|_2^2-h^2\mathcal E(u)/\pi^2$ for the cell averages $v_h$. If $h^2\Lambda_j<\pi^2$, apply this on the first $j+1$ continuum modes and use energy contraction and min–max to obtain $N\lambda_j(G_N)\le \Lambda_j/(1-h^2\Lambda_j/\pi^2)$, then rearrange. If $h^2\Lambda_j\ge\pi^2$, the displayed certificate holds directly because its right side is less than $\pi^2/h^2$. No fineness assumption is needed; the certificate is not an upper bound or a rate.

For $m=1$, the graph is $K_4$ with a doubled perfect matching, hence its Laplacian eigenvalues are $0,4,6,6$. Thus
$
 \pi^2<\frac{16\pi^2}{\pi^2+4}\le\Lambda_1\le5\pi^2 .
$
The last inequality uses the mean-zero, trace-zero test function $\sin(2\pi x)\sin(\pi y)$; the strict first inequality follows from $\pi^2<12$. In particular $\lambda_1(G_{4^m})\sim\Lambda_1/4^m$. This is the gap at the top of adjacency, not a bound on the largest nontrivial adjacency modulus. With both routes the identity, the standard square torus benchmark is $4h^{-2}\sin^2(\pi h)\to4\pi^2$ for the first positive scaled eigenvalue.

The companion script independently compares complete edge multisets via ordinary rational ordering and explicit odometer side translations, verifies the exact interpolation energy accounting on six grids, and checks the $m=1$ eigenspaces by integer eigenvectors. The test is finite and is not a claim about continuum eigenvalues beyond the proved certificate.
