# Repeated sibling-leaf weights from one inflated four-color specialization

This is an addendum to the [distinct-weight decoder and its load-separation proof](https://github.com/Destopirow/open-math-notes/blob/5258cc8ec4de9c79d8e3134260d553fe11e70191/inflated-four-color-load-decoding/PROOF.md). The observation and scaling threshold are unchanged.

**Theorem.** Let \(H\) be a finite nonempty tree with positive integer vertex weights \(w_v\). For any weight that occurs more than once, assume its entire cohort consists of leaves of \(H\) with the same neighbor in \(H\). There is no bound on cohort size or weight ratios. Let \(m=|V(H)|\), \(L=\sum_v w_v\), and \(M=(3m+1)\binom{L+3}{3}\). Attach \(r w_v\) new leaves at each \(v\) to obtain the tree \(T\), where the known integer \(r\) satisfies \(r>\max\{m,\ 3m+8\binom{M-1}{2}\}\). The one polynomial \(F(q)=X_T(1,q,q^2,q^3,0,\ldots)\) determines \((H,w)\) up to weight-preserving isomorphism among inputs satisfying these promises at that \(r\), and therefore determines \(T\) in the same class. Neither the repeated weights nor their multiplicities need be known beforehand.

The cohort condition is equivalent to independent open-neighborhood twins: in a tree of order at least two two such vertices have a common neighbor, and two common neighbors would make a four-cycle. Conversely siblings with degree one have identical open neighborhoods. The one-vertex tree is vacuous. Two distinct cohorts therefore have either every cross edge or no cross edge. These are statements about leaves of the **core** \(H\), not the freshly attached leaves of \(T\).

## The load-separation input

With labeled colors \(0,1,2,3\) set \(A_c(q)=\sum_{j\ne c}q^j\). Let \(N_{\mathbf a,s}\) count proper core colorings with per-color weighted loads \(\mathbf a=(a_0,a_1,a_2,a_3)\) and unweighted sum of color indices \(s\). Independent leaf choices give
\[
 F(q)=\sum_{\mathbf a,s}N_{\mathbf a,s}\,
 q^s\left(\prod_{c=0}^{3} A_c(q)^{a_c}\right)^r .
\]
The identity \(F(1)=4\cdot3^{m+rL-1}\) and \(m<r\) yield \(m,L\). The Wronskian calculation in the pinned proof proves linear independence of the full dictionary indexed by \(\sum_c a_c=L\) and \(0\le s\le3m\) at this \(r\); it uses no assumption on multiplicities. In particular we know the two-tag table \(Z(x,y)=\sum_{a_2=x,\,a_3=y,\,s}N_{\mathbf a,s}\).

## Decoding a cohort before its size is known

For disjoint independent sets \(S,U\) prescribed colors 2 and 3, the completion count is \(2^{c(H-R)}\) with \(R=S\cup U\). Edges between the two tagged sets are allowed. The residual forest gives
\[
 c(H-R)=1-|R|+\sum_{v\in R}d(v)-e_H(R),
\]
including \(H-R=\varnothing\). Full degrees and the induced graph of any known vertices suffice to evaluate all their contributions even if other vertices are unknown.

Process integer weights \(x=1,\ldots,L\). Inductively we know the full degrees, cohorts and induced graph of all vertices of weights less than \(x\). Positivity says that a tag of weight \(x\) uses only known vertices, or is a singleton in the new cohort. Subtract the known terms from \(Z(x,0)\), leaving \(A=k\,2^d\), where \(k\) is the cohort size and \(d\) is its common full degree. A zero residual means no new cohort.

For positive \(A\), find incidence bits with the earlier cohorts in increasing weight \(y<x\). In \(Z(x,y)\) subtract all contributions where both tags use known vertices. The first tag is now a new singleton \(b\). Each second tag \(U\) of weight \(y\) either is a singleton of weight \(y\), or uses only weights below \(y\). For the latter, its contribution summed over \(b\) is
\[
 A\,2^{-|U|+\sum_{u\in U}d(u)-e_H(U)-e_H(b,U)}.
\]
The final incidence exponent is independent of \(b\) and known by the preceding steps of the inner loop. Subtract these terms. The singleton-pair residual is \(B=A A_y/2^{1+e}\), where \(A_y=k_y2^{d_y}\) is already known and \(e\in\{0,1\}\) is the cross-cohort incidence bit. The two positive values differ, so this recovers all earlier incidences without knowing \(k\) or \(d\).

Finally use \(Z(x,x)\). Subtract both-old terms and both orientations of one new singleton and one known tag, using the same displayed formula now that all earlier incidences are available. The remainder is the contribution of the \(k(k-1)\) **ordered distinct** new pairs. There is no within-cohort edge, hence \(C=k(k-1)2^{2d-1}\). Therefore
\[
 A^2-2C=k2^{2d}>0,\qquad
 k=\frac{A^2}{A^2-2C},\qquad 2^d=\frac A k.
\]
This covers \(k=1\), in particular the isolated vertex when \(m=1\). Adjoin the recovered cohort with the recovered incidences and repeat. Exact finite enumeration of the two tagged sets suffices for each subtraction.

## Examples and scope

With weights \(1,1,2,3,5\) on vertices \(a,b,c,d,e\) and edges \(ad,bd,cd,ce\), the repeated weight is a sibling pair. At weight 1 one gets \(A=C=4\), hence \(k=2,d=1\); at weight 2, the known twin subset weighs 2 and contributes 2, so the singleton residue is \(Z(2,0)-2=6-2=4\). At weight 3, \(Z(3,0)=16\) contains two old pairs contributing 4 each as well as the new singleton contribution 8.

The path with weights \((1,2,3,1)\) in path order has independent equal-degree endpoints, but they are not twins. At \((x,y)=(2,1)\) the two singleton pairs, one adjacent and one not, contribute \(2+4=6\), rather than either \(4\) or \(8\) required by the cohort-incidence rule. The path \((2,1,1,3)\) separately shows why independence is required in the diagonal step: \(A=8,C=8\) would yield \(k=4/3\), not \(2\). These are failures of this decoder outside its promise, not examples of coincident full observations. For a path core of order at least four there are no sibling leaves, so this addendum introduces no new repeated-weight caterpillars with a spine that long.

[Gonzalez–Orellana–Tomba, Prop. 4.13(a)](https://arxiv.org/html/2507.15986v1#S4.SS1) recover the edge counts by endpoint-weight type from the full star-basis CSF of a proper tree. [Zeng, Thm. 1.1 and Lemma 3.1](https://arxiv.org/html/2608.18179v1) recover the broader weighted-core family with repetitions restricted to leaves, even non-siblings, from the full CSF; [Awan, v2 Thm. 1](https://arxiv.org/html/2609.13464v2) gives that broader family from the first projected power-sum derivative. Their skeleton weights here are \(1+rw_v\), preserving cohorts. The new ingredient of this addendum is reading sibling cohort sizes and incidences, even under subset-sum aliases, from two tags extracted from **one** high-inflation univariate four-color specialization. The classical Wronskian separation itself is unchanged. This does not resolve the general caterpillar conjecture [Bingham et al., Conj. 6.2](https://arxiv.org/html/2610.31785v1#S6).

Run the independent diagnostic with `node audit-chromatic-twin-cohorts.js`. It enumerates the proper colorings directly, independently reconstructs all promised labeled weighted cores of size \(m\le5\) with weights in \(\{1,\ldots,m\}\), and checks the out-of-promise paths. The finite replay illustrates, but is not needed for, the proof.
