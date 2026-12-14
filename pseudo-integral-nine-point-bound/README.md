# The nine-point bound for pseudo-integral polygons with one interior lattice point

**中文摘要。** 对任意凸有理多边形，只要 Ehrhart 拟多项式的周期坍缩为一，且内部恰有一个格点，边界上就至多有九个格点。不要求多边形是三角形，也不限制顶点分母。全部九种 Ehrhart 多项式的存在性来自已有构造。

**Keywords:** pseudointegral polygon; Ehrhart period collapse; boundary lattice points; one interior lattice point; Bohnert Remark 5.9; Scott inequality.

**Scope.** The geometric proof treats arbitrary convex rational polygons and all denominators. The only finite arithmetic check is a seven-modulus table in §3, supplied with dependency-free exact replay. The bound and classification do not require any unbounded-denominator claim for seven boundary points.

**Theorem.** If a convex rational polygon $P$ has an ordinary Ehrhart polynomial and exactly one interior lattice point, then $1\le B(P)\le9$. Its Ehrhart polynomial is $1+B(P)n(n+1)/2$. Thus the set of possible polynomials is exactly the nine polynomials with $B(P)=1,\ldots,9$. The finite realizations of all nine values are already supplied by McAllister–Williford, Theorem 1.7. This note does not claim unbounded denominators at seven.

**Sources and boundaries.** The arbitrary-polygon problem is asked explicitly in Martin Bohnert, [*Quasi-period collapse in half-integral polygons*, arXiv:2405.13404v2, Remark 5.9](https://arxiv.org/html/2405.13404v2#S5). McAllister–Williford, [*Boundaries of pseudointegral polygons*, arXiv:2501.00667v2](https://arxiv.org/html/2501.00667v2), prove the bound and exclude seven for triangles (Theorem 1.1) and produce arbitrarily large denominators for the other eight values using triangles (Theorem 1.3). Their Theorem 1.7 already supplies all nine finite realizations. For the general upper bound here, we use classical Scott and hollow lattice polygon classifications and the standard toric degree formula and local hyperplane additivity in Wormleighton [arXiv:1808.09596, Lemma 3.2, Example 3.3, Lemma 4.2, Corollary 4.3 and §5.4](https://arxiv.org/html/1808.09596); we do not assume his Conjectures 4.8 or 4.16. His Corollary 5.16 excludes $B\ge13$; the paragraph immediately following it excludes $B=12$ in the toric case via the Hilbert numerator $1+10t+t^2$. Neither excludes $B=10$, the case addressed here. Targeted searches found no later unrestricted upper bound for the general one-interior-point case. There is no new universal claim for $I\ge2$ here. Developed with GPT-6.3 Astra and independently audited by a separate model run, not peer-reviewed.

## 1. Polar arithmetic: reduction to ten and two heights

Translate the unique interior lattice point to zero. Write $E_P(n)=A n^2+c n+1$, with area $A$. Reciprocity gives $A-c+1=1$, so $c=A$, $B(P)=2A=B$, and $B_P(n)=Bn$. Each primitive outward facet equation has the form $v\cdot x=\gamma>0$, $\gamma$ rational. In the lattice boundary count at large dilation $n$, its leading normalized-length contribution is present exactly when $\gamma n$ is integral; intersections of facets affect only bounded terms. Compare residues $0,1$ modulo a common denominator: the leading coefficient is the constant $B$, so every $\gamma$ is integral. The area identity $2A=\sum \gamma L_v$, with $L_v>0$ the normalized lengths, and the leading boundary identity $B=\sum L_v$ give every $\gamma=1$. This is also the pseudoreflexive characterization in Bohnert Corollary 5.6. In particular the positive polar $F=\operatorname{conv}\{v\}$ is a lattice polygon with primitive vertices containing zero. This argument independently uses residue-class leading terms, not an inference from agreement on a sparse set.

For a counterclockwise edge $v\to w$ in $F$, let its positive width be $k=\gcd(w-v)$ and its local height $h=[v,w]/k>0$, where $[v,w]=\det(v,w)$. Its associated vertex of $P$ has exact denominator $h$. On a facet with primitive normal $v$, parameterize it as $z_0+s(-v_y,v_x)$, where $z_0$ is any lattice point on its unit line. Use positive boundary orientation. For an interval $[a,b]$ its lattice count in dilation $n$, counting segment endpoints with half weight, is
$
 n(b-a)+K(na)-K(nb),\qquad K(x)=\{x\}-1/2\ \text{off integers},\quad K(x)=0\ \text{on integers}.
$
Thus with $D(\theta)$ equal to starts minus ends in phase $\theta\bmod1$, we have $\sum_\theta D(\theta)K(n\theta)=0$ for all $n$. In fact $D(\theta)=D(-\theta)$. To see this, group phases by reduced denominator $h$. For a group indexed by units $u\bmod h$ the Fourier coefficient of $K(nu/h)$ at a primitive frequency $s$ is
$
 \frac{i}{2h}\cot(\pi s u^{-1}/h).
$
This follows from differentiating the finite geometric sum at a nontrivial $h$-th root (the value $K(0)=0$ accounts for the $1/2$ term). The cotangent matrix on odd functions on the units is invertible: each odd Dirichlet character $\chi$ gives the nonzero character transform
$\sum_{a\in(\mathbb Z/h)^\times}\chi(a)\cot(\pi a/h)=2h L(1,\chi)/\pi$, by the symmetric cotangent partial fraction formula and classical Dirichlet nonvanishing, including imprimitive characters. At a divisibility-maximal $h$ among groups whose odd part is nonzero, primitive modes cannot receive any part from groups of nonmultiple denominator. They force that odd part to vanish, contradiction. The cases $h=1,2$ are automatically even. This proves the claimed phase symmetry with exact denominator separation.

At the vertex of $P$ associated to $v\to w$, let $A_0/h$ be the terminal chart numerator on the facet $v$, and $B_0/h$ the initial one on $w$. Both numerators are units and
$
 A_0^{-1}-B_0^{-1}=k\pmod h. \tag{1}
$
Indeed arrange $v=(0,1)$ and $w=v+k(-h,c)$. The first parameter is $-c/h$. Along the common height line in the primal lattice, $v$ and $w$ have residues $c^{-1},c^{-1}+k$ in the oriented $(-h,c)$-coordinate: modulo $h$ they are respectively those multiples of the primitive tangent. For the second facet choose its integral origin $z_0=(x,y)$ with $w\cdot z_0=1$. Its common polar vertex is $(c/h,1)$ and the oriented tangent on $w$ is $(-1-kc,-kh)$. Therefore $B_0\equiv(y-1)/k\pmod h$; the quotient here is integral because the equation of $w$ gives $(1+kc)y\equiv1\pmod{k}$. Substitution gives $c+(1+kc)B_0\equiv0\pmod h$, so $B_0^{-1}=-(c^{-1}+k)$ as stated. The equations in modulus one have their tautological interpretation. In particular the oriented primal height arcs $c^{-1}\to c^{-1}+k$ have even endpoint divergence in each $h$-group: their endpoints are the images of the polar chart phases under $-\mathrm{inv}$, which commutes with negation.

An even-divergence group of such arcs is a union of closed positive circuits after optionally reversing and negating each arc (a lattice reflection of its height chart). For completeness pair incoming and outgoing co-signs at each folded class $\{a,-a\}$: assign half-edge sign $+$ to incoming at $a$ and outgoing at $-a$, and $-$ to the other two. Even divergence gives equal sign counts, so pair opposite signs and follow the resulting circuits in either orientation. When an arc is traversed backwards, reverse-negation makes the endpoint labels agree at each join by the pairing rule. For a self-negating class at $h=1,2$, the unique residue class simply has every arc a loop modulo $h$ and its width is a multiple of $h$ already. Lifting each circuit consecutively on the integer line of height $h$ gives a cone of width $h$ times a positive integer with primitive endpoints, i.e. a $T$-cone subdivided by these primitives. This applies also to already $T$ edges. The degree contribution of each circuit is its width divided by $h$, by the known hyperplane additivity and $T$-cone degree formula. For a smooth cone count its single fixed point contribution as width/height $1$; the other orbits of the toric smooth locus have Euler number zero. The degree of the toric surface is $2\operatorname{area}(P)=B$, so the standard degree formula gives
$
 B=12-\sum_h q_h,\qquad q_h=\frac1h\sum_{E:\,h_E=h}k_E\in\mathbb Z_{>0}. \tag{2}
$

The gcd $d$ of all edge heights equals $1$. At a primitive ray $v$ the unique index-$d$ sublattice containing it is $\{x:[v,x]\equiv0\bmod d\}$; if $d\mid h_E$, it also contains the tangent and next endpoint of that edge. Propagation gives a common lattice $\Lambda$ of index $d$. In $\Lambda$, heights divide by $d$ and widths stay fixed. In its dual lattice, the chart parameter on each polar facet is multiplied by $d$ (normalize its normal to $(0,1)$, so $\Lambda=\{d\mid x\}$); every phase divergence remains even after pushforward. Thus in this dual lattice the same boundary formula gives $B_P(n)=dBn$, and since the normal inequalities have constant one, the resulting Ehrhart function is again polynomial with one interior point. Apply (2) in this lattice, comparing $dB=12-d\sum_h q_h$ with $dB=d(12-\sum_h q_h)$. Hence $d=1$.

For $B\ge11$, (2) allows at most one height and the gcd rule forces it to be one; $P$ is then a lattice polygon and Scott gives $B\le9$. If $B=10$ only two coprime heights are possible, each with $q_h=1$ (the one-height branch fails as before). A singleton height group $h$ would have edge determinant $h^2$. Its endpoints are in the common index-$m$ lattice of the complementary chain, so $m\mid h^2$ forces $m=1$; but total width at height one is one and cannot cover that whole chain. A group of height two also cannot occur, since both endpoint residues are odd in its height chart and its widths are positive even integers, of sum only two. Thus each height is at least three and occurs at least twice.

## 2. Hypothetical ten: the long edge and the two-block obstruction

The lattice hull of $P$ is full dimensional since a line through the interior point meets its boundary in at most two points. Every boundary lattice point of $P$ remains a boundary point of that hull. If the hull had an interior lattice point, Scott would contradict $B=10$; it is therefore hollow. The two-dimensional hollow classification (e.g. [Batyrev–Nill, Theorem 2.5](https://arxiv.org/html/math/0602336#S2)) says width one or equivalent to $2\Delta_2$. The latter has only six lattice points and is excluded. Place the lattice points on rows $y=0,1$, origin row zero. At most two boundary points can initially be on row zero; hence row one supports an edge of $P$, and its dual vertex is $(0,1)$. The two adjacent inequalities constrain the origin row between $-1/p$ and $1/q$ for adjacent Fano ray determinants $p,q\ge3$ (interchange the letters if necessary). Thus there are no boundary points on row zero and all ten are on $y=1$. By an integer shear we write the top interval $[-\alpha,9+\beta]$ with $0<\alpha,\beta<1$. Neither endpoint is integral since its exact denominator is a height at least three. Its length $9<L=9+\alpha+\beta<10$ follows by taking the triangle from the interior origin to this edge and using $2\operatorname{area}(P)=10$. The maximum depth below $y=0$ is at most $\delta/L$, where $\delta=10-L$, by taking the triangle with base that top edge and a lowest point.

In $2P$, no negative rows occur and row zero contains only zero. The triangle from zero to the top base $[0,9]$ already gives 30 lattice points in $2P$, versus the required 31. At row one of $2P$ the possible excesses beyond its $[0,9]$ interval on either side are bounded by $\alpha+1/p,\beta+1/q$ with the appropriate adjacent determinant. Any extra lattice point there would require the corresponding fraction at least $2/3$, forcing an extra lattice point at row two as well. Therefore the single excess point is on row two. Exactly one of $\alpha,\beta$ exceeds $1/2$, equality being excluded by the reduced denominators.

Fold each chart phase by $\theta\mapsto\min(\theta,1-\theta)$. The folded multiplicity on $(0,1/2)$ jumps by $D(\theta)-D(-\theta)=0$ and integrates to the sum of normalized edge lengths $10$, so it is constantly $20$ almost everywhere. For clarity first reflect to $\alpha>1/2>\beta$; the long interval alone has multiplicity $19$ in $J=(\beta,1-\alpha)$ and $20$ outside it: its nine full units contribute $18$, its negative fractional piece contributes one everywhere and another after $1-\alpha$, and its positive piece contributes one before $\beta$. Therefore all other chart intervals, after integer shifts and possible sign reversal, tile the single gap $J$ without interior overlaps. No one interval can cross between two lifts of its closure, because the positive gaps between lifts would then contribute off $J$. The same description holds after later reflection with the lifted gap $J^*=(\beta,1-\alpha)$ entirely in one of the two open halves. Every gap junction, including the two outer points (counting also the long facet's chart endpoint), supplies exactly two endpoint incidences. The number of edges of $F$ of height $h$ is therefore the number of gap junctions of exact denominator $h$.

If the two heights form just two contiguous blocks on $F$, let $Q$ be the determinant of their transition endpoints in one block's order. They belong to both groups' index lattices, so $Q$ is a multiple of the product of the coprime heights. For a multiedge height-$h$ chain, close it by its chord in its common index-$h$ lattice. If its width sum is $w$ and chord lattice length $d_0$, Pick gives $Q/h=2-d_0-2I_{\rm cap}$ since its normalized area is $w-Q/h$ and boundary $w+d_0$. Thus a positive $Q$ is at most $h$. Applying this in the orientation of either chain forces $Q=0$, and the endpoints are opposite primitive vectors $\pm v$. Here the chord length is two, hence both caps are hollow. In coordinates $v=(1,0)$ in the original lattice, each cap's index lattice is $h\mid y$. In the exceptional cap $2\Delta_2$, the boundary length forces $h+2=6$, so $h=4$. Its other vertex has form $(a,2h)$ up to flipping its side, with $a$ odd since both slanted sides have length two in the cap lattice. The two tangents in the original lattice then have transverse absolute coordinate $h=4$ and first coordinates $(a\pm1)/2$, one even; this contradicts their original primitivity. In the width-one case its width direction must vanish on the base of length two. All nonbase vertices are therefore on $y=\pm h$, and the two slanted edges have width one, leaving the outer edge width $h-2$. Consequently $F$ has base rays $(\pm1,0)$, top vertices $(a,\ell),(a+\ell-2,\ell)$ and bottom vertices $(c,-m),(c+m-2,-m)$. The total lengths of the two genuine supporting sides $x=\pm1$ in its polar strip are $4/\ell+4/m-2\le1/3$. Each can contain at most one lattice point, and the row $x=0$ contains only zero. This contradicts ten boundary points.

## 3. The long edge has mixed heights

Extend the two adjacent sides of the long edge to their intersection below zero. The containing triangle has top length $L$ and width $1/p+1/q$ at row zero. Its normalized area bounds $10$ above, yielding
$
 \delta\le\frac{10}{L}(1/p+1/q). \tag{3}
$
If both endpoint heights are $h$ with adjoining widths $a,b$, then $\delta=k/h$ with integer $1\le k\le2$ by (3). If $k=1$ there are only two $h$-junctions, both already at the top endpoints, so the corresponding two $h$-edges of $F$ are adjacent, giving the excluded two blocks. For $k=2$, (3) forces $a=b=1$; the other height-$h$ width is $h-2$. Since there is only one possible interior $h$-grid junction, one further height-$h$ edge supplies all that remaining width, and every one of $t,t+1,t+2$ is a unit modulo $h$, where $J=(t/h,(t+2)/h)\subset(0,1/2)$ after reflection. In particular $h$ is odd. The two top oriented numerators are $-t,-(t+2)$. Writing the other two incidences of the width-one vertices as $e(t+i),u(t+j)$, where $i,j\in\{0,1,2\}$, $e,u=\pm1$, (1) gives the two congruences
$
 t^2+(i-1-e)t-i=0,\qquad t^2+(j+3+u)t+3j+2u=0\pmod h. \tag{4}
$
At each of the three folded junctions there must be exactly two incidences.

Here is the entire finite arithmetic step. For $T^2+aT+b,T^2+cT+d$ compute the integer resultant $(d-b)^2-a(c-a)(d-b)+b(c-a)^2$. A common root mod $h$ forces $h$ to divide it by substitution. The 36 choices in (4) give nonzero absolute resultants $1,4,8,9,11,12,16,25,28,36,64,95,192$, whose odd divisors at least five are just $5,7,9,11,19,25,95$. The sole zero case $(i,j,e,u)=(2,0,-1,-1)$ leaves both remaining incidences of the width-$(h-2)$ vertex folding to $t+1$, forcing $t+1\equiv\pm1\pmod h$ by (1), which is impossible. For the nonzero cases the following table lists every surviving pairing of the two width-one vertices (take the listed moduli, $1\le t<t+2<h/2$, and apply (4), rejecting if an endpoint is used more than twice):
$
\begin{array}{c|c|cccc|c|c}
h&t&i&j&e&u&\text{unassigned folded labels}&\text{possible signed inverse differences}\\
11&2&0&1&1&-1&3,4&1,4,7,10\\
19&2&0&1&1&1&3,4&1,8,11,18
\end{array}
$
Neither row includes $h-2$, required for the last arc. This table is independently replayable by the accompanying short script. Thus the heights at the two ends differ.

Write $\ell<m$ for the heights, $a,b$ for the widths of the incident edges at those heights. The normalized area of the triangle of three consecutive Fano vertices around the long facet is $abL\ell m$, using the oriented tangent determinant (normalize the common vertex to $(0,1)$ and subtract the endpoint slopes). Its area is strictly below $\ell^2+m^2$, the total normalized Fano area by (2). Consequently $m>8\ell$, and $b<m/(8\ell a)$ by $9 a b< m/\ell+\ell/m$. Equation (3) gives $\delta<2/\ell$. Since at least two $\ell$-junctions exist, exactly two do, and they are consecutive on the $\ell$-grid. Both numerators are units on the open folded half-interval, so $\ell$ is odd and at least five. In (3), $a\ge2$ would give $\delta<1/\ell$, contradiction. Hence the two small-height widths are $1,\ell-1$, the first at the long facet. They are not adjacent, by §2, and the boundary between them consists of two nonempty constant-height-$m$ chains.

## 4. The alternating quadrilateral

If both height-$m$ chains are singletons, write the vertices $A,V,C,D$. Retain $V=(0,1)$, normalize the two incident tangents to $t_1=(-\ell,u),\ t_2=(-m,v)$, and write
$
 p=[A,V]=\ell,\quad q=[V,C]=mb,\quad r=[C,D]=\ell(\ell-1),\quad s=[D,A]=md,\quad d=m-b .
$
Here $A=(p,1-u), C=(-q,1+bv)$. Let $D_i=\det(t_{i-1},t_i)>0$ be the four oriented turns, with cyclic indices and $D_2$ at $V$. Each polar edge length is $D_i/(\ell m)$ by the same slope calculation, so $\sum_i D_i=10\ell m$ and $D_2=\ell m L$. Put $X=[A,C]=p+q-bD_2$, $\xi=-X>0$, $Y=[V,D]$. Strict convexity gives $\xi<r+s$. We have $b<m/(8\ell)$, $d>m/2$, $qs>pr$, and $\ell(p+q)<m^2(1/64+1/8)<r+s$. Hence Plücker gives
$
 Y=(qs-pr)/\xi >q-r(p+q)/(r+s)>q-(\ell-1).
$
Because the width $\ell-1$ divides the horizontal displacement $Y-q$, this shows $Y\ge q$. Set $j=(Y-q)/(\ell-1)\ge0,\ \mu=(p+Y)/d>0$; then $t_3=(-j,\rho), t_4=(\mu,\eta)$. The height equations directly give
$
 D_1=m+\mu,\qquad D_3=(\ell-j)/b,\qquad D_4=(jm+\mu\ell)/Y.
$
For example $[A,t_4]=D_1-\mu=m,\ [C,t_3]=bD_3+j=\ell$, and eliminate $D_y$ with $[D,t_3]=\ell,\ [D,t_4]=m$ to get $YD_4=jm+\mu\ell$. In particular $j<\ell$.

At height $m$, let $w=v^{-1}\bmod m$, the starting primal arc residue at $V$ for $t_2$; that edge ends at $w+b$. Let $z$ be the end residue at $A$ from $t_4$; its start is $z-d\equiv z+b$. The two arcs at this height must constitute one circuit after allowing reverse-negation by the pairing argument in §1: each width is in $(0,m)$, so neither can close alone. Keeping the first arc's orientation (reverse-negate both if necessary), either $z=w$ or $z=-w-b$. Since $A\equiv z t_4\bmod m$, $p\equiv z\mu$. Also $X\equiv p(1+bv)$, $Y\equiv-b\mu-p$ mod $m$. In the first case $\mu\equiv pv$ and $X+Y\equiv0$. In the second, $\mu(1+bv)\equiv-pv$, giving $Y(1+bv)\equiv-p$ and $XY\equiv-p^2$. Plücker also gives $XY\equiv pr$, thus $m\mid p(p+r)=\ell^3$, contradicting coprimality. We conclude $\xi\equiv Y\bmod m$.

Multiply the identity $\sum_i D_i=10\ell m$ by $b$ and reduce modulo $m$. The terms $bD_1+bD_2$ are congruent to $b\mu+\xi+p\equiv(b+d)\mu=0$. Thus $m\mid \ell-j+bD_4$. But this quantity is positive and
$
 \ell-j+bD_4=\ell+\frac{b\mu\ell-(\ell-1)j^2}{Y}
 \le \ell+\ell\frac{b\mu}{Y}<2\ell<m.
$
Here $b\mu/Y\le b/d+\ell/(md)<1$ since $Y\ge mb$, $b<m/(8\ell)$ and $d>m/2$. This excludes the quadrilateral.

## 5. A positive-chain cap lemma

For a chain of at least two consecutive $F$-edges of common height $m$, let $\Lambda_m$ be the common index-$m$ sublattice containing the endpoint primitive rays and the primitive edge tangents. At a primitive ray $v$, this lattice is uniquely $\{w:[v,w]\equiv0\pmod m\}$; propagation over the chain proves it is common. In $\Lambda_m$ all its heights are one and all widths unchanged. Close the chain of width sum $w$ by its chord. Let $Q$ be the determinant of the chain endpoints in original lattice orientation, $d_0\ge1$ the chord length in $\Lambda_m$, and $I_{\rm cap}$ the number of interior $\Lambda_m$-lattice points. The convex cap has normalized area $w-Q/m$ and boundary $w+d_0$, so Pick gives
$
 Q/m=2-d_0-2I_{\rm cap}\le1.
$
If $Q>0$ it is an $m$-multiple, so $Q=m,d_0=1,I_{\rm cap}=0$. The two endpoints are a positive basis of $\Lambda_m$. In this basis they are $(1,0),(0,1)$, and every intermediate vertex lies in their positive angular cone because positive endpoint determinant means the chain subtends an angle smaller than $\pi$. Such a vertex $(u,v)$ has $u,v$ positive integers. Pick on the hollow subtriangle formed with the endpoints gives
$
 u+v=\gcd(u-1,v)+\gcd(u,v-1).
$
The summands are at most $v,u$, so $v\mid u-1,\ u\mid v-1$ and $u=1$ or $v=1$. There is at most one intermediate vertex on each line $u=1,v=1$, since the corresponding endpoint is already on that line. If there were one of each, not equal to $(1,1)$, then $(1,1)$ would lie in the interior: it is strictly between $(1,0)$ and $(1,v)$ with $v>1$, and the other two vertices are on opposite sides of this line. If one intermediate vertex equals $(1,1)$, any other such candidate instead makes it a non-extreme point. Thus a multiedge chain with $Q>0$ consists of exactly two edges, and its single intermediate vertex is $k$ times one endpoint plus the other, for an integer $k\ge1$.

## 6. The first large-height chain has positive determinant

Choose the right end of the long edge to have height $\ell$, reflecting with the integral map $(x,y)\mapsto(9y-x,y)$ if necessary. This swaps $\alpha,\beta$ while preserving the lifted gap description. In counterclockwise order write the Fano vertices schematically
$
 A,\quad V=(0,1),\quad \underbrace{B,\ldots,C}_{\text{edges from }V\text{ to }C\text{ of height }m},\quad D,\ldots,A,
$
with $A\to V$ of height $\ell$ and width one, $C\to D$ of height $\ell$ and width $\ell-1$, and $D\to\cdots\to A$ the other height-$m$ chain. The first edge $V\to B$ has width $b$, possibly $C=B$. The exact normals are
$
 A=(\ell,1-\ell(9+\beta)),\qquad B=(-mb,1-mb\alpha).
$
All of $F$ lies in $y+(9+\beta)x\le1$, the oriented halfplane of $A\to V$. If $Z=(x,y)\in F$ with $x>0$, the normalized area of the triangle $V,B,Z$ is at least
$
 mb(1-y+\alpha x)\ge mb Lx.
$
The entire normalized area of $F$ is $\ell^2+m^2$, by summing the consecutive determinants, hence $mb Lx\le\ell^2+m^2$ for every such vertex. The chain $V\to\cdots\to C$ lies in the sublattice $m\mid x$, so it has no positive $x$ coordinate: $x\ge m$ would contradict $L>9$.

If $C_x=0$, primitivity and $C\ne V$ give $C=(0,-1)$, so $D_x=[C,D]=\ell(\ell-1)$. The preceding area bound, $L>9$, and $m>8\ell$ imply $m>(64/65)9 b\ell(\ell-1)>8b\ell(\ell-1)$, in particular $mb>\ell^2$. We now rule out this case at dilation $\ell$.

First observe that each of the two actual $\ell$-vertices of $P$ must have one chart incidence at each of the two folded $\ell$-junctions: if one had both incidences at the same folded phase, so would the other. For an edge of $F$ of height $h$, width $w$, and two oriented parameter numerators $A_0,B_0$ modulo $h$ at its polar vertex, we have $A_0^{-1}-B_0^{-1}\equiv w\pmod h$ (equation (1)). If both incidences are at one folded phase $r/h$, the residues are $r,\pm r$ up to sign; a nonzero width $\pm1\bmod h$ forces opposite signs and then $r\equiv\pm2\bmod h$. Consequently both $\ell$-junctions would have that same folded phase, impossible.

In the lifted interval $J^*$ the outer $\ell$-junction is $\beta=t/\ell$ and the inner one is $(t+1)/\ell$. The right endpoint of the long facet has oriented phase numerator $-t$, because the oriented tangent on the top edge points to the left. The other incidence there is $e(t+1)$, $e=\pm1$, by the preceding paragraph. Width one gives $e/(t+1)+1/t\equiv1\pmod\ell$, i.e.
$
 t^2-et-1\equiv0\pmod\ell.
$
In particular $t-1$ and $t+1$ are units modulo $\ell$ (substitute $1,-1$ at any prime divisor). Also $\alpha<\alpha_0=(\ell-t-1)/\ell$ strictly.

Consider $\ell P$. The triangle $\operatorname{conv}((0,0),(0,\ell),(9\ell,\ell))$ is contained in it, and by adding row sizes its lattice count is $(9\ell^2+11\ell+2)/2$. The required number of additional lattice points is thus $\ell(\ell-1)/2$ because $E_P(n)=1+5n(n+1)$. There is no negative integral row: the triangle formed by a lowest point of $P$ and the long edge bounds the depth by $\delta/L<2/(9\ell)$. At row zero the inequalities from $D_x=\ell(\ell-1)$ and $B_x=-mb$ leave only $(0,0)$. At any other integer row $1\le y\le\ell$, the inequalities from $B,A$ respectively bound the number of possible extra points on the left and right by
$
 \left\lfloor\alpha y+\frac{\ell-y}{mb}\right\rfloor,\qquad
 \left\lfloor\frac{t y+\ell-y}{\ell}\right\rfloor .
$
The left bound is at most $\lfloor\alpha_0 y\rfloor$, because for $y<\ell$ the possible upward perturbation is less than $1/\ell$, and it is at least one less at $y=\ell$ since there $\alpha_0\ell$ is integral. The right bound is $1+\lfloor(t-1)y/\ell\rfloor$. The sum of these two unperturbed bounds is exactly $\ell(\ell-1)/2$: for $1\le y<\ell$, the floor sums for the two unit multipliers $\ell-t-1,t-1$ are $(\ell-t-2)(\ell-1)/2$ and $(t-2)(\ell-1)/2$, by pairing $y,\ell-y$; at $y=\ell$ the two bounds total $\ell-1$. The strict loss at the top row contradicts the required count. Therefore $C_x<0$, and $q=[V,C]=-C_x\ge m$.

## 7. The final five-vertex contradiction

Write $r=[C,D]=\ell(\ell-1)$, $s=[D,A]$, and $X=[A,C]$. The top slice of the triangle defined by $A,V,C$ has length $L_C=(\ell+q-X)/(\ell q)$, and contains the top slice of $P$, so $L\le L_C$. Since $A,C,D$ are strictly positively oriented as vertices of $F$, $X+r+s>0$. Thus
$
 L<\frac{\ell^2+q+s}{\ell q}.
$
If the second height-$m$ chain $D\to\cdots\to A$ has at least two edges, the cap lemma gives $s\le m$. Because $q\ge m$, this would yield $L<2/\ell+\ell/m<9$. Its only edge is therefore $D\to A$, of width $d$ and $s=md$. If the first chain is also a singleton, this is the excluded quadrilateral. Otherwise the cap lemma gives $q=m$ and one intermediate vertex
$
 B=kV+C\quad\text{or}\quad B=V+kC,\qquad k\ge1.
$

Now $L>9$ in the last strict bound gives $d>9\ell-1-\ell^2/m>8\ell$. Put $\xi=-X>0$ (since $L_C\ge L>9$) and $Y=[V,D]$. Plücker gives $Y=(ms-\ell r)/\xi$; the numerator is positive by $m>8\ell,\ d>8\ell$, and $\xi<r+s$. Consequently
$
 Y>m-\frac{r(m+\ell)}{r+s}>m-(\ell-1),
$
where the last inequality follows from $r=\ell(\ell-1)$ and $s=md>8m\ell$. Because $C_x=-m,D_x=-Y$ and the width of $C\to D$ is $\ell-1$, that width divides $Y-m$. Thus $Y\ge m$. Let $j=(Y-m)/(\ell-1)\ge0$ and $t_3=(D-C)/(\ell-1)$; its first coordinate is $-j$ and $[C,t_3]=\ell$. If $B=kV+C$, the primitive incoming tangent at $C$ is $-V$, of turning determinant $[-V,t_3]=-j\le0$. If $B=V+kC$, the edge $B\to C$ has width one (indeed $[B,C]=m$ and its height is $m$). Its incoming tangent is $-V-(k-1)C$, giving turn $-j-(k-1)\ell\le0$. Both contradict the strictly positive turns of the convex polygon $F$.

This excludes every $B=10$ case and completes the theorem.

**Reproduction.** Run `node verify-pip-nine-point-bound.js` to reproduce the exact finite modular table in §3. It tests 36 quadratic pairs and 66 unit inputs supported by the resultants. All other cases are treated in the text.

**Separate construction.** [The seven-boundary families](INFINITE-SEVEN.md) show that the missing boundary count in the known unbounded-denominator triangle constructions is realized with unbounded denominators by both quadrilaterals and pentagons.
