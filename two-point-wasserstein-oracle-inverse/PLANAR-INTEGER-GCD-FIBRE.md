# Exact planar convex-position fibre of an integer-mass two-point Wasserstein oracle

Author proof; independently checked. In R², known n distinct points in STRICT convex position (all vertices of convex hull, no three collinear), uniform weights. Fixed integer 1≤k≤n−1, target mass β=k/n. From all scalar squared W2 costs to βδ_a+(1−β)δ_b, classify whole fibre WITHIN strict convex-position n-point competitors by gcd(n,k): after cyclic labeling, per-residue translations with one exact sphere equation. If gcd1, unique among convex-position rivals; if gcd>1 and residue centroids not all equal (generic), local true fibre dimension 2gcd−3. In particular even median n≥4 gives generic n−3-dimensional continuous non-identifiability, not merely reflection. No claim excludes nonconvex-position competitors. This is independent of d≥3 generic pair-complete proof (which fails in plane). n=2 trivial, n=1 no nontrivial integer k. 

Prior: classical k-set polygon (Edelsbrunner–Valtr–Welzl, Andrzejak–Fukuda WADS1999 DOI10.1007/3-540-48447-7_1); planar halving segments in convex position form opposite matching for even n, and general halving graph components already studied in *Connected Components of Underlying Graphs of Halving Lines*, arXiv:1304.5658. Koshevoy–Mosler 1997 zonoid trimming; no firstness for consecutive k-sets or disconnected halving graph. New point exact W2-observation fibre including second raw moment (gcd shifts and sphere constraint), actual continuous aliases.

## 1. Oracle recovers Z_k, mean, second raw norm moment

Companion MEDIAN.md §2 gives for any β and s=nβ:
 O(a,b)=Q+β|a|²+(1−β)|b|²−2b·c−(2/n)h_{Z_s}(a−b),
c=mean x_i, Q=n^{-1}sum|x_i|², Z_s={Σ t_i x_i:0≤t_i≤1, Σt_i=s}. Thus exactly these three objects equivalent to full scalar oracle. For integer k, Z_k convex hull of size-k subset sums. Label strict polygon x_0,...,x_{n−1} counterclockwise cyclic indices.

## 2. Exact k-sum polygon vertices and true boundary order

Every strictly exposed maximizer subset of k points is consecutive in cyclic order, since half-plane line intersects boundary of convex polygon in two places and one side contains a connected arc of vertices. For generic normal no projection ties, top k unique. Conversely every consecutive block S_i={x_i,...,x_{i+k−1}} is strictly separable from others by a line joining interior points of the two edges flanking the block, (x_{i−1},x_i) and (x_{i+k−1},x_{i+k}); these edges distinct for 1≤k<n and n≥3. Convex strict polygon chord between such boundary points has interior in polygon; no vertices on its line (otherwise line would intersect boundary at extra point/segment), two boundary arcs strictly on opposite sides. Thus each block is unique maximizing subset for some normal. Its sum
 v_i=x_i+...+x_{i+k−1}
 is distinct exposed vertex: if any other subset has same sum, objective would tie despite strict unique subset maximizing. Every polytope vertex exposed by open set of normals (Z_k dimension2 once n distinct vertices n≥3); choose generic normal to get a consecutive top-k. Hence exactly n distinct vertices v_i.

Moreover line through x_i and x_{i+k} has exactly intermediate k−1 vertices strictly on one side and n−k−1 on other (strict no3 collinear, cyclic chord), choose normal so intermediate block is strictly above the equal tie. Threshold tied pair r=1, so exposed face is exactly segment [v_i,v_{i+1}], with edge vector
 e_i^k=v_{i+1}−v_i=x_{i+k}−x_i.
No additional tied vertices, no spurious edge or degeneracy. n distinct edge segments form actual cycle of n-vertex polygon. Order v_i is counterclockwise as x_i: for 2≤k≤n−2 successive edge vectors are diagonals x_i→x_{i+k}, x_{i+1}→x_{i+k+1} of strict convex quadrilateral in CCW order (endpoints alternate), cross product positive since diagonals intersect and their directions have positive oriented turn (e.g. determinant sign from orientation of triangle first diagonal and second endpoint); hence successive polygon edges CCW. For k=1 direct v_i=x_i; for k=n−1, v_i=total−x_{i−1}, rotation π preserves CCW. Thus common Z_k for convex-position rivals allows aligning v_i by cyclic rotation of labels only, or choose consistent CCW labeling from outset. No arbitrary reordering of v polygon.

## 3. Exact affine kernel and full convex-position fibre

Let Y same n distinct strictly convex vertices with same oracle, so mean, Q, and Z_k same. Label Y counterclockwise, align v polygon by cyclic shift. Let w_i=y_i−x_i. True edge identities imply
 w_{i+k}=w_i for all i mod n.
Let g=gcd(n,k). Cycles of step k on Z/n exactly residue classes mod g, so w_i=w_r for r=i mod g. Equality of actual v_i sums (not just increments) equivalent to
 (k/g) Σ_{r=0}^{g−1} w_r=0,
because any consecutive k indices contain each residue k/g times. Thus Σw_r=0, also exactly common mean condition. Conversely for any such shifts, if y_i=x_i+w_{i mod g} remain strict convex position in this cyclic order, their consecutive block sums equal original v_i, so SAME Z_k, and mean unchanged. No further oracle constraint except Q.

For each residue class r, m=n/g points, let c_r=(1/m)Σ_{i≡r}x_i, c global mean =g^{-1}Σ c_r, q_r=c_r−c (Σ q=0). Then
 Q_Y−Q_X=(1/g)Σ_r (2 c_r·w_r+|w_r|²)
 = (1/g)(Σ_r |q_r+w_r|²−Σ_r |q_r|²),
using Σw=0. So full fibre within ordered convex chamber is exactly
 Σw_r=0,  Σ|q_r+w_r|²=Σ|q_r|²,  and all shifted points retain original strict convex cyclic order.
For an arbitrary convex-position rival, cyclic alignment above puts it in such description (up to relabeling); no additional branch necessary. This is an exact necessary and sufficient parametrization, not just derivative/infinitesimal ambiguity. May include configurations far away that continue to obey strict cyclic order; global topology not claimed simple beyond this intersection.

## 4. Dimensions and examples

If g=1 then Σw=0 implies w=0, UNIQUE within convex-position n rivals. If g>1, the vector space Σ w=0 dimension2g−2. Translation by q lies within same space; norm equation is sphere of radius R=(Σ|q_r|²)^1/2 in that space. If R=0, sphere degenerates to w=0, still single solution. If R>0, sphere dimension2g−3, and actual original configuration w=0 lies on it. Strict convex vertex order is open in labeled coordinates (all oriented triples strict, signs persist under small shifts); small sphere neighborhood around w=0 thus all legitimate, genuine local 2g−3-dimensional solution manifold. Distinct labels in small disjoint vertex neighborhoods prevent permutation quotient removing continuous freedom. q=0 is a proper linear condition for g>1 (residue-centroid equalities affect independent vertex changes), so R>0 generic within open strict convex-position region.

For even n=2m≥4, k=m (half target) gives g=m and local dimension n−3. Here residue classes are opposite vertex pairs, fixed pair differences; Z_m centered zonotope built from opposite pair half-differences (each consecutive half-block chooses one of each pair), and second moment constraint exactly sphere of pair midpoints. Thus continuous families of true planar convex point clouds have identical complete equal-weight two-site W2 data, not only centered reflection. n=2,k1,g1 just mean/difference, reflection same unordered pair, no continuous ambiguity. n=1 no k. For k=1 or n−1, g=1, uniqueness aligns ordinary convex hull support. Other integer masses depend on gcd.

No claim outside convex-position rival model (nonconvex k-set polygon may have same number n of vertices), unknown n, nonuniform source weights, higher dimensions, or noise stability. Noninteger target mass separate follow-up can potentially break these exact integer gcd fibres.
