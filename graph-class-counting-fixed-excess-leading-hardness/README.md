# Exact hardness of the leading graph class-counting coefficient at fixed excess degree one

AI-assisted derivation with a separate AI researcher independently verifying the proof, reductions, and references; not human peer reviewed.

**Result.** For a nonempty connected split graph \(G\) with \(m\) edges, suppose a split partition \(V=X\sqcup Y\) is supplied, with \(X\) a clique and \(Y\) independent, \(|X|=|Y|\), and a supplied perfect matching. The degree of Rossmann’s univariate class-counting polynomial \(f_G\) is always \(m+1\) on this class. Computing the single coefficient \([t^{m+1}]f_G(t)\) is \(\#\mathrm P\)-complete under polynomial-time metric reductions. Hardness holds with the split partition and matching already provided; they do not have to be recovered. This is about the leading coefficient with known **excess degree** \(1\), not a fixed numerical degree, fixed field size, or computation of the whole polynomial.

## 1. The known degree calculation, with multiplicities

Write \(c_G(U)\) for the number of components in \(G[U]\), with \(c_G(\varnothing)=0\), \(N[U]\) for the closed neighborhood and \(\partial U=N[U]\setminus U\). [Rossmann](https://arxiv.org/abs/2107.05564v3), Corollary B, gives
\[
 f_G(t)=\sum_{U\subseteq V}(t-1)^{|U|}t^{m+c_G(U)-|N[U]|}.
\]
The exponent is nonnegative: use a spanning forest on \(G[U]\) and one \(U\)-incident edge per vertex of \(\partial U\), giving \(|N[U]|-c_G(U)\) distinct edges. Each summand is monic with highest degree \(m+c_G(U)-|\partial U|\). At the global highest degree there is no cancellation, so its coefficient counts the maximizing \(U\).

For clarity, set \(\eta=\max_U(c_G(U)-|\partial U|)\) and \(s(S)=c_G(V\setminus S)-|S|\). For \(S=\partial U\), each component in \(G[U]\) is a whole component in \(G-S\), so \(s(S)\ge c_G(U)-|\partial U|\). Conversely, for \(U=V\setminus S\), \(\partial U\subseteq S\), giving the reversed inequality of maxima. If \(U\) is optimal, the first comparison must be equality; thus \(G-S\) has no component outside \(U\) and \(U=V\setminus S\). Conversely an optimal \(S\) gives an optimal complement, with \(\partial U=S\). Consequently the leading coefficient is the number of all subsets maximizing \(s(S)\), including the empty subset. This uses the degree and optimal-support facts of [Rossmann, Cavaleri’s Proposition 7.5(i)](https://arxiv.org/html/2107.05564v3#S7) and [Carnevale–Prosperi–Rossmann](https://arxiv.org/abs/2612.16653v1), Theorem B and Lemma 3.1. In the terminology of the latter, it is the maximizing family for \(s_0\), **not** a scattering convention that excludes the one-component remainder.

## 2. Split graph and implication encoding

Label the matching edges \(x_i y_i\), \(i\in[r]\), with \(x_i\in X\), \(y_i\in Y\). Any deleted \(y_i\) can be restored without merging distinct existing components: its remaining neighbors are all in the remaining clique, and it may also have no remaining neighbor. Restoring it strictly increases \(s(S)\), so an optimal \(S\) is contained in \(X\). If \(S=X\), the residual independent set has \(r\) components and \(s(S)=0\). If \(S\subsetneq X\), set \(D(S)=\{i:N(y_i)\subseteq S\}\). Then precisely these \(y_i\) are isolated and all other surviving vertices lie in the component of the surviving clique. The matching makes \(D(S)\subseteq\{i:x_i\in S\}\), so
\[
 s(S)=1+|D(S)|-|S|\le1.
\]
The empty set attains 1, and a proper \(S\) attains 1 exactly when \(x_i\in S\) implies \(N(y_i)\subseteq S\).

In particular, let \(P\) be a finite nonempty poset on \([r]\) and put \(x_jy_i\) in \(G_P\) exactly when \(j\le_P i\), along with all clique edges. This gives a simple connected graph, since every \(y_i\) has its matched clique neighbor. The proper maximizing deleted subsets correspond exactly to the proper order ideals of \(P\). Thus
\[
 \deg f_{G_P}=m+1,\qquad
 [t^{m+1}]f_{G_P}(t)=|\mathcal I(P)|-1 .
\]
A new greatest element adjoined to any input poset \(P\) makes this last equality exactly count-preserving from \(\mathcal I(P)\), including for empty \(P\): the enlarged poset has precisely one additional ideal, its full set.

More generally, on every balanced matched split input, put \(i\to j\) if \(x_j y_i\) is an edge of the bipartite part. The maximizing subsets are the proper closed sets for these implications. Collapse the strongly connected components and order them by reverse reachability; the coefficient is the number of ideals of the resulting poset minus one. Equivalently, it is the number of minimum vertex covers of the bipartite part minus one: such a cover contains exactly one endpoint of each matching edge, and the choices of the \(x_i\) must be closed under the same implications. The one excluded cover is all of \(X\). This identification explains the use of the already known exact complexity of counting ideals.

## 3. Complexity and priority

Membership in \(\#\mathrm P\) is obtained by guessing one subset \(S\) and testing \(c_G(V\setminus S)-|S|=1\) in polynomial time; outside the explicitly checkable certificate class take value zero if a total function is desired. Equivalently one may count \(U\) with \(c_G(U)-|\partial U|=1\). The construction \(P\mapsto G_{P^+}\) is polynomial size and count-preserving. [Provan–Ball 1983](https://doi.org/10.1137/0212053) gave \(\#\mathrm P\)-completeness with oracle reductions; their cascade uses multiple evaluations in its first step. For the single-instance form use [Briquel–Koiran, MFCS 2009, Theorem 7](https://perso.ens-lyon.fr/pascal.koiran/Publis/mfcs09.dichotomy_theorem.pdf), or [arXiv:0902.2300v2, Theorem 10(6)](https://arxiv.org/pdf/0902.2300v2), which explicitly proves many-one \(\#\mathrm P\)-completeness for exact ideal counting. This is not a result about approximate \(\#\mathrm{BIS}\).

The general polynomial and degree complexity questions of Rossmann are already addressed by [Carnevale–Prosperi–Rossmann, Theorems A–B](https://arxiv.org/abs/2612.16653v1) and [Counting subgroups and conjugacy classes of permutation groups, Hexagon 2611.01433v2, Corollary 7.3](https://hexagonmath.org/2611.01433v2) (Corollary 6.3 in v1). The latter proves fixed odd-prime evaluation hardness and whole-coefficient-list hardness; computing that list suffices for evaluation. Rossmann’s Proposition 6.3, in turn, concerns the leading \(Y\)-coefficient of a different **bivariate** polynomial. The claim here is that **one** leading coefficient remains hard even in a class where its index \(m+1\) is determined without optimizing anything. No complexity claim is made for membership in \(\#\mathrm P\) of the leading coefficient with unknown index on unrestricted graphs, nor for planar or bounded-valency graphs.

**Two small instances.** A disjoint union of two 2-element chains has \(9\) ideals, while the poset \(0<2,1<2\) with a fourth element isolated has \(10\). Both split constructions have \(8\) vertices, \(12\) edges and polynomial degree \(13\); their leading coefficients are \(8,9\), respectively.

Run `node audit-fixed-excess-graph-class-leading.js` for exact small-instance diagnostics; the reduction proof does not depend on them. The diagnostics cover 4,165 diagonal-matched incidence matrices, fully expanding the class polynomials for 69 of these and the two equal-degree examples.
