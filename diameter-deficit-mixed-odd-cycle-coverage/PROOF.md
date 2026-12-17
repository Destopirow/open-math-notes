# A diameter-deficit bound for mixed odd-cycle coverage

Let \(G\) be a finite connected simple graph in which every edge lies on some cycle (no bridges). Write \(m=|E(G)|\), \(D=\operatorname{diam}G\), \(\delta=m-2D\). For an odd integer \(s\ge3\), let \(E_s\) be the set of all edges lying on at least one odd cycle of length at most \(s\). An edge can be counted in \(E_s\) even when its shortest containing cycle is even.

**Theorem.** Take breadth-first layers from an endpoint of a diameter. Let \(H\) be the number of same-layer edges and \(H_s\) the number of those edges that belong to \(E_s\). Then
\[
 |E_s|\le (2s-1)H_s+\delta-H\le(2s-1)\delta .
\]
In terms of the edge-girth labels \(g_e\) (shortest cycle length through \(e\)), put \(O_{\le s}=\#\{e:g_e\le s,\ g_e\text{ odd}\}\). The necessary mixed-label inequalities are
\[
 \delta\ \ge\
 \max_{\substack{s\ge3\\s\ {\rm odd}}}
 \left\lceil\frac{O_{\le s}}{2s-1}\right\rceil .
\]
In particular one may use the largest odd label, but the shorter thresholds can be stronger. No bound on the even labels is required. The constant \(2s-1\) is attained even with both odd and even labels present.

## Proof: the marked cuts

Let \(c_i\) be the number of edges between layers \(i\) and \(i+1\), for \(0\le i<D\). The diameter endpoint has eccentricity \(D\), so these are all the vertical cuts, and every edge is counted once either vertically or in \(H\). Each initial-layer cut is nonempty and has at least two edges: a unique crossing edge would be a bridge. Thus
\[
  \delta=H+\sum_{i=0}^{D-1}(c_i-2).
\]

In any odd cycle there is a same-layer edge: without one, each step increases or decreases the layer by one, and a closed walk must contain equal numbers of the two step types. Fix any such edge on an odd cycle of length at most \(s\), at layer \(\ell\), and set \(r=(s-1)/2\). Removing the edge leaves a path of length at most \(2r\) with both endpoints in layer \(\ell\). At every position the layer differs from \(\ell\) by at most the smaller distance in steps to either endpoint, hence by at most \(r\). Every vertical edge of that cycle therefore lies in a cut indexed by
\[
 [\ell-r,\ell+r)\cap\{0,\ldots,D-1\}.
\]
Mark these cut indices for each same-layer edge in \(E_s\). There are at most \((s-1)H_s\) marked cuts, and every vertical edge in \(E_s\) is in a marked cut. Charge two edges per marked cut and at most the entire nonnegative cut surplus \(\delta-H\); add the \(H_s\) same-layer edges. This yields \(|E_s|\le (2s-1)H_s+\delta-H\). The last inequality follows from \(0\le H_s\le H\le\delta\). Since an edge of odd label at most \(s\) belongs to \(E_s\), the mixed-label certificate follows. It is only a necessary condition for realizing a prescribed sequence.

## Mixed sharpness and the distinction between label and coverage

For any odd \(s\ge3\), take one or more copies of the block \(\Theta(1,s-1,s-1)\): a cycle of length \(2s-2\) with a chord between the two endpoints of the long paths. Its two terminals are the **midpoints of the two long paths**, not the endpoints of the chord. Each block has \(2s-1\) edges, all with edge-girth \(s\); the distance between the two terminals is \(s-1\), the block diameter. Identify successive terminals to make a chain and append an even cycle \(C_{2q}\), \(q\ge2\), at its far endpoint. Distances along this series add (each common vertex is a cut vertex), and the block diameters bound every other pairwise distance. In a chain of \(a\ge1\) odd blocks and the even cycle one has
\[
 m=(2s-1)a+2q,\qquad D=(s-1)a+q,\qquad
 \delta=a,\qquad |E_s|=O_{\le s}=(2s-1)a.
\]
A cycle cannot straddle a cut-vertex join, so the claimed labels are unchanged. Thus the mixed bound is sharp with arbitrarily large even label. The building blocks and the joining operation are classical; this example demonstrates sharpness of the mixed statistic.

For a strict distinction between the two counts, the theta graph \(\Theta(2,2,3)\) has four edges of shortest label \(4\) and three of shortest label \(5\), but all seven edges lie on a \(5\)-cycle. Hence \(O_{\le5}=3\) and \(|E_5|=7\) in that graph.

## Prior scope

[Marey–Hilaire, arXiv:2607.25629v4, §7](https://arxiv.org/html/2607.25629v4) asks for the maximum diameter of realizations of a given edge-girth sequence; the present inequality only constrains that maximum. Their Proposition 3.2 gives the label-preserving vertex join. The broader diameter algorithm in v1 is explicitly withdrawn in the v4 note on the versions.

In the constant odd-label case the estimate reduces to \(D\le (s-1)m/(2s-1)\), and full-ratio equality forces the chain of the above odd blocks. **Neither uniform result is claimed here as new.** Both follow from [Xingzhi Zhan, arXiv:2612.11124v1, Theorems 1, 2, 5 and Lemma 15](https://arxiv.org/html/2612.11124v1): apply the minimum-size and diameter bounds to each block, use the unique minimum-size block at order \(2s-2\), and sum over the diametral block path. The mixed coverage inequality concerns a subset of the edges, possibly on several different odd lengths. It does not assume every edge lies on a prescribed \(s\)-cycle. No exact finite maximum for general sequences or sharper 2-connected extremal assertion is made.
