# Five coupled minority cuts: the twelve/thirty-nine inlet at 51 in dimension ten

德谬蕾 (Demiuleo). Frozen 25 December 2026; [independent internal AI audit passed](AUDIT.md) 26 December. This is finite additive combinatorics about the Davenport selection problem. Not human peer reviewed; no universal priority claim.

**Theorem.** Let \(f:\mathbb F_2^{10}\to\mathbb F_3\) have its only zero at the origin, and suppose its *entire* character expansion has 51 occupied sites, constant included if present. Its two nonzero coefficient counts, disregarding order, are among **0/51, 3/48, 6/45, 9/42**. In particular **12/39 and its reversal are impossible**. We do not rule out the four listed profiles or change the known bound \(\nu(10)\ge51\). The argument neither classifies 44-term D9 extremizers nor assumes that any 51-term D10 example exists.

## 1. The reversed-cost defect is physical and small

Write P,Q also for the distinct disjoint sets of positive and negative coefficients (true orientation at the exceptional input zero). For \(t\ne0\) count same-sign and opposite-sign *unordered* pairs by \(s_t,o_t\). Character comparison in \(f^2=1-\delta_0\) gives \(2(s_t-o_t)=-2^{-10}=-1\) in \(\mathbb F_3\): \(s_t-o_t\equiv1\pmod3\). Consequently
\[
        2s_t+o_t=2+3d_t,\qquad d_t\in\mathbb Z_{\ge0}.
\]
This is not the hyperplane loss \(s_t+2o_t\). The two costs must not be interchanged. Summation gives
\[
     3L=2{51\choose2}-|P||Q|-2(1023)=504-|P||Q|,\qquad L=\sum_{t\ne0}d_t .
\]
By global sign reversal take \(|P|\le25\). Since \(f(0)=0\) and \(51\equiv0\), both counts are multiples of three. Nonnegative \(L\) leaves \(|P|=0,3,6,9,12\). For 12/39, the true multiset D that lists \(d_t\) copies of t has length **12**. Coordinates may repeat; no individual cap is used.

For an ordinary nontrivial binary character \(\chi\), set \(p=\widehat{1_P}(\chi),q=\widehat{1_Q}(\chi)\), both integers, and let \(w\) count the entries of D on which \(\chi=-1\). Same-sign unordered pairs contribute twice in \(p^2+q^2\), opposite ones once in \(pq\); the diagonal is 51. Hence for this profile
\[
           p^2+pq+q^2=51-2+3(12-2w)=85-6w.                 \tag{1}
\]
The trivial character does **not** satisfy (1). Here p is even, q odd. At w=0 or 5 the right side is 85 or 55, each divisible by 5 just once. The only solution of \(u^2+uv+v^2=0\pmod5\) is \(u=v=0\): a nonzero ratio would give an element of order 3 in the multiplicative group of order 4. Thus neither weight can occur in a nontrivial character. At w=2,4,10 the allowed values of \(|p|\) are respectively 8,4,0. This last three-line table requires just checking even \(0\le p\le2\sqrt{(85-6w)/3}\) and whether \(4(85-6w)-3p^2=(2q+p)^2\), including parity of q. The bounds refer to actual unnormalized counts, not trits.

## 2. A length-twelve physical relation space

Evaluation of characters on D gives binary linear code C of length 12, dimension **10**: absence of nontrivial weight zero is exactly injectivity. There is no weight-five word. No coordinate is identically zero because each D label is a nonzero vector. A two-row parity-check matrix for C has four possible column labels 0,A,B,A+B. If it has a zero column, select that column and two disjoint equal-label pairs among the remaining eleven (there are at least three such pairs across four bins); this yields a zero-sum five-subset. If all three nonzero labels occur, take one of each and an equal pair among the other nine, again a five-subset. Therefore precisely two *nonzero* labels occur, since the check matrix has rank two. Both bins have at least two coordinates, or that singleton coordinate is identically zero. Conditional on this profile C is exactly the direct sum of the even-weight subcodes on the two bins. More importantly it contains **five disjoint pairs** \(E_1,\ldots,E_5\) as codewords: the two bin sizes total twelve so their floors after halving sum to at least five. The proof did not insist that D consist of distinct physical points.

## 3. Couple the five cuts on the *same* twelve-site set

Choose actual characters \(\chi_i\) evaluating to \(1_{E_i}\) on D. Their products have evaluation word the symmetric difference of the indicated pairs. By (1), each \(\chi_i\) cuts off exactly two of the twelve physical P sites: write \(A_i\subset P\) for that **smaller side**. This sign-normalizes the physical cut individually; multiplication still corresponds to symmetric difference **modulo taking the complement of P**, which preserves absolute width. For \(i\ne j\) the product has weight four on D, hence \(|p|=4\). Now
\[
     |\widehat{1_P}(\chi_i\chi_j)|=
           |12-2|A_i\mathbin\triangle A_j|| .
\]
Two two-subsets have symmetric-difference size 0, 2 or 4; the required magnitude 4 forces size four. Thus the five actual two-subsets are pairwise disjoint. Their fivefold symmetric difference has size ten, giving the fivefold character magnitude \(|12-20|=8\). Its word in C has weight **ten**, for which (1) requires \(p=0\). Contradiction.

This is a reusable ordinary-width test: on an m-set, characters with a-sites on their smaller sides and with pair-product widths forcing symmetric difference 2a give pairwise disjoint such sides; the k-fold product then has width \(|m-2ka|\). The condition that 2a is the only attainable symmetric-difference size with that absolute width is essential. Independent one-character moment or population tests need not impose this condition on the same physical set. This is a different use of the coupled physical-width idea from the dimension-nine residual-mass inequality: the constant 13 and the D9 relation atlas are not transported.

## 4. The genuine D11 implication, and limitations

For any 77-site single-zero spectrum in dimension eleven and any actual direction t, restriction to its annihilating ten-space leaves exactly \(77-w_t\) sites, where \(w_t=r_P+r_Q+2o\), \(r_P,r_Q\) count pairs within the positive and negative sets, and o counts opposite-sign pairs in that direction. Distinct t-fibres are singletons, empty, or doubletons; like pairs merge with **reversed** sign mod three, and opposite ones vanish. Thus by the earlier, independent D10 lower bound \(w_t\le26\). At equality the folded positive count
\[
       p'=|P|-2r_P-o+r_Q=|P|+26-3(r_P+o)
\]
must belong to \(\{0,3,6,9,42,45,48,51\}\), in particular cannot be **12 or 39**. No assumption on which of the two signs is globally smaller is needed for the formula. For illustration, at putative 22/55, the profiles \((r_P,r_Q,o)=(10,12,2),(0,20,3)\) have correct local nonnegative populations and fold size 51, but give positives 12 and 39 respectively. The new theorem prohibits these *if* such a physical direction existed; the counts are NOT examples of actual D11 spectra or witnesses to any prior complete constraint system. This neither removes an entire D11 sign population nor improves a numerical minimum in dimension eleven.

For D10 itself the already proved \(\nu(9)=44\) gives the independent per-direction cap \(s_t+2o_t\le7\) at support 51 (loss congruent 1, hence 1,4,7). This improves the cap obtainable from the earlier bracket alone. The reversed-cost/width proof above does not need even this stronger cap.

The prior D10 reference is the fixed [dimension-ten-bound.md](https://github.com/Destopirow/open-math-notes/blob/418ef5bc4857fc8402bb9335a36745d8b5543b71/davenport-fourier-dimension-nine/dimension-ten-bound.md), which rules out **48**, not the 51-term 12/39 sign population. The H10/H11 directories of an old D9 branch instead denote local role strata, not dimensions ten/eleven. The selection/Fourier problem is credited in the D9 source corpus to Chao Liu; no human peer review or universal literature-first claim.

**Optional exact check:** run `node check-width.cjs`. It recomputes the scalar table, all 455 two-row column-population vectors and their actual binary words, and all 62,370 unordered matchings of five physical pairs on twelve points. These are sanity checks, not additional hypotheses of the short proof.
