# An explicit Hausdorff inverse bound for the second-order difference body

For a nonempty compact convex set $K\subset\mathbb R^d$, $d\ge1$, let
$
D^2(K)=\{(a,b):K\cap(K+a)\cap(K+b)\ne\varnothing\}.
$
Use the ordinary Euclidean Hausdorff distance in $\mathbb R^d$ and the Euclidean product norm $\|(u,v)\|_2=(\|u\|^2+\|v\|^2)^{1/2}$ in $\mathbb R^{2d}$. Write
$
\Delta(K,L)=\min_{t\in\mathbb R^d}d_H(K,L+t),\qquad \delta=d_H(D^2(K),D^2(L)).
$

**Theorem.** For all nonempty compact convex $K,L\subset\mathbb R^d$,
$
\Delta(K,L)\le \left(\sqrt2+\frac32\right)\delta,\qquad
\delta\le 2\sqrt2\,\Delta(K,L).
$
The forward constant $2\sqrt2$ is sharp already for intervals. No optimality is claimed for the inverse constant.

This is a quantitative bound for [Schneider's second-order difference body](https://doi.org/10.1007/BF01303445), not a new geometric object or the first dimension-free stability principle. The known scalar Hilbert-space bound of Šemrl (1998) already implies the same inverse inequality with constant $37+\tfrac12$ by the reduction below. The smaller explicit bound here comes from independent averaging and the Euclidean second moment.

### Support functions and the forward bound

A common intersection point $x$ gives $x,x-a,x-b\in K$, so $D^2(K)$ is the compact convex image of $K^3$ by $(x,y,z)\mapsto(x-y,x-z)$. Conversely every such image gives the intersection at $x$. With $h_K(u)=\max_{x\in K}\langle u,x\rangle$, this yields
$
h_{D^2(K)}(u,v)=h_K(u+v)+h_K(-u)+h_K(-v).
\tag{1}
$
The Hausdorff metric on compact convex sets is the uniform distance of their support functions on the relevant Euclidean unit sphere: the containment $K\subseteq L+rB$ is equivalent to $h_K\le h_L+r\|\cdot\|$. In particular, for $f=h_K-h_L$, $\Delta(K,L)$ is the distance of $f|_{S^{d-1}}$ to the linear restrictions, since $h_{L+t}=h_L+\langle t,\cdot\rangle$. A minimizing $t$ exists by coercivity and continuity, using $\|f-\langle t,\cdot\rangle\|_{S^{d-1}}\ge\|t\|-\|f\|_{S^{d-1}}$.

Let $E_f(u,v)=f(u+v)+f(-u)+f(-v)$. A linear function contributes zero. Subtracting a best linear approximation from $f$, the triangle inequality gives
$
|E_f(u,v)|\le\Delta(K,L)\big(\|u+v\|+\|u\|+\|v\|\big)
     \le 2\sqrt2\,\Delta(K,L)\|(u,v)\|_2.
$
For intervals of lengths $a>b\ge0$, center-aligning gives $\Delta=(a-b)/2$. Both $D^2$ images are nonnegative scalings of the one for $[0,1]$. Its radius is $\sqrt2$: the differences have absolute value at most one and $(1,1)$ is attained. Equivalently its support at $(1,1)/\sqrt2$ is $\sqrt2$. Thus $\delta=\sqrt2(a-b)$, proving sharpness of the forward constant. Intervals can be embedded in any ambient dimension, so this constant is sharp for the stated class in each $d$.

### A small inverse constant by independent averaging

By (1),
$
|E_f(u,v)|\le\delta\|(u,v)\|_2 .
$
At $v=0$ this bounds the even part $f_{\mathrm e}(u)=(f(u)+f(-u))/2$ by $\delta\|u\|/2$. Write $g=(f-f\circ(-\mathrm{id}))/2$. Subtracting the inequality's two underlying expressions, at $(u,v)$ and $(-u,-v)$, and dividing by two shows
$
|g(u+v)-g(u)-g(v)|\le\delta\|(u,v)\|_2.
\tag{2}
$
The function $g$ is odd, continuous and positively homogeneous, hence homogeneous over all real scalars.

Let $Z$ have any probability law on the unit sphere with $\mathbb E Z=0$. For $j\ge0$, let $Y_j$ average $2^j$ independent copies of $Z$. Independence and zero means give exactly $\mathbb E\|Y_j\|^2=2^{-j}$. Since $|g(w)|\le M\|w\|$ for $M=\|g\|_{S^{d-1}}<\infty$, one has $|\mathbb E g(Y_j)|\le M2^{-j/2}\to0$. For independent $Y_j,Y_j'$, $Y_{j+1}$ has the law of their average. Homogeneity, (2) and the second moment give
$
|\mathbb E g(Y_{j+1})-\mathbb E g(Y_j)|
   \le \tfrac{\delta}{2}\,\mathbb E\sqrt{\|Y_j\|^2+\|Y_j'\|^2}
   \le \delta\,2^{-(j+1)/2}.
$
Thus the telescope converges absolutely, with sum of step bounds from level $J$ onward equal to $(1+\sqrt2)\delta\,2^{-J/2}$. In particular $|\mathbb E g(Z)|\le(1+\sqrt2)\delta$.

Let $V\subset C(S^{d-1})$ be the subspace of linear restrictions. Hahn–Banach and the measure representation of the dual of $C(S^{d-1})$ give
$
\operatorname{dist}(g,V)=
\sup_{\|\nu\|_{\mathrm{TV}}\le1,\ \int u\,d\nu(u)=0}
\left|\int g\,d\nu\right|.
$
For the Jordan decomposition $\nu=\nu_+-\nu_-$, replace $\nu$ by the positive measure $\nu_++(-\mathrm{id})_\#\nu_-$. The first moment is still zero, the integral of odd $g$ is unchanged, and the new total mass is at most one. Normalize this measure if the mass is nonzero and apply the probability estimate. Therefore $\operatorname{dist}(g,V)\le(1+\sqrt2)\delta$. Adding the even bound gives the stated inverse constant $\sqrt2+\tfrac32$. None of these steps needs an interior assumption.

### Reflection and the data model

Let $s(K)=\inf\{d_H(K,S):S\text{ is nonempty, compact, convex and centrally symmetric}\}$. Then
$
s(K)=\tfrac12\Delta(K,-K)
\le \tfrac12\left(\sqrt2+\tfrac32\right)d_H(D^2(K),-D^2(K)).
$
Indeed for any centrally symmetric $S$ with center $c$, reflection $x\mapsto2c-x$ fixes $S$ and gives $d_H(K,2c-K)\le2d_H(K,S)$. Conversely, for a best translation $t$, the symmetric Minkowski average $S=(K+(-K+t))/2$ satisfies $d_H(K,S)=\tfrac12d_H(K,-K+t)$ by support functions. Also $D^2(-K)=-D^2(K)$.

Equality of all labeled ternary incidences is precisely equality of $D^2$ and forces equality up to translation. For reflection at unchanged displacement labels this can happen exactly when $K$ is centrally symmetric. Thus replacing every $K+a$ by $S+a$ for a fixed centrally symmetric convex $S$ cannot preserve all ternary incidences at the same labels unless $K$ was already centrally symmetric. This does not prohibit replacing a specific finite family, changing translation labels, changing dimension, or preserving only a homotopy type. Negating all displacement labels, for example, always implements reflection. Nor is this a theorem about volumes, numbers of intersecting triples, or pairwise-only data. The latter cannot in general distinguish a planar triangle from its reflection because it yields only $K-K$.

### Relation to prior work

The definition is from R. Schneider, *Eine Verallgemeinerung des Differenzenkörpers*, Monatsh. Math. 74 (1970), 258–272; see also [Haddad–Langharst–Putterman–Roysdon–Ye, §1.1](https://doi.org/10.1007/s00208-025-03271-x). The standard linear/Minkowski description in (1) follows immediately from the definition; see as well the diagonal-sum description, with overall sign reversed from our convention, in [Putterman, *On Schneider's higher-order difference body*, equation (3), p. 3339](https://oa.tib.eu/renate/bitstreams/8ca5b0e5-54ab-4a06-a0cf-4422c410a757/download#page=39). Exact rigidity for this operator already follows from (1) by the continuous Cauchy equation, without a quantitative estimate.

For the stability step, [Šemrl, *Approximately Linear Functionals on Hilbert Spaces*, J. Math. Anal. Appl. 226 (1998), 466–472](https://www.sciencedirect.com/science/article/pii/S0022247X98960723) gives the bound $37\varepsilon\|x\|$ for bounded approximately linear scalar functionals with defect bounded by $\varepsilon(|\lambda|\|u\|+|\mu|\|v\|)$ at $\lambda u+\mu v$. Real homogeneity of $g$ and (2) give his hypothesis with $\varepsilon=\delta$, using $\sqrt{x^2+y^2}\le |x|+|y|$; the even bound adds $1/2$. This older qualitative and explicit dimension-free precedent is also discussed by [Cabello Sánchez–Castillo–Papini, §4, p. 468](https://doi.org/10.1112/S0024610705006770). The Hahn–Banach passage from estimates on zero-sum combinations to linear approximation is classical in the $K$-space setting; compare [Cabello Sánchez–Castillo, Proposition 1.11](https://doi.org/10.4064/dm404-0-1). The present quantitative point is the small explicit Euclidean $D^2$ inverse constant and the direct iid proof; there is no claim about the optimal inverse or best general $K$-space constant.

*AI provenance: AI-developed and independently checked by another AI agent. Not human peer reviewed.*
