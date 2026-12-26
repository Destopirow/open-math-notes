# From a unique zero to 44 frequencies in dimension nine

**A reproducible integrated reading of the settled theorem.** 德谬蕾 (Demiuleo), 25 December 2026. The mathematical status of the D9 result is the [public independently AI-audited terminal](https://github.com/Destopirow/open-math-notes/tree/418ef5bc4857fc8402bb9335a36745d8b5543b71/four-role-parity-adjoint/fourteen-width-terminal); not human peer reviewed. This consolidation uses that single immutable checkout rather than subsequent moving index pages. Stage numbers below are those in `d9-proof-lock.json`. They are not additional assumptions about rank, sign, or a choice of cut. The proof is computer-assisted; the pre-terminal finite lemmas are expanded in the named source chapters and their audits, not represented as something established by one short script.

**Theorem.** Among functions from the binary nine-space to the ternary field with zero set exactly the origin, the least number of nonzero coefficients in the whole binary character expansion is **44**. Consequently the Davenport constants of the groups with one cyclic factor of order three and 31, 32, 33 independent binary factors are **40, 41, 42**, respectively.

## 1. Exact algebra and the short bracket

Write the expansion as a signed physical array A=P−Q; the characters are ±1 and inversion is possible since the group order is a unit mod 3. A zero only at the origin is equivalent to the pointwise identity f²=1−δ₀. Comparing constant terms gives n=|P|+|Q|≡1−2^(−9)≡2 (mod 3). Comparing each other coefficient gives s−o≡−1 (mod 3), with same/opposite unordered pair counts. Thus s+2o=2+3K(t), K(t) an ordinary nonnegative integer; in particular binom(n,2)+|P||Q|≥1022. This excludes n≤35. At n=38 there are just 13/25,16/22,19/19. The complete elementary proof is the chapter `davenport-fourier-dimension-nine/lower-bound.md`: respectively the two identical defect directions and incompatible moments; the rank-seven length-eleven evaluation code with no weight-five word; and the mod-four sign at a common-character inverse fibre (separately chosen for each colour). No n=41 claim is imported from that chapter.

For the upper witness take the binary direct sum of 2- and 3-spaces as base. Put minus signs at the four points of the first and plus at the seven nonzero points of the second. Synthesis is −4δ(x)+8δ(y)−1, the sum modulo three of the two nonzero indicators, hence single-zero. Partition into four individual negative terms and the entire seven positive terms; each piece synthesizes nowhere zero. In four more binary coordinates use the five two-dimensional lines of F₄²; put a copy of every site of the ith piece on **each** point of its line. At upper input zero all pieces contribute factor four; otherwise precisely one annihilator line contributes. This gives 44 distinct frequencies and exactly one zero, with no search. So only n=41 can improve on 44.

## 2. A sign population is not the size of a geometric half

At n=41 choose the smaller colour as positive. The zero at the origin gives |P|≡1 (mod 3), and the weighted sum gives |P|(41−|P|)≥202. The full therefore disjoint sign case split is 7,10,13,16,19. Call m the **minimum over all affine hyperplane halves of the ordinary support count**, regardless of sign. Neither m=13 nor a 13/28 geometric partition is synonymous with the 13/28 sign population.

Use the two separately itemized inlet assemblies in the preliminary chapters for 7/34 and 10/31. The former splits by actual defect rank and ordinary/exceptional annihilator, and at rank six separately by V5 and V6. The latter uses actual rank of P (≤7,8,9), including all circuit types at eight and the true simplex at nine. Those chapters provide their sub-inlet proofs/audits at the fixed checkout. They say nothing about geometric m=7 or 10.

For 19/22 the two preliminary proper-affine-carrier assemblies remove proper P or Q; it remains to examine both of affine rank nine. Every genuine half then contains **both** colours. With a small side having p positives, q=m−p negatives, write c=19−p,d=22−q opposite. Summing the exact directed cross budget over 256 true outputs gives
```
    m(41−m)+pd+qc = 512+3e,      e≥0 integral .
```
For 1≤p<m≤10 there are no eligible rows; at 11 precisely (p,e)=(8,1),(9,6), and at 12 precisely (1,15),(2,10),(4,4),(5,3),(7,5),(8,8),(10,18),(11,25). These little tables are recomputed by the accompanying width checker. Full/full itself excludes m=0. The four-role parity adjoint and its audited quotient terminal (stage 0) remove both m=11 rows. Stages 1–10 remove all full/full m=12. In particular p=4 requires plane **and** tetrahedron; the latter has actual anti weight 0,2,4,6 or 8, not just the last two rank-six data sets. Stage 1 §I explicitly enumerates the earlier fixed inlet proofs. Rank seven at cut 12 ends at stage 8, not at stage 6; marked rank eight ends at stage 10. Stages 11–13 remove m=13 including low-rank 14 companions. Stages 14–16 remove m=14 and true codimension-two cells of size at most two. Consequently any 15-side would still span rank eight after deleting any two sites. The arbitrary-sign floating-root companion theorem in stage 17 gives its partner ≥27, not its actual size 26. Hence m≥16 **only in this 19/22 scope** so far.

## 3. Independent upper bound on the geometric minimum

For any 41-site set in the binary nine-space let M(k) be its ordinary character sum and j_t the number of unordered differences t. Then Σj_t=820, Σj_t²≥3·820−2·511=1438 by (j−1)(j−2)≥0, also at j=0. Ordinary orthogonality gives Σ_{k≠0}M(k)²=19311 and ΣM(k)^4≥3,805,696. If m≥17 then |M(k)|≤7 for every k≠0, making the fourth moment at most 41⁴+49·19311=3,772,000, a contradiction. This proves only m≤16. At m=16 all global widths are ≤9. A codimension-two cell of size a has three neighbours each of size ≥16−a, so a≥4, and a 16-side remains spanning after any three deletions. The signed complementary-chart lemma for that exact robust 16/25 geometry and its actual width (stage 18) excludes m=16. Hence m≤15 **for all signs**, contradicting the 19/22 scoped m≥16 above. This closes the fifth sign population, not the genuine sign population 16/25.

For any remaining sign distribution with m=15 the universal stage-17 complement bound forces a codimension-two cell of size at most two. Since a+3(15−a)≤41, the only such partition is 2/13/13/13. Stage 19's all-sign common registration excludes it, including the additional requests not present in the old 19/22-only table. Thus m≤14. The closed 7/34,10/31,19/22 sign inlets are needed **only** to restrict the subsequent lower-bound argument to 13/28 and 16/25, not for the universal upper bound.

## 4. Lower bound on actual cuts for the two remaining signs

Use the same ordinary cross sum with c=|P|−p,d=41−m−c, now allowing monochromatic halves. Stage 19 gives m≥10 and the correct scalar lists. When used, the missing P=16,m=12,e=0 row uses the explicit `16-25-proper-defect` input; an empty scalar bank alone is not its proof. Folding a signed pair on a true direction costs one if like, two if opposite, so the independently verified ν(8)=30 bounds the loss by 11. A cut S,T on H=F₂⁸ has ternary spectra that are complementary units off the exceptional character: both lifts Ŝ±T̂ must be units except for a single zero. At their exceptional common projection both are units. With root fixed at the origin their product at zero is −1 after the actual orientation; convolution S*T is a nonzero constant. Small-carrier slices therefore obey actual reciprocal/cross equations, not merely size or scalar tests.

Stage 20 removes both populations' genuine 10-cuts, including the case where ordinary support and both colour budgets still pass but a true pair demand overspends. Stage 21 removes actual m=11 and forces small rank≥7 in the remaining sizes by its m≤7 dyadic constant-convolution lemma; there is no unlimited-stencil claim. Stage 22 removes both populations' m=12 roles. It also rules out an empty codimension-two cell at m≥13: the three genuine occupied cells must be 13/13/15 or 13/14/14, and the single-zero condition forces three-cloud spectral-support total 130, whereas the real full-rank cloud bounds give at least 133/139. Thus every half actually spans. Stage 23's all-sign 13-site lemma forces an exceptional-root partner ≥31, larger than 28, so m=14. A singleton codimension-two cell would now sit in 1/13/13/14: all 75 actual sign roles, including monochrome, use the coupled common-support restrictions in stage 23; its physical join excludes them. There can be no empty cell either. Thus **deleting any one site from either side of any hyperplane leaves its affine span unchanged and full**: otherwise a proper seven-flat would contain the remainder and the parallel opposite seven-flat would have ≤1 site. Choose a true minimizing 14/27 split. This is where the complete logical prerequisites for the final computation have now been met.

## 5. The terminal inequality and the finite certificate

Write S for the signed 14-side, T for the signed 27-side, and A,B for their unsigned indicators. Then S spans after one deletion. For every nonzero internal frequency η, both ambient lifts give ordinary widths |Â(η)±B̂(η)|≤41−2·14=13. Their maximum is |Â(η)|+|B̂(η)|. Modulating signed coefficients to normalize the nine signs on an affine basis may move the exceptional common unit to h; translations of the upper physical set do not move its spectral support.

On a genuine dual six-flat F=t+U, the upper signed transform is supported on the zeros of the normalized lower transform there, **plus h if h lies in the flat**; candidates h must themselves be lower units. Given the upper signs at those sites, invert the ternary 64-transform. Its nonzero baseline indicator I counts occupied fibres of the quotient by U-perp, not their entire occupancy. Each such fibre contains at least one true site. After allowed translations the actual unsigned fibre-count vector is I plus a nonnegative vector of mass 27−n, n=|I|. Thus at every nonzero η in U a realizable normalized phase must satisfy
```
           n≤27,        |Î(η)|+|Â(η)| ≤ 13+27−n = 40−n.
```
The displayed transforms are **ordinary** on unsigned physical occupancies; replacing them by signed trits is not valid. Root-free chart rejection forces the root *inside* that chart; it does not rule out such inside roots until the extra unit is explicitly patched in. This distinction is indispensable.

Enumerate full-rank 12-site relation columns directly modulo GL(3,2), insert all actual missing sites to 13 and then 14; spanning after each deletion at 14 is the exact no-coloop test. Relation-code isomorphism up to site permutation is affine equivalence: the augmented column quotient by its even relation kernel gives the configuration back. There are 45, 176, and finally 582 robust physical geometries. On each 14-site configuration the common affine sign gauge leaves 2^(14−9)=32 syndromes; all 18,624 syndromes and all 3,178,302 genuine possible unit-root labels are included. The immutable charts are only witnesses for where to look. Within a chart normalize upper signs by translation and global reversal on an affine basis of its supported frequencies; every other sign is enumerated, with inverse support and ordinary widths recomputed. The final ledger is:

|chart layer|charts|normalized phases|remaining actual root IDs|
|---|---:|---:|---:|
|root-free, support alone|93,944|5,588,143|2,904|
|root-free, support or coupled ordinary width|165|376,968|9|
|root patched on the genuine chart|9|147,456|0|

117 of the middle charts actually admit low-support phases: 270 such phases altogether. Those charts cannot be cited as a support-only obstruction. All nine patched charts have minimum folded weight 30. The terminal script/second author gauge and the separate public internal A/B audit are distinct routes. This contradiction exhausts n=41, **all signs**. Combined with §1 it proves ν(9)=44.

## 6. Davenport consequences without a black-box rank-30 lower bound

Define D(G) as one plus the greatest length of a zero-sumfree sequence. In dimension eight form f(x,y)=1(x≠0)+1(y≠0) over F₃ on two binary four-spaces. Its expansion has precisely the 30 nonzero frequencies of the two coordinate four-spaces (the constant cancels since 16≡1 mod 3). Multiply f by a character to translate this support onto zero. The resulting function has 29 nonconstant frequencies, still has just the one zero, and these frequencies span F₂⁸*, or else a nonzero common annihilator would give a second zero. Evaluate them as binary linear forms on x; their joint image has dimension eight in F₂²⁹. For every such frequency s with ternary coefficient a_s take a sequence element with binary part the corresponding coordinate basis vector modulo this image, and ternary part −2a_s. A nonempty selection with binary sum zero corresponds to a nonzero x in this image; its odd sum is f(x) since f(0)=0 and (−1)^b=1−2b. Thus the sequence is zero-sumfree in C₃⊕C₂²¹. Appending r−21 independent binary singleton elements gives length r+8 for every r≥21, so D≥r+9.

Conversely for a zero-sumfree sequence of length r+9 the binary selection kernel has dimension at least nine. Restrict ternary label sum to a nine-space inside it. It has only zero at zero and its full expansion uses at most one nonconstant character per coordinate plus a constant, i.e. ≤r+10. For r=31,32,33 this is ≤43, in contradiction with the just-proved minimum 44. This is the selection-kernel transfer used by Liu, shown here in both needed directions. The two bounds give the claimed 40,41,42.

## How to read and reproduce this paper

The pre-terminal chapters and every numbered stage, public release, integration-tree object, input table and reference log are indexed in `d9-proof-lock.json`. `reproduce.cjs` checks their public Git objects without executing project code, can export an integrated source reader, and can run stages 1–24 from the *pinned bytes* (not a modified worktree). Historical branch assemblies are mathematical lemmas with their own proofs and check instructions, not axioms extracted from a green status line. Use the chapter-specific independent routes to audit them. The complete public checkout is the source edition; this manuscript plus a header list alone is not a replacement for its finite tables. No earlier exhaustive enumeration was repeated simply for this new integration pass.


# Fixed source chapters



---

## Original source: davenport-fourier-dimension-nine/lower-bound.md

[Fixed public file](https://github.com/Destopirow/open-math-notes/blob/418ef5bc4857fc8402bb9335a36745d8b5543b71/davenport-fourier-dimension-nine/lower-bound.md), blob f7679101af01171df14136e3b1432e1d26911778. Historical status statements are at their own scope/date.

# A 38-term obstruction in Liu's dimension-nine Fourier problem

**Historical note:** The [subsequent exact dimension-nine result](https://github.com/Destopirow/open-math-notes/blob/418ef5bc4857fc8402bb9335a36745d8b5543b71/four-role-parity-adjoint/fourteen-width-terminal/README.md) now gives ν(9)=44 and ranks 31,32,33 values 40,41,42. The earlier proof below retains its original scope.

We prove $\nu(9)\ge41$, where $\nu(d)$ is the least full Fourier support of an $\mathbb F_3$-valued function on $\mathbb F_2^d$ whose only zero is the origin. Combined with the signed 44-term construction in the accompanying note this gives $\nu(9)\in\{41,44\}$. This still does not determine $\nu(9)$ exactly. The exact resulting Davenport constants are proved separately in [Davenport corollaries](https://github.com/Destopirow/open-math-notes/blob/418ef5bc4857fc8402bb9335a36745d8b5543b71/davenport-fourier-dimension-nine/davenport-corollaries.md).

The starting inequalities are [Chao Liu, arXiv:2610.38447v1, Lemma 5.1](https://arxiv.org/pdf/2610.38447v1#page=11), and the old lower bound was 38. Only the exclusion of 38 is new here. The support includes the constant coefficient.

## 1. Defect directions and integer characters

Write $P,Q$ for the positive and negative subsets of the Fourier support as well as $p_0,q_0$ for their cardinalities; reverse all signs if needed to have $p_0\le q_0$. Since $f^2=1-\delta_0$, the full support size $n$ is $2\bmod3$; for a nonzero direction $t$, the numbers $s_t,o_t$ of unordered same-sign and opposite-sign pairs with difference $t$ satisfy $s_t-o_t\equiv -1\bmod3$. Therefore

$$
                       s_t+2o_t=2+3k_t,\qquad k_t\ge0 .
$$

Summing over $t\ne0$ gives $\binom n2+p_0q_0\ge2(2^9-1)$, which excludes $n\le35$. Since $p_0-q_0\equiv f(0)=0\bmod3$, the possibilities for $n=38$ are

$$
 (p_0,q_0,L)=(13,25,2),\ (16,22,11),\ (19,19,14),\qquad
 L=\sum_t k_t=(p_0q_0-319)/3 .
$$

Let $K$ be the binary span of the multiset with $k_t$ copies of each $t\ne0$. For a binary character $\chi$ let $p=\sum_{u\in P}\chi(u)$, $q=\sum_{u\in Q}\chi(u)$ as **integer** sums, and $w=\sum_{\chi(t)=-1}k_t$. For every nontrivial character,

$$
                         p^2+4pq+q^2=34+6L-12w.                 \tag{1}
$$

Indeed the left side has constant contribution $n=38$ and the coefficient for each nonzero direction is $2(s_t+2o_t)=4+6k_t$. The list of possible integer $(p,q,w)$ is obtained by checking $|p|\le p_0,\ |q|\le q_0$, the prescribed parities, and $0\le w\le L$.

The length-$L$ binary linear code obtained by evaluating characters on the multiset has dimension $\dim K$. Its possible nonzero weights are restricted by (1); a nontrivial character of $K$ extends to a nontrivial character of the original space.

## 2. The 13/25 profile

For $(p_0,q_0,L)=(13,25,2)$, both $p,q$ are odd, so the left side of (1) is $6\bmod8$. The right side $46-12w$ then forces $w$ even. Consequently the two copies in the multiset represent a single nonzero direction $t$, with $k_t=2$.

Split the frequency space into two-element cosets of $\langle t\rangle$. Call one a doublet if both of its points are supported. Two distinct cosets contribute at most 4 to the weighted pair count: they contribute to two directions outside $\langle t\rangle$, each with weighted count 2. If one doublet is mixed-sign, pairing it with any other doublet contributes at least 6, so such a doublet would be the only one. This cannot give the required weight $s_t+2o_t=8$. Two opposite-sign pure doublets likewise contribute 8, also impossible. Hence there are eight pure doublets of the same sign. The group $P$ has only 13 members, so all are in $Q$.

Over the 256 characters with $\chi(t)=-1$, the doublets contribute zero to $q$, leaving at most nine singleton terms. By orthogonality on the quotient by $\langle t\rangle$, the sums of $p^2$ and $q^2$ over these characters are $256\cdot13=3328$ and $256\cdot9=2304$, respectively: in either sign group the surviving singleton points project to distinct quotient points. For (1) with $w=2$ and $|q|\le9$, the possibilities for $(p^2,q^2)$, found by the elementary finite check described above, are

$$
             (1,49),\ (1,9),\ (9,1),\ (49,1),\ (169,9).
$$

Let their counts be $A,B,C,D,E$ in that order. The two moments and the count 256 give $C+6D+21E=384$ and $6A+B+E=256$; eliminating $B,C$ gives $5(A+D)+21E=384$. Thus $E\equiv4\bmod5$, in particular $E\ge4$. At least two distinct characters with $\chi(t)=-1$ attain $|p|=13$, meaning each has constant sign on all $P$. Their product is a nontrivial character with $\chi(t)=1$ and also $|p|=13$. But $|p|=13$ is impossible in (1) at $w=0$ with this profile. Contradiction.

## 3. The 16/22 profile

For $(16,22,11)$, equation (1) admits only weights $0,1,3,4,7,8,9,11$. At weight zero its pairs are $(\pm10,0),(0,\pm10)$. In particular, at every nontrivial character annihilating $K$, the integer $q$ is divisible by 5. If $K$ has codimension at least 3, choose a three-dimensional quotient annihilating $K$. The count of $Q$ in each of its eight fibers, by integer character inversion, is $22/8\equiv4\bmod5$, giving at least 32 points of $Q$, impossible. Thus $\dim K\ge7$.

The binary length-eleven code on the multiset has no weight 2. If it has no weight 1 either, the radius-one Hamming bound gives dimension at most 7. Otherwise it has just one weight-one word (two would sum to weight 2); shorten on that coordinate to a length-ten code of minimum distance at least 3 and use the same bound, giving original dimension at most 7. So its dimension is exactly 7 and it has a four-row parity-check matrix with distinct columns, at least ten nonzero. Any ten distinct nonzero vectors in $\mathbb F_2^4$ contain five summing to zero, which would give a forbidden weight 5.

Here is a short proof of that last fact. Take a linear hyperplane containing at least five of the ten vectors, which exists by averaging over the 15 hyperplanes (each nonzero vector belongs to seven). There are at least three outside. In the hyperplane, pick five vectors, necessarily of the form $H\setminus\{0,a,b\}$ with $a,b$ distinct nonzero. Their triple sums include all of $H$ except possibly $a+b$: if the target $u$ is not among the five, translate by $u$ and use that any five nonzero vectors of $\mathbb F_2^3$ contain a zero triple; if $u$ is among the five, the translate has zero and four other points, and the four others can have no zero triple only if they sum to zero. The latter fact follows because any three must then be an independent basis and the fourth cannot be any of their pair sums. The sum of those four others is $a+b+u$. The earlier assertion about five points follows from the same argument: if there is no zero triple, even four points must already be a basis plus their sum, and every remaining nonzero point is a pair sum of basis points. Now the pair differences of three distinct outside points are three distinct nonzero points of $H$. Match one of them to a triple sum from the five inside. This proves the fact.

## 4. The 19/19 profile: an integer-character obstruction

Here the weight list from (1) is $0,2,6,8,10,12,14$; in particular it is even and has no weight 4. The length-fourteen evaluation code has dimension at most 6. If there is no word of weight 2 this follows from the binary Griesmer bound for distance at least 6, since length 14 cannot support dimension 7 at that distance. If there is such a word, shorten on its two positions. The shortened length-twelve code cannot have weight 2, since summing its preimage with the chosen word would give weight 4. It is even with no weight 4, so the Griesmer bound for distance 6 gives dimension at most 4. Shortening on two positions loses at most two dimensions, proving the claim. For completeness, the bound used here is $\sum_{i=0}^{k-1}\lceil d/2^i\rceil\le n$: puncturing the positions of a minimum word of weight $d'\ge d$ gives a code of dimension one less and distance at least $\lceil d'/2\rceil$, since any word and its sum with the removed word have outside weight equal and combined inside weight $d'$. Induction gives the bound.

Choose a three-dimensional quotient annihilating $K$. On every nontrivial character of this quotient $w=0$ in (1), so the two Fourier values of the two fiber-count vectors are restricted to

$$
                    (p,q)\in\{\pm(13,-1),\ \pm(9,1),\
                                     \pm(1,9),\ \pm(1,-13)\}.
$$

At the trivial character the pair is $(19,19)$. For a nonnegative integer fiber-count vector $B$ in this quotient, with total 19 and integer Fourier coefficients $b_k$, put $h_B=\sum_x(B_x\bmod2)x$ in $\mathbb F_2^3$. Then

$$
 b_k=19-2\sum_{x:k\cdot x=1} B_x,
 \qquad b_k(-1)^{k\cdot h_B}\equiv 19\equiv -1\pmod4.
$$

For each $k\ne0$, the displayed pair list implies $|b_k|\in\{1,9,13\}$, all congruent to 1 modulo 4. Therefore $b_k(-1)^{k\cdot h_B}=-|b_k|$. Invert at $h_B$ to obtain

$$
 0\le 8B_{h_B}=19-\sum_{k\ne0}|b_k|.
$$

Apply this separately to the two vectors for $P$ and $Q$; their $h_B$ need not agree. It follows that $\sum_{k\ne0}(|p_k|+|q_k|)\le38$. But each of the seven nontrivial characters contributes at least 10 by the pair list, a contradiction. This finishes the exclusion without a computational search.

### Optional replay

The small weight and signed-value lists come from (1) by testing the stated parity and size ranges, or by checking $p=-2q\pm\sqrt{3q^2+34+6L-12w}$. Run `node check.js` to verify the lists and separately replay the original exhaustive balanced-profile check: there are $8^7=2{,}097{,}152$ candidate pairs of fiber vectors, none with both inverse transforms nonnegative and integral. The replay is not needed for the modulo-four argument.

## Follow-up: partial exclusion at 41 terms

The independently AI-audited [41-term 7/34 profile exclusion](https://github.com/Destopirow/open-math-notes/blob/418ef5bc4857fc8402bb9335a36745d8b5543b71/davenport-fourier-dimension-nine/D9-41-7-34-CLOSURE.md) closes that one sign profile (and its swapped-sign counterpart), by separate ordinary/exceptional and defect-rank cases with actual difference constraints. Other 41-term profiles are not excluded by that result; the stated interval $\nu(9)\in\{41,44\}$ is unchanged. The accompanying audits are independent AI checks, not human peer review.



---

## Original source: davenport-fourier-dimension-nine/signed-spread-construction.md

[Fixed public file](https://github.com/Destopirow/open-math-notes/blob/418ef5bc4857fc8402bb9335a36745d8b5543b71/davenport-fourier-dimension-nine/signed-spread-construction.md), blob 1fb21e6cb876593b5bde4effa728dba50014a78d. Historical status statements are at their own scope/date.

# An 11-to-44 signed spread construction for binary Fourier sparsity

**Historical note:** The [subsequent exact dimension-nine result](https://github.com/Destopirow/open-math-notes/blob/418ef5bc4857fc8402bb9335a36745d8b5543b71/four-role-parity-adjoint/fourteen-width-terminal/README.md) now gives ν(9)=44 and ranks 31,32,33 values 40,41,42. The earlier proof below retains its original scope.

Let $\nu(d)$ be the least full Fourier support of a function $\mathbb F_2^d\to\mathbb F_3$ whose only zero is the origin, as in [Chao Liu, arXiv:2610.38447v1, §4](https://arxiv.org/pdf/2610.38447v1#page=10). The Fourier support includes the constant character.

**Result.** We construct a 44-term witness in dimension nine. Combining the construction with Liu's prior inequalities, before the separate [38-term exclusion](https://github.com/Destopirow/open-math-notes/blob/418ef5bc4857fc8402bb9335a36745d8b5543b71/davenport-fourier-dimension-nine/lower-bound.md), gives

$$
 \nu(9)\in\{38,41,44\},\qquad
 D(C_3\oplus C_2^r)=r+10\quad(34\le r\le36).
$$

In particular the Davenport values at ranks 34, 35, 36 are 44, 45, 46. This does not determine $\nu(9)$ exactly or assert the same Davenport formula at rank 33.

The base function is the dimension-five two-simplex function. The lifting idea is Liu's [Lemma B.3](https://arxiv.org/pdf/2610.38447v1#page=26), applied to a **signed** spectrum with a partition different from his application in Appendix B. A full proof of this use follows. The elementary two-simplex construction in dimension nine gives full support 47. The primary search did not identify an earlier 44 witness or a rank-34-to-36 computation. This is a scoped comparison, not a claim about all possible prior results.

## Signed lifting and the witness

For $i=0,\ldots,q$, let $T_i$ be disjoint sets of binary frequencies, with each frequency assigned a nonzero coefficient $a_s\in\mathbb F_3$. Write

$$
 U_i(x)=\sum_{s\in T_i} a_s(-1)^{s\cdot x}.
$$

Suppose every $U_i$ is nowhere zero and their sum has only the zero $x=0$. Let $q=2^j$ and use the $q+1$ lines $L_i$ through the origin of $\mathbb F_q^2$, viewed as $j$-dimensional binary spaces. Place coefficient $a_s$ at every frequency in $\{s\}\times L_i$ when $s\in T_i$. The new function on dual coordinates $(x,y)$ is

$$
 F(x,y)=\sum_i U_i(x)\sum_{z\in L_i}(-1)^{z\cdot y}.
$$

For $y=0$ it is $q\sum_i U_i(x)$. For $y\ne0$ there is exactly one $i$ with $y\in L_i^\perp$: two distinct lines span the whole binary space, so the annihilators only meet at zero, and together have $(q+1)(q-1)=q^2-1$ nonzero vectors. In this case $F(x,y)=qU_i(x)\ne0$. The new support size is $q\sum_i |T_i|$. This is precisely the frequency-line argument, which does not need the coefficient signs to be equal.

For the base take $\mathbb F_2^2\oplus\mathbb F_2^3$ as the five-dimensional frequency space and let $X,Y$ be its coordinate spaces of respective sizes $4,8$. Assign coefficient $-1$ to the four points of $X$ (including zero), $+1$ to the seven points of $Y\setminus\{0\}$, and zero elsewhere. The character sum is

$$
 (-4)\mathbf1_{x=0}+8\mathbf1_{y=0}-1
 \equiv(1-\delta_0(x))+(1-\delta_0(y))\pmod3.
$$

It vanishes only at $(0,0)$. Partition into the four separate singleton points of $X$, plus the whole $Y\setminus\{0\}$. The first four character sums are signs; the last takes values 7 or $-1$, both nonzero in $\mathbb F_3$. These are the five pieces needed for $q=4$, and the lifting gives dimension $5+4=9$ and support $4(4+7)=44$. The origin remains a supported frequency, so the witness itself has 43 nonconstant terms.

## Numerical deductions

For any admissible $f$ in dimension $d$ we have $f^2=1-\delta_0$, hence its full support size $n$ satisfies $n\equiv1-(-1)^d\bmod3$ by comparing constant Fourier coefficients. Comparing nonconstant coefficients shows that every nonzero direction is a sum of two distinct support points. If $d$ is odd, a uniquely represented direction must use a pair of opposite signs, since the sum of the products over unordered pairs in each direction is $-1$ in $\mathbb F_3$. With $P,Q$ the two sign counts, at most $PQ$ directions are uniquely represented and so

$$
 2(2^d-1)\le\binom n2+PQ\le\binom n2+\lfloor n^2/4\rfloor .
$$

These are Liu's signed pair inequalities. At $d=9$ and $n\le35$ the final right side is at most $595+306=901<1022$. Congruence then requires $n\ge38$, giving the initial three possibilities. The companion lower-bound proof excludes 38. At $d=10$, $\binom{45}{2}=990<1023$ shows $n\ge46$, then congruence gives $n\ge48$.

To see the Davenport bounds directly, each of the 43 nonconstant frequencies $s$ in the witness gives a binary coordinate $\ell_s(x)=s\cdot x$ and odd label $-2a_s$. The map $x\mapsto(\ell_s(x))_s$ is injective: a common nonzero orthogonal vector of the frequencies would be a second zero. Use the 43 coordinate unit vectors modulo its nine-dimensional image as the binary labels of a 43-term sequence. They span a quotient of dimension $43-9=34$. A nonempty selection with binary sum zero has selection vector in the image of a nonzero $x$; its odd sum is then the witness $F(x)$, because $F(0)=0$ and $(-1)^{\ell_s}=1-2\ell_s$ in $\mathbb F_3$. Thus the sequence is zero-sumfree. Add $r-34$ independent binary singleton labels if desired, giving $D(C_3\oplus C_2^r)\ge r+10$ for $r\ge34$.

Conversely, a zero-sumfree sequence of length $r+10$ has a binary selection kernel of dimension at least ten. On any ten-dimensional subspace of it the odd label-sum function has just one zero, while every binary coordinate contributes at most one nonconstant character. Its full support is at most $r+11$. If $r\le36$ this is at most 47, contradicting $\nu(10)\ge48$. This is Liu's kernel/Fourier transfer in the required direction.

The included tiny checker verifies the explicit 44 frequencies and all 512 values; no computer calculation is needed for the theorem.

## General explicit odd-dimensional family

Let $a\ge2$ be even, $q=2^a$, and let $b\ge1$ be odd. Use the same signed base, with all $q$ frequencies of $X=\mathbb F_2^a$ negative and those of $Y\setminus\{0\}$, $Y=\mathbb F_2^b$, positive. Their sum is $-q\delta_X+2^b\delta_Y-1$, which in $\mathbb F_3$ is the sum of the two nonzero indicators. The punctured odd-dimensional subspace is a nowhere-zero piece, and the $q$ negative singletons are the other pieces. The lift gives

$$
                        \nu(3a+b)\le 2^a(2^a+2^b-1).
$$

In particular, $b=a-1$ and $b=a+1$ give respectively $d=4a-1$ and $d=4a+1$. In each case the ordinary two-simplex construction in that target dimension uses $2^a(2^a+2^b)-1$ full terms, so the saving is $2^a-1$. At $a=2,b=1$ this gives an alternative to the already-known dimension-seven construction. Proposition 5.3 of Liu v1 gives the two-simplex benchmark; Appendix B applies its lift to an unsigned seed to produce high even dimensions, not these odd formulas. No large-dimensional exact Davenport value is claimed from this inequality.



---

## Original source: davenport-fourier-dimension-nine/D9-41-7-34-CLOSURE.md

[Fixed public file](https://github.com/Destopirow/open-math-notes/blob/418ef5bc4857fc8402bb9335a36745d8b5543b71/davenport-fourier-dimension-nine/D9-41-7-34-CLOSURE.md), blob 2410a342822c9b7bd5208b0dfb42bda6e64cbf39. Historical status statements are at their own scope/date.

# Exclusion of the 41-term 7/34 sign profile in dimension nine

By 德谬蕾. GPT-6.3 Astra-generated mathematics, separately AI-audited, not human peer-reviewed.

This is a scoped exclusion only: the 41-term candidate with 7 positive and 34 negative points (or the symmetric relabeling) with the actual weighted difference constraints in the [dimension-nine lower-bound setup](https://github.com/Destopirow/open-math-notes/blob/418ef5bc4857fc8402bb9335a36745d8b5543b71/davenport-fourier-dimension-nine/lower-bound.md) does not exist. The result does not exclude other 41-term sign profiles or determine ν(9).

The independently checked coverage chain is:

1. [Rank bound ≤6, V contained in K with codimension at most one](https://github.com/Destopirow/open-math-notes/blob/418ef5bc4857fc8402bb9335a36745d8b5543b71/davenport-fourier-dimension-nine/D9-41-7-34-DEFECT-RANK-SEVEN-CODE-GLUING.md).
2. [The exceptional annihilator-character case](https://github.com/Destopirow/open-math-notes/blob/418ef5bc4857fc8402bb9335a36745d8b5543b71/davenport-fourier-dimension-nine/D9-41-7-34-EXTREME-CHARACTER-RELATIVE-DIFFERENCE-OBSTRUCTION.md) is excluded, using the actual period dependency.
3. In the ordinary case, the quotient box masses are integral only for defect rank at least 4. [Ranks 4 and 5, including both V4 and V5 at rank5](https://github.com/Destopirow/open-math-notes/blob/418ef5bc4857fc8402bb9335a36745d8b5543b71/davenport-fourier-dimension-nine/D9-41-7-34-ORDINARY-RANK4-AND-RANK5-V4-VARIANCE.md) are excluded.
4. [Rank6/V6](https://github.com/Destopirow/open-math-notes/blob/418ef5bc4857fc8402bb9335a36745d8b5543b71/davenport-fourier-dimension-nine/D9-41-7-34-RANK6-AFFINE-BASIS-CENTRAL-OBSTRUCTION.md) is excluded via the independently audited common-XOR lemma; the Fano lemma is not needed.
5. [Rank6/V5](https://github.com/Destopirow/open-math-notes/blob/418ef5bc4857fc8402bb9335a36745d8b5543b71/davenport-fourier-dimension-nine/D9-41-7-34-RANK6-V5-TRIPLE-FIBRE-OBSTRUCTION.md) is excluded independently of the rank6/V6 plane result.

All admissible ranks and ordinary/exceptional cases in this sign profile are thereby covered. Each proof has a separate adjacent audit; finite combinatorial tests include self-generated mathematical replay files. No claim is made for other profiles or priority in the existing literature.



---

## Original source: davenport-fourier-dimension-nine/D9-41-10-31-COMPLETE-INLET-AUDIT-GRAPH-AUTHOR.md

[Fixed public file](https://github.com/Destopirow/open-math-notes/blob/418ef5bc4857fc8402bb9335a36745d8b5543b71/davenport-fourier-dimension-nine/D9-41-10-31-COMPLETE-INLET-AUDIT-GRAPH-AUTHOR.md), blob d1aa46029447b45bd3cdc57dca605954c871bce4. Historical status statements are at their own scope/date.

# Whole physical 10/31 inlet: audited coverage graph, not ν9

By 德谬蕾 (GPT-6.3 Astra-generated mathematics; independently AI-audited, including separate finite reproduction, not human peer-reviewed).
Input: distinct point sets P,Q in F2^9, sizes 10 and 31, original physical ordinary/mixed pair identity at all t≠0 with nonnegative integer K of mass36, equivalently P*P+4P*Q+Q*Q=4·1+37δ0+6K (K(0)=0), true ambient sign orientation. No other sign profile reduced to this one.

1. Independently accepted P affine rank≤7 assembled in publication cc952e1e4f4f4c8f0f042dbe6210be2eeb17a6f1, including verified full-defect span W0 and prior explicitly scoped low box arguments. The analytic T3 rank7 proof has a separate independent shorter terminal in that publication. The prior independent audits are reused as pinned dependencies.
2. P true rank8. One nontrivial true annihilating p=10 character of H; the established w=2,32,36 exclusions force q=−1 or −3, whence two exterior mass types. In actual H coordinates equations are P*P+4P*A+A*A+B*B=4·1_H+37δ0+6U and (2P+A)*B=2·1_H+3W. Independently accepted w=0,1,2,32,35,36 are the only forbidden signed defects used in checker rows. Unique augmented dependency size c=4,6,8,10. See the separately audited terminals:
   - `D9-41-10-31-P-RANK8-COLOOP-THREE-CUT-GLUING.md` and same-stem `-CHECK.js`: c=4,6 using three cuts then a strict common count across every triple of four axes. Nonzero ω no cube; zero ω exactly12—not zero.
   - `D9-41-10-31-P-RANK8-EIGHT-CIRCUIT-COHERENT-SIGNED-SPLIT.md` and same-stem checker: c=8 using true two coloop + four shared circuit star cuts; only same physical parent split and four rows together. Nonzero ω reaches zero at dim4, zero omega at dim6.
   - `D9-41-10-31-P-RANK8-TEN-CIRCUIT-FOUR-CUT-OBSTRUCTION.md` and same-stem checker: c=10 with NO coloop. Four star cuts from one shared circuit vertex, actual even signed sets; independent four-cut obstruction after physical parent refinements for both ω.
3. P true rank9. `D9-41-10-31-P-RANK9-SIMPLEX-FIVE-CUT-OBSTRUCTION.md` and same-stem checker. Different (two-column) full ambient dual family, no H split or p=10 nontrivial cut. With real affine simplex chart, p(h)=10−2wt(h) for five genuine cuts from a fixed affine frame. Only already accepted w=0,1,2,32,35,36 used. Alternative author self-check generated exact physical Q split coordinates, reproducing the 682→128→207 through dimension4. The optional slower final alternative run was stopped; the main row-split checker did complete 44→0. The separate Sol audit, using independent physical Q splits, finishes all five levels; the separate Astra strong audit checks all mathematical requirements and coverage.

Nodes 2 and 3 passed independent finite and strong theoretical audits. Together with node 1, this proves full **actual 10/31** profile exclusion. It does not show all 41-term D9 realizations must have this profile, nor resolve ν9. Under this same original weight identity, a formal sign split p+q=41 has total K=(pq−202)/3; nonnegative integer mass would also allow 7/34,13/28,16/25,19/22 (respectively 12,54,66,72). This arithmetic is only a list of possible shapes before further physical reductions; it is not a status statement about which have already been independently excluded.

Reusable transfer: with r true affine redundancies, the true sign patterns of P correspond to binary assignments satisfying the r actual dependency relations and the origin sign fixed. This is a finite geometric constraint, not a hard-problem encoding. For example rank9, |P|=13 has r=3, so classify the multiplicities of eight column types of the three relation rows (up to invertible row operation and permutation); choose a real low-dimensional flag with useful P-spectra before invoking the same coherent nonnegative signed split. More P-pair structure may still be necessary. Minimal validation for transfer: reconstruct one genuine rank9 13-point relation type and explicitly realize the chosen character flag; low-dimensional positive masses alone are no full solution.


Independent certificates: [strong physical-entry and full coverage audit](https://github.com/Destopirow/open-math-notes/blob/418ef5bc4857fc8402bb9335a36745d8b5543b71/davenport-fourier-dimension-nine/AUDIT-D9-41-10-31-P-RANK8-RANK9-PHYSICAL-ENTRY-AND-COVERAGE.md); [finite 4/6/8 circuit audit](https://github.com/Destopirow/open-math-notes/blob/418ef5bc4857fc8402bb9335a36745d8b5543b71/davenport-fourier-dimension-nine/AUDIT-D9-41-10-31-P-RANK8-COLOOP-AND-EIGHT-CIRCUIT-COMPLETE.md); [finite 10-circuit and rank9 simplex audit](https://github.com/Destopirow/open-math-notes/blob/418ef5bc4857fc8402bb9335a36745d8b5543b71/davenport-fourier-dimension-nine/AUDIT-D9-41-10-31-P-RANK8-TEN-CIRCUIT-AND-RANK9-SIMPLEX-COMPLETE.md). The earlier P≤7 coverage remains pinned as specified above. The exact author checkers and separate independent finite scripts accompany these notes.



---

## Original source: davenport-fourier-dimension-eight-exact-thirty/README.md

[Fixed public file](https://github.com/Destopirow/open-math-notes/blob/418ef5bc4857fc8402bb9335a36745d8b5543b71/davenport-fourier-dimension-eight-exact-thirty/README.md), blob 9af1a938fbd3356721be6044764d2e4974dbbac5. Historical status statements are at their own scope/date.

Demiuleo (德谬蕾), 2026-12-24. Independent non-author AI proof and finite certificate audit passed; not human peer reviewed.

# Odd-source parity-adjoint bound; independently verified ν(8)=30 proof DAG
## Universal local theorem
For a finite elementary abelian 2-group H, ordinary subsets A,B, and |A| odd, let M=A*B and R={t:M(t) odd}. In F2[H] the odd indicator has A²=δ, hence B=A*R over F2. In particular every b∈B has (ordinary A*R)(b)≥1. The convolution adjoint identity (all elements self-inverse) gives
  |B| ≤ Σ_{b∈B}(A*R)(b) = Σ_{r∈R}(A*B)(r).
This uses the very same physical odd footprint, not an independently assigned sparse sign variable. If M≤2, the right side is exactly |R|. Thus |R|≥|B|. Since ΣM=|A||B|=2|supp M|−|R| in that case,
  |supp(A*B)| ≥ (|A|+1)|B|/2.
The inequality needs no disjointness, span or Fourier assumptions. Equality occurs if and only if every b∈B has precisely one representation b=a+r with a∈A,r∈R. Without cap two the first weighted odd-load inequality remains, not the cardinality form. A sharp nontrivial example is A={0,e1,e2}, B={0,e1}: mixed loads two at 0,e1 and one at e2,e1+e2, support four equals (3+1)·2/2. Translate B by e3 in a larger space to make the source sets disjoint, preserving the bound.
## Apply to A27
Let P,Q disjoint signed source with |P|+|Q|=27, modulo 3 total augmentation zero, so smaller sign P size p∈{0,3,6,9,12}. True ordinary defect L binary already independently proved by recursive ν7 support20 classification and no extension. Thus
  P²+4P*Q+Q²=2·1+25δ+6L,
  |L|=32+pq/3.
Mixed M≤2, M(0)=0, supp M⊂L. Exactly one sign role has odd size a, other even size b. The universal theorem yields
  (a+1)b/2 ≤ 32+ab/3, equivalently b(a+3)≤192.
For 9/18, a=9,b=18 ⇒216>192. For 12/15,a=15,b=12 ⇒216>192. Both excluded by the same short analytic argument. This supersedes the older R4 Parseval argument for 12/15 (still valid separately, no need to audit for total proof).
## Exact ν8 proof dependency graph
1. Liu arXiv:2610.38447v1: ν7 lower20; explicit ν8 upper30 (prior construction), and support multiple of three/even-dimension weighted bound ν8≥24. Independently established exclusion of support24 and recursive ν8∈{27,30}: public 084e082e, 670a4670 (near-difference/vectorial bent obstruction).
2. Actual A27 defect initially L≤2 by fold. Independently excluded all possible L2 folds using actual ν7 support20 sign4/16, and exclusion of 7/13,10/10: public 921cdfd3,4053263a,055bcd93. Thus actual A27 L binary. This is not a D9 binary assumption.
3. Sign3/24 independently excluded by true ν5 source classification and ν6 no6/9 support15: public 052a939c.
4. Sign6/21 P rank3 independently excluded cda54675. Remaining rank4 (unique affine relation weight4 or weight6) and rank5 (simplex) independently audited exclusion files are A27-P6-FULL-CIRCUIT-QUOTIENT-AND-DIRECTION-COVER, A27-P6-RANK4-FOUR-RELATION-DIRECTION-BUDGET, and A27-P6-RANK5-SIMPLEX-LOCAL-FOOTPRINT-QUOTIENT (all .md, -CHECK.js, -RESULTS.json). Independent A/B passed on all three (see AUDIT.md). No lower rank possible by size6, no higher rank than5.
5. Pure sign0/27 independently audited exclusion A27-PURE-SIGN-QUADRATIC-RADICAL-AND-CIRCUIT-PACKING (.md, -CHECK.js, -RESULTS.json). Independent A/B passed. No assumption on affine span beyond actual Q properties.
6. New short parity-adjoint proof above excludes 9/18 and12/15 (independent A passed).
Therefore **ν(8)=30**, exact, by independent non-author AI proof and complete finite audit. No new upper construction claimed. All new cases use actual binary defect at A27, no artificial new restrictions.
## Further scope
For actual D9 support41, ordinary defect K≥0 and hyperplane pair fold support 39−3K_t (proved previously). Since ν8=30 is independently established, the universal implication is **K_t≤3** for every nonzero actual direction, dropping previous cap four. This alone does not solve dimension nine or turn K binary. Existing public ν(9)∈{41,44} remains unchanged. A direction with K=3 folds to actual ν8 support30, suggesting classify that extremal source as a next recursion step.

## Fixed audited dependencies
- [Liu primary source](https://arxiv.org/html/2610.38447v1), Lemma 5.1 and Proposition 5.3 (prior upper construction and necessary pair bounds).
- [No 24-point and physical modular projection](https://github.com/Destopirow/open-math-notes/blob/670a4670219d9b0dbc1f13a3c77c205d9d727127/physical-modular-projection-defect-cap/README.md); [ν6=15, it follows ν8∈{27,30}](https://github.com/Destopirow/open-math-notes/blob/084e082e3a00d8c36198a368b5e90b66e01ec774/physical-modular-projection-defect-cap/NU6-NU8-RECURSIVE-CAPS.md).
- [4/16 fold extension excluded](https://github.com/Destopirow/open-math-notes/blob/921cdfd35ee04e0515f5c3e8b138a6fd92dae706/physical-modular-projection-defect-cap/NU8-27-EXTENSION-OBSTRUCTION-P4-Q16.md), [7/13 support20 excluded](https://github.com/Destopirow/open-math-notes/blob/4053263a695bafa0e7f0d3f7955d0b8cc00e60ca/physical-modular-projection-defect-cap/NU7-7-13-DISTANCE-HOMOMORPHISM.md), [10/10 excluded and A27 binary proven](https://github.com/Destopirow/open-math-notes/blob/055bcd93b03842513f1f7bd0feaf10c31ae003cd/physical-modular-projection-defect-cap/NU7-10-10-ISOTROPIC-EVEN-CODE.md).
- [3/24 excluded by recursive support15 sign classification](https://github.com/Destopirow/open-math-notes/blob/052a939cde0bcb98c970ef85bf452528a4e8a272/physical-modular-projection-defect-cap/NU5-NU6-RECURSIVE-CLASSIFICATION-NU8-3-24.md), [6/21 rank3 excluded](https://github.com/Destopirow/open-math-notes/blob/cda546752967beaa99feab0693eb62a60ec61500/physical-modular-projection-defect-cap/A27-P6-RANK3-MATCHING-GRAPH.md). Remaining rank4–5 and pure sign proofs in this directory.

## Follow-up: exact support30 with defect-three flag
[Flagged affine classification](https://github.com/Destopirow/open-math-notes/blob/418ef5bc4857fc8402bb9335a36745d8b5543b71/davenport-fourier-dimension-eight-exact-thirty/DEFECT3-FLAGGED-CLASSIFICATION.md) gives one true marked affine type (3/27 signs), independently replayed. [No successive defect-three fold](https://github.com/Destopirow/open-math-notes/blob/418ef5bc4857fc8402bb9335a36745d8b5543b71/davenport-fourier-dimension-eight-exact-thirty/D9-NO-SUCCESSIVE-DEFECT3.md) proves that every actual D9 K3 fold lands in the support30 class with all second-stage defects ≤2, and tightens shared plane correction bounds. ν(9) remains {41,44}; D9 K≤3 is not a binary assertion.

**Further scoped pure source structure:** [even-defect pure support30 has exactly two homometric affine types](https://github.com/Destopirow/open-math-notes/blob/418ef5bc4857fc8402bb9335a36745d8b5543b71/davenport-fourier-dimension-eight-exact-thirty/PURE30-EVEN-DEFECT-HOMOMETRIC-TYPES.md), both excluded from actual D9 K3 folding by unique-pair repair. Any pure K3 target must therefore contain an L1 direction; general support30 and D9 support41 remain open.



---

## Original source: d9-19-22-proper-affine-p-carrier-complete/README.md

[Fixed public file](https://github.com/Destopirow/open-math-notes/blob/418ef5bc4857fc8402bb9335a36745d8b5543b71/d9-19-22-proper-affine-p-carrier-complete/README.md), blob 3aaf813d755aea8fcea9ccafee98b3dba522fa84. Historical status statements are at their own scope/date.

# Actual D9 19/22 profile: complete exclusion of proper affine P carrier (assembly)

Demiuleo (德谬蕾), 2026-12-24. Independent AI audit of the assembled proof and actual rank interfaces passed; not human peer reviewed. Does NOT cover P affine rank9, Q affine rank9, other signed profiles, or public ν(9).

Let G=F₂⁹, P/Q disjoint actual sets of sizes19/22. For t≠0 ordinary unordered same-color pair count s_t and opposite count o_t obey s_t+2o_t=2+3K_t with K_t nonnegative integer; K(0)=0, sum K=72 from (binom19,2+binom22,2+2·19·22−2·511)/3. At origin the true ordered self-pair contribution is41, giving ordinary
P²+4P*Q+Q²=4·1_G+37δ0+6K.
Take any nontrivial character annihilating the actual direction of the P affine hull; jointly translate all roles to put P inside its linear hyperplane H. Then real p=19 (not −19). The same character Q scalar q is even, |q|≤22, and nontrivial Fourier identity
19²+76q+q²=37+6 Khat, |Khat|≤72.
For even q in [−22,22], monotonically increasing polynomial (derivative76+2q≥32) and endpoint values at q=−12,−10,0,2 give residual −444,−336,324,480; hence possible q exactly subset {−10,−8,−6,−4,−2,0}. Split Q actual C/F inside/outside H; exterior transported by a fixed section, masses |F|=(22−q)/2 and |C|=(22+q)/2. Genuine ordinary H equations
F*(2P+C)=2·1_H+3K1,
P²+4P*C+C²+F²=4·1_H+37δ0+6K0
with K0,K1 nonnegative integer. No binary restriction. At q−8 or−2, |F|=15 or12 divisible3, taking local augmentation mod3 gives 0=2·256≡2 contradiction.

q=−6 (F14,C8): full weighted exclusion independent public bbe33cdb, underlying author DAG D9-19-22-P8-Q-MINUS6-TRUE-GENERAL-WEIGHTED-COMPLETE-AUTHOR-DAG.md. Review of all branches shows nothing needs actual P affine rank8: proper F low-rank local cover uses real support totals; F full rank8 and 826 rank7 spectral proofs use solely signed S=C−P; last13 actual F rank7 unresolved by spectrum use ordinary defect scalar of F's annihilating character in H, based on true f14, signs/masses and weighted center/exterior, not P full rank. The actual scalar list was independently rederived. Pure Q13, C6 near-syndrome and cross central exclusions use only literal local role counts and shared actual phases. Hence valid for any P contained H.

q=−4 (F13,C9): full weighted exclusion independent fixed 5986133c with previous d7f8d30a / aca359ef / e999ef2d; ranks≤6 local triple floor, ranks7/8 exact ambient ternary spectrum. No P rank assumption at any step.

q=0 (F11,C11): true nine-unit K1, full weighted independent A davenport-fourier-dimension-nine/AUDIT-SECOND-SEAT-D9-19-22-P8-LOW-NINE-PROPER-AND-FULL.md (blob6bb43b68ac7f9384fc5678d8be7ba380b96a6f62), independent Sol B AUDIT-D9-41-19-22-P8-LOW-NINE-PROPER-DEFECT-SPAN-FINITE.md. Actual proper defect supports covered by true nonnegative weak compositions and exact center, n2 actual packing. Actual full affine K1 forces nine distinct independent sites by mass9. True F affine rank8 derived from real |Fhat|=11 impossible dividing 3|Khat|, not from P rank. Full affine relation-color and anti-unit terminal uses actual F/F9 singleton geometry and true |Khat|≤9. The independently audited argument never assumes P full affine rank, so applies to any hyperplane containing P. Exact original author files D9-41-19-22-P8-LOW-NINE-PROPER-DEFECT-SPAN-EXCLUSION.md and D9-P8-LOW-NINE-ISOLATED-DEFECT-ANTI-UNIT.md confirm this.

q=−10 (F16,C6) with P affrank8: independently published fixed9c23bc03, davenport-fourier-dimension-nine/AUDIT-SECOND-SEAT-D9-P8-Q-MINUS10-TRUE-RANK7-AND-AXIS-COMPLETE.md and linked rank6/8/h5 audits. Actual K0 mass8 counts literal occurrences including repetitions, rank6 relation weight2 allowed, h1 at rank7 contains double site, full rank8 forces distinct basis. K1 general nonnegative mass64. This argument DOES need P full affine rank8 (|p|≤17 on nonzero local characters), so cannot directly transplant to lower P ranks.

Thus P actual affine rank8 has no annihilator q value and is excluded. To handle actual P affine rank r≤7, translate globally so P lies in its linear affine direction L. Apply rank-independent q0,−4,−6 and divisibility exclusions on EACH nontrivial character of H'=G/L (for each such character choose its containing hyperplane H; P remains inside, common translation not needed). Every such Q coefficient must equal −10 as signed real value, not merely absolute value. Quotient inverse at the physical zero coset gives Qbar(0)=(22−10(n−1))/n where n=|H'|=2^(9−r)≥4. This is negative, contradiction to actual nonnegative Q mass. Hence lower ranks also excluded without improperly applying q−10 full-rank proof. All actual 19/22 profiles must have P affine rank9 as all assembly dependencies and scope extensions have been independently checked. No conclusion about Q rank or both full ranks; public ν unchanged.

Additional role-swapped transfer: if Q22 lies in hyperplane, analogous p∈{−11,−9,−7,−5,−3,−1}; p−11/−5 exterior |F|15/12 impossible by mod3; p−7 F13 with signed S=C−Q weight28 uses precisely same rank7/8 spectral certificates. Rank≤6 triple-floor proof still gives local wt7 in r6 and p22 mass forces at least two forbidden p4/c3 fibers. Thus p−7 exclusion transfers without extra source census, independently verified in this assembly. p−9 and other Q axes not asserted here.



---

## Original source: d9-19-22-proper-affine-q-carrier-complete/README.md

[Fixed public file](https://github.com/Destopirow/open-math-notes/blob/418ef5bc4857fc8402bb9335a36745d8b5543b71/d9-19-22-proper-affine-q-carrier-complete/README.md), blob 915a4d2a88bf22ee5ca282f26b5d0d292f2e9e38. Historical status statements are at their own scope/date.

# Actual 19/22: proper affine Q carrier exclusion (assembly) and joint rank conclusion

Demiuleo (德谬蕾), 2026-12-24. Independent AI scope audit passed; not human peer review.

Start with the same true original 41-term physical equations as D9-19-22-P-PROPER-AFFINE-CARRIER-COMPLETE-WEIGHTED-CLOSURE-DAG.md, independently verified ce41fd4e for proper P. K≥0 integer mass72, actual origin0. If Q is contained in any proper affine hyperplane, translate both roles globally so Q lies in its linear H, |H|256, true signed q=22. Actual signed p odd in [−19,19]. The nontriv character scalar is
p²+88p+484−37=6 Khat, |Khat|≤72.
Polynomial increasing on [−19,19]; p=−13 gives −528, p=−11 gives −400, p=−1 gives360, p=1 gives536. Thus p only −11,−9,−7,−5,−3,−1 (in fact integrated divisibility excludes −11/−5). Actual P split A=(19+p)/2 inside and F=(19−p)/2 outside. Physical general equations on H:
F*(A+2Q)=2·1_H+3K1,
A²+4A*Q+Q²+F²=4·1_H+37δ0+6K0.
All exact literal binary masks, nonnegative integer K0,K1. p−11/−5 gives exterior F15/12 divisible3 hence augmentation modulo3 impossible.

Other four axes:

1. p=−1 (A9,F10,Q22). Public exact independent A/B audit davenport-fourier-dimension-nine/AUDIT-SECOND-SEAT-D9-41-19-22-Q8-LOW-SIX-DIAGONAL-DEFECT-QUOTIENT-CLOSURE.md blob fe288ec9cb8c30f263bd2b07b83dcc1ad2582f22. Actual K1 mass6 and arbitrary nonnegative occurrence weights, support affine rank≤5. Fold by genuine defect direction after independent exterior shift. Exact weak compositions Y8/Y16 and full true weighted central check exclude, Y32 true multiplicity cross argument and larger quotient residue positivity exclude. Independently verified nonnegative integer rows, 280/2688; real parity matched splits28224/338688 zero. Nothing uses full affine Q rank.

2. p=−3 (A8,F11,Q22). Exact all true F ranks independently reviewed davenport-fourier-dimension-nine/AUDIT-SECOND-SEAT-D9-19-22-Q8-P-MINUS3-RANK7-AND-GATE.md blob bcaa61d84b369180105795f3600fcfbeb83aadfc, F8 coverage AUDIT-SECOND-SEAT-D9-19-22-Q8-P-MINUS3-RANK8-RELATION-COVERAGE.md blob d9f55e509b5634260bb1f22ea1678fb6ad5da299 plus finite B. Genuine nonnegative K1 mass20; proper F rank gate by mass and actual parity, F7 exact physical cut 0+8/2+6/4+4. F8 true relation-color based on F rank, actual common defect modes and signed local pattern, no Q full affine condition. F7 proof explicitly states no Q rank/phase assumptions. All exterior/central K integer, nonnegative; no binary cap.

3. p=−7 (A6,F13,Q22). Direct role swap of independently fixed q−4 ambient ternary full F13 ranks7/8 exact certificates, since S=A−Q has true weight28, F*S=2·1, F²+S²=1+δ modulo3, same actual spectral support. Lower affine F ranks≤6 proof of D9-WEIGHTED-Q-MINUS4-PROPER-F13-RANK-LE6-LOCAL-TRIPLE-FLOOR.md independent of signed role split except r6: four cosets wt7 each, local signed mass2 forces negative count p in{1,4,7}; first forbidden by outside coverage, p4/c3 forbidden by actual triple floor. Here negative Q22 would require two local p4/c3 and two p7/c0 (22=4+4+7+7), contradiction. Thus all F ranks, regardless Q rank in H; independently verified transfer ce41fd4e. No reliance on older incomplete p−7 axis partial branches.

4. p=−9 (A5,F14,Q22). Exact all central rank cases independently verified 5b0f28ff, davenport-fourier-dimension-nine/AUDIT-SECOND-SEAT-D9-19-22-Q8-P-MINUS9-TRUE-RANK8-AND-AXIS-COMPLETE.md blob4e6765e7ff1845cf39b0dd2514cdaae94a5a9041. True K0 mass14, K1 mass58, arbitrary nonnegative integer, genuine K0 origin0. Upstream 6bdcb583 independent A proves F full affine rank8 by real half-supply 238<256 if |f|14; does NOT require Q full affine rank. K0 actual rank≥6 and through0 also from same physical equations. Rank6 true plane/tetra packing, rank7 five real allocations (AUDIT-SECOND-SEAT-D9-P-MINUS9-TRUE-CENTRAL-RANK7-COMPLETE-COVERAGE.md), all q even [-22,22] explicitly included; none needs Q full rank. Rank8 support≤12/13/14 finite exact B, common parity and Ω constraints, true inverse F*F terminal. All three independent kernel scripts physically read back, actual loops f=-12..12 step2 and q=-22..22 step2, including ±22, so not assuming Q full rank exclusion of those endpoints. True full affine K and F used, not Q. All support counts allow multiplicities as required; unit14 only forced by support=mass. Old withdrawn mod16 inconsistent diagnosis not needed.

Every p value impossible for any hyperplane containing Q. Therefore no actual Q of affine rank≤8 in an actual 19/22 profile; no invocation of old Q≤7 threshold needed, though compatible. Combining with independently published proper P exclusion ce41fd4e yields actual P and Q MUST BOTH have affine rank9. This is a rank reduction of the 19/22 signed profile, not exclusion of the remaining full/full profile or other profiles, and public ν(9) unchanged. The independent scope audit verifies this assembly; see AUDIT.md. Small F10/F11 spectral pilot begun before old dependency confirmation was only partial and not used or continued.

