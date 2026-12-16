# The tree–even-cycle conjecture for nontrivial trees

**Theorem.** Let $T$ be a finite tree with at least two vertices and let $k\ge2$. If $\operatorname{diam}(T)+k$ is even, then
$
\operatorname{aw}(T\square C_{2k},3)=3.
$
This proves the nontrivial-tree version of Miller–Warnberg's Conjecture 5.2 in *Australasian Journal of Combinatorics* 87(1) (2023), pp. 24–40, [p. 38 of the journal PDF](https://ajc.maths.uq.edu.au/pdf/87/ajc_v87_p024.pdf#page=15). It is the item labelled Conjecture 2 in [arXiv:2205.11621v1, §5](https://arxiv.org/html/2205.11621v1#S5).

An exact 3-coloring uses all three colors. A 3-term progression is an ordered triple $(a,b,c)$ of distinct vertices with $d(a,b)=d(b,c)$. The center $b$ need not be on a shortest path from $a$ to $c$. Cartesian distances add, so $\operatorname{diam}(T\square C_{2k})=\operatorname{diam}(T)+k$. A path in a tree is isometric: distances between any two of its vertices agree with their distances in the tree. Its product with the full cycle is consequently isometric as well, so an exact coloring restricted to such a product gives valid progressions in the whole graph.

### Proof

We use [Miller–Warnberg, published Theorem 3.8, p. 35](https://ajc.maths.uq.edu.au/pdf/87/ajc_v87_p024.pdf#page=12): for $m\ge2$, the product $P_m\square C_{2k}$ has $\operatorname{aw}(\cdot,3)=3$ when $m-1+k$ is even. In particular the result for $T=P_2$ is already known. Assume $|T|\ge3$, and suppose an exact 3-coloring of our product has no rainbow progression. Write $F_v=\{v\}\square C_{2k}$ for the cycle fiber over $v$.

**Each internal fiber has the same single color.** If a positive-length tree path with $s$ edges sees all three colors in its product with the cycle, the quoted theorem implies that $s+k$ is odd. Extending that path by one edge at either end would give an exact 3-coloring of an even-diameter path–cycle product, which is impossible. The tree-path endpoints must therefore be leaves. Each vertex of $T$ lies on a length-one path and a length-two path, and one of these gives an even-diameter subproduct, so no single fiber can use all three colors. If a non-leaf fiber used two colors, the path from it to a fiber exhibiting the third color would have a non-leaf endpoint and see all three, again impossible. Adjacent non-leaf fibers also cannot have different colors: starting from a fiber of the third color, choose the far endpoint of their edge (the one in the other component upon deleting the edge). The intervening path sees all three and ends at a non-leaf. The non-leaf vertices induce a connected tree, so their fibers are all monochromatic in the same color, red.

Call the other two colors blue and green. They occur only over leaves, and never both in the same fiber: otherwise the path from that leaf to its red non-leaf neighbor contradicts the leaf-endpoint conclusion. Fix any blue $x=(u,i)$ and green $y=(v,j)$. Put $s=d_T(u,v)\ge2$ and $\ell=d_{C_{2k}}(i,j)\le k$. If $\ell<k$, take $w$ immediately before $v$ on the $u$-$v$ path and take a cycle coordinate $j'$ at distance $\ell+1$ from $i$. The vertex $z=(w,j')$ is red, and
$
d(x,z)=(s-1)+(\ell+1)=s+\ell=d(x,y).
$
This rainbow progression centered at $x$ is impossible. Thus each blue–green pair is cycle-antipodal. Antipodes in the even cycle are unique, so all blue vertices share one coordinate $i_0$, and all green vertices share its antipode $j_0$. All other coordinates are red throughout the product.

**Each blue–green pair lies over a tree diameter.** For the above pair $d(x,y)=s+k$. If there were a tree vertex farther than $s$ from $u$, take one at distance $s+1$ along a shortest path to it. Pair it with a cycle coordinate at distance $k-1$ from $i_0$; since $k\ge2$ this is neither $i_0$ nor $j_0$. The resulting red vertex has distance $s+k$ from $x$, impossible. Reversing the roles gives $\operatorname{ecc}_T(u)=\operatorname{ecc}_T(v)=s$.

To see why this forces $s=\operatorname{diam}(T)$, project arbitrary $a,b$ onto the $u$-$v$ path. Order their projection positions $p\le q$ measured from $u$, and let $\alpha,\beta$ be their distances from the path. The two eccentricity bounds give $\alpha\le p$ and $\beta\le s-q$, by measuring from $v$ to $a$ and from $u$ to $b$, respectively. Hence the walk through the projections has length at most $s$:
$
d_T(a,b)\le\alpha+(q-p)+\beta\le s .
$

Finally $s+k$ is even by hypothesis. On a shortest arc from $i_0$ to $j_0$ take the point at distance $\lceil k/2\rceil$ from $i_0$, and on the tree path take the point at distance $\lfloor s/2\rfloor$ from $u$. Their product is red, since the chosen tree point is internal, and has distance $(s+k)/2$ from both $x$ and $y$. The two lengths have the same parity, so the floor and ceiling add exactly as required. This works already at $s=2$ and $k=2$. It contradicts the assumed coloring. With fewer than three colors a rainbow 3-AP is impossible, proving the exact value.

### Scope and prior results

The printed conjecture does not state $|T|\ge2$, but its next sentence invokes the even-cycle analogue of Theorem 4.1, whose graph factor explicitly has at least two vertices. With a singleton included literally the statement is false: $K_1\square C_{12}=C_{12}$ has diameter 6 but $\operatorname{aw}(C_{12},3)=4$, by [Butler et al., arXiv:1404.7232, Theorem 1.6](https://arxiv.org/abs/1404.7232), and the cycle identification in Miller–Warnberg Theorem 1.1. This is an old boundary example, not a new counterexample. A concrete rainbow-free exact 3-coloring colors 0,6 blue; 3,9 green; and every other residue red: in a cyclic progression, if two terms are divisible by 3 then so is the third. The correspondence uses the two opposite directions from the middle cycle vertex, not necessarily a shortest path between the endpoints.

Path factors are known from Miller–Warnberg Theorem 3.8. Trees with three vertices pairwise at diameter distance are also already covered for any nontrivial connected second factor by [Berikkyzy et al., EJGTA 14(2) (2026), Theorem 3.6](https://www.ejgta.org/index.php/ejgta/article/view/2018/0) ([preprint arXiv:2310.20462v1, Theorem 3.4](https://arxiv.org/html/2310.20462v1)). There is additional overlap obtained by combining [Berikkyzy–Miller–Warnberg, AJC 94(1) (2026), Theorem 1.3 and Corollary 1.4](https://ajc.maths.uq.edu.au/pdf/94/ajc_v94_p201.pdf#page=3) with [Ansaldi et al., arXiv:2612.22574v1, Lemma 5.1](https://arxiv.org/html/2612.22574v1#S5): if $\operatorname{aw}(T\square P_{k+1},3)=3$, replacing the isometric semicircle by the full $C_{2k}$ also gives 3. This covers $C_4$ for all even-diameter $T$ (because $P_3$ is weakly non-3-peripheral), and covers weakly non-3-peripheral trees in the compatible parity for all $k$. Those conditions do not give the full theorem: the tree–path test may give 4 for strongly non-3-peripheral $T$ if $k\ge3$. The new scope is a uniform argument covering the remaining trees as well, not the known subfamilies separately. No claim is made here about odd product diameter or about replacing the tree by an arbitrary connected graph.

*AI provenance: developed with AI assistance and independently checked by another AI agent. Not human peer reviewed.*
