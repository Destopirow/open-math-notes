# Triangle-free graphs of chromatic number three: exactly three transversal factor thresholds

**中文摘要。** 对任意不含三角形且色数恰为 3 的有限图，横截因子的渐近密度阈值只可能是 $1/2$、$1/\sqrt3$ 或 $2-\sqrt2$。三个值均可实现；两个固定模板的根同态测试决定落在哪一类。这里不讨论有三角形、色数更高或部数固定的情形。

**Keywords:** triangle-free graphs; chromatic number three; multipartite graph traversals; exact factor density threshold; rooted homomorphism test; uniquely 3-colorable graphs.

**Theorem.** For every finite graph F with χ(F)=3 and no triangle, the asymptotic density threshold for transversal F-factors belongs to
  { 1/2, 1/√3, 2−√2 }.
All three values occur, and membership is decided by two small rooted homomorphism tests below. In particular 1/2 is not universal for triangle-free three-chromatic graphs. This is a closed-form specialization of the [finite-template answer](README.md) to [McGuigan, Question 7.2](https://arxiv.org/html/2608.15005v1#S7), which imports her Lemma 5.1. Her Theorem 1.6 already gives $1/2$ for the odd cycles of length at least seven. This note was developed with GPT-6.3 Astra and independently audited by a separate model run, not peer-reviewed. No finite-order threshold or statement for χ≥4 is asserted.

## Two templates and statement of the tests

Use the audited finite formula: a two-colored template is admissible for F if for **no** root role v∈V(F) does F−v map homomorphically into it with every neighbor of v mapped to an A-node (all other vertices may go to either color). Objective is max_w min(a,D), with a total A mass and D ordered weighted edge sum.

Template T1 is a triangle on one A vertex x and two B vertices p,q. Template T2 adds a second A vertex y adjacent just to x in T1. All nodes here are loopless. Then:
* If T1 is not admissible, the value is 1/2.
* If T1 is admissible but T2 is not, the value is 1/√3.
* If T2 is admissible, the value is 2−√2.
If a specific template exceeds the uniform enumeration cap for h too small, only use it for the lower bound (the direct repeating-template construction is valid for any admissible template). For the nontrivial cases here h is in fact at least five.

## Structural simplification of the finite formula

There are at most two A nodes, since a complete subgraph on three A nodes supports the all-A homomorphism of F−v by a proper 3-coloring. Any B node linked to both A nodes would give a 3-clique palette containing both A nodes. In a proper 3-coloring of F, map the color of v (except v itself) to that B node and map the other colors to the two A nodes; this is a forbidden rooted map. Therefore B nodes have at most one A neighbor.

For any one A node, at most two B nodes can use the pattern of being adjacent to it. If there are three, map all neighbors of a chosen root to that A node (they are independent as F is triangle-free) and 3-color the remaining non-root vertices into those three B nodes, a clique. Likewise, no looped B node can be adjacent to an A node: send all non-root non-neighbors to that looped node and the root neighbors to the A node. Both would violate admissibility. Unattached B nodes may include loops; only an optimistic bound on their missing edges is needed.

## Optimize

The lower bound 1/2 is the bipartite two-color construction. For the upper bound consider only a≥1/2, as smaller a cannot improve this. Denote the two A weights by x,y (pad by weight zero if only one is present), b=1−a. Let u,v be B masses attached just to x,y, respectively, and w=b−u−v the unattached mass. Any attached pattern with p∈{1,2} nodes incurs at least (its mass)²/p missing within-class density by Cauchy–Schwarz. The two A nodes contribute at most 2xy.

If both attached patterns have size at most one, then
  D ≤ 2xy+2xu+2yv+b²−u²−v²
    = 2(x+v)(y+u)+2w(b−w)+w²
    ≤ 1/2+w(2b−1)−w²/2 ≤ 1/2.
This covers also the padded cases. In particular if T1 is inadmissible no pattern can have size two, which proves the first case.

If T2 is inadmissible, a pattern with size two can occur only when there is just one A node: if another A node exists (the A side is a clique), the attached pair of B nodes and the two A nodes would contain T2 as a subgraph. With one A node, D≤2a u+b²−u²/2. Increasing u to b can only improve this expression, since 2a−u≥0. Hence D≤2ab+b²/2=1/2+a−(3/2)a², a decreasing function of a on a≥1/2. Its crossing with a is exactly a=1/√3. The lower bound is attained by admissible T1 with A weight a and B weights b/2 each. This proves the middle case.

For the universal upper bound with two A nodes, relax both attached patterns to size two even if one is smaller. Then
  D≤2xy+2xu+2yv+b²−(u²+v²)/2.
Assume x≥y; moving all unattached mass w into u only increases this bound, since 2x−u≥a−b≥0. Write d=x−y, s=u−v with u+v=b. The right side becomes
  a²/2+ab+3b²/4−d²/2+ds−s²/4
  ≤ a²/2+ab+3b²/4+s²/4 ≤ 1/2+b²/2.
The first inequality completes the square (−(d−s)²/2), the second uses |s|≤b. Crossing a with 1/2+(1−a)²/2 gives a=2−√2. If T2 is admissible this is attained using x=1/2, y=a−1/2, and both B weights equal b/2 (then u=b, v=0). This proves the last case.

## All three values occur

Useful interpretations: T1 is inadmissible exactly when F has a proper 3-coloring in which the neighbors of some vertex use at most one color, including an isolated vertex; extend the coloring of the deleted-root graph to the root using either color different from its neighbors' color. To check T2 inadmissibility, add a not-reusable root node r adjacent just to x,y. In the full graph, use color 1 on x, color 2 on y,p, and color 3 on r,q. An admissibility-violating rooted map induces a proper 3-coloring of F. Since y sees color 3 only at r, every vertex mapped to y has the root as its only color-3 neighbor. These observations justify the concrete examples below. Related coloring predicates already appear in [Šurimová–Lužar–Madaras, adynamic coloring](https://doi.org/10.1016/j.dam.2020.03.038), whose witness must have degree at least two, and [Abboud–Safier–Wallheimer, Definition 4 and Proposition 6](https://drops.dagstuhl.de/storage/00lipics/lipics-vol362-itcs2026/html/LIPIcs.ITCS.2026.1/LIPIcs.ITCS.2026.1.html), who study monochromatic neighborhoods and their iterative deletion in triangle detection. We found no prior factor-threshold trichotomy in the sources checked; this is not a priority claim about the coloring predicates.

1. For C5 a proper 3-coloring has a monochromatic neighborhood (e.g. cyclic colors 1,2,1,2,3 at the second vertex). Its value is 1/2. This also follows from the separately audited direct C5 proof.
2. Let U be a triangle-free uniquely 3-colorable graph, and take as core its twofold independent blow-up G (two independent twins per vertex, complete links for old edges). For example take Hanson–MacGillivray, [On Small Triangle-Free Graphs](https://combinatorialpress.com/article/ars/Volume%20035/volume-35-paper-25.pdf), Proposition 1 and Figure 4 at printed p.261, which explicitly give a 12-vertex U (Chvátal graph with a specified edge deleted). In any proper 3-coloring of G each twin class is monochromatic: picking one representative per class gives the unique coloring of U modulo permutations, and changing one representative while keeping all others fixed cannot alter the global permutation (the other two colors still have representatives). Every old vertex sees both other colors, since otherwise it could be recolored in U, contradicting uniqueness; hence every vertex of G has **at least two neighbors of each other color** in every 3-coloring. Add an edge uv to two new vertices, and connect u and v each to one distinct old vertex of the same chosen core color, and no other edges at u,v. The extended graph remains triangle-free. In any coloring u,v must take the two remaining colors, one each. Every vertex therefore sees both other colors, so T1 is admissible. But T2 is not: root at v and color the common core color 1, u color 2 and v color 3; map u to y, the old color classes to x,p,q respectively, with v at root r. Every edge is preserved and the root neighbors land in A. The threshold is 1/√3.
3. For the core G itself, any rooted T2 map would give the displayed proper 3-coloring. No vertex can map to y, because it would have at most one neighbor of color 3, contradicting the two-neighbor property. Without y, the root sees only color 1, another contradiction. Hence T2 is admissible and the threshold is 2−√2. Arbitrary uniform independent blow-up sizes ≥2 serve the same purpose, yielding infinitely many examples of the top and middle cases.

The proof uses the established finite-template theorem and no unproved hypotheses or numerical inputs. For a finite replay of the three witnesses, run `node verify-triangle-free-three-color.js` (no dependencies). It uses the standard [Chvátal graph edge data](https://networkx.org/documentation/stable/_modules/networkx/generators/small.html#chvatal_graph), finds a uniquely 3-colorable one-edge deletion, verifies triangle-freeness, and tests both rooted homomorphism obstructions on the three graphs.
