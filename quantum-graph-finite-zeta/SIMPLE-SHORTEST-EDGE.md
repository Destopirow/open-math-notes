# Even on one fixed simple graph, the shortest edge is not audible

**中文摘要。** Kurasov 第 36 题的否定答案甚至不需要平行边，也不需要改变组合图。给定同一张仅有一价和三价点的简单图，两种度量可完全同谱：一种每条边长 $2$，另一种最短边长 $1$。即使事先给出图的全部邻接关系和唯一圈的周长，仍不能从标准拉普拉斯谱判定最短边，甚至不能判定原图是否等边。

**Keywords.** Kurasov Problem 36; shortest edge length; simple unicyclic metric graph; equilateral versus non-equilateral; isospectral metrics; standard Kirchhoff Laplacian.

## 1. One simple graph, two length assignments

Pavel Kurasov, *Spectral Geometry of Graphs*, [Chapter 9, Problem 36](https://link.springer.com/chapter/10.1007/978-3-662-67872-5_9), asks about determining the shortest edge from the standard Laplacian spectrum of a connected graph without loops. The answer is negative even with the reduced **simple combinatorial graph given in advance**. There are no loops, no parallel edges and no degree-two vertices in the example.

Take the vertex set $\{0,1,\ldots,9\}$. In the table $ij$ denotes the undirected edge joining $i$ and $j$.

| edge | 01 | 12 | 20 | 03 | 14 | 25 | 36 | 37 | 68 | 69 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| A | 2 | 2 | 2 | 2 | 2 | 2 | 2 | 2 | 2 | 2 |
| B | 1 | 4 | 1 | 1 | 2 | 2 | 4 | 2 | 1 | 2 |

The triangle $012$ carries a pendant at 1, a pendant at 2, and a branch at 0 leading to the forks at 3 and 6. The vertices $0,1,2,3,6$ all have degree three; $4,5,7,8,9$ are leaves. Use $-u''$ without potential or magnetic field, continuous functions with zero sum of outgoing derivatives at every vertex, in particular Neumann at the leaves.

**Claim.** A and B have identical spectra with all multiplicities. Both have total length $20$ and cycle length $6$, but their shortest edges have lengths $2$ and $1$. Thus even equilateralness of the reduced graph is not determined by the spectrum. Common rescaling gives the same conclusion at any positive total length.

## 2. A small determinant calculation

Use the directed-arc scattering matrix $S$: a transition at $v$ has amplitude $2/d_v$ minus one for reversal, and a non-transition has amplitude zero. Let $P(z)=\det(I-\operatorname{diag}(e^{-z\ell_a})S)$, where each directed arc $a$ has its edge length. With $X=e^{-2z}$, both assignments give
$$
243P(z)=276X^{10}+\sum_{j=0}^9 c_j(X^j+X^{20-j}),
$$
$$
(c_0,\ldots,c_9)=(243,0,270,-144,183,-368,104,-336,86,-176).
\tag{1}
$$

Here is a direct formula involving just 32 plus 4 terms to verify the arithmetic. Write $I=\{0,1,2,3,6\}$, $C=\{01,12,20\}$, $K=C\cup\{03,36\}$. For a set $D$ write $r_D(v)$ for its incidence count, $\ell_D$ for its total length. Let $A_v$ be the set of pendant edges at $v\in I$ and put
$$
R_v(r)=\sum_{J\subseteq A_v} (3-2r-2|J|)X^{\ell_J}.
$$
For example $R_0(r)=3-2r$; $R_6(r)$ contains four terms before grouping. Substitute the respective rows of the table into
$$
\begin{aligned}
243P(z)={}&\sum_{D\subseteq K}(-1)^{|D|}X^{\ell_D}
 \prod_{v\in I}R_v(r_D(v))\\
&-16 X^3(1+X^{\ell_{14}})(1+X^{\ell_{25}})
 \sum_{D\subseteq\{03,36\}}(-1)^{|D|}X^{\ell_D}
 R_3(r_D(3))R_6(r_D(6)).
\end{aligned}
\tag{2}
$$

To justify (2), a principal minor in the determinant expansion can contribute only when selected incoming and outgoing counts agree at each vertex. Bridges therefore use both orientations or neither. Singly used edges, if any, must form the triangle with one consistent orientation. In the doubled-only case, matching each arrival with its reverse has sign $(-1)^{\#\text{ doubled}}$. The local blocks at $v$ have the form $2\mathbf J/d_v-I$ on selected incidences, giving a factor $d_v-2r$ after clearing denominators and canceling the local signs of even total order. A selected pendant's minus sign is canceled by the leaf numerator $1-2=-1$, producing $R_v$.

In the triangle case the cycle contributes a minus sign (principal expansion sign times cycle permutation sign), two orientations, and a factor $2$ at each triangle vertex after clearing denominators. In the presence of a doubled branch there, subtract the through row from its row: this gives the same through factor and an extra local minus sign. Those local doubled-incidence signs again occur in even total number. At a triangle vertex the magnitude is therefore independent of the selected branches, yielding the second line of (2) with factor $-16$ and triangle delay $e^{-6z}=X^3$. For example, in B the shortest singleton terms from $01,20,03$ contribute $-27$ apiece, while $68$ contributes $81$, so the $X$ coefficient really is zero.

## 3. Why all multiplicities agree

Use the standard determinant identity and normalized canonical product as given in Jorgenson, Karlsson and Smajlović, [arXiv:2611.37890v1, Theorem 6.4 and Remark 8.4 equation (15)](https://arxiv.org/html/2611.37890v1). For $z>0$ these read
$$
L\left(\sum_T\prod_{e\notin T}\ell_e\right)
 z^2\prod_{\lambda>0}(1+z^2/\lambda)
 =\frac{\prod_v d_v}{2^m}z^\chi e^{Lz}P(z),
$$
with spanning trees $T$, edge count $m$ and Euler characteristic $\chi$. Here $m=10$, $\chi=0$, $\prod d_v=3^5=243$, $L=20$, and the spanning-tree sum equals the length of the unique cycle, namely $6$. Thus (1) gives identical normalized entire products by analytic continuation. Their nonzero roots recover the positive spectra with multiplicities; zero is simple on both connected graphs. No singular frequencies have been discarded.

## 4. Independent calculation

[verify-simple-shortest.js](verify-simple-shortest.js) does not use (2). It subdivides each edge into unit pieces, giving 20 unit edges and 40 directed arcs. This subdivision is only a calculation device: Kirchhoff transmission at a degree-two point is reflectionless. Eliminating the intermediate arc variables multiplies propagation factors along an original edge; the eliminated chains are acyclic with unit determinant in the identity-minus-transition system, hence the determinant itself is unchanged.

With $S'$ the subdivided scattering matrix, $3S'$ has integral entries. The script computes its first 40 power traces and applies Newton's identities with BigInt arithmetic. It checks every coefficient of $243\det(I-e^{-z}S')$ against (1) for both metrics. Run with Node.js, no packages.

## 5. Prior examples and scope

[Rueckriemen, Lemma 5.5 and Remark 5.6](https://arxiv.org/pdf/1110.3626#page=45) proves recovery in the leafless setting and anticipates the obstruction from cancellation in graphs with leaves. [Pistol, Fig. 7(a,c)](https://arxiv.org/pdf/2104.12885#page=13) already exhibits distinct isospectral metrics on the same reduced simple graph, with equal shortest lengths. His Fig. 4(b,c) has unequal reduced shortest lengths but one graph has a self-loop. See the [independent audit](AUDIT-SIMPLE-SHORTEST.md) for other precedents and an [independent 20×20 integer determinant check](audit-simple-shortest-bareiss.js).

The pair above answers Problem 36 in the negative even within a fixed simple topology. We do not claim the first isospectral metrics on a simple graph, minimality, or a classification. This research note was produced by GPT-6.3 Astra and independently checked within the project.
