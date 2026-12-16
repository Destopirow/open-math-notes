# The subcubic-complement unimodality theorem is sharp

Kishore [1, Theorem 1] proves that the zero-forcing polynomial of every graph whose complement has maximum degree at most three is unimodal. We show that, for every n≥75, there is a connected graph G on n vertices with Δ(overline G)=4 whose zero-forcing polynomial is not unimodal. For the unmodified Fano construction below the analogous all-orders statement starts at n=81. Both constructions and coefficient counts are elementary and need no computation.

For a finite simple graph G, let c_j count initial white j-sets whose complements are zero forcing, under the usual rule that a blue vertex with exactly one white neighbor can force it. It is enough to show c_2>c_3<c_4: the polynomial coefficients appear in reverse order, which preserves unimodality.

## The extension counts

Let C be a graph on 14 vertices, with neither C nor H=overline C having isolated vertices. Form F=C ⊔ 30K_2 ⊔ zK_1 and take G=overline F, of order n=74+z. Let b_j denote the number of successful j-sets in H. Among these let a_j count those contained in the open C-neighborhood of some vertex. The following is a direct specialization of Kishore's join rule [1, Lemma 6]; we give the short argument to fix the counting conventions:
$
 c_2=b_2+\binom n2-\binom{14}{2}-30-\binom z2,\qquad
 c_j=b_j+(n-14)a_{j-1}\quad(j\ge3).
$
A white pair succeeds exactly when some third vertex is adjacent to exactly one of the pair, since after the first force there are no isolated vertices in G. Inside the core this tests the same property in H. Outside the core the failed pairs are the endpoints of the 30 matching edges in F and pairs of F-isolates. Across the core and its exterior every pair succeeds: a core white vertex has a neighbor in C, distinguishing it from any exterior white vertex.

For at least three whites, a first forcer must have all but one white vertex in its F-neighborhood. Two white endpoints of a matching edge of F are twins in G and can never be cleared while both remain white. Thus a successful set with an exterior white vertex consists of exactly one exterior white vertex and a core subset S contained in a C-neighborhood; the core forcer clears the exterior white first. Conversely any witnessing C-neighbor of all S clears the exterior white and leaves S. If only core whites remain, exterior vertices cannot help until a singleton is left, and H has no isolated vertices, so a singleton can already be cleared within H. This proves the formula, including the sets entirely in the core. We have c_0=1 and c_1=n.

## The punctured Fano core

Take the seven points and seven lines of the Fano plane. Write P and L for the two vertex classes, and put a C-edge between a point and a line if they are *not incident*. Initially all neighborhoods have size four, two distinct C-neighborhoods contained in the same class meet in two vertices, and each pair in the same class is in exactly two such neighborhoods. For example, two points lie on five different lines in total, so two lines avoid both; the statement for line pairs is dual. A concrete list of the Fano lines is {i,i+1,i+3} mod 7 over the seven i. The ordered differences of {0,1,3} cover all nonzero residues once, giving the incidence axioms directly. Write A for the four-point neighborhood of a distinguished line λ, and choose p*∈A. Delete the three C-edges from λ to A\{p*}, leaving N_C(λ)={p*}. All other line neighborhoods are unchanged. The neighborhoods of the three removed points shrink to size three and all other point neighborhoods have size four. In particular C has no isolated vertices and still has maximum degree four. The two classes are cliques in H, so H has no isolated vertices. The graph G is connected (indeed its core and exterior are completely joined).

**Pairs and triples.** Every pair in H succeeds. For same-class pairs the C-neighborhoods are distinct: in the point class each has size at least three and intersections are at most two; in the line class the one singleton is distinct from the six size-four neighborhoods. For a pair across the classes, choose a C-neighbor of the point different from the given line; this distinguishes the pair. Thus b_2=91.

A successful triple needs a blue center in C adjacent to exactly two of its vertices. All three-point triples succeed: if one of their pairs is not contained in A, it has two centers and the triple can have at most one, giving the first force. If the triple is contained in A, every pair still has one center but no center contains the entire triple, since distinct original neighborhoods of size four meet in two and λ was shrunk. All three-line triples also succeed: choose two of the lines other than λ, giving two centers before or after puncturing, and again at most one center for the entire triple. In either case the remaining pair succeeds.

For two points and one line, a first force exists precisely when the point pair has a center other than the white line. The only failures are the six pairs in A with their unique remaining center as the white line. For two lines and one point, line pairs not containing λ remain supported twice. Of the six containing λ, three are supported only at p* and three are unsupported (p* is adjacent to exactly four lines in C, including λ). This gives 3+3·7 failures. Consequently
$
 b_3=\binom{14}{3}-6-3-3\cdot7=334.
$
All 21 point pairs are supported; the supported line pairs number 15+3, so a_2=39. A supported triple has a unique center. The six size-four line neighborhoods give 24 supported point triples. The four size-four and three size-three point neighborhoods give 16+3=19 supported line triples. All same-class triples succeed, so a_3=43.

**Four whites.** Split 2+2 cannot start. A split 3+1 starts precisely when the same-class triple is supported and its unique center is not the singleton. It then leaves a successful same-class triple. This contributes 6a_3=258.

For the same-class counts, recall the original unpunctured neighborhoods. On each side exactly 28 triples are contained in one of these size-four blocks (four per block and no repetitions). The seven remaining triples are the Fano lines of that side: on the point side these are the sets of points of a line, and on the line side the three lines through a point. They cannot lie in a block, and this accounts for all missing triples. No 4-set contains two of these Fano triples, as two Fano triples intersect in one vertex. Consequently among same-class 4-sets originally exactly the 28 nonblocks can start a force: they contain supported triples, and no supporting center contains the whole 4-set. The original seven blocks cannot start because their center sees all four and each other center sees at most two.

- On the point side the only change is the loss of support for triples inside A. A nonblock 4-set originally had at least three supported triples and loses at most one, since it meets A in at most three points. The original blocks still cannot start (including A, whose old center now sees one). Thus this side still contributes 28.
- On the line side three old blocks shrink to size three: those centered at the three removed points. Exactly these old blocks become successful, as their old center now sees exactly three. Consider an old nonblock 4-set W. If it omits λ it cannot be harmed. If it contains λ, the triple W\{λ} is unaffected. Only if that triple was unsupported can W lose all its support. Then W\{λ} consists of the three lines through some point p not incident to λ, so p∈A. The other three triples of W were supported, by three distinct points of A\{p}: their centers belong to A since each triple contains λ, cannot equal p since each contains two lines through p, and are distinct since a common center for two such triples would contain all of W. Their support is lost all at once exactly when these centers are the three removed points, i.e. p=p*. So one old nonblock is lost and the line side contributes 28+3−1=30.

A first force in a same-class 4-set leaves a successful same-class triple. Hence b_4=258+28+30=316. No successful 4-set is supported, since any such set would be an unchanged size-four block, which cannot start. Thus a_4=0. A white 5-set in H could succeed only by clearing one vertex and leaving a successful supported 4-set, so b_5=0. Maximum degree in F then gives c_j=0 for j≥6 as well.

## The strict dip

Substitute n=75, z=1 into the extension counts:
$
 c_2=2745,\qquad c_3=334+61\cdot39=2713,\qquad c_4=316+61\cdot43=2939.
$
When n is increased by one by adding another F-isolate, the respective increments are 74, 39, and 43. Both strict inequalities persist for every n≥75. In conjunction with [1, Theorem 1] this proves the exact maximum-complement-degree threshold.

For comparison, if no Fano edge is removed, all 91 pairs and 364 triples succeed, by the same first-move tests with each same-class pair now supported twice; a_2=42 and a_3=56 (the seven Fano triples on each side remain unsupported, though successful). The same 4-set reasoning gives 28+28 same-class successes and 6·56 mixed successes, so b_4=392 and a_4=0. At n=81, z=7 the counts are c_2=3189, c_3=3178 and c_4=4144, with successive increments 74,42,56. This yields the simpler unpunctured n≥81 construction. Neither bound is claimed to be the minimum order among graphs with complement degree four.

## References and scope

[1] Anirudh Kishore, *Zero-forcing polynomials of complements of subcubic graphs and of graphs built by unions and joins*, arXiv:2612.21558v1 (2026), https://arxiv.org/html/2612.21558v1. Theorem 1 gives the subcubic direction, and Lemma 6 formalizes the join count used above. His §3 examples violate log-concavity (not unimodality) inside the subcubic-complement class. The order-17 witness for §5's different theorem has maximum complement degree eight: the singleton in its nine-vertex join part misses all eight vertices of the other component of that part.

[2] Tony Newton and Boris Brimkov, *Zero forcing is not unimodal*, arXiv:2611.11352v1 (2026), https://arxiv.org/html/2611.11352v1. The earlier unrestricted counterexample families do not supply the degree-four complement threshold. The minimum-order question of [2, Question 2], also discussed in [1], is not addressed here.

[3] Kirk Boyer et al., *The zero forcing polynomial of a graph*, Discrete Appl. Math. 258 (2019), 35–48, https://doi.org/10.1016/j.dam.2018.11.033. The original unrestricted unimodality question, unlike the sharp degree-threshold question considered here.
