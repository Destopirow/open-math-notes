# An explicit strictly positive rank-one reset family with growing exact polygon size

Consider
\[
 A=\frac14\begin{pmatrix}3&1\\1&3\end{pmatrix},\qquad
 u=\binom31,\qquad v=\frac18\binom13,\qquad B=cuv^\top,\qquad c>1.
\]
Both matrices are entrywise strictly positive; \(B\) has rank one. An exact invariant polygon at rate \(R\) means a compact convex polygon \(P\) containing \(0\) in its interior such that \(AP\subseteq RP\) and \(BP\subseteq RP\), where \(R\) is their joint spectral radius. Central symmetry is not required for the lower bound.

**Result.** The exact JSR has an explicit rational-breakpoint phase diagram indexed by a maximizing run length \(N\) of \(A\) between resets. In an open phase, the minimum number of sides of an exact invariant polygon lies between \(2(N+1)\) and \(2(N+2)\); the upper construction is centrally symmetric. Consequently the exact finite certificate size is unbounded even for a family with parameters \(1\le c\le2\), rational instances in every phase, and all matrix entries uniformly bounded above and away from zero. A separate two-state no-consecutive-reset model is described below.

## 1. Exact phases

In the basis \(e_+=(1,1)^\top,e_-=(1,-1)^\top\), \(A\) acts as \(\operatorname{diag}(1,1/2)\) and \(u\) has coordinates \((2,1)\). Put
\[
 f_j=v^\top A^ju=1-\tfrac14\,2^{-j},\qquad
 \beta_j=\frac{f_{j+1}^{j+1}}{f_j^{j+2}}
 =\frac{2(2^{j+3}-1)^{j+1}}{(2^{j+2}-1)^{j+2}},\qquad \beta_{-1}=+\infty.
\]
The rank-one reset formula is
\[
 R=\max\left\{1,\ \sup_{j\ge0}(c f_j)^{1/(j+1)}\right\}.
\tag{1}
\]
For a direct proof, \(BA^jB=cf_jB\); factoring a word into resets with internal \(A\)-runs leaves bounded initial/final \(A\)-powers and the product of these scalar factors. Thus its norm is at most a fixed constant times the right-hand side of (1) raised to the word length. The reverse inequality follows from the all-\(A\) word and repeats of \(BA^j\). For \(c>1\) the right-hand side is \(>1\) since \(f_j\to1\).

Let \(g_j=\log f_j\). The logarithm \(b_j=\log\beta_j=(j+1)g_{j+1}-(j+2)g_j\) is positive, tends to 0, and is strictly decreasing: \(b_j-b_{j+1}=(j+2)(2g_{j+1}-g_j-g_{j+2})>0\) by strict concavity of \(\log(1-\tfrac14\,2^{-x})\). Furthermore
\[
 \frac{\log c+g_j}{j+1}-\frac{\log c+g_{j+1}}{j+2}
 =\frac{\log c-b_j}{(j+1)(j+2)}.
\]
Hence if \(\beta_N<c<\beta_{N-1}\), the unique maximizing index is \(N\), with \(R=(cf_N)^{1/(N+1)}\). At \(c=\beta_N\) exactly \(N,N+1\) tie. The first thresholds are \(14/9,\ 450/343,\ 59582/50625,\ 31505922/28629151\). They tend to 1, and each nonempty open phase contains rational points. The open-phase maximizer \(BA^N\) is the unique primitive maximizing word up to cyclic shift: in a cyclic product containing \(B\), the only nonzero eigenvalue magnitude is the product of its reset-gap gains, and the normalized gain is 1 only at gap \(N\).

## 2. Polygon size bounds within two sides in open phases

Write \(w_j=(A/R)^ju\). The normalized product \((B/R)(A/R)^N\) fixes \(u\). If \(P\) is any exact invariant polygon, let \(r_+,r_->0\) be the lengths along the two rays in units of \(u\), so \(r_+u,-r_-u\) lie on its boundary. The \(2(N+1)\) distinct points \(r_+w_j,-r_-w_j\), \(0\le j\le N\), are all boundary points, with a supporting line containing no other marked point. Indeed, a terminal suffix of \(N-j\) copies of \(A/R\) followed by \(B/R\) sends either marked point at time \(j\) back to the same signed endpoint on its ray. That suffix has the form
\[
 x\longmapsto (c/R^{N-j+1})(v^\top A^{N-j}x)\,u .
\]
Since it maps \(P\) into \(P\), the coefficient along \(u\) lies between \(-r_-\) and \(r_+\), giving both support inequalities. If the starting point is instead \(r_+ w_i\), the coefficient becomes \(r_+cf_{N-j+i}/R^{N-j+i+1}\); it saturates \(r_+\) if and only if \(i=j\), because \(N\) is the unique maximizing run. The negative orbit has the same property for the lower endpoint, and each opposite orbit yields the opposite sign, not the same support equality.

Each marked point in the relative interior of a polygon side determines that side as its unique support line, so the side contains no other marked point. The remaining marked points are polygon vertices. Their two incident sides were not counted among the interior-point sides, and any side has at most two such endpoint marks. Thus the total number of sides is at least the total number of marked points, \(2(N+1)\).

For an upper construction, use the same eigen-coordinates and put \(z=(2R/c,0)\). Then \((B/R)z=u\), \((A/R)z=z/R\), and every \((B/R)w_j\) belongs to the segment \([0,u]\) by (1). The one otherwise missing successor closes by an explicit convex combination:
\[
 w_{N+1}=\frac{1}{2R}\,w_N+\frac{1}{2R f_N}\,z .
\tag{2}
\]
The sum of the two coefficients is at most 1: \(f_{N+1}=(1+f_N)/2\le Rf_N\) by optimality of \(N\) and \(cf_N=R^{N+1}\). Thus
\[
 P=\operatorname{conv}\{\pm w_0,\ldots,\pm w_N,\pm z\}
\]
is full-dimensional and invariant at rate \(R\), with at most \(2(N+2)\) sides. The upper proof also works at a boundary tie with either maximizing \(N\). At the limit parameter \(c=1\) the radius is 1 and the symmetric hull of \(u\) and the first-eigenline point \(2e_+\) is invariant; no uniform finite size as \(c\downarrow1\) follows from this limiting example.

## 3. Standard two-state no-\(BB\) presentation

Use exactly the graph \(P_0\xrightarrow{A}Q_0,\ Q_0\xrightarrow{A}Q_0,\ Q_0\xrightarrow{B}P_0\). An exact polygon multinorm assigns one full-dimensional origin-interior polygon to each node, with each edge sending the source polygon into \(R\) times the target polygon. Replacing \(j\ge0\) by \(j\ge1\) in (1) gives its constrained radius \(R_C\), by the same word factorization and repeated admissible cycle. Its phase \(N=1\) is \(c>\beta_1\), with no upper endpoint; the phases \(N\ge2\) and boundary ties \(\beta_N\), \(N\ge1\), are unchanged. These include parameters \(c>\beta_0\) where the constrained and unrestricted radii differ.

In an open phase \(N\ge1\), use \(w_j=(A/R_C)^ju\) and \(z=(2R_C/c,0)\) in the eigenbasis. The extremizing cycle starting at \(P_0\) forces all \(w_1,\ldots,w_N\) and their negative-ray counterparts, scaled using the two \(P_0\) endpoints, to saturate the respective suffix supports on the **same** \(Q_0\) polygon. The supports are admissible from \(Q_0\), and their exclusivity uses only lengths \(N-j+i\ge1\). By the same side count every exact \(Q_0\) polygon needs at least \(2N\) sides. Conversely set
\[
 P_{P_0}=\operatorname{conv}\{\pm w_0,\pm w_1\},\qquad
 P_{Q_0}=\operatorname{conv}\{\pm w_1,\ldots,\pm w_N,\pm z\}.
\]
Equation (2) with \(R_C\) makes the \(A\)-loop invariant, and its control of \(w_2\) also covers the \(P_0\to Q_0\) edge when \(N=1\). Every \(B\)-image from \(Q_0\) lies on \([-u,u]\) by the restricted \(j\ge1\) maximum, proving the remaining edge. Thus the \(Q_0\) polygon needs at most \(2(N+1)\) sides; \(P_{P_0}\) has at most four. This is a result about the displayed presentation, not about every graph accepting the same language or every higher-memory refinement.

## Prior work and what is new here

- [Morris, arXiv:1109.4648, Corollary 1.4](https://arxiv.org/abs/1109.4648) and [Liu–Xiao](https://doi.org/10.1016/j.laa.2012.12.032) already give rank-one finite-product results, and [Guglielmi–Protasov](https://arxiv.org/abs/1106.3755) already establish invariant polytope algorithms and existence for a dominant product with simple leading eigenvalue. The new part is not existence of a general rank-one maximizer or a general polytope algorithm. [Philippe–Essick–Dullerud–Jungers](https://arxiv.org/abs/1503.06984) and [Cicone–Guglielmi–Protasov](https://www.sciencedirect.com/science/article/pii/S1751570X18300116) already give the graph/multinorm framework.
- [Ahmadi–Jungers, Theorem 1](https://arxiv.org/abs/1504.03761) already rule out a dimension-only bound for polytopic Lyapunov complexity. Their third family, taken from [Lagarias–Wang](https://doi.org/10.1016/0024-3795(93)00052-2), uses a rank-one reset and a scaled rotation. That old normalized family also has finite exact polygons: the non-reset operator contracts, and its orbit from the one-dimensional reset range can be truncated into a symmetric hull containing a neighborhood of zero. Their theorem for the contracted stable copies implies unbounded exact polygon sizes in the rate-one copies. The broad rank-one finite-certificate obstruction is therefore not new. Their nonnegative shear example and their dimension-47 rational/binary results also preclude any novelty claim just for “nonnegative matrices.”
- The contribution claimed is the **specified strictly positive, rational-parameter, no-rotation family**, its explicit rational phase boundaries and almost matching bounds on the number of sides for **every** exact polygon and for an explicit certificate. The two-state claim is equally specific. No priority assertion is made for strict positivity by itself, for general constrained JSR, or for computational complexity.

The proofs and finite replay were developed with AI assistance and independently checked by an AI reviewer. No human peer review is claimed.

Run `node audit-jsr-reset-phase.js` for the [independent finite replay](AUDIT.md). The proof above, not the finite replay, gives the bounds for arbitrary phases.
