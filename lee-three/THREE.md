# Lee's inequality in size three: a stationary reduction and two exact sharp constants

**Keywords:** Lee's problem; Schatten $p$-norm; Tang–Zhang; Bourin–Zhang Problem 5.9; sharp matrix inequality; $3\times3$ matrices; real algebraic certificate; higher-rank extremizers.

Let $c_p(2,n)$ be the least constant for complex $n\times n$ matrices in

$$
\|A_1+A_2\|_p\le c_p(2,n)\,\||A_1|+|A_2|\|_p,
\qquad |A|=(A^*A)^{1/2}.
$$

We give a scalar stationary system for every $1<p<2$ in size three. At two exponents it gives **exact algebraic values**:

$$
\begin{aligned}
1.01833420141557 &< c_{4/3}(2,3)<1.01833420141558,\\
1.03642509117440 &< c_{3/2}(2,3)<1.03642509117441 .
\end{aligned}
$$

The exact roots are specified in Sections 4 and 5. The short companion script `three.py` certifies their isolation by integer resultants, sign changes, and rational interval arithmetic. No floating-point search is used in the proof. These are **fixed-size** results: not the constants with unrestricted dimension. The earlier Evidence Press candidate already certified lower bounds in this size, including $1.036425091174$ at $p=3/2$; the main issue addressed here is the global upper bound and exact value.

## 1. The symmetric-difference reduction

For $H,C$ positive semidefinite define $F(H,C)=\operatorname{Tr}(H^{1/2}CH^{1/2})^{p/2}$. We first prove

$$
c_p(2,n)^p=\max
\frac{F(H,C)}{\operatorname{Tr}H^p},\quad
H>0,\ C\ge0,\quad
\operatorname{spec}(C-H)=-\operatorname{spec}(C-H)
\tag{1}
$$

where spectra count multiplicity, and the common size is at most $n$. A maximum exists in the original problem by compactness after normalizing $\||A_1|+|A_2|\|_p=1$.

Indeed write $H=|A_1|+|A_2|$ on its support, and $A_i=U_i|A_i|$ with unitary polar extensions. The positive summands of $H$ can be written $H^{1/2}M H^{1/2}$ and $H^{1/2}(I-M)H^{1/2}$, $0\le M\le I$. With polar factors fixed, the norm of the sum is convex in $M$, so a projection $P$ can replace it without decreasing the ratio (every such $M$ is a convex combination of spectral threshold projections). Now the sum is $T H^{1/2}$ with

$$
T=U_1 H^{1/2}P+U_2 H^{1/2}(I-P),
$$

using inclusion of the support in the output space. Then $C=T^*T$ satisfies $C-H$ block off-diagonal for $P,I-P$, hence spectrally symmetric by conjugation with $2P-I$. This gives the claimed ratio. Conversely for a symmetric difference, pair opposite eigenvectors by a unitary involution fixing the kernel. Its two spectral projections $P_i$ compress $C-H$ to zero. Taking $A_i=C^{1/2}P_i H^{1/2}$ gives $|A_i|=H^{1/2}P_i H^{1/2}$ by squaring. Pad with zeros if necessary.

We need the strict inequality $c_p(2,3)>c_p(2,2)$. We include the particular case of the dimension-extension argument used in the prior candidate cited below. Put $q=p/(2-p)$. In size two the maximum over $H$ of

$$
\frac{\sqrt{\operatorname{Tr}H\,\|H\|_q}}{\|H\|_p}
$$

is exact by Schatten Hölder on $C^{1/2}H^{1/2}$ at $2,2q$ and the choice $C=H^q\operatorname{Tr}H/\operatorname{Tr}H^q$. In size two equal traces suffice for spectral symmetry. The maximum exceeds one since scalar Hölder is strict for two unequal positive eigenvalues, whereas one nonzero eigenvalue gives one. Use a diagonal maximizing pair $H,C>0$. In the converse of (1) take $P_1=ff^*$ for $f=(1,1)^t/\sqrt2$. The first summand is rank one with left and right vectors $C^{1/2}f,H^{1/2}f$. In the old plane take real perpendicular unit vectors $u,v$ to these two vectors respectively, both with first coordinate positive and second negative. The sum $S=C^{1/2}H^{1/2}$ is positive diagonal, so $u^*S^{p-1}v>0$.

Append a zero coordinate $e$ and perturb only $A_1$ by $t u v_\xi^*$, where $v_\xi=\xi v+\sqrt{1-\xi^2}e$ and $t>0$. The modulus increases by $t v_\xi v_\xi^*$ by orthogonality on both sides. The derivatives at zero of the numerator and denominator of the $p$-power ratio are $p\xi u^*S^{p-1}v$ and $p\xi^2 v^*H^{p-1}v$. We used differentiability of the $p$-th Schatten power for $p>1$, also at singular matrices (equivalently apply the trace derivative of $|x|^p$ to the Hermitian dilation). For sufficiently small positive $\xi$ the ratio therefore increases.

Consequently an optimizer of (1) for $n=3$ must have size three and $H>0$. Also $C>0$: otherwise replace $C$ by $(1-t)C+tH$, preserving spectral symmetry. The positive eigenvalues in $H^{1/2}CH^{1/2}$ cost at most $O(t)$ in their powered sum and the zero eigenvalues gain at least a positive constant times $t^{p/2}$, since $H^2>0$. Finally $D=C-H$ has distinct eigenvalues $d,-d,0$ with $d>0$, and $H,C$ cannot commute. Otherwise the pair splits into a scalar equality block and a pair of size at most two, bounding the ratio by $c_p(2,2)$.

## 2. Splitting off the positive eigenvalue

Set $\alpha=p/2$, $\lambda=c_p(2,3)^p$, $Y=H^{1/2}CH^{1/2}$, and define

$$
P=H^{1/2}Y^{\alpha-1}H^{1/2},\qquad
Q=H^{-1/2}Y^\alpha H^{-1/2}.
$$

Here $P,Q$ are gradient matrices, not the projections of Section 1. The derivatives of $F$ in $C,H$ are respectively $\alpha P,\alpha Q$ under the trace pairing, and $PC=HQ$. For the $H$ derivative one may write $F=\operatorname{Tr}(C^{1/2}HC^{1/2})^\alpha$ and use the polar decomposition of $C^{1/2}H^{1/2}$.

Varying $C,H$ by a common Hermitian increment, conjugating $D$ at fixed $H$, and scaling $D$ at fixed $H$ yield

$$
P+Q=2\lambda H^{p-1},\qquad [P,D]=0,\qquad \operatorname{Tr}PD=0 .
$$

All variations are two-sided locally by positive definiteness. Thus $P$ has entries $u,u,uz$ in the eigenbasis $d,-d,0$ of $D$, with $u,z>0$. We have

$$
PH+HP+PD=2\lambda H^p .
\tag{2}
$$

The case $z=1$ implies commutativity and is excluded. Commuting (2) with $P$ gives $[P^2,H]=2\lambda[P,H^p]$. Since $P^2-u(1+z)P$ is scalar, the matrix

$$
J=2\lambda H^p-u(1+z)H
$$

commutes with $P,H$, hence also with $D$ by (2). Thus $J$ is diagonal in the $D$-basis. It cannot be scalar: summing its first two diagonal entries in (2) and comparing to twice the third would give $H_{11}+H_{22}=-2H_{33}$. Since $H$ does not commute with $D$, $J$ has a double eigenvalue and $H$ splits into a non-diagonal two-dimensional block and a singleton. The double block must involve the zero index: if it paired $d,-d$, then $H$ would commute with $P$ and (2) would imply commutativity with $D$.

Rescale $H,C$ together so the $H$-trace of the mixed block is one. All stationary identities are homogeneous with $u$ rescaled accordingly. In this block (nonzero difference first), write

$$
H_b=\begin{pmatrix}1-c&b\\ b&c\end{pmatrix},
\qquad P_b=u\,\operatorname{diag}(1,z),\qquad b>0
$$

after changing one phase. Equality of the two entries of $J$ gives the nonzero difference there as $z-1$. Write $h>l>0$ for the eigenvalues of $H_b$, with $h+l=1$, and define $L_j=(h^j-l^j)/(h-l)$. The elementary identity $H_b^p=L_p H_b-hlL_{p-1}I$ and (2), first off diagonal and then at the zero-difference index, give

$$
2\lambda L_p=u(1+z),\qquad
(1-z)c=(1+z)hl\,L_{p-1}/L_p=:e .
\tag{3}
$$

In particular $0<z<1$. The mixed block therefore uses the **negative** difference and zero, and the positive difference is a singleton. Necessarily $l<c<h$ and $b^2=c(1-c)-hl>0$.

## 3. Scalar stationary system for all $1<p<2$

The defining relation for $P$ is equivalent to

$$
P^{1/2} C P^{1/2}=(P^{-1/2}H P^{-1/2})^q .
$$

Indeed for $R=P^{-1/2}H^{1/2}$ multiply on the left and right by $R^*,R$ to get $Y=(R^*R)^{q+1}$, using $1/(q+1)=1-\alpha$. In the mixed block set

$$
T=\operatorname{diag}(1,z^{-1/2})H_b\operatorname{diag}(1,z^{-1/2}),
\qquad \operatorname{Tr}T=1+e/z,\quad \det T=hl/z.
$$

Then the relation is $T^q=u^{q+1}(zT-eI)$. Write $M_j$ for the divided difference of the power $j$ on the two eigenvalues of $T$, as for $L_j$ above. They are distinct since $b>0$. Matching both coefficients gives

$$
u^{q+1}=M_q/z,\qquad e M_q=hl M_{q-1}.
\tag{4}
$$

For the singleton put $s=H_{\rm single}>0$, $w=C_{\rm single}/s=1+(1-z)/s>1$. Then

$$
u=s^{p-1} w^{\alpha-1},\qquad
2\lambda=(1+w)w^{\alpha-1}.
\tag{5}
$$

Equations (3)–(5) with $0<l<1/2$, $h=1-l$, $0<z<1$, $l<c<h$, $u>0$ and $w>1$ are an exact reduction: take the largest $\lambda$ from the solutions, and $c_p(2,3)=\lambda^{1/p}$. Necessity was just proved. Conversely form $H$ from $H_b$ and $s$, and $C$ by adding the stated differences. Equation (4) implies the displayed positive-power identity, hence $C>0$ and $P$ is the claimed gradient. Equations (3),(5) give (2), including the remaining diagonal entry since the two diagonal entries of $J$ agree on the mixed block by construction. Thus $F=\operatorname{Tr}PC=\lambda\operatorname{Tr}H^p$ by tracing (2) and using $\operatorname{Tr}PD=0$. Every solution is therefore feasible. We do not assume general uniqueness of this system.

## 4. Exact value at $p=4/3$

Here $q=2$. Put $t=(l/h)^{1/3}$, $D_0=1+t^2+t^3$. Then $h=1/(1+t^3)$ and $L_{p-1}/L_p=(1-t+t^2)/(1+t^2)$. Equation (4) gives $e(1+e/z)=hl$. On substituting (3), the two roots for $z$ are

$$
\frac{t}{1+t^2+t^3},\qquad
\frac{t^2}{1+t+t^3}.
$$

Indeed with $k=L_{p-1}/L_p$, $y=z/(1+z)$ the quadratic is $y(1-k-y)=hl k^2$. The second root is impossible: it gives
$c-l=-t^4/[(1+t)(t^3-t^2+t+1)]<0$.
For the first root $c=l/(1+t^3+t^2-t)$, so $c>l$ implies $t^2+t<1$, in particular $0<t<2/3$.

By (4), $u^3=D_0^2/(t(1+t^3))$. Equations (3) and (5) now give

$$
\lambda^3=\frac{(1+t+t^2)^3}{8tD_0}=\frac{(1+w)^3}{8w},
\qquad
w(w-1)=\frac{t(1+t^3)(D_0-t)}{D_0^3}.
$$

Define $G_{4/3}(t)$ by taking the resultant in $w$ of

$$
(1+w)^3 tD_0-w(1+t+t^2)^3,\qquad
D_0^3 w(w-1)-t(1+t^3)(D_0-t).
$$

It has degree 37. In increasing powers of $x$ the coefficients of
$[3(1+x)]^{37}G_{4/3}(2x/(3(1+x)))$ have signs zero at 0, negative at 1–14, and positive at 15–37. Thus there is just one root $t$ in $(0,2/3)$ by Descartes and existence of a maximizing pair. It lies within $10^{-20}$ of $0.23125896846062756306$. The exact answer is

$$
\boxed{c_{4/3}(2,3)=\left(\frac{(1+t+t^2)^3}{8tD_0}\right)^{1/4}} .
$$

## 5. Exact value at $p=3/2$

Here $q=3$. Put $v=(hl)^{-1/2}>2$, $L=v^2+v+1$, $T_0=1+Lz$. Then

$$
L_p=\frac{v+1}{\sqrt{v(v+2)}},\quad
L_{p-1}/L_p=\frac v{v+1},\quad
e=\frac{1+z}{v(v+1)},\quad
\operatorname{Tr}T=\frac{T_0}{zv(v+1)} .
$$

In (4) use $M_2=\operatorname{Tr}T$, $M_3=M_2^2-\det T$. The second equation becomes $P=0$ below, and $u^4=T_0/((1+z)v^2 z^2)$. By (5), $u^4=s^2/w$, giving $Q=0$; equating $(2\lambda)^4$ from (3) and (5) gives $R=0$. Explicitly,

$$
\begin{aligned}
P&=L^2 z^3+(1-v-v^3)z^2+(1-2v)z+1,\\
Q&=w(w-1)^2 T_0-(1-z)^2(1+z)v^2 z^2,\\
R&=(1+w)^4 z^2(v+1)^4-w(1+z)^3(v+2)^2T_0 .
\end{aligned}
$$

Set $G_{3/2}(v)=\operatorname{Res}_z(P,\operatorname{Res}_w(Q,R))$. It has degree 123. In increasing powers of $x$, $G_{3/2}(2+x)$ has coefficient signs positive at 0–40, negative at 41–51, positive at 52–98 and negative at 99–123. Thus at most three roots exceed two, and rational brackets with sign changes isolate three. For each root, $P$ has at most two positive roots in $z$ by Descartes, and disjoint brackets locate two inside $(0,1)$. For each of those $Q$ is strictly increasing for $w>1$ with a unique such root. This produces six candidate boxes.

In ascending $v$, then ascending $z$, the certified signs are as follows. A question mark means that the enclosure contains zero and is **not** itself a proof of equality.

| Candidate | Sign of $R$ | Sign of $b^2=c(1-c)-1/v^2$ |
|---|---|---|
| 1 | + | − |
| 2 | + | ? |
| 3 | ? | − |
| 4 | + | + |
| 5 | − | − |
| 6 | ? | + |

Only the last box can contain a maximizer. One exists, so no extraneous resultant root is used as an existence argument. More explicitly take the largest real $v>2$ root of $G_{3/2}$, the larger positive root $z$ of $P(v,\cdot)$, then the unique $w>1$ root of $Q(v,z,\cdot)$. These satisfy $v\approx12.71977263801944$, $z\approx0.0719433272228524$, $w\approx1.2160047892410873$. By (5) the answer is

$$
\boxed{c_{3/2}(2,3)=\left(\frac{(1+w)^4}{16w}\right)^{1/6}} .
$$

## Replay and context

Run `python3 three.py` with Python 3.10+ and SymPy (tested with 1.14.0). The script computes the displayed resultants, transforms their coefficients, then uses rational endpoints throughout. For the last column of the table it clears the positive denominator $v^2(v+1)^2(1-z)^2$. It also checks the printed bounds for both constants. No decimal approximation to a root is accepted without a sign test.

* [Bourin and Zhang, arXiv:2610.30538v1, Problem 5.9](https://arxiv.org/pdf/2610.30538v1) gives the dimension-sensitive question; [Tang and Zhang, Question 1.3](https://doi.org/10.1016/j.laa.2025.11.015) and [Qiu, arXiv:2608.17565v2](https://arxiv.org/pdf/2608.17565v2) discuss the dimension-free constants. The low-exponent two-spectrum examples include [Pang](https://arxiv.org/pdf/2608.18112v1) and [Zeng, Liu and Ratnavelu](https://arxiv.org/pdf/2608.15558v1).
* The AI-assisted Evidence Press candidate [*Sharp constants for sums of matrix moduli when 1<p<2*](https://evidencepress.org/releases/schatten-sum-of-moduli-constants/), Proposition 2.5, reports rational/interval certificates for lower bounds in size three, not these global upper bounds. Those upstream certificates are not premises and were not replayed here. Its follow-up [*Lee's Schatten-norm constant grows strictly with the dimension when 1<p<2*](https://evidencepress.org/releases/schatten-strict-dimension-growth/) gives the dimension-extension mechanism. We rederived the special step needed here; neither candidate is assumed correct.
* The stationary reduction and the two sizes of algebraic eliminations concern $m=2,n=3$ only, not general $m<n$ or the dimension-free problem.
