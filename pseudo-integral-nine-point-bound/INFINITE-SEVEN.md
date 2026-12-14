# Infinitely many pseudo-integral polygons with seven boundary points, including a chiral family

**中文摘要。** 内部恰有一个格点、边界恰有七个格点的拟整多边形，既有分母无界的四边形族，也有分母无界的五边形族。其中五边形族与另一个九边界点四边形族有严格的定向剪拼障碍。本文与[一般九点上界](README.md)互补。

**Keywords:** pseudointegral polygons; Ehrhart period collapse; seven boundary lattice points; toric mutation; rational equidecomposition; oriented scissors congruence.

Developed with GPT-6.3 Astra and independently audited by a separate model run, not peer-reviewed.

## 1. Statement and scope

Let a pseudo-integral polygon be a convex rational polygon whose integer-dilate lattice counting function is a polynomial. There are infinitely many pairwise affinely unimodularly inequivalent pseudo-integral quadrilaterals, and infinitely many such pentagons, with exactly one interior lattice point and seven boundary lattice points. Denominators are unbounded even inside each family. The pentagons can all be chosen **chiral** in the following precise strong sense: no finite rational polytopal equidecomposition with affine maps in $\mathrm{SL}_2(\mathbb Z)\ltimes\mathbb Z^2$ sends one to any lattice polygon, or sends it to its own reflected image. The same chirality and unboundedness hold for a separate quadrilateral family with one interior point and nine boundary points. Here equidecomposition permits arbitrary noncontinuous reassembly and may use lower-dimensional pieces. The obstruction is not claimed for infinite partitions or dissections allowing determinant-minus-one pieces.

Bohnert, [arXiv:2405.13404v2](https://arxiv.org/html/2405.13404v2#S5), Remark 5.9, asks whether there are infinitely many pseudo-integral polygons for a fixed boundary count at one interior point. McAllister–Williford, [arXiv:2501.00667v2](https://arxiv.org/abs/2501.00667), already proved infinitude for each $1\le b\le9$ except $b=7$ via triangles, which cannot handle seven. Combining their construction with the new seven-point families below gives unbounded denominators at *all nine values* $1\le b\le9$; the [separate nine-point theorem](README.md) excludes larger values for convex rational polygons with one interior lattice point. Bohnert's Classification 5.7 and its [supplemental data](https://github.com/mbohnert/period_collapse_half_integral/blob/main/PIP_dual_Fano_polygons.txt) already contain both seven-boundary starting examples below, and the nine-boundary seed belongs to the unique denominator-five class in that table. We do not claim the seeds are new. Kasprzyk–Wormleighton [arXiv:1810.12472, §2.1](https://arxiv.org/html/1810.12472#S2.SS1) already show that dual combinatorial mutation is a lattice-preserving piecewise-linear map and give classical quasi-period-collapse examples; Kasprzyk–Nill–Prince [arXiv:1501.05335](https://arxiv.org/abs/1501.05335) give general machinery for mutation-equivalence. [Ilten, Example 4.2](https://arxiv.org/abs/1205.4664) already introduced a degree-seven mutation graph and exhibited pentagon-to-quadrilateral mutations within it. [Turner–Wu, Proposition 2.10 and §3](https://arxiv.org/abs/1412.0196) give related orientation-sensitive edge weights and cancellation arguments for discrete scissors congruence. The contributions here are the explicit infinite trajectories with fixed side counts and the stated signed scissors obstruction, not the elementary mutation or seam cancellation in general. These targeted comparisons are not a claim to have ruled out every antecedent, especially for the all-$T$ trajectory.

## 2. Elementary dual shear

In a fixed oriented copy of $\mathbb Z^2$, write $[u,v]=\det(u,v)$ and $R(x,y)=(y,-x)$. Start with a convex lattice polygon $F$ with primitive vertices in counterclockwise order, containing $0$ strictly inside, and let $P=F^\circ=\{z:v\cdot z\le1\text{ for }v\in F\}$ (positive-polar convention). For a counterclockwise edge $V\to W$ in $F$, write
$
w=\gcd(W_x-V_x,W_y-V_y),\qquad n=R(W-V)/w,\qquad h=n\cdot V=n\cdot W=[V,W]/w.
$
Its width is $w$, its local height is $h>0$, and the associated polar vertex is $n/h$, of exact denominator $h$. In particular the largest local height is an individual-vertex denominator invariant and the denominator of $P$ is the lcm of all these heights.

Suppose $w=h=a$, and $U$ is the unique $F$-vertex of minimum level for $n\cdot v$, of level $-c<0$. Set $f=Rn=(V-W)/a$, and define
$
\phi(z)=z+\max(0,f\cdot z)n,\qquad T(v)=v-(n\cdot v)f.
$
This map is the identity for $f\cdot z\le0$ and the unimodular linear map $I+nf^{\mathsf T}$ of determinant $1$ otherwise. Its inverse subtracts the same multiple of $n$, since $f\cdot n=0$. It is continuous, bijective, positively homogeneous and lattice preserving; $T$ is the inverse-transpose map on the normals of the positive side.

The image $P'=\phi(P)$ is convex. To see it use coordinates $x=f\cdot z$ and $y=\ell(z)$ with $\ell(n)=1$. The top and bottom of every vertical section are respectively a concave and a convex function of $x$. Both gain $\max(0,x)$, so the bottom remains convex. The top remains concave off $x=0$; there its old slope dropped by exactly $1$, since the two binding inequalities $V,W$ have $y$-coefficients $a$ and differ by $a x$, and adding the positive part of $x$ makes these slopes equal. The top of the line $x=0$ is $n/a$, and its bottom is $-n/c$, lying in the relative interior of the facet $U$ by uniqueness. Thus there are exactly two changes to the normal list: the two top normals merge because $T(V)=W$, and the bottom normal $U$ splits into $U,T(U)$. More explicitly, the normals along the old arc from $U$ to $V$ in counterclockwise order are transformed by $T$; those along the arc from $W$ to $U$ remain. On the positive side near the top $V$ rather than $W$ is binding because $V-W=a f$; going around each side gives the specified arcs. No other binding facets touch the axis, so every other corner remains and their order is unchanged. The new split edge $U\to T(U)=U+c f$ has width $c$ because $f$ is primitive and local height $c$ because its determinant is $c^2$, using $[U,f]=-n\cdot U=c$. All normals are still primitive integer vectors, and $0$ stays interior. Convexity, unchanged side count, equality of Ehrhart counting (by homogeneity), and determinant-one rational scissors equivalence all follow.

## 3. An indefinitely iterable pair of adjacent edges

Suppose $F$ has counterclockwise vertex list $U,Z_1,\dots,Z_m,V,W$, $m\ge1$. The final two cyclic edges $V\to W$, $W\to U$ have width and height both $a$, respectively both $b$. Put
$
X=[U,V],\qquad Y=[U,Z_1],\qquad X_1=[Z_1,V].
$
Assume
$
0<a<b,\quad X<0,\quad 0<Y<X_1-X,\qquad
a^2+b^2+X=Kab\quad(K\in\mathbb Z,\ K\ge3).
$
Let $n=R(W-V)/a$ and $c=Kb-a>b$. By the equality, $ac=b^2+X$. Therefore $n\cdot U=(-b^2-X)/a=-c$. The two adjacent vertices of $U$ have strictly higher level: $n\cdot W=a$, and the two-dimensional Plücker identity yields
$
 X[Z_1,W]=Y a^2-b^2 X_1,\qquad
 aX\, n\cdot(Z_1-U)=Y a^2+ac(X-X_1)<0 .
$
Indeed $n\cdot Z_1=([Z_1,W]-X_1)/a$, and the inequality uses $c>a$ and $X_1-X>Y$. As $aX<0$, $n\cdot(Z_1-U)>0$. Since $F$ is convex, the two edge directions at $U$ generate its tangent cone, so $U$ is the unique minimizer over the whole polygon.

Apply §2. The new counterclockwise list starting at $T(U)$ is
$
T(U),T(Z_1),\ldots,T(Z_m),W,U.
$
The distinguished parameters become $(b,c)$, and $X,Y,X_1$ stay unchanged: for any $v$, $[T(v),W]=[v,W]-a(n\cdot v)=[v,V]$; and $T$ preserves determinants of two transformed normals. The relation $b^2+c^2+X=Kbc$ follows immediately from $ac=b^2+X$ and $a+c=Kb$. In each step the undistinguished edges follow the chain $U\to Z_1\to\cdots\to V$ through the integral linear map $T$, so their heights are fixed. Thus this inductively gives maximum local heights $b,c,\ldots$, strictly growing once $b$ exceeds the fixed heights. The polars are pairwise inequivalent even under affine unimodular maps with reflections allowed. All have unbounded denominators. The proof uses neither analytic asymptotics nor numerical search in the unbounded range.

## 4. Seeds and the two-step initializations

Write the following data in counterclockwise order. The first polygon is already in the §3 form. For the second and third, the two cuts below lead to the required adjacent-width-height pair.

| Family | Seed $F$ | Pre-initialized $U,Z_1,\dots,V,W$, if different | $(a,b),K,X,Y,X_1$ |
|---|---|---|---|
| Seven-boundary quadrilaterals | $(-2,9),(0,-1),(1,0),(7,9)$ | same | $(3,9),3,-9,2,1$ |
| Seven-boundary pentagons | $(-1,3),(0,-1),(1,0),(3,5),(-1,5)$ | $(-101,-14),(-13,-2),(1,0),(3,5),(-14,73)$ | $(17,87),5,-463,20,-59$ |
| Nine-boundary quadrilaterals | $(-20,13),(3,-2),(5,-3),(0,1)$ | $(-855,509),(5,-3),(0,1),(-529,346)$ | $(23,163),7,-855,20,5$ |

For the pentagon cut $(-1,3)\to(0,-1)$ with $n=(-4,-1)$ and unique opposite minimizing vertex $(3,5)$. The counterclockwise list, cyclically starting at the lexicographically least vertex, is afterwards $(-14,73),(-2,9),(0,-1),(1,0),(3,5)$. Cut $(0,-1)\to(1,0)$ with $n=(1,-1)$ and minimum at $(-14,73)$. For the nine-boundary quadrilateral first cut $(-20,13)\to(3,-2)$ with $n=(-15,-23)$ and minimum at $(0,1)$; the list becomes $(-529,346),(3,-2),(5,-3),(0,1)$. Then cut $(3,-2)\to(5,-3)$ with $n=(-1,-2)$ and minimum at $(-529,346)$. Each of these four preliminary cuts has width and local height one. The values in the table check the hypotheses of §3 by small integer arithmetic. In particular the maximum fixed heights are respectively $1,5,5$, below the initial $b$ in every case.

To check the seed Ehrhart polynomials directly, a positively oriented facet on the line $v\cdot z=1$ is parameterized by $z=z_0+s(-v_y,v_x)$, with $z_0$ integral on its line. In the same orders as the seed lists above, its intervals in $s$ may be chosen as follows:
$
\begin{array}{c|l}
7\text{ (four)} &[4/9,1],\ [-5,1],\ [-1,-2/3],\ [1/3,4/9]\\
7\text{ (five)} &[0,1],\ [-4,1],\ [-1,-2/5],\ [1/5,2/5],\ [-1/5,0]\\
9\text{ (four)} &[-1/5,1],\ [-8,-1],\ [0,3/5],\ [-4/5,-3/5].
\end{array}
$
For example, their lattice origins $z_0$, row by row, are $(4,1),(0,-1),(1,0),(4,-3)$; $(-1,0),(0,-1),(1,0),(2,-1),(-1,0)$; and $(-2,-3),(1,1),(-1,-2),(0,1)$. In each case polar endpoints come from intersection of consecutive unit lines. Count each interval's lattice points with half weight on its endpoints. For integer dilation $t$, the count is $t(b-a)+k(ta)-k(tb)$ on an interval $[a,b]$, where $k(s)=\{s\}-1/2$ off the integers and $k(s)=0$ at integers. The halves sum exactly to one at every boundary vertex. Write $D(\theta)$ for the number of initial endpoints minus the number of final endpoints in phase $\theta\bmod1$. The first row has $D=0$, and the other two have $D(\pm1/5)=1,\ D(\pm2/5)=-1$ and zero elsewhere. The $k$-contributions vanish by oddness, and the total interval lengths are $7,7,9$, respectively. This gives $B_P(t)=Bt$. Since all normals are integral, strict inequalities at integer level $t$ say exactly weak inequalities at $t-1$ on the integer lattice. Thus $E_P(0)=1$ and $E_P(t)-E_P(t-1)=Bt$. The resulting $E_P(t)=1+B t(t+1)/2$ and $I(P)=1$ persist on the three trajectories.

## 5. The chirality certificate

For any rational polygon, orient its boundary counterclockwise and use only boundary segments whose supporting line contains a lattice point. On such a segment parameterize as above, more generally as $z=z_0+s w$ in its positively oriented primitive tangent $w$ with lattice origin $z_0$ on the line. Let $A_P(\theta)$, up to finitely many exceptional phases, be the sum of the numbers of occurrences of phase $\theta$ in the *open* segment intervals; define the odd cover $O_P(\theta)=A_P(\theta)-A_P(-\theta)$. The choice of lattice origin translates $s$ by an integer. A determinant-one affine unimodular map preserves $O$. On splitting an oriented segment, additivity holds away from finitely many phases. On an internal seam the two orientations give $s$ and $-s$ up to integers, so the two odd covers cancel; if the line contains no lattice point both are simply omitted. This proves additivity across finite polytopal partitions, refining intersections along seams as necessary, including when equidecomposition uses relatively open or lower-dimensional pieces (only closures of full-dimensional cells contribute). Thus $O$ is invariant even for arbitrary finite, possibly discontinuous affine determinant-one rational scissors congruences.

For a lattice polygon every interval has integral endpoints, hence gives constant phase cover and $O=0$. An affine unimodular reflection reverses the cyclic boundary order, thus sends $O$ to $-O$. The jumps of $A_P(\theta)$ are $D(\theta)$, so those of $O_P$ are $D(\theta)+D(-\theta)$. The second and third seed rows have nonzero even $D$, hence nonzero $O$. The shear preserves this obstruction by §2. These are the asserted distinctions; they do not imply an obstruction for scissors congruence with arbitrary orientation-reversing pieces.

### Lightweight replay

Run `node verify-infinite-seven-boundary.js` (no dependencies). It recomputes primitive hulls, seed weighted charts and areas, literally counts lattice boundary and interior for the first 12 dilates of the three small seeds, checks four preliminary shears, and replays 31 iterations on each main trajectory with exact BigInt arithmetic and an independent full-hull shear computation. Expected summary: 36 literal counts, four preliminary mutations, 93 recurrence and phase checks. First five denominators on the trajectories are respectively $9,72,504,3465,23760$; $7395,181830,4186270,96113955,2206446270$; and $18745,911170,42836170,2012418745,94540874770$.
