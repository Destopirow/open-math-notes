# Same-width slab nerves realized by congruent oblate ellipsoids

**Transfer theorem.** Fix $d\ge2$. Any finite family of slabs
$
F_i=\{(x,z)\in\mathbb R^{d-1}\times\mathbb R:\ |z-a_i\cdot x-b_i|\le W\},\qquad W>0,
$
has exactly the same nerve as a family of mutually congruent compact ellipsoids of revolution in $\mathbb R^d$, with one short semiaxis and $d-1$ equal long semiaxes. The common halfwidth $W$ is vertical, not the perpendicular Euclidean halfwidth. No general claim for arbitrary vertical halfwidths is made.

For each nonempty index set $I$, the minimum maximum residual $\rho_I=\min_{x,z}\max_{i\in I}|z-a_i\cdot x-b_i|$ is the $\ell_\infty$ distance from $b_I$ to the linear image of $(x,z)\mapsto(z-a_i\cdot x)_{i\in I}$. This image is closed in finite dimension, and a closest point exists by restricting a minimizing sequence to a bounded closed ball. Thus $I$ is a face precisely when $\rho_I\le W$. If there are nonfaces, choose $W'$ with $W<W'<\min_{\text{nonface }I}\rho_I$, which is possible by finiteness. If there are none, take any $W'>W$. Widening every slab to $W'$ keeps the original nerve and gives a strict witness for every face. If all original faces already have strict witnesses, we may instead take $W'=W$.

Choose such a witness for each maximal face, and let $w<W'$ be the largest absolute residual of a witness in any slab belonging to its assigned face. Choose $r$ with $w<r<W'$. The common horizontal stretch $(x,z)\mapsto(Lx,z)$ replaces $a_i$ with $a_i/L$ and preserves all intersections. For sufficiently large $L$, $r s_i<W'$ for every $i$, where $s_i=(1+\|a_i\|^2/L^2)^{1/2}$. Put $u_i=(-a_i/L,1)/s_i$, $c_i=(0,b_i)$, and let $\Pi_i$ be the orthogonal projection onto $u_i^\perp$. Take the ellipsoid
$
\frac{|u_i\cdot(y-c_i)|^2}{r^2}+\frac{\|\Pi_i(y-c_i)\|^2}{A^2}\le1
$
with one common $A>r$. It lies in its stretched width-$W'$ slab, since its perpendicular extent is $r$, hence it creates no nonface. At every transformed assigned witness, its first term is at most $(w/r)^2<1$. Choose $A$ large enough to make the remaining tangential term less than $1-(w/r)^2$ for all the finitely many incidences. Every maximal face and hence every face survives. If $W'=W$, the ellipsoids lie inside the respective stretched **original** slabs. Without strictness the nerve theorem still holds, but this stronger inward construction is not claimed. Distinct defining planes give distinct ellipsoids, or repeated labeled planes may be kept with repeated representatives (and tiny center perturbations are possible using the strict margins).

**Point piercing.** The piercing number of a finite family equals the minimum number of nerve faces whose union covers the vertex set. A piercing point determines a face, and each face in such a cover supplies one common point. Consequently, exact nerve equality preserves piercing, the $(p,q)$ property and the depth.

**Keller's bounds for the narrower body class.** In [Keller, arXiv:2611.29166v1, Theorem 1.1 and §§3–5](https://arxiv.org/html/2611.29166v1), $a_i,b_i$ are sampled independently and uniformly in the coefficient cube and $W=1/n$ is a common **vertical** halfwidth. The source proves the necessary $(p,q)$ subfamily bounds and global depth $O_d(\log n/\log\log n)$ for these slabs (or for their compact truncations for subfamily bounds, which implies the same $(p,q)$ property for the original slabs). The internal narrower tubes in §5 produce witnesses, not a change to the sampled slab width. Transferring the untruncated slab nerve gives congruent oblate ellipsoids requiring
$
\Omega_d\!\left(\frac{p^d\log\log p}{(\log p)^{\max\{3d+1,d^2\}}}\right)
\quad(q=d+1),
\qquad
\Omega_{d,q}\!\left(\frac{p^{(q-1)/(q-d)}\log\log p}{(\log p)^{3d+1}}\right)
\quad(q\ge d+2)
$
piercing points, for fixed $d,q$ and sufficiently large $p$. The exponents, random sampling, depth, and container arguments are Keller's; the contribution here is only their transfer to congruent smooth bodies and the general exact slab-nerve realization. No improvement to unrestricted bounds or resolution of the tightness question is claimed. As a direct check of the stronger inward transfer for this source, conditional on the slopes, $b_I$ has a density. The distance to the corresponding linear image is homogeneous, and its level set at $1/n>0$ meets every ray in at most one point, hence is null by polar integration. Almost surely no subfamily is exactly critical.

**Common-scale aspect-ratio limitation.** For any finite congruent ellipsoid family with common inner/outer radii $r,R$ and $\kappa=R/r$, a $(p,q)$ property with $q\ge2$ implies $\tau\le(p-1)(1+4\kappa)^d$. In fact a maximal disjoint family has size at most $p-1$. Every object meets one from this packing and its center is within $2R$ of the packing center. An $r$-net of that $2R$-ball needs at most $(1+4\kappa)^d$ points, from a maximal $r$-separated set and disjoint interiors of its $r/2$ balls in the $(2R+r/2)$-ball. One of those net points is in the inner ball of each assigned ellipsoid. Thus the unbounded aspect ratio in the superlinear lower-bound application cannot be removed. This argument uses common radii within a family; it is not a claim about arbitrary-scale sets with only a shared aspect-ratio bound.
