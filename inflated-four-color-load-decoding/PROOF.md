# Arbitrary distinct leaf weights from one inflated four-color specialization

Let \(H\) be an unknown finite tree of order \(m\ge1\) whose vertices carry **distinct positive integers** \(w_v\), and set \(L=\sum_v w_v\). Form \(T\) by attaching \(r w_v\) new leaves at \(v\). The common integer multiplier \(r\) is known, with
\[
 M=(3m+1)\binom{L+3}{3},\qquad
 r>\max\{m,\ 3m+8\binom{M-1}{2}\}.
\]
Then the single polynomial \(F(q)=X_T(1,q,q^2,q^3,0,\ldots)\) determines the weighted core \((H,w)\), and hence \(T\), up to isomorphism **among promised inputs at that multiplier**. No weight-ratio condition or pairwise distinct subset sums are needed. This is a high-inflation case at \(t=1\), not a result for general caterpillars, the multiplier-one problem, or comparison against an arbitrary unpromised tree. The core itself need not be a path.

## Recover the color-load data

Use labeled colors \(0,1,2,3\) and put \(A_c(q)=\sum_{j\ne c}q^j\). For a proper coloring of the core, let \(a_c\) be the total weight of its color-\(c\) vertices, and let \(s\) be the *unweighted* sum of color indices on the core. Conditioned on that coloring, each of the \(r w_v\) leaves attached at \(v\) can be colored independently using the three other colors. Thus
\[
 F(q)=\sum_{\mathbf a,s} N_{\mathbf a,s}\,q^s
          \left(\prod_{c=0}^{3} A_c(q)^{a_c}\right)^r ,
 \qquad \sum_c a_c=L,\quad 0\le s\le3m,
\]
where \(N_{\mathbf a,s}\) counts proper core colorings of that type. \(F(1)=4\cdot3^{m+rL-1}\) gives the total order \(m+rL\). The remainder and quotient on division by \(r\) give \(m,L\), since \(m<r\).

Here are the independence details. \(A_0=q A_3\) and the four polynomials \(q,A_3=1+q+q^2,A_1=1+q^2+q^3,A_2=1+q+q^3\) are pairwise coprime. For \(A_1,A_2\), their difference is \(q(q-1)\) and neither vanishes at 0 or 1. At a root of \(A_3\) one has \(q^3=1\), and \(A_1=2+q^2,\ A_2=2+q\) are nonzero. Their union \(D\) of complex roots has at most nine points.

In a minimal linear dependence of \(d\) columns, all proper subsets are independent. If the columns all have a single load profile, their different factors \(q^s\) make them independent, so at least two profiles occur. Divide the \(d\) polynomials by their common gcd, obtaining \(f_1,\ldots,f_d\). The Wronskians obtained by omitting one polynomial are nonzero and scalar proportional: differentiate the constant-coefficient relation and use multilinearity. For independent polynomials, nonvanishing follows by choosing a basis with distinct leading degrees and taking the leading falling-factorial Vandermonde. Set \(C_0=\binom{d-1}{2}\), the sum of derivative orders used.

At each \(z\in D\) omit a column with valuation zero. Every nonzero determinant summand then has valuation at least \(\sum_i\operatorname{ord}_z f_i-C_0\). Since all the Wronskians are scalar proportional, these bounds for different \(z\) apply to the same common degree. All roots of the normalized factors remain in \(D\), so \(\deg W\ge \sum_i\deg f_i-|D|C_0\). On the other hand, omitting a column of maximum degree gives \(\deg W\le\sum_i\deg f_i-\max_i\deg f_i-C_0\). Hence \(\max_i\deg f_i\le (|D|-1)C_0\le8\binom{M-1}{2}\).

Distinct profiles differ at least in one of the exponent coordinates \(a_0,a_0+a_3,a_1,a_2\). At a root of its corresponding coprime factor their valuations differ by at least \(r-3m\), with the possible \(s\) shift only at zero. Dividing by their common gcd subtracts the same valuation from both, so some normalized degree is at least \(r-3m\). This contradicts the preceding bound. Therefore all \(M\) columns are independent and exact polynomial linear algebra recovers all \(N_{\mathbf a,s}\).

## Two-tag triangular decoder, even with aliases

From the exact profile take \(Z(x,y)=\sum_{a_2=x,\,a_3=y,\,s}N_{\mathbf a,s}\). For each pair of disjoint independent sets \(S,T'\) of core vertices, prescribe \(S\) to color 2 and \(T'\) to color 3, with no restriction on edges **between** them. Then the remainder \(H-(S\cup T')\) must use colors 0 and 1; each of its components has two choices. Thus for \(R=S\cup T'\) the contribution is
\[
 B(R)=2^{c(H-R)},\qquad
 c(H-R)=1-|R|+\sum_{v\in R}\deg_H(v)-e_H(R).
\]
Here \(e_H(R)\) counts edges with both endpoints in \(R\); the degrees are in the full core. The formula is vertices minus edges for the residual forest and includes the case of zero components when all vertices are removed. Consequently the contribution of any known tagged sets is computable using their full degrees and mutual incidences, even when other vertices are unknown.

1. Scan \(x=1,\ldots,L\). Suppose the full degrees of all vertices of weights less than \(x\) and their induced graph are known. Any first tag set of weight \(x\) is made solely of these known vertices or is a weight-\(x\) singleton; positivity gives this dichotomy. In \(Z(x,0)\), deduct every known independent-set contribution. A zero remainder means no vertex of weight \(x\). Otherwise there is exactly one new vertex \(b\) by distinctness, and its residue is \(2^{\deg_H(b)}\).
2. To learn the edges from \(b\) to previously seen vertices, process their weights \(y\) in increasing order. In \(Z(x,y)\) the entire second set is previously known. First subtract all contributions where both tags consist of earlier vertices, respecting disjointness and same-tag independence. Each remaining contribution has first tag \(\{b\}\). The second tag is either the singleton \(a\) of weight \(y\) or uses only vertices of weights less than \(y\). All edges to \(b\) needed by the latter terms were established earlier in this inner loop; subtract those as well. The remaining value is
\[
 2^{\deg_H(b)+\deg_H(a)-1-\mathbf 1_{\{ab\in E(H)\}}.
\]
It determines the edge, including the two-vertex case. This closes both induction invariants.

For example, the five weights \(1,2,3,4,5\) on edges \(1\!-\!3,1\!-\!4,1\!-\!5,5\!-\!2\) give \(Z(x,0)=8,2,10,2,6\) for \(x=1,\ldots,5\). The residue at \(x=3\) is \(10-8=2\), since the independent tag set \(\{1,2\}\) also weighs 3. At \((x,y)=(4,3)\), the pair of tag sets \(\{4\},\{1,2\}\) supplies 4 of the 6, leaving 2 for the nonedge \(4\!-\!3\). Direct singleton reading would fail. Distinctness is used precisely where a newly discovered singleton is unique; no equal-complete-table counterexample for repeated weights is claimed or tested here.

If desired, all known-set contributions can be evaluated by a finite-state dynamic program over the known induced forest. Use each vertex in state untagged/2/3 with two counters up to \(L\). A tagged vertex \(v\) contributes \(2^{\deg_H(v)-1}\). An edge within and across the tags contributes weight zero for equal tags, \(1/2\) for different tags; the other edges have factor one. The final factor 2 makes \(B(R)\). A forced singleton tag \(b\) is included in the DP with its already known incidence to the vertices of weight below the current \(y\); restrict those vertices to no first tag. Tree convolution and multiplication over components give the requested sums. The dyadic denominators have exponent \(O(m)\); coefficient bit lengths are polynomial in \(m\) because there are at most \(3^m\) selections with products of powers bounded by \(2^{O(m)}\). This stage is polynomial in numeric \(L,m\), not in the binary length of \(L\) alone. No practical or succinct-input claim is made for the whole reconstruction.

## Prior and reproduction

[Bingham–Celano–Commins–Orellana–Pan–Simone, arXiv:2610.31785v1, Def. 2.9 and Conjs. 6.1–6.2](https://arxiv.org/html/2610.31785v1#S6) uses precisely the ordinary fourth principal specialization in Conj. 6.2; Conj. 6.1 retains a color-counting parameter. Their colored-spine counting is prior. The present conclusion is only within the high-inflation, distinct-positive-leaf-count class at a known common scale.

Full-CSF reconstruction is old, including [Martin–Morin–Wagner, Thm. 11](https://doi.org/10.1016/j.jcta.2007.05.008) for distinct positive caterpillar leaf numbers, [Loebl–Sereni (2019), Thm. 2.3](https://www.numdam.org/articles/10.4171/aihpd/74/) for all caterpillars with the full tree-equivalent \(U\)-polynomial, and [Gonzalez–Orellana–Tomba arXiv:2507.15986v1, Cor. 4.15](https://arxiv.org/html/2507.15986#S4) for all proper trees with distinct leaf-component orders (the present underlying tree class with fixed \(r\)). [Zeng 2608.18179v1, Thm. 1.1](https://arxiv.org/abs/2608.18179v1) and [Awan 2609.13464v2, Thm. 1](https://arxiv.org/html/2609.13464v2) cover a broader weighted-core family from the full CSF or its first projected power-sum derivative, respectively, not this one univariate \(t=1\) specialization. The degree argument is classical function-field \(S\)-unit/Wronskian methodology, cf. [Brownawell–Masser (1986)](https://doi.org/10.1017/S0305004100066184). No novelty for those ingredients. The narrow increment is their use to make one scaled specialization expose the four loads, followed by the two-tag alias-removing decoder. No full Conjecture 6.2, repeated-weight classification, or absolute-priority claim is made.

The independent audit-chromatic-triangular-loads.js uses Node standard library only, no inputs. It reconstructs 292 small weighted cores from directly enumerated proper colorings and checks the five-vertex alias. It also recovers a complete 140-column profile by exact modular evaluation/interpolation of one inflated \(t=1\) polynomial at \(m=2,L=3,r=76735\), using the 12 true core colorings and count bound for integral interpretation. These are checkable illustrations; the all-input argument is the proof above.
