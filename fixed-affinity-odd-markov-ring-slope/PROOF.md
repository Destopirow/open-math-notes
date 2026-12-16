# Exact fixed-affinity local slope for a positive odd Markov ring

We answer the local-slope question in §7.2 of [Anonymous, *Parity of affine Karpelevich containment on Markov rings*, Evidence Press, version 0.1.0-candidate, 3 November 2026](https://www.evidencepress.org/releases/markov-ring-karpelevich-parity/), DOI [10.5281/zenodo.23919139](https://doi.org/10.5281/zenodo.23919139), [manuscript pinned at commit 41525a2](https://raw.githubusercontent.com/ipitchford/markov-ring-karpelevich-parity/41525a2c9f6a17ebd8029424467e9c46fdf6693c/manuscript.md). It is an unrefereed public candidate, and the dimer lower bound is entirely that source's result. The contribution here is the matching sharp upper bound.

Let $Q$ be a continuous-time row generator on $C_n$, with all clockwise and anticlockwise nearest-neighbor rates $k_i^\pm>0$ and no other transitions. Use the source's
$
 r=\max_i(k_i^++k_i^-),\qquad F=\left|\log\prod_i k_i^+/k_i^-\right|,\qquad \beta=\tanh(F/(2n)).
$
For $\lambda\in\sigma(Q)$, write $x=1+\operatorname{Re}\lambda/r$, $y=\operatorname{Im}\lambda/(r\beta)$. For each fixed integer $m\ge2$, $n=2m+1$, and fixed finite $F>0$, the limsup of $y/(1+x)$ over $y>0$ and $x+iy\to-1$ at affinity exactly $F$ is
$
 \boxed{S_{2m+1}(F)=
  \frac{\tanh(F/(2m))}{\tanh(F/(2(2m+1)))}\cot\frac{\pi}{2m}.}
$
This is a local endpoint slope, not the exact spectral region or a uniform assertion as $F\to0$ or $F\to\infty$. At $F=0$ the affine imaginary coordinate is not defined.

## 1. Boundary limits and retained vertices

If necessary, reverse the labeling so that the forward product divided by its reverse is $e^F$. Normalize $P=I+Q/r$, which is row-stochastic with holding entries $h_i\ge0$ and positive ring transitions. Let $w$ be the $P$-eigenvalue corresponding to a point in the upper half-plane and set $\xi=1+w$. Then $1+x=\operatorname{Re}\xi>0$, because $|w|\le1$ and $w$ is nonreal. Also $y=\operatorname{Im}\xi/\beta$. Real sequences with $x>-1$ have zero slope and are outside the limsup definition; the nonreal restriction is where we need to exclude a simple limiting root.

For any sequence with $\xi\to0$, pass to a subsequence with $P\to P_0$. The stochastic limit $P_0$ has an eigenvalue $-1$. Its algebraic multiplicity $p$ is exactly the number of closed irreducible classes of even period: the nonclosed blocks have spectral radius $<1$, and a closed irreducible class has simple peripheral eigenvalues given by its period. In a nonclosed block, irreducibility gives from every vertex a finite positive-probability route to an exit, so one common power strictly loses row mass. Each even-period class has at least two vertices, so $p\le m$. If $p=1$, a sufficiently small conjugation-invariant disk about $-1$ contains exactly one nearby eigenvalue counting multiplicity, necessarily real. Thus on the sequences of interest $2\le p\le m$.

Retain a set $R$ of one vertex from each of those $p$ classes, ordered around the circle, and put $T=R^c$. The submatrix $(P_0)_{TT}$ has no eigenvalue $-1$. In the original block triangular decomposition, a touched closed class has lost one vertex, and its remaining principal block now has spectral radius $<1$ by accessibility to that removed vertex. Nonclosed blocks retain spectral radius $<1$ under a principal deletion, and untouched closed classes have odd period. This choice of $R$ is fixed along the subsequence.

## 2. Signed path reduction

Let $H=\operatorname{diag}((-1)^i)$, and $A=I+HPH$, whose eigenvalue of interest is $\xi$. The off-diagonal entries of $A$ are $-s_{ij}P_{ij}$ with symmetric signs $s_{ij}=+1$ except $s=-1$ on the odd wrap edge. Let $A^+$ be the matrix with these signs replaced by $+1$; then $A^+\mathbf1=2h$. The $T$-components are the interiors of the arcs connecting consecutive retained vertices. On each such path the two signs are related by a diagonal sign change, so $A_{TT}$, $A^+_{TT}$ and their individual blocks have uniformly bounded resolvents in a fixed small disk about zero along the subsequence. This follows from invertibility at the limit, proved above for $I+(P_0)_{TT}$. The inverse of each unsigned path block at zero is nonnegative: the block is a positive diagonal times $I-K$, with $K\ge0$ substochastic and an accessible loss of row mass from the endpoint. A Neumann series gives the conclusion; the empty block is omitted.

For arc $j$ from $R_j$ to $R_{j+1}$ clockwise, denote its unsigned interior block by $B_j$, the product of edge signs by $s_j$, and the products of the corresponding forward and backward $P$-entries by $g_j^\pm$. In the Schur matrix
$
 M(\xi)=A_{RR}-A_{RT}(A_{TT}-\xi I)^{-1}A_{TR},
$
the separate off-diagonal arc contributions are $-s_j u_j^\pm(\xi)$ where $u_j^\pm(\xi)=g_j^\pm/\det(B_j-\xi I)$. This follows from the endpoint inverse cofactor on a tridiagonal path; for an empty interior its determinant is 1. Diagonal terms do not depend on a path sign, since the same endpoint is entered and exited. When $p=2$, keep the two arcs separate: their signs are opposite and the entries add, rather than their difference being treated as a positive rate. The $R$-coordinates $v$ of an eigenvector cannot all vanish, and $M(\xi)v=\xi v$.

Use $u_j^\pm=u_j^\pm(0)>0$. Positivity of the determinant follows from the same $I-K$ description with $\rho(K)<1$: real factors $1-\lambda$ are positive, and other factors pair with their conjugates. Direction-independent denominators imply
$
 \prod_j u_j^+/u_j^-=e^F.
$
Every $u_j^\pm\to0$. Its path begins in one closed class of $P_0$ and ends in a different class, so the rate of the first exit from the starting class vanishes in that orientation. The denominators stay bounded away from zero. There is no comparability assumption on vanishing rates.

Let $L_s$ have signed off-diagonals $s_j u_j^\pm$ and diagonal the negative **unsigned** outgoing rate sum. Then $M(0)=\operatorname{diag}(\kappa)-L_s$, where
$
 \kappa=M^+(0)\mathbf 1=(A^+\mathbf1)_R-A^+_{RT}(A^+_{TT})^{-1}(A^+\mathbf 1)_T\ge0.
$
Here $M^+(0)$ is the unsigned Schur matrix; use the nonpositive off-block entries and the nonnegative inverse. Writing $d_i(\xi)=M_{ii}(\xi)$, we also have $d_i'(0)\le0$: each diagonal derivative term is a negative product of the two endpoint rates and the corresponding diagonal of $B_j^{-2}$, which is nonnegative. Thus $D=\operatorname{diag}(1-d_i'(0))$ satisfies $I\le D\le C I$.

## 3. Uniform relative error in the needed norm

Let $\pi$ be the stationary probability of the unsigned reduced rates $u_j^\pm$, with no killing. For $p=2$ this probability is computed using the aggregate rates, but stationarity still says that the two separate oriented edge currents coincide. In all cases
$
 J=\pi_j u_j^+-\pi_{j+1}u_j^-
$
is independent of the arc. The edge forces $a_j=\log(\pi_j u_j^+/(\pi_{j+1}u_j^-))$ all have the sign of $J$ and sum to $F$. Thus $0<a_j\le F$, and both corresponding entries after conjugation by $\operatorname{diag}(\sqrt{\pi})$ obey
$
 u_j^+\sqrt{\pi_j/\pi_{j+1}},\;\;
 u_j^-\sqrt{\pi_{j+1}/\pi_j}
 \ \le e^{F/2}\sqrt{u_j^+u_j^-}.
\tag{1}
$
We do not need the stationary masses bounded below.

The diagonal of $M(\xi)-M(0)-\xi\operatorname{diag}(d_i'(0))$ is $O(|\xi|^2)$. Off-diagonal arc changes satisfy $|u_j^\pm(\xi)-u_j^\pm|\le C|\xi|u_j^\pm$ using the analytic ratio $\det B_j/\det(B_j-\xi I)$ and the uniform resolvents of the fixed-size blocks on a small disk. The constants are uniform along the chosen subsequence. Equation (1) establishes in the actual stationary norm that
$
 M(0)v=\xi(D+E)v,\qquad
 \|E\|_{\ell^2(\pi)\to\ell^2(\pi)}
 \le C\bigl(|\xi|+e^{F/2}\max_j\sqrt{u_j^+u_j^-}\bigr)=o(1).
\tag{2}
$
The same argument covers both arcs of a two-vertex reduction separately before adding them.

## 4. Sector bound on an ordinary double cover

Lift every arc $j$ to go from $(j,\sigma)$ to $(j+1,s_j\sigma)$ at rate $u_j^+$, with reverse rate $u_j^-$. The sign product is $-1$, so this graph is an ordinary cycle on $2p$ vertices, including an ordinary four-cycle for $p=2$. It runs around each original arc twice in the positive direction and has affinity $2F$; its stationary law is $\pi_j/2$ on each sheet. The map $v_j\mapsto \sigma v_j$ is an isometry and intertwines the lifted ordinary generator with $L_s$, because the diagonal is the unsigned outgoing rate.

For an ordinary positive $N$-cycle of affinity $G$, [Ohga–Ito–Kolchinsky, PRL 131, 077101 (2023), Eqs. (2)–(3), (6)–(7)](https://arxiv.org/html/2303.13116v4) gives the stationary numerical-range sector for minus its generator. In detail the instantaneous observable inequality bounds the absolute antisymmetric bilinear form by $2\tanh(G/(2N))\cot(\pi/N)\sqrt{\mathcal D(a)\mathcal D(b)}$, with $\mathcal D(a)=-\langle a,La\rangle$. It includes zero energy by continuity (or because an observable of zero energy is constant on this positive cycle). For a complex vector $a+ib$, the imaginary part of the form is this antisymmetric pairing, while the real part is $\mathcal D(a)+\mathcal D(b)$. The arithmetic-geometric mean inequality therefore gives the all-vector sector. On the double cover its coefficient is
$
 c_p=\tanh(F/(2p))\cot(\pi/(2p)).
$
Transfer it by the isometry and add the real nonnegative killing to obtain
$
 |\operatorname{Im}\langle v,M(0)v\rangle_\pi|
 \le c_p\operatorname{Re}\langle v,M(0)v\rangle_\pi .
$

Normalize $\|v\|_\pi=1$. In (2), the form is $\xi(d+o(1))$ with $1\le d=\langle v,Dv\rangle_\pi\le C$ real. The limit directions of $\xi/|\xi|$ therefore lie in the same closed sector. Their real parts are bounded below by $(1+c_p^2)^{-1/2}>0$; hence the ratio $|\operatorname{Im}\xi|/\operatorname{Re}\xi$ has limsup at most $c_p$. This coefficient increases with $p$: for $t=1/(2p)$ both positive factors $\tanh(Ft)/t$ and $t\cot(\pi t)$ are decreasing in $t$, the first by concavity and the second by $\sin u\cos u<u$ for $u=\pi t>0$. Thus $c_p\le c_m$. A sequence violating the claimed upper slope with a fixed excess would have a compact subsequence to which this argument applies, a contradiction. Transforming back divides the ratio by $\beta$.

## 5. Exact-affinity lower bound and scope

The cited Anonymous candidate's §§4 and 6 already construct the matching lower bound, especially Eqs. (15), (18), (21)–(23), (40)–(42), and Proposition 7. Its dimer family has unit escape rates, and the parameter $h_\varepsilon$ solving the exact affinity equation tends to $h_0=\tanh(F/(2m))$ with positive derivative of the limiting affinity in $h$. Its leading antiperiodic dimer mode gives an ordinary stochastic eigenvalue
$
 w_\varepsilon=-1+\varepsilon\bigl(1-\cos(\pi/m)+i h_0\sin(\pi/m)\bigr)+O(\varepsilon^2)
$
for the upper-half-plane choice. This root is simple at first order for every $m\ge2$ and $h_0>0$; the corresponding ratio tends to $c_m/\beta$, at affinity exactly $F$. Our upper proof does not depend on the prior winding upper bound used in their Proposition 7. The published instantaneous OIK sector is an old input; neither the Schur complement nor the signed cover is novel in itself. The claim is the exact fixed-$F$ local slope for the stated positive odd ring, and no broader Karpelevich containment result.
