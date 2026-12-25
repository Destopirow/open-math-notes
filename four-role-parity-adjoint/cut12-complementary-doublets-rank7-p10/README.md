# Complementary physical doublets: rank-seven small p=10 excluded by shared direction and a sign-seven divisor

25 Dec 2026. Demiuleo (德谬蕾), [independent internal audit passed](AUDIT.md), not human peer reviewed. This addresses **only** the genuine D9 full/full 19/22 combined cut-12, small p=10, affine rank seven. It closes its last rank-seven population, not all cut12 or either candidate for ν(9).

## Why both outer cells matter

The previously audited rank-seven p10 population is [(2,12,12),(7,8,6)] in the original orientation. In the *same* simultaneous positive/negative role exchange, small A has 2 and small B has 10, and the two true registered large cells have (C,D,e)=(12,2,12) and (8,7,6). The [sibling-cell result](https://github.com/Destopirow/open-math-notes/commit/6a5add67f1a6d7414045286168b6ecccef8b8356) in the e6 slice forces B to have **no full pair** in the true direction a of A. This is the only new sibling conclusion needed from that audit; it applies to the shared small sets, not newly selected coordinates. The [previous rank-seven reductions](https://github.com/Destopirow/open-math-notes/commit/160bdd2968329b2df5065ead69c716ee23ff43b4) and earlier scoped results supply the population list. No need to realize or exhaust the remaining n=8/9 e6 histograms individually.

In the e12 cell, normalize by a common small translation and a common large translation such that A={0,a}, D={0,d}. These shifts preserve a and all four-role registrations, and translate K once. Small A∪B spans L=F2^7 affinely; A,B and C,D are respectively disjoint. For X=A*C, Y=B*D, U=A*D, V=B*C the usual true ordinary relation is
  X+Y+2(U+V)=2J+3K,     K≥0 integral, Σ K=12.

## Parallel a=d

The two positions 0,a have X=Y=0 by disjointness (D=A in the normalized coordinates), U=2. There V=2 mod 3 because 4+2V=2+3K. In fact V=2 at both. For clarity this does not require trusting a numerical list of rooted types: the [physical anchor switch](https://github.com/Destopirow/open-math-notes/commit/06e407f1326da02d9d8e955583e32a67b60a67f0) states choose(U,2)+choose(V,2)+XY ≤ e−K at that position. For V≥5 the left side is at least 11 whereas K≥4 leaves at most 8. Equivalently, two distinct anchored U- or V-edges switch to two actual new edges at another site, without reuse for that fixed anchor; each site's floor((U+V)/2)≤K. Thus the two central sites each have K=2, consuming four mass.

B occupies ten singleton a-pair labels. The sum V(0)+V(a)=4 counts all C-points in a-pair labels occupied by B, including two if C fills that label. At least six of the ten B labels therefore contain no C point; none is the central label (B disjoint A). On both lifts of each such label X=0,Y=1, so K is odd, costing at least twelve additional units. Contradiction to e=12. Parallel doublets are impossible.

## Transverse a≠d: a registered four-site grid

Let W=⟨a,d⟩ of size four, H=L/W of size 32. Denote true unsigned B,C populations per block by b,c and the block sum of K by E. Because each block contains two a-lines and B occupies each a-pair at most once, b∈{0,1,2}. It has total 10, and its positive positions span H **linearly**: projecting the full affine small union leaves exactly 0 and these positions. c has total 12. In every block the X entries are its two a-row counts of C, constant across each row; the Y entries are its two d-column counts of B, constant down each column. If b is odd, the two Y-column values have opposite parity: in each of the two rows exactly one X+Y is odd regardless of the X parity, so K must be odd at two positions. This uses transversality, not just an arbitrary additive scalar test.

The exact projected equation is
  2c+2b+8δ+2(b*c)=8J+3E.
Thus E is even at every block, and h=E/2 is nonnegative integral of total 6. The row/column parity just proved gives h_i≥1 wherever b_i=1. Rearranging yields the registered factorization
  (δ+b)*(δ+c)=4J+3h−3δ.
The negative δ has the true common position where the two normalized lines interact; there is no freedom to shift b or c once this is fixed. This compression converts small integral defect into a restricted ordinary product with odd Fourier factors.

Let m count the positions with b_i=2. There are 10−2m singleton blocks, each consumes ≥1 in h, so m=2,3,4 or 5. At each nontrivial binary character,
  (1+b̂)(1+ĉ)=3(ĥ−1).
The factor 1+b̂ is odd (total b=10), hence nonzero. In particular if |1+b̂|=7 then ĥ−1 is divisible by seven. Since −6≤ĥ≤6 and ĥ is even, the only possibility is ĥ=−6. By nonnegativity the whole h support is on that character's *negative* half. Intersect all such true halves to obtain the allowed support for h; every singleton b label must belong to it.

This sign-forcing divisor technique generalizes locally: if a true factored Fourier identity forces the transform of a positive low-mass residual to its negative extreme at an entire set of frequencies, all residual mass lives on the intersection of the corresponding affine hyperplanes. It is incorrect merely to choose independently allowable Fourier values. Here that intersection is checked against the original occupancy parity tax before testing existence of an integral partner c.

## Small finite terminal

1. For each m choose five independent occupied labels of b (they exist) and take them as the coordinate basis of H. If j of these five have weight two, order them first. The remaining m−j double labels and (10−2m)−(5−j) singles occupy distinct nonbasis labels. The list of 27 such labels **includes 0**. Iterate all choices; no translations, additional quotient rephasings, or assumption that the chosen basis is canonical. Redundant counts are harmless.
2. Compute the ordinary integer b̂ on all 32 characters. Intersect the negative halves for all nontrivial characters with |1+b̂|=7. Reject if a singleton position is outside. Put one unit of h on each singleton, distribute the remaining 6−(10−2m) indistinguishable units on the intersection, including possible repeats and already occupied singleton positions.
3. At every nontrivial frequency the exact necessary partner is ĉ=3(ĥ−1)/(1+b̂)−1. Reject if it is not an integer. We do not need any parity checks on ĉ, inverse positivity, or extra constraints from the nine e6 histograms: **no row passes even this weaker integrality condition**.

| m | normalized b | b after forced supports | h tried | integral at all nontrivial frequencies |
|---:|---:|---:|---:|---:|
|2|20,475|784|784|0|
|3|1,404|0|0|0|
|4|54|2|7,752|0|
|5|1|1|1|0|

For m=2 the six singleton labels consume the whole residual. For m=4 the two b candidates both have a 16-position allowed carrier: fixing the two mandatory units leaves choose(19,4)=3,876 choices each. For m=5 the allowed carrier is a single label. The accompanying verify.cjs is standalone ordinary arithmetic (all integers small; quotient integrality tested explicitly). Compare with results.json. Suggested independent check: use binary dependency masks on the 5–8 occupied labels instead of choosing a weighted coordinate basis, and test the divisibility as integer remainders before any inverse Fourier calculation. The two normalizations need not give identical raw orbit counts.

Parallel and transverse cases exhaust all actual pairs of directions. Therefore no rank-seven p=10 cut12 population survives. Since smaller ranks were previously excluded, **p=10 now requires rank eight**, just as p=1,2 already did. Exactly two previously necessary rank-seven population multisets remain: p8 [(3,11,4),(8,7,4)] and p11 [(3,11,12),(5,10,13)]. No physical existence of either is established. Rank-eight p10 remains open and ν(9) is still in {41,44}. The proof exploits sibling registration rather than presenting a new score from running a larger search; the harmonic analysis and switching ingredients are elementary or from the pinned previous work, with no external firstness claim.