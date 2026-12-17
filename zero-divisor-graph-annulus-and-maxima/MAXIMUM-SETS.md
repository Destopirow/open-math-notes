# Maximum independent sets and the leading coefficient for \(\Gamma(\mathbb Z/n\mathbb Z)\)

Developed with AI assistance, and independently checked by a separate AI reviewer; not human peer reviewed.

Let \(n\ge2\), and use the ordinary simple zero-divisor graph: vertices are nonzero nonunits modulo \(n\); distinct vertices \(x,y\) are neighbors if \(xy=0\) modulo \(n\). Denote the independence number by \(\alpha(n)\) and the leading coefficient of the ordinary independence polynomial by \(c(n)\).

For any \(m\ge1\) let \(T(m)\) count proper unequal complementary divisor pairs \(1<d<m/d<m\) with \(\varphi(d)=\varphi(m/d)\). Put \(C(n)=\varphi(\sqrt n)\) if \(n\) is a square and \(C(n)=1\) otherwise. Then
\[
\alpha(n)=\sum_{\substack{d\mid n\\1<d<n/d<n}}\max\{\varphi(d),\varphi(n/d)\}+\mathbf1_{\{n\ {\rm square}\}},
\qquad
c(n)=
\begin{cases}
2^{T(n)} C(n),&\nu_2(n)\ne1,\\
3^{T(n/2)},&\nu_2(n)=1.
\end{cases}
\]
For prime \(n\), including \(n=2\), the graph is empty and \(I=1,\alpha=0,c=1\). Under a convention admitting the zero ring \(\mathbb Z/1\mathbb Z\), the literal nonzero-vertex rule gives the same empty graph for \(n=1\); the displayed square-center rule is only for \(n\ge2\).

## Size and attainment

Write \(n=\prod p_i^{h_i}\). A gcd class has vector \(v=(v_i)\) with \(0\le v_i\le h_i\), other than \(0\) and \(h\); its weight is \(W(v)=\prod_i\varphi(p_i^{h_i-v_i})\). Write \(v^*=h-v\). Graph adjacency between distinct vertices of vectors \(v,w\) is equivalent to \(v\ge w^*\) coordinatewise. In particular each pair of different complementary classes is completely joined across, and the self-complementary class (when present) is a clique. This proves the displayed upper bound.

Order vectors first by larger \(W\), then by smaller coordinate sum, then by an arbitrary total refinement. A proper coordinatewise larger vector is always strictly lower in this priority. From every noncentral pair take the higher priority class in full. Where there is a center, take any one vertex. A selected noncentral class cannot be a clique in the valuation test, since \(v>v^*\) would make it lose. Distinct selected classes are not complementary. If two selected classes \(v,w\) could conflict, both \(v>w^*\) and \(w>v^*\) would hold in the proper-dominance sense. The priority chain \(v\succeq v^*\succ w\succeq w^*\succ v\) would contradict transitivity; weak priority here includes the center equality. Thus the upper bound is attained. Every maximum independent set must saturate each pair bound separately: it takes a full class of maximum weight from each pair and one vertex from the center if present.

## Compatibility of maximizers

Call a class eligible when \(W(v)\ge W(v^*)\). If eligible \(v,w\) conflict in the valuation test, then
\[
W(v)\le W(w^*)\le W(w)\le W(v^*)\le W(v).
\]
This applies also to checking whether one class is internally a clique, by taking \(v=w\). Therefore all inequalities are equalities. A proper dominance can preserve totient weight only by increasing the 2-adic coordinate from \(h_2-1\) to \(h_2\), with all odd coordinates unchanged: the only plateau of \(\varphi(p^a)\), \(a\ge0\), is at \(p=2,\ a=0,1\). When \(h_2\ge2\), dualizing that dominance gives a strictly decreasing weight across the 2-adic coordinate \(0\to1\), in contradiction to the equality chain. At odd \(n\) no proper equality is possible in the first place. Thus, for \(\nu_2(n)\ne1\), the independent choices in all equal-weight pairs are unrestricted. The center contributes \(C(n)\) choices.

Now let \(n=2m\) with odd \(m>1\). The weight is independent of the binary valuation \(b\in\{0,1\}\). Proper equal dominance can now occur only when all odd coordinates match. The equality chain therefore localizes conflicts between eligible classes to blocks indexed by a pair of complementary odd vectors \(\{a,a^*\}\). At the two odd endpoint vectors the weights \(1\) and \(\varphi(m)>1\) are unequal; removing the full unit and zero classes does not create a tied block. Likewise, in any unequal block all choices are forced and compatible by the attainment proof. In an equal block with \(a\ne a^*\), the two odd vectors are incomparable, because totient weight strictly decreases along every proper odd-vector dominance. The two ordinary complementary pairs here are
\[
\{(0,a),(1,a^*)\},\qquad \{(1,a),(0,a^*)\}.
\]
Different odd sides conflict exactly when their binary valuations sum to at least 1. Of the four choices, the two same-side selections and the selection with two binary-zero classes work; the choice using both binary-one classes does not. When \(a=a^*\), \(m\) is an odd square \(>1\): the binary-zero class is independent, and the binary-one class a clique of weight \(\varphi(\sqrt m)>1\), so only the former attains the quota. For \(m=1\) the empty-graph case has already been settled. These rules characterize all maximizers and give \(3^{T(m)}\).

For \(n=126\), the common selected gcd classes are \(2,3,6\) of sizes \(36,12,12\); the three remaining alternatives are the class pairs \((7,14),(9,18),(7,9)\), each adding \(6+6\). Thus the polynomial has degree \(72\) and leading coefficient \(3\). Exact vertex-by-vertex recurrence on the residue graph independently verifies this example.

## Prior results and scope

[Young (2015), Theorem 3.7](https://msp.org/involve/2015/8-5/involve-v8-n5-p05-p.pdf#page=10) already pairs complementary divisors for general \(n\) in the **unweighted compressed graph with loops**. [AbuHijleh–Abudayah–Alomari–Al-Ezeh (2019)](https://doi.org/10.3390/math7010049) use complementary-class selection for prime powers and two-prime moduli. [Rather, arXiv:2606.04789v2](https://arxiv.org/html/2606.04789v2), Theorems 3.7, 5.1 and 5.3 and Proposition 5.2, provides specific modulus formulas and the squarefree weighted-family representation. His four-prime theorem already gives three maximizers at \(n=546\); it is not a new example here.

In fact the squarefree size formula also follows from Erdős–Schönheim's monotone weighted Boolean intersection theorem ([Bey, Theorem 1, p. 145](https://www.math.uni-luebeck.de/mitarbeiter/bey/pub/an_intersection_theorem_for_weighted_sets__01_BEY.pdf#page=1); see also [Ahlswede–Cai–Zhang, §8](https://www.math.uni-bielefeld.de/ahlswede/homepage/public/110.pdf#page=10)): use the complementary prime support as the set, with product weight \(\prod_{p\in S}(p-1)\), and give the empty set weight zero and discard the freely included full set at the end. The result presented here is the uniform totient expression *for the original simple graph with arbitrary prime exponents*, together with the exact classification and count of its maximum sets. No priority is claimed for the complement method, nor for particular cases covered above. Computing the formulas by iterating divisors given the factorization is finite; there is no claim of polynomial-in-\(\log n\) factorization or enumeration.
