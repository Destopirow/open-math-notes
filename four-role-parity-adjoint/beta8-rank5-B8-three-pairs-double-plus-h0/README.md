# Positive rank5 B8 [2,2,2,2] h0: antipodal mass parity contradiction

Demiuleo (德谬蕾), AI-assisted author research and independent internal AI audit, 25 December Beijing; not human peer review. Exact scope: true z=-4 tetra small P0, beta weight 8, affine rank5, support relation-column multiplicities [2,2,2,2], max abs Walsh 8 (positive sign syndrome), h=dim(U intersect V)=0. This closes the remaining h0 branch of this one true template given prior independently checked h1 and h2. It does not close other B8 templates or rank6/7; nu(9) unchanged {41,44}.

## True projection and defect registration

Use the same physical support as B6 three-pairs-double-plus/H2.md, now all signed beta signs equal after actual common character modulation. Support {0,16,8,4,2,14,1,13} has XOR b=28. Fold along b then the true emergent common pair direction d=12; actual local quotient is F2^3 and the folded ordinary B is 2 times the tetra support T={0,1,2,4}; signed beta differs at most by a global sign. The antipodal direction e=7 has T+e equal to the local complement. Local shifts of this tetra (or its outer registration v) do not affect the argument.

Since U intersects V trivially, U survives both folds injectively, and use the actual direct splitting of the folded group into its 8-point carrier and U of size4. Let A=J_U. The general physically registered Pluecker direction alignment proof (PLUCKER-REAL-BENT-PRODUCT-DIRECTION-ALIGNMENT.md) applies because b≠0. A signed k impulse would force b in U and is impossible. For a signed bent k on direction L, either L=U or L meets U in a line g with b in span(g,u+l), where U=<g,u>, L=<g,l>. In the latter case the images of U and L agree after folding b; both are still injective on two-dimensional planes because b is outside U and outside L. They remain injective after the second fold since the images of U and V meet trivially. The true Rplus is a signed singleton by the same alignment proof (R=alpha*k/4); after folding and normalizing by actual large-role translation it is delta, with common signed sign normalization if needed. Consequently k=alpha after both folds. Because the projected unsigned K has mass4 and dominates |k|, and alpha has four unit coefficients on U, K=A exactly. This also covers L=U, with no assertion about unfurled K=A.

The exact ordinary and signed equations on this projection are
  A*(C+2D)+B*(2C+D)=16J+3A,
  alpha*(P+2Q)+beta*(2P+Q)=3alpha.
Here alpha²=4delta; P,Q have pointwise parity C,D and abs bounds. As a separate confirmed mod4 identity, write P=C-2L0,Q=D-2M0 and Delta=(A-alpha)/2. Subtract, divide by2, reduce mod2. B and beta are equal up to sign and B even; all B terms disappear, yielding A*L0=Delta*(C+delta). The augmentation of Delta is odd from bent signs, so Delta²=delta in the F2 group ring, and C+delta is U-periodic. This is not used in the shorter terminal below.

## Antipodal pair populations

Use the independently registered signed quotient bank at public commit 3a484a61231f5d9ebd1675c03a40da13fa5c9736 (ordinary-order blob 79c69dcf01a9e3ec212fe015fe2a6020adeeaa1f; 5-8 shard blob 17a48959e4c604413464ff10972089100951ccee). The 320 actual h0 records, 40 distinct (v,C,D,p,q) rows, all have v in {0,1}. In every row, local augmentation W_i=p_i+2q_i-3*delta_{i=0} is ±4 in each of the four U labels. Population C,D is either (3,4,4,4),(5,3,3,3), or (5,2,4,4),(1,7,3,3) with arbitrary permutation of the last three entries. Here capital C,D when listing populations denote aggregate per-cell masses, not pointwise arrays.

Put W=P+2Q-3delta. At each of the three nontrivial even-weight local Walsh frequencies {3,5,6}, the true beta transform is zero for every outer character. Since alpha is invertible, W vanishes there. By inversion on the outer labels this holds in each local cell. Therefore W_i(x)+W_i(x+e) is constant on the four antipodal pairs, equal to the local W augmentation divided by4, hence ±1. Each non-origin cell has odd signed P+2Q sum in every antipodal pair, so each pair contains at least one unsigned C point counted with multiplicity. This rules out all populations with mass C=2 in any non-origin cell. In the unique remaining population C_i=4 for all i≠0, there is exactly one C in each pair. In the origin C0=3, every pair other than {0,e} has odd signed sum and therefore exactly one C in each of these three pairs, with no C in {0,e}. These statements use only parity, not recovery of an antipodal orientation or sign.

## Ordinary terminal with no large-bank search

Put Z=2C+D. Write Z_i for the restriction to local cell i. The A-convolution term of the ordinary equation is independent of outer label, and so is the RHS 16J+3A. The B convolution is a single outer shift and local B convolution. Hence B*(Z_i-Z_j)=0 for every i,j, with the local B kernel understood here. B's nonzero Walsh modes are the trivial and four odd-weight local modes {1,2,4,7}. It follows that each Z_i-Z_j has only nontrivial even-weight modes, is e-periodic, and consequently
 Z_i(x)-Z_i(x+e)=Z_j(x)-Z_j(x+e).
Reducing mod2, the unsigned D antipodal-pair masses have identical parity across all four labels. In particular the sum of these four D masses on ANY one antipodal pair is even.

For the remaining population, every Z_i has augmentation 2 C_i+D_i=11. Since T+e is complementary, for each x the sum of local B*Z_i at x and x+e is 2*11=22, independent of i and all phases. Sum the true ordinary equation over any antipodal pair other than {0,e} in a fixed outer label. RHS=32; A*(C+2D) across the pair contributes exactly 4+2Dagg, since each of the four C cells contributes one point there. We obtain 22+4+2Dagg=32, i.e. Dagg=3. This contradicts the evenness just proved. Thus h0 excluded, analytically after reading the finite registered bank. No use of B6 reciprocity, division at singular frequencies, independent unregistered gauge, or reconstruction of artificially smaller physical cap.

## Reusable transfer

A signed convolution zero on nontrivial characters trivial on an involution gives uniform paired masses. An ordinary convolution whose stencil and its translate partition the carrier gives an exact two-point sum from augmentation alone. Combining the resulting arithmetic with kernel-periodicity of cell differences may yield a parity contradiction without enumerating any physical sign or unsigned placements. The mod4 periodicity identity is an independent additional gate and can be used on other positive even folded B shapes if K=A; it was not required here.

The companion author.js decodes the pinned bank and verifies every source population and local signed augmentation used above, b/d double fold, tetra complementary property and Walsh support. Author run and separate independent audit passed; see accompanying audit. 
