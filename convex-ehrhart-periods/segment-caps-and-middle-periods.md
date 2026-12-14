# Convex three-dimensional period triples with $s\mid r$ or $s=2$

For positive integers $r,s,p$, if $s\mid r$ **or** $s=2$, there exists a convex rational three-polytope with Ehrhart-period sequence $(r,s,p,1)$. This is not a claim for arbitrary triples beyond those sectors. It extends the separate apex-cap result for $(r,1,p,1)$, and is a partial convex realization in [T. B. McAllister, Remark 5.1, DOI 10.1016/j.cam.2020.113155](https://doi.org/10.1016/j.cam.2020.113155), following the companion pure-penultimate construction. The existing arbitrary-sequence theorem is nonconvex. The old divisibility-chain theorem of [Beck–Sam–Woods](https://doi.org/10.1016/j.jcta.2007.05.009) already includes the subcases with $p\mid s\mid r$, not arbitrarily independent p, and we do not claim those subcases as new.

## 1. Two disjoint lattice facets, with room for caps

Start with the companion convex three-polytope with period sequence $(1,1,p,1)$. Set $p_*=p$ when $p\ge2$, and use the same construction at $p_*=2$ when $p=1$. In its coordinates $(x,y,z)$, $q=p_*^2-p_*+1$, $L=2q+2$, it has the two lattice facets $F_\pm$ on $\pm x+y=q$. Both have the lattice chart $(y,z)$ and shape $0\le z\le L,\ -z/L\le y\le1$, proved by the explicit inequalities in the companion note. They are disjoint: their common supporting equations would give $x=0,y=q$, but $y\le1$ on each. Dilate the baseline by a large integer N, taken coprime to p for $p\ge2$, and even if $p=1$. It then has exactly the baseline periods required. The two shape-equivalent large facets have area $A_N=3 L N^2/2$, half lattice boundary $b_N=(L+4)N/2$, and projection length $W_N=2N$ onto the y-axis in the lattice chart (for projection along the primitive z-axis).

A lattice point or lattice segment $G$ in the relative interior of such a scaled lattice facet F can be lifted to constant positive lattice height $1/s$ in integer affine coordinates with $F$ at height zero. Form the convex cap between F and the lifted G (integer translation of the chart is allowed). Choose G with distance at least $\delta N$ from the edge of F for a fixed $\delta>0$. For large N the original polytope plus such caps on either or both disjoint facets is convex. Indeed, at least one pure lattice normal can be used to choose an integer height: each face has primitive integral equation $\pm x+y=Nq$. For a given cap write $h_F(\ell)$, $h_G(\ell)$ for the support functions of its two horizontal faces in this chart. Its side halfspaces are
$$
 \ell(x)\le h_F(\ell)+s z(h_G(\ell)-h_F(\ell))
$$
for horizontal linear forms $\ell$, in addition to the height bounds. The difference $h_F-h_G$ is $\ge\delta N\Vert\ell\Vert$. Every original vertex not in F lies at signed height $\le-cN$ for a fixed $c>0$; thus every such vertex satisfies all the side halfspaces for all large N, since the additional slack is order $N^2\Vert\ell\Vert$ and the horizontal coordinates and $h_F(\ell)$ are order $N$ and $N\Vert\ell\Vert$, respectively. The vertices of the other cap satisfy these side halfspaces for the same reason: their base lies in a disjoint original facet, separated by signed height order N below F, and their fixed height displacement changes that by only $O(1)$. Vertices of F themselves satisfy the side bounds with height zero.

A segment from any point of one cap to a point of the baseline must therefore meet the separating plane in that cap's base F, and the two pieces lie in the two relevant convex sets. For a segment between the caps, it crosses each base at a point of the baseline by the same side bounds, and the segment between these two crossings lies in the baseline. The order of crossings follows because each crossing is in the baseline, hence lies below the other cap's height plane. This proves convexity. Each cap intersects the baseline in its lattice base; the two caps themselves are disjoint since each lies strictly below the other's base plane. Thus the periodic parts of the caps add to the original ones independently by inclusion-exclusion.

## 2. A segment cap's two possible periodic coefficients

Take F a lattice polygon, with $E_F(a)=A a^2+b a+1$. In lattice coordinates of its plane, let G be a lattice segment of length g in the primitive vertical coordinate direction within that plane (in the application, the z-direction of the face chart above). Let $W$ be the lattice length of F projected by the complementary integer coordinate (the y-coordinate in the application). Put G at height $1/s$ over F, using separate lattice height coordinates as in §1. In the n-th dilate, at integer height $j=0,\ldots,\lfloor n/s\rfloor$, the section is $aF+cG$ with $a=n-sj$, $c=sj=n-a$. Horizontal translations are integral.

The integer projection count of that Minkowski sum is precisely
$$
 E_{aF+cG}=E_F(a)+c g (Wa+1).
\tag{1}
$$
Indeed at each of the exactly $Wa+1$ projected integers, the fiber of $aF$ is a nonempty *real* interval. Adding the segment simply adds integer multiples of the primitive lattice step to the two ends of that interval, so its lattice count increases by exactly $cg$. This is still true when the original interval had no lattice point: its count is always $\lfloor\hbox{upper}\rfloor-\lceil\hbox{lower}\rceil+1\ge0$, since it is nonempty as a real interval. The projection chart is integral and surjective on lattice points, by the explicit primitive coordinate choice.

For $\rho=n\bmod s\in\{0,\dots,s-1\}$ let $S_i(n)=\sum_{j=0}^{\lfloor n/s\rfloor}(n-sj)^i$ for $i=0,1,2$. Their nonpolynomial parts are the periodic functions
$$
 f_0(\rho)=1-\rho/s,\qquad f_1(\rho)=\rho/2-\rho^2/(2s),\qquad
 f_2(\rho)=\rho^2/2-\rho^3/(3s)-s\rho/6.
$$
For example the polynomial parts are $n/s$, $n^2/(2s)+n/2$ and $n^3/(3s)+n^2/2+sn/6$; these formulas follow by their differences under decreasing n by s and by the initial values $S_i(\rho)=\rho^i$ (including $S_0=1$). By (1) the whole cap count is
$$
 (A-gW)S_2(n)+(b-g+ngW)S_1(n)+(1+ng)S_0(n).
$$
Consequently its periodic quadratic and cubic parts are zero, its linear periodic part (up to an additive constant) is
$$
 g\big(W f_1(\rho)+ f_0(\rho)\big)=g(1-\rho/s)(1+W\rho/2),
\tag{2}
$$
and its constant periodic part is
$$
 f_0(\rho)+(b-g)f_1(\rho)+(A-gW)f_2(\rho).
\tag{3}
$$
For $s\ge3$, (2) has exact period s: the displayed quadratic polynomial in $\rho$ has nonzero quadratic coefficient, and a smaller period $d\mid s$ would force equality at $\rho$ and $\rho+d$ for at least two distinct residues $0\le\rho<s-d$, which is impossible for its nonconstant linear difference. For $s=2$ the two values agree only if $W=2$, avoided using $W_N=2N>2$. Formula (3) has period dividing s and will be controlled next.

## 3. When $s\mid r$

For $s=1$ use the separate apex-cap construction. Otherwise on $F_+$ attach a segment cap with g=1, chosen deep in the facet. On $F_-$ attach a single apex at height $1/r$, also with projection deep in that facet. The latter cap changes only the constant periodic coefficient, with exact minimal period r by the independently stated apex-cap proof. The quadratic coefficient therefore has exact period p from the baseline, and the linear has exact period s by (2).

If $r>s$ and $s\mid r$, the segment-cap constant term has no pole at a primitive r-th root, while the apex cap does, so the combined constant term has exact period r. If $r=s$, the apex contribution is the case $g=0$ of (3), on $F_-$. The combined constant periodic part is therefore
$$
 2 f_0(\rho)+(2b_N-1) f_1(\rho)+(2A_N-W_N) f_2(\rho).
\tag{4}
$$
For $s\ge5$ its nonzero cubic coefficient means period $d\mid s,\ d<s$ is impossible: the polynomial difference between $\rho+d$ and $\rho$ has degree two with nonzero leading term and would have at least $s-d\ge3$ distinct zeros. If $s=3$, $f_2(0)\ne f_2(1)$; if $s=4$, $f_2(1)\ne f_2(3)$, ruling out period 2 and hence period 1. In these two cases the coefficient $2A_N-W_N$ is of order $N^2$, and dominates all the lower-order $O(N)$ terms in the selected comparisons for large N. For $s=2$ the $f_2$ term vanishes, while $f_1(0)\ne f_1(1)$ and $2b_N-1$ grows unbounded, so again there is no smaller period. This proves exact period r in all the divisible cases.

## 4. When $s=2$, with no restriction on r

Instead make the segment-cap constant term identically constant at the outset. On $F_+$ choose $g=b_N-2$, a positive integer since $L$ is even. The long primitive z-direction has enough length deep inside F: choose y within bounded distance of $N/2$, and the z interval from $N/2$ to $NL-N/2$ then stays at distance order N from all four facet edges. It has length $N(L-1)>b_N-2$, since $L\ge8$. Choose the segment of exact integer length g with integer endpoints in this interval. The other cap can still be added on $F_-$ if $r>1$.

For $s=2$, $f_2(0)=f_2(1)=0,\ f_1(0)=0,\ f_1(1)=1/4,\ f_0(0)=1,\ f_0(1)=1/2$. In (3) the change from residue 0 to residue 1 is therefore exactly $-1/2+(b_N-g)/4=0$. The degree-one coefficient still has period exactly 2 by (2) and $W_N>2$. This cancellation changes no higher coefficient. The optional separate apex cap supplies the exact constant period r (if $r=1$, omit it), and the original quadratic period p persists. Thus $(r,2,p,1)$ holds for every r.
