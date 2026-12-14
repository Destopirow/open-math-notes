# Exact mod-six asymptotics for maximal weakly sum-free interval sets

**Theorem.** Let M_w(N) count maximal subsets I of [1,N] avoiding x+y=z with x and y distinct. For each $\rho\in\{0,1,2,3,4,5\}$ there is a finite positive constant $C_\rho$ such that
$
M_w(6n+\rho)=(C_\rho+o(1))3^n.
$
The constants have an explicitly described exponentially convergent boundary-profile expansion below. We do not assert the six values are pairwise different or give numerical values. This is a theorem about maximal one-set families, not weak Schur partitions or a numerical WS(5) bound.

**中文摘要。** 记 $M_w(N)$ 为整数区间 $[1,N]$ 内按包含关系极大的弱无和集数目，只禁止不同的两个数及其和同时出现。当 $N$ 的模六余数固定时，$M_w(6n+\rho)/3^n$ 收敛到正而有限的常数。证明用有限边界配置给出这些常数的收敛展开，但不计算数值，不主张六个常数彼此不同，也不改变五色弱 Schur 数的界。

**Dependencies and credit.** The [prerequisite note on the exponential rate and typical anchors](README.md) uses Saxton–Thomason containers, Green removal, DFST, Moon–Moser and Kahn–Park. Its stability assertion says for any sufficiently small fixed ε>0 all but 3^{N/6}exp(−c_εN) maximal weak sets have low anchors exactly {a,2a} with a=N/6±εN, plus extras within εN of N/2. For this follow-up we use [Green–Morris, Counting sets with small sumset, Theorem 1.1(i) including its restricted-sumset version](https://arxiv.org/abs/1305.3079), whose restricted version uses Schoen's lemma. The overall structure-and-summation strategy parallels [Balogh–Liu–Sharifzadeh–Treglown, strong interval enumeration](https://ems.press/journals/jems/articles/15517). Relevant distinct-sum-free prior art includes [Hassler–Treglown, §6.3](https://web.mat.bham.ac.uk/A.Treglown/EJCaccepted.pdf) on finite abelian groups, and [Balogh–Garcia–Liu–Yang, Theorem 1.7](https://arxiv.org/abs/2509.19248), where an exceptional finite-group family also attains a triangle-based exponent. Neither is the integer-interval problem. Priority is not asserted beyond this scope and the earlier prior search.

## 1. Exact low-anchor parameter and high links

Write H=floor(N/2), K=ceil(N/2), δ=K−H (0 or 1), high interval U=[H+1,N]. The stable domain has low anchors
   E={a,2a}∪{H−u:u∈T},    a=N/6±εN, T⊂[0,εN].
Write r=K−3a, and t=max T with max(empty)=0. Choose ε small enough that t+|r|+δ+10<a/20 for large N; this also makes a the unique minimum anchor and separates {a,2a} from the extras. Index the high sites by i=x−H∈[1,K]. The allowed high graph G (weak link) has all high nodes except those forbidden by distinct sums of low anchors, and edges of differences in E. Two high sites cannot add to any in-range site, so these are the only among-high constraints. For any fixed E, the high part of a global maximal set is a maximal independent set of G; one then checks the unchosen low sites for addability. If E itself is not weakly sum-free the profile contributes zero.

For the base differences a and 2a, the rows are residues j∈[1,a] with sites j,j+a,j+2a, and possibly j+3a. At r≥0, r rows have length four and a−r have length three. At r<0, a−|r| have length three and |r| have length two. A regular row means length three (a base K3). A long row of length four is K4 with just its end-to-end edge missing; its two interior sites are adjacent to every other site in the same row.

Exact boundary effects:
- The sum of the two distinct anchors $a,2a$, namely $3a$, forbids one high site of index δ−r if in range. It is the only low pair-sum effect of the bare {a,2a}.
- Each u∈T deletes the first two sites of row j=a−u, at indices a−u and 2a−u, by the sums a+(H−u) and 2a+(H−u). Call these the marked rows. They are always early-index-disjoint from index ≤t+δ, and when r≥0 they are all regular. If r<0 a marked row may have length two.
- Distinct u,v∈T forbid high index H−(u+v)=K−δ−(u+v). This is above 2a+max(r,0) in the stable domain. Even the penultimate sites of long rows are at most 2a+r, so it is always the last site in its row. There are exactly q=|T restricted+ T| different such sites. Call a row's first and last sites its portals.
- Every extra edge goes from an early first site (index at most δ+t) to a late last site (index more than 2a+max(r,0)), since its difference is H−u. In a regular row at most one of the two portals is involved in extra edges: the early row residues lie at j≤δ+t, whereas late regular targets lie near j=a (within |r|+2t+2). A long row can have both portals involved. No extra edge joins two first sites or two last sites.

If T is nonempty, the farthest offset t gives δ+t disjoint physical pairs (i,i+H−t), 1≤i≤δ+t. Their sources lie in distinct early rows, and their targets all lie in distinct rows because the index range has length <a. Among pairs having both source and target in regular rows, the rows used by different pairs are mutually disjoint.

## 2. A summable profile upper bound

We first show that there are c,C>0 with, uniformly in the stable domain and all n,
   sum over T:max(T)=t of mis(G_{a,T}) ≤ C 3^{K/3} exp(−c(|r|+t)).
For t=0 include T empty too. The upper bound is on high-link maximal independent sets, so it applies to global maximal sets as well.

### 2a. Fewer than 3a high sites

Suppose r=−b≤0, b≥0. The base row product is F_−=3^{a−b}2^b =3^{K/3}(2/3^{2/3})^b. All extra-edge targets and T-sum deletions are last sites of regular rows. Early rows and late regular target rows are disjoint in this case, and all early rows affected by extra edges are regular. The possible loop from 3a is in an early row; exempt its at most one edge from the farthest-offset matching in the following count.

Every unmarked row retains a nonportal choice (or is an unaffected two-site row), so a maximal independent set must select exactly one site in it. A marked row is either gone entirely or has only its late portal. Its choice is then uniquely determined by the selected early sites: take the portal iff present and not blocked by an early choice. In particular the marked row costs at least a factor 1/2 relative to F_− (a marked regular row actually costs 1/3). Once the early choices are fixed, extra edges only forbid last-site choices in unmarked late rows, so dropping additional extra edges for this estimate cannot cause an undercount.

Charge 8/9 per farthest-offset matching pair, 3/4 per T-sum deletion, and 1/2 per marked row, with two stated compensations. For an intact unmarked paired target, at most eight of the nine two-row choices survive the link of the two portals. If its portal is deleted, the two-row count is six, giving the combined factor (8/9)(3/4)=2/3. For an unpaired unmarked sum-looped row the factor is at most 2/3≤3/4. For a marked target, the 8/9 saving of its matching edge need not hold (compensate by 9/8), and a sum deletion on a marked row may give no extra saving (compensate by 4/3). Each marked row gets each compensation at most once. Up to an absolute constant for the single exempt pair and δ, this proves
   mis(G) ≤ F_− (8/9)^t (3/4)^{|T|+q} × O(1),
since (1/2)(9/8)(4/3)=3/4. This also covers T empty, which has t=0.

### 2b. At least 3a high sites: encode the right endpoints

Suppose r≥0. For an unmarked regular row, encode the one chosen site (some nonportal site is always available, so exactly one must be selected). In a marked regular row encode whether its lone portal is selected, at most two options, or one if deleted. In a long row encode either the selected interior site (at most two choices), or that no interior is selected together with the bit for its right endpoint. This gives at most four choices per long row, reduced to three if its right portal is deleted.

This is an injective encoding: all that remains unknown are the long rows' left endpoints in the no-interior mode. They are independent as a set (the difference of two such indices is at most r−1<a; every anchor is ≥a). Once the encoded sites are decided, such a vertex is present in a maximal independent set exactly when it is allowed and is not adjacent to an encoded selected vertex. Thus allowing all combinations of the encoded local options is an upper bound. In particular the unconstrained weight is F_+=3^{a−r}4^r=3^{K/3}(4/3^{4/3})^r. Each marked row costs a factor ≤2/3, and each T-sum deletion costs ≤3/4 compared with its relevant row weight: 4→3 in a long row, 3→2 in an unmarked regular row, or 2→1 in a marked row.

Among farthest-anchor matched pairs, at most r sources and r targets are long; exempt also one possible source deletion from the pair-sum 3a. In each of the remaining at least (t−2r−1)_+ pairs both rows are regular and all are mutually disjoint. Its source portal is one among three choices. If its target portal is not deleted, it is one among three choices (unmarked) or one among two (marked), so forbidding simultaneous choice costs a factor at most 8/9. If its portal is deleted, the respective raw factor 2/3 or 1/2 is at most (8/9)(3/4), so we can charge both the edge and the sum-loop penalty. Hence
   mis(G) ≤ F_+ (8/9)^{(t−2r−1)_+} (2/3)^{|T|}(3/4)^q.
Other edges may only further constrain these injective encodings.

### 2c. Weighted restricted sumsets

For both coefficient choices we use
   sum_{T⊂[0,t]} (3/4)^{|T|}(3/4)^{|T restricted+ T|}=2^{o(t)}
as an upper estimate (writing ≤2^{ηt+O_η(1)} for every η>0 is equivalent here). Split at k=|T|=β(t+1). Sparse sets k≤β(t+1) are at most 2^{(H₂(β)+o(1))t}, where β may be chosen arbitrarily small. For dense k and given q=|T restricted+ T|, Green–Morris gives at most
   2^{η' t+o(t)} binom(q/2+η't+O(1),k)
choices, for any fixed η'>0 after taking t large. Indeed q/k is uniformly bounded for k≥βt; round it up within a finite mesh of width controlled by η', using the restricted-sumset version (or use Roth on the set of diagonal-only centres to pass to the ordinary sumset). The polynomial factor in t for bounded doubling is absorbed. Sum the weighted binomial coefficients over k, bounding by (7/4)^{q/2+η't+O(1)}. Multiplying by (3/4)^q gives a factor at most one in q, since (3/4)√(7/4)=√63/8<1. The remaining o(t) slack is arbitrary, and summing over the O(t) possible q costs only a polynomial. This proves the estimate, uniformly also for any smaller first coefficient.

For r≤0 apply 2a and the weighted estimate with arbitrarily small η. For r≥0 and r≥t/4, ignore the farthest-pair penalty and absorb 2^{o(t)} into the exponential loss (4/3^{4/3})^r. For 0≤r<t/4, the farthest-pair penalty suppresses t and the long-row factor still suppresses r. This proves the claimed summable uniform estimate in |r|+t.

## 3. Finite-profile limits and enforcing maximality at every low site

Fix ρ, d∈Z and a finite T⊂Z_{≥0}. Set N=6n+ρ, a=n+d, so r=ceil(ρ/2)−3d and δ are fixed. For all large n the low anchor profile is separated as above. If it is invalid as a weak set its count is zero (its weak legality is eventually constant because all sites are fixed integer affine functions of n).

Fix a positive integer cutoff L>|r|+t+4. Let Q_L(N,E) count high-link maximal independent sets whose union with E does not allow any additional low point within L−1 of H. This deliberately ignores the other low points. In the residue-row indexing, all nontriangle rows, altered graph edges, deleted sites, and tests for adding low b≥H−L+1 depend only on O(L+|r|+t) rows near indices 1 and a. For the last assertion, adding b can conflict with two highs only through high pairs of difference b, which touch the two ends of U. A conflict with an existing anchor e∈E and a high point is only via b+e; its row is near an endpoint by the formulas of Section 1, with u=H−b<L. Relations wholly among low sites are fixed equality tests. For fixed offsets all these tests are affine equalities/inequalities in n and are eventually constant. All other rows are isolated K3's. Thus Q_L(N,E)/3^n is an explicitly finite constant for all sufficiently large n: it counts the boundary choices multiplied by an integer power of 3. A direct finite recipe is to retain the first and last L+2(|r|+t+3) row indices, truncate to the actual number of sites in each, and enumerate their link-maximal independent sets subject to the stated extra-low-site tests.

Here is a uniform tail estimate for unchecked low sites. The **base** high link (before extra addability tests) has at most B=O(1+|r|+t) non-isolated-triangle vertices, independent of n. For any unchosen b≤H−L, b is not a multiple of a: the multiples a,2a are fixed anchors, 3a lies within |r|+1 of H, and any larger multiple exceeds H. Of the K−b high pairs at distance b discard those using an exceptional vertex (at most 2B). All remaining pairs connect distinct isolated triangles since b is not a multiple of a. On the triangle rows the resulting multigraph of pairs has degree at most six (each of three physical sites lies in at most two pairs of distance b). Greedy matching retains at least (K−b−2B)_+/12 disjoint row pairs. For a uniform choice of a high-link maximal independent set, the selections on these isolated triangles are independent and uniform among their three sites. At each such pair the two specified endpoints are both chosen with probability 1/9, in which case b cannot be added (it differs from the high summand). Thus the fraction of high-link maximal independent sets permitting addition of some b≤H−L is bounded by
   sum_{b≤H−L} (8/9)^{(K−b−2B)_+/12}
which is O_{d,T}((8/9)^{L/12}) as L→∞. The full high-link count divided by 3^n is uniformly bounded for this fixed profile by Section 2 (or by the fixed-size boundary product). Hence Q_L and the count of globally maximal sets with E differ, after normalising, by a quantity tending to zero uniformly in large n as L→∞. The finite constants for Q_L form a decreasing bounded sequence and have a limit c_{ρ,d,T}; this proves the full fixed-profile limit.

## 4. Assemble the constants

Define C_ρ=sum_{d∈Z} sum_{T finite⊂Z_{≥0}} c_{ρ,d,T}. The summable estimate in |r|+t of Section 2 bounds the profile totals with a uniform exponential tail in both parameters. Stability outside the fixed ε domain incurs O(3^{N/6} exp(−c_εN)); inside the domain the profile descriptions are disjoint because a is the smallest anchor and the extra anchors are well separated above 2a. Each fixed profile enters this domain eventually. Applying dominated convergence, or first retaining finitely many |d| and t and bounding the rest by the summable envelope, proves M_w(6n+ρ)/3^n→C_ρ. The earlier lower bound 3^n ensures each C_ρ≥1. Upper finiteness follows from the same envelope. This provides a convergent finite-boundary specification with exponential outer tails and explicit inner addability tails for each profile.

The theorem above makes no claim about the rate of convergence in $N$, numerical values or distinctness of the constants, or WS(5). Its mathematical argument was independently checked, including a literal boundary-stabilization cross-check on 672 profiles. Research note developed with publicly accessible GPT-6.3 Astra; not peer reviewed.

Keywords: maximal weakly sum-free sets, distinct Schur triples, exact mod-six asymptotic, Cameron–Erdős, Green–Morris, restricted sumsets, boundary profile, 模六渐近常数, 极大弱无和集.
