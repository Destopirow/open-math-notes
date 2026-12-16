# The expected number of distinct partial sums in a random ordering of a finite abelian group

**Theorem.** Let \(G\) be any finite abelian group of order \(n\), and let \(x_1,\ldots,x_n\) be a uniformly random permutation of all of its elements. For \(S_t=\sum_{i=1}^t x_i\), set \(N=|\{S_1,\ldots,S_n\}|\). Then
\[
 \mathbb E N=(1-e^{-1})n+O_\eta(n^\eta)\quad\text{for every fixed }\eta>0,
\]
uniformly over the isomorphism types of \(G\). In fact the error is at most \(\exp(O(\log n/\log\log n))\).

This proves the expected-value conjecture posed by V. F. Lev, [European J. Combin. 27 (2006), 635–643](https://doi.org/10.1016/j.ejc.2005.03.003); the explicit conjectural formula is on p.3 of [the author's self-hosted preprint](https://math.haifa.ac.il/seva/Papers/permute.dvi). It is restated as Eq. (1.1) of [Berend–Mamana–Robinson, arXiv:2612.22191v1](https://arxiv.org/html/2612.22191v1#S1). Their Theorem 2.1 gives lower and upper leading constants \(1/2\) and \((1+\log 2)/2\). Lev's question is about this expectation, not a conjecture of asymptotic independence of all the partial sums.

## Joint block-sum estimates

Partition the n positions into \(r+1\) specified nonempty blocks \(B_0,\ldots,B_r\), of sizes \(b_0,\ldots,b_r\), and write \(U_i=\sum_{j\in B_i}x_j\). Their total is the deterministic \(T=\sum_{g\in G}g\). We consider arbitrary prescribed block values adding to T, permitting repeats. Take a largest block R and omit its target equation. This is exactly redundant, since it follows from the others and \(T\), regardless of whether R is first, last or interior.

For any targets, the probability that the r non-reservoir equations hold is at most
\[
 (b_R+1)^{-r}\le ((r+1)/n)^r . \tag{1}
\]
Choose a free position in each non-reservoir block, and expose all other non-reservoir positions. Then expose those r positions in a fixed order, without yet touching R. Each success forces exactly one candidate group element at that position, or none if it is already used. Before each such exposure at least \(b_R+1\) elements remain. Each success condition so far is measurable in the exposed entries; conditioning on them does not change uniformity of the unused tail. Multiplication of conditional bounds gives (1).

For \(n\ge8\), set \(m=\min(\min_i b_i,\lfloor n/8\rfloor)\). We also have the joint point probability estimate
\[
 \left|\mathbb P(U_i=u_i:\ i\ne R)-n^{-r}\right|\le (3/4)^m. \tag{2}
\]
To prove it, use characters of \(G^r\). In a nontrivial character tuple some block \(j\ne R\) carries a nontrivial \(\chi\); R carries the trivial character because its target equation was omitted. Pick m disjoint pairs of positions, one in j and one in R, in advance. Conditional on the unordered values in every pair and the exact values at every unpaired position, the orientations are independent fair swaps. Therefore the modulus of this Fourier coefficient is at most the unconditional expectation of
\(\prod_{i=1}^m |(\chi(a_i)+\chi(b_i))/2|\), where \(a_i,b_i\) are the values in pair i. To control the expectation, now examine the marginal distribution of the pairs alone in sequence, without conditioning on the unpaired positions or future pairs. After revealing the earlier pairs, the current ordered pair is uniform without replacement over a remaining set \(A\) of size \(M\ge3n/4\). Orthogonality on G gives \(|\sum_{a\in A}\chi(a)|\le n-M\le M/3\). Hence
\[
 \mathbb E\,\Re(\chi(a_i)\overline{\chi(b_i)})\mid\text{earlier pairs}
 =\frac{|\sum_A\chi|^2-M}{M(M-1)}
 \le \frac{M/9-1}{M-1}\le\frac19 .
\]
The conditional second moment of \( |(\chi(a_i)+\chi(b_i))/2|\) is at most \(5/9\), so its conditional first moment is at most \(\sqrt5/3<3/4\). Iterate over the m pairs. Fourier inversion on \(G^r\) divides the sum of the coefficient bounds by \(n^r\), giving (2), with no further factor. Nothing in this argument depends on character orders; in particular it includes the groups of exponent two.

## Quantitative inclusion–exclusion at growing order

For a fixed target set \(D\subseteq G\) of size \(d\ge1\) independent of n in cardinality, define \(Y_D=|\{1\le t<n:S_t\in D\}|\). The cutoff excludes \(S_n=T\), not an independent visit; \(S_0=0\) is not in Lev's model. For \(1\le t_1<\cdots<t_r<n\), assigning \(S_{t_j}=a_j\in D\) prescribes consecutive block values \(a_1,a_2-a_1,\ldots,a_r-a_{r-1},T-a_r\). The assignments at fixed times are disjoint and there are \(d^r\) of them.

Put \(L=\log n\), \(R_0=\lceil3L/\log L\rceil\), \(h=\lceil32(R_0+1)L\rceil\) for sufficiently large n. For \(1\le r\le R_0+1\) call a time tuple good when each of its \(r+1\) positive gaps (including the first and last) has length at least h. Since \(h\le\lfloor n/8\rfloor\) eventually, each good event is estimated by (2) with error \((3/4)^h\). For bad tuples use (1). To count them exactly enough, time tuples are in bijection with compositions of n into \(r+1\) positive gaps. For fixed gap index and value \(1\le\delta<h\) the other r gaps can be chosen in \(\binom{n-\delta-1}{r-1}\) ways, using zero when infeasible. The union bound therefore gives
\[
 \#\text{bad}\le(r+1)\sum_{\delta=1}^{h-1}\binom{n-\delta-1}{r-1}
 \le (r+1)rh\, n^{r-1}/r! .
\]
Summing over cut times and prescribed target strings,
\[
 \left|\mathbb E\binom{Y_D}{r}-d^r\binom{n-1}{r}n^{-r}\right|
 \le (dn)^r(3/4)^h+
     \frac{(r+1)rh\,d^r((r+1)^r+1)}{n\,r!}. \tag{3}
\]
Also \(0\le 1/r!-\binom{n-1}{r}n^{-r}\le r(r+1)/(2nr!)\) by the product \(\prod_{j=1}^r(1-j/n)\). At order zero the corresponding formula is exact.

Sum the errors through \(R_0+1\). For fixed d the first term of (3) sums to \(O(e^{-5(R_0+1)L})\): for large n, \(\log(dn)\le2L\) and \(\log(4/3)\ge1/4\). For the second term, \((r+1)^r/r!\le e^{r+1}\) by \(r!\ge(r/e)^r\), and \(R_0,h\) are bounded by powers of L, so the total is at most
\(n^{-1}\exp(O_d(L/\log L))\). Replacing the main term by \(d^r/r!\) contributes \(O_d(1/n)\) after summation, since \(\sum_{r\ge0} d^r r(r+1)/r!\) is finite.

The alternating sums of the binomial moments at two adjacent orders \(R_0,R_0+1\) bracket \(\Pr(Y_D=0)\) by Bonferroni. Their main terms are the same truncations of \(e^{-d}\), within \(n^{-3+o(1)}\) by the alternating-series bound and \(\log((R_0+1)!)=(3+o(1))\log n\). Consequently
\[
 \mathbb P(Y_D=0)=e^{-d}
       +O_d\!\big(n^{-1}\exp(O_d(\log n/\log\log n))\big). \tag{4}
\]
All errors are uniform over d-point target sets and group types; d is fixed, not growing.

Now put \(d=1\) and sum the occupancy indicators over all n elements of G. Equation (4) gives the expected number of occupied bins among \(S_1,\ldots,S_{n-1}\) as \((1-e^{-1})n+O(\exp(O(\log n/\log\log n)))\). Appending \(S_n=T\) changes it by \({\bf1}_{\{T\notin\{S_1,\ldots,S_{n-1}\}\}}\), at most one. This establishes the asserted expectation in the precise original endpoint convention.

## Related work and boundary

Character methods for **one** block of distinct summands already appear in the exact subset-sum counts of Li–Wan and [Kosters](https://arxiv.org/abs/1112.6294), equidistribution in [Pach](https://arxiv.org/abs/2505.12496) and [Wang](https://www.sciencedirect.com/science/article/pii/S0195669825001283), and in Berend–Mamana–Robinson, Lemma 3.7 and Prop. 3.9. The relevant new estimate here controls all prescribed block values jointly by using one redundant block in the Fourier comparison and in the sparse-time upper bound. The inclusion–exclusion method is classical. [Berend–Mamana](https://doi.org/10.1007/s10801-020-00999-4) obtained joint Poisson limits for frequencies of specified **differences of adjacent permutation entries**, not for visits by these cumulative sums. None of these comparisons uses stationarity or identifies the entire process with independent occupancy.
