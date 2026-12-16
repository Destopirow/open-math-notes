# When the hemisphere bound is sharp for a finite cross-polytope target

Let $n\ge1$, and let the source be the unit round sphere $S^n$ with probability area $\sigma_n$ and angular distance $d_n(x,x')=\arccos(x\cdot x')$. For $k\ge2$ let $Y_k=\{\pm e_1,\ldots,\pm e_k\}\subset S^{k-1}$ carry the uniform law $\nu_k$ and the inherited angular distance $d$, not the path metric of a graph. For a coupling $\gamma$ let $(X,Y),(X',Y')$ be independent samples from it, and write
$
 C(\gamma)=\mathbb E[d_n(X,X')d(Y,Y')],\quad
 M_n=\mathbb E[d_n(X,X')^2],\qquad
 M(\nu_k)=\frac{\pi^2(k+1)}{4k}.
$
Then $\max_\gamma C(\gamma)=M_n$ for $k=2$ and $\max_\gamma C(\gamma)<M_n$ for every $k\ge3$. The four-vertex target is attained by a map, whereas the strict obstruction for $k\ge3$ applies to **all** couplings. There is no numerical or dimension-uniform gap claim. Equivalently the minimum expected squared distortion $M_n+M(\nu_k)-2C(\gamma)$ equals $3\pi^2/8-M_n$ for $k=2$, and is strictly larger than $M(\nu_k)-M_n$ for $k\ge3$. The squared GW distance in Nguyen's convention is one quarter of this expected squared distortion. The target second moment follows because the probabilities of an equal, opposite and orthogonal target pair are $1/(2k),1/(2k),1-1/k$, respectively.

[Nguyen, arXiv:2612.14301v1, §§2,4 and App. A](https://arxiv.org/html/2612.14301v1) proves global optimality for continuous angular central Gaussian targets produced by normalized full-row-rank linear maps, using hemisphere correlation and spherical rearrangement; his theorem does not include the finite law here. The source cut-discrepancy identity is classical; in particular it is the [Bilyk–Dai–Matzke hemisphere Stolarsky identity](https://arxiv.org/html/1611.04420#S4), applied to the probability with density $2f$. Spherical polarization is also classical [Baernstein–Taylor](https://doi.org/10.1215/S0012-7094-76-04322-2). The increment is the simultaneous-cut obstruction and the exact sharpness distinction among these finite targets. [Benjamini, arXiv:2608.01156v1, §2](https://arxiv.org/html/2608.01156v1#S2) used the same finite angular metric for Gromov–Hausdorff distance, which is not the coupled quadratic problem here.

## One fractional cut and its equality case

Write $H_u=\{x:x\cdot u>0\}$. For $0\le f\le1$ with $\int f\,d\sigma_n=1/2$, put
$
 B(f)(u)=\int_{H_u}f\,d\sigma_n-\tfrac14,\qquad
 E(f)=\int d_n(x,x')f(x)f(x')\,d\sigma_n(x)d\sigma_n(x').
$
The spherical cut identity
$
 d_n(x,x')/\pi=\int |1_{H_u}(x)-1_{H_u}(x')|\,d\sigma_n(u)
$
follows by projecting the probe direction onto the plane of $x,x'$: its uniformly distributed angle sees disagreement on two wedges of total angle $2d_n(x,x')$; equal and antipodal points are immediate. For $a=\int_{H_u}f$, the weighted single-cut disagreement is $2a(1/2-a)$. Consequently
$
 E(f)=\pi/8-2\pi\|B(f)\|_2^2. \tag{1}
$
The minimum of $E(f)$ is $E(1_H)$ for a hemisphere $H$, with equality only for hemisphere indicators up to null sets. The following proof of the fractional assertion and its strict equality requirement does not need any equality assumption in a rearrangement theorem.

First $f^*(x)=(f(x)+1-f(-x))/2$ has the same $B$, since $f-f^*$ is even of mean zero, so its integral on each hemisphere is zero. Choose a Borel fundamental half of the antipodal pairs. For $t\in(0,1)$ take, on each such pair, the representative $x$ if $f^*(x)>t$, and $-x$ otherwise. The resulting measurable set $A_t$ has measure $1/2$, and $f^*=\int_0^1 1_{A_t}\,dt$ almost everywhere. Jensen in $L^2$ gives
$
 \|B(f)\|_2^2\le \int_0^1\|B(1_{A_t})\|_2^2\,dt.
$
A maximizer of $\|B(f)\|^2$ over the balanced box exists: the box is weakly sequentially compact in $L^2$, and weak convergence gives convergence of each hemisphere integral, hence strong convergence of $B$ by bounded convergence. Thus there exists a maximizing indicator, and at every maximizing $f$ its layers must be maximizing indicators almost surely and their $B$ vectors agree almost surely.

To determine the maximizing sets, equivalently maximize the energy with kernel $K(x,y)=\pi-d_n(x,y)$ among balanced sets. For a reflection $R_v$ across the equator of $H_v$, polarization puts the larger of the indicator values for $x,R_vx$ in $H_v$. For $x,y\in H_v$, write $D(x)=1_A(x)-1_A(R_vx)$, $K_s=K(x,y)$, and $K_o=K(x,R_vy)$. After grouping the four terms for the reflected pairs, the gain of polarization is the integral over $H_v\times H_v$ of
$
 \tfrac12(K_s-K_o)\bigl(|D(x)D(y)|-D(x)D(y)\bigr).
$
Here $K_s>K_o$ in the open hemisphere since $x\cdot y-x\cdot R_vy=2(x\cdot v)(y\cdot v)>0$. Thus in a maximizing set $D$ cannot take both signs on positive-measure sets for any $v$. If $m=\int x1_A(x)\,d\sigma_n(x)$, then
$
 m\cdot v=\int_{H_v}(x\cdot v)D(x)\,d\sigma_n(x)
$
decides the sign. If $m=0$, $A$ is invariant modulo null sets under every such reflection, which is impossible: choose one density point in $A$ and one in its complement and reflect one to the other. If $m\ne0$ and $A$ differs from $H_{m/|m|}$, choose a density point $x$ of $H_{m/|m|}\setminus A$ and one $y$ of $A\setminus H_{m/|m|}$ off the equator. The reflection normal $v=(x-y)/|x-y|$ exchanges $x,y$, and $m\cdot v>0$, so $D\ge0$ a.e. in $H_v$. But $x$ is in that open hemisphere, and the density-point property of the two sets gives $D=-1$ on a positive-measure subset near $x$, a contradiction. Every maximizing set is therefore a hemisphere.

Finally distinct hemisphere indicators have different $B$ vectors. Indeed $\sigma_n(H_a\cap H_u)=\tfrac12-\arccos(a\cdot u)/(2\pi)$ by the cut formula, so for fixed $a$ the vector has a continuous representative and distinguishes $a$ by its unique maximum at $u=a$. Equality in Jensen therefore makes the layers the same indicator up to null sets, and $f^*$ is that indicator. Because $f^*(x)$ is the average of two numbers $f(x)$ and $1-f(-x)$ in $[0,1]$, an endpoint value forces both equal to it. Thus $f=f^*$ almost everywhere. This proves the equality assertion in (1) for all balanced fractional cuts, not just indicators.

## One coupling must realize all target cuts

For a fixed generic target probe $v$, let $f_v(x)=\mathbb P(Y\in H_v\mid X=x)$. The indicator picks one vertex from each antipodal pair, so $f_v$ is balanced. Conditioned on $X,X'$, independence of the two samples makes the expected cut disagreement $f_v(X)+f_v(X')-2f_v(X)f_v(X')$. Since the independent mean distance from each fixed $x$ is $\pi/2$, the target cut identity gives
$
 C(\gamma)=\frac{\pi^2}{2}-2\pi\int_{S^{k-1}}E(f_v)\,d\sigma_{k-1}(v)\le M_n.
$
The expression with $E(f_v)$ replaced by $E(1_H)$ is $M_n$, by applying the same identity to the source identity coupling. This derivation does not assume map-induced couplings or a non-atomic target.

Every sign vector $s\in\{\pm1\}^k$ of probe coordinates occurs on an open orthant of positive normal measure. Denote the cut selecting the vertices $s_i e_i$ by $H_s$, and its conditional probability by $f_s$. In an equality coupling, all the cut deficits are nonnegative and their positively weighted sum is zero, so **each** $f_s$ is the indicator of a source hemisphere $H_{u_s}$. As these conditional probabilities only take values 0 and 1, each event $Y\in H_s$ equals $X\in H_{u_s}$ almost surely. The events for the entire finite list of signs agree simultaneously, under the same coupling. Hence the marginal disagreement of two cuts fixes the source angles:
$
 \frac{\arccos(u_s\cdot u_t)}{\pi}
 =\nu_k(H_s\mathbin{\triangle}H_t)
 =\frac{\operatorname{Ham}(s,t)}{k}.
$
For $k\ge3$, freeze the last $k-3$ signs and let the first three vary. The putative Gram matrix on these eight poles has entries $\cos(\theta\operatorname{Ham}(s,t))$, $\theta=\pi/k$. Its parity vector is an eigenvector, with eigenvalue
$
 1-3\cos\theta+3\cos(2\theta)-\cos(3\theta)
 =-2(1-\cos\theta)^2(1+2\cos\theta)<0.
$
This is impossible for a Gram matrix, irrespective of source dimension. The coupling space is weakly compact, and $C$ is continuous for weak convergence (product measures converge, and the integrand is continuous bounded). Nonattainment of the bound therefore gives a strict inequality of the maximum for each fixed $n,k$, not a quantitative estimate.

For $k=2$, take two orthogonal unit poles on the source; they exist even when $n=1$. Their four open sign quadrants each have probability $1/4$ by reflections. Assign vertices so the indicators for $H_{++}=\{e_1,e_2\}$ and $H_{+-}=\{e_1,-e_2\}$ correspond to the two source hemispheres. Explicitly the quadrant signs $(+,+),(-,-),(+,-),(-,+)$ map to $e_1,-e_1,e_2,-e_2$, respectively; the two other target cuts are complements. This gives the correct target law and all cuts attain equality. On $S^1$, for example, $M_1=\pi^2/3$ so the minimum expected squared distortion to the angular four-point target is $\pi^2/24$.
