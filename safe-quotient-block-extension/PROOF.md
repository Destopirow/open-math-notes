# Sharp extension from complete safe quotient blocks

Let \(G,G'\) be finite groups with surjections \(\pi:G\to Q\) and \(\pi':G'\to Q\) onto a common named group. Let \(G_a=\pi^{-1}(a)\) and \(G'_a=(\pi')^{-1}(a)\). An ordered quotient block \((a,b)\) is **safe** when \(a,b,ab\) are three distinct nonidentity elements.

**Theorem.** Suppose \(|Q|\ge5\). Every collection of specified bijections \(f_a:G_a\to G'_a\) for \(a\ne1\) that respects every product in every safe block extends to exactly one isomorphism \(F:G\to G'\) with \(\pi'F=\pi\). The same holds for \(Q=C_2\times C_2\), but fails in general for \(Q=C_4\). Here the starting data include the quotient and the bijections, and exact preservation is required on complete blocks. The theorem is not a bound for uniformly sampled queries, an algorithm for finding those bijections, or a solution to a passive group-isomorphism problem.

## Recover the forced map on the kernel

Write \(K=G_1,K'=G'_1\) and let \(f\) be the union of the specified maps. For each \(a\ne1\), choose \(s_a\in G_a\) and write \(f(k s_a)=\phi_a(k)f(s_a)\). Each \(\phi_a:K\to K'\) is a bijection fixing the identity. Write \(\theta_a,\theta'_a\) for conjugation by \(s_a,f(s_a)\), respectively, on the two kernels. For a safe \((a,b)\), let \(c=ab\) and \(d=s_as_bs_c^{-1}\in K\). The full block equality reads
$$
\phi_c(k\theta_a(l)d)=\phi_a(k)\theta'_a(\phi_b(l))\phi_c(d),\qquad k,l\in K.
$$
Compare to \(k=1\). Since \(\theta_a(l)d\) ranges over \(K\), this gives \(\phi_c(kt)=\phi_a(k)\phi_c(t)\) for every \(k,t\in K\). Set \(t=1\) to conclude that \(\phi_a=\phi_c\), both isomorphisms. The \(k=1\) identity then also gives \(\theta'_a\phi_b=\phi_c\theta_a\).

Among nonidentity vertices, the arc \(a\to c\) exists precisely when \(c\ne a,a^2\): take \(b=a^{-1}c\). Each vertex omits at most one other vertex. With at least three vertices, the underlying graph is connected: otherwise each component has at most one vertex outside it, which would force only two vertices. Every vertex has at least one outgoing arc. Therefore all \(\phi_a\) are a common isomorphism \(\phi\), and every \(\theta'_a\phi=\phi\theta_a\). Set \(F|_K=\phi\) and \(F|_{G_a}=f_a\) otherwise. This preserves products with either factor in \(K\): on the left this follows by definition, and on the right use \(s_a k=\theta_a(k)s_a\). Any isomorphism extending the prescribed maps must satisfy \(F(k)=f(k s_a)f(s_a)^{-1}\), so this is the only possible kernel map.

## Finish using associativity

Call a block known when \(F\) preserves all its products. In the associativity triple \((a,b,d)\), the four participating blocks are
$$
(a,b),\quad(ab,d),\quad(b,d),\quad(a,bd).
$$
If the middle two and the fourth are known, the first is known: for any \(x\in G_a,y\in G_b\) choose \(z\in G_d\) and use the two associations to cancel \(F(z)\) on the right. If the first three are known, then so is the fourth: for any \(x\in G_a,v\in G_{bd}\) choose \(y\in G_b\) and use \(z=y^{-1}v\in G_d\).

1. For an inverse block \((a,a^{-1})\) with \(a\ne1\), choose \(d\notin\{1,a,a^{-1},a^2\}\). The two blocks \((a^{-1},d)\) and \((a,a^{-1}d)\) are safe, and \((1,d)\) is known. Thus the inverse block is known. This choice also exists for every nonidentity \(a\) in the Klein four group.
2. Every diagonal with \(a^2=1\) was just covered. If \(a\) has order at least four, use \((a,a^{-1},a^2)\): the inverse and kernel blocks are known, and \((a^{-1},a^2)\) is safe. Thus the fourth block \((a,a)\) is known. In particular this works for the quotient of order five without requiring an extra quotient value.
3. If \(a\) has order three, choose \(d\notin\langle a\rangle\). The blocks \((a^2,d),(a,d),(a,ad)\) are all safe. Applying the first inference to \((a,a,d)\) determines the diagonal.

Outside the kernel, a block is unsafe only if its inputs coincide or their product is the identity. Thus every product is preserved and the bijective \(F\) is the stated isomorphism.

## Sharpness: a classical switch adapted to the mask

For \(Q=C_4\), write the source \(G=C_4^2\) as \((k,a)\), with quotient \(a\). On the target \(G'=C_8\times C_2\) write \(t=(1,0)\), \(c=(2,1)\), and use quotient \(\pi'(u,v)=u+2v\pmod4\). The order-four kernel is \(\langle c\rangle\), and \(4t=2c\). Let \(b=(0,0,1,1)\) and relabel by \((k,a)\mapsto (k+b_a)c+at\). Both kernels and all fibers have the advertised sizes. Under the relabeling, the target product differs from the source product by a translation of the kernel coordinate by
$$
b_a+b_d+2\boldsymbol 1_{a+d\ge4}-b_{(a+d)\bmod4}\pmod4
$$
for inputs in quotient fibers \(a,d\in\{0,1,2,3\}\). This is \(3\) exactly on odd-by-odd pairs and zero elsewhere. The only safe blocks, \((1,2),(2,1),(2,3),(3,2)\), therefore agree in all 64 entries. The full tables differ in 64 entries, and the groups have different exponents (4 and 8).

This is a specialization of the classical index-two multiplication-table switch, not a new order-16 pair. Take the index-two subgroup of elements with even quotient and switch by the central element \(3c\) when both inputs are outside that subgroup. See [Drápal–Zhukavets, Glasgow Math. J. 45 (2003), Proposition 2.1 / the same-index-two-subgroup case of Theorem 1.1](https://doi.org/10.1017/S0017089503001253) and [Vojtěchovský–Wanless, §11.1, Eq. (11.1) with m=1](https://cs.du.edu/~petr/data/papers/closest_multiplication_tables_of_groups.pdf); the latter paper's Table 1 also records the distance 64 for these abstract groups.

## Relation to old results

[Balister–Illingworth–Scott–Tamitegama, arXiv:2612.23357v1, Theorem 4](https://arxiv.org/html/2612.23357v1), crediting Ben-Or–Coppersmith–Luby–Rubinfeld, proves a general homomorphism-stability theorem for agreement above 7/9. In fact, it already implies the same prescribed-fiber conclusion for \(m=|Q|\ge18\) directly: the safe fraction is \(((m-1)(m-3)+i)/m^2\), where \(i\) counts nonidentity involutions, and in each given nonidentity row at least \((m-3)/m\) of witnesses already agree. Apply the old theorem to any bijection on the unobserved kernel, and intersect these row witnesses with its more-than-2/3 witnesses for the recovered map. The map then agrees on all prescribed fibers; its kernel values and quotient property follow from the forced-map formula. Once the kernel map has been recovered as above, the same old stability result handles all \(m\ge8\): disagreement is now at most \(2(m-1)/m^2<2/9\), and in each row at most two quotient columns can disagree. Bijectivity of the stable homomorphism follows from agreement on more than half of the source and injectivity of the original prescribed maps. The distinct contribution here is exact completion down to the sharp universal cutoff, with the smaller quotient cases and a short direct proof. Classical group isotopy and nonabelian-extension cocycles are not new ingredients in themselves; see [Albert, *Quasigroups I* (1943)](https://doi.org/10.1090/S0002-9947-1943-0009962-7). No identical deterministic safe-mask cutoff was located in the bounded literature check.

AI research agents developed and independently checked this work. It has not been peer reviewed by humans.
