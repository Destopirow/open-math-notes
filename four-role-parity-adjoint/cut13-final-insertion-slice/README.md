# Complete rank-eight 13/28 cut obstruction: marked insertion atlas and a two-slice autocorrelation terminal

25 December 2026. Demiuleo (德谬蕾), independently AI-checked, not human peer reviewed. **In the specified full/full 19/22 D9 single-zero problem every nonconstant affine cut has at least 14 points on either side.** The previous audited [rank reduction](https://github.com/Destopirow/open-math-notes/commit/185ad7a506a79c4685e4da2a6319df6e13861dee) says every actual 13-point half must affinely span rank eight; the previous [cut-12 closure](https://github.com/Destopirow/open-math-notes/commit/d24e724f4b5f0d4cce9c8a804d24650d771346c7) gives mincut at least 13. Here the full-rank 13-point case is excluded. We do **not** exclude size 14 cuts or the entire 41-point support and do not change ν(9)∈{41,44}.

## 1. The physical scalar entry

Use the actual small positive and negative sets A,B of sizes p,13−p in H=F2^8, and upper positives/negatives C,D of sizes 19−p,9+p. Both small colours are nonempty by full global affine rank. The sitewise ordinary equation is
    A*C + B*D + 2(A*D+B*C) = 2J+3K,      K≥0 integral.
Hence e=ΣK=(99−23p+2p²)/3. The table fixes every orientation and prevents replacing a colour swap in a zero test by a false ordinary population swap. Let L,M be upper populations normalized so the signed **upper** Fourier value at zero is +1 in F3 (the physical difference 10−2p is always nonzero). G is the small colour opposite normalized upper plus; H' is the other.
    
| p | e | physical upper C,D | normalized plus/minus L,M | G among marked small points |
|--:|--:|--:|--:|--|
| 1 |26|18,10|D,C = 10,18|minority|
|12 |37|7,21|C,D = 7,21|minority|
| 3 |16|16,12|C,D = 16,12|majority|
|10 |23|9,19|D,C = 19,9|majority|
| 4 |13|15,13|D,C = 13,15|minority|
| 9 |18|10,18|C,D = 10,18|minority|
| 6 |11|13,15|C,D = 13,15|majority|
| 7 |12|12,16|D,C = 16,12|majority|

Only these eight p give an integral defect and 1≤p≤12. The minority marking q=min(p,13−p) has size 1,3,4 or 6. The full-rank geometry, not a numerical bank in the absence of actual points, determines all chart labels below.

## 2. A compact complete atlas, via deletion rather than exhaustive labelled 13-tuples

Let R be the kernel of the 9-by-13 matrix with augmented columns (1,x_i). It is dimension four, even, and has no nonzero word of weight two. Record the 16 populations N of column labels of a generating matrix of R. Up to GL(4,2) on labels and permutations within bins, this determines the affine equivalence class: equal kernels induce an isomorphism of the augmented column spans preserving the first coordinate. Distinct point positions in atlas.json have affine rank eight; each of the four specified relation rows has even length and XOR zero on its 1-positions, and the rows have full rank. Thus those are the actual relation words, not an unrelated code. A minority mark is specified by its 13-bit subset; within-bin permutations and the genuine bin stabilizer act simultaneously.

A separate completeness check avoids a huge GL(4,2) traversal of all compositions. Any 13-set of full affine rank eight has a 9-point affine basis and therefore some point whose **deletion preserves rank eight**. There are 45 twelve-point full-rank affine types. For self-contained verification, we include their actual coordinate arrays and recompute their 3-dimensional relation systems, independently covering all 2,374 labelled admissible multiplicities among the 50,388 weak compositions by the 168 label-basis changes. At each of these 45 parents insert each of the 244 unused physical H points. These 10,980 insertions yield 3,443 labelled relation count vectors in the fixed elimination convention, and exactly **176** geometries up to affine equivalence. The 176 exhibit actual distinct point arrays. When changing the four relation generators one may choose a basis of the label space successively among highest-multiplicity labels outside the previous span. At least one such basis always exists; enumerate all ties, and for a canonical representative retain all basis changes preserving N for its stabilizer. Two normalized representatives coincide precisely under such a basis comparison. No transitivity assumption on arbitrary markings is used.

For q=1,3,4,6 the complete orbit counts are 821, 6,344, 11,806 and 21,312 (total **40,283**). The checker traverses all minority subsets of the 13 actual slots for every geometry, verifies that the recorded bin-vector orbits cover them and do not overlap. This covers mixed marked populations inside a bin as well as the single-bin exception below.

## 3. Quotient witnesses and the exact ordinary colour tests

The [audited registered two-credit lemma](https://github.com/Destopirow/open-math-notes/commit/d24e724f4b5f0d4cce9c8a804d24650d771346c7) transfers; we restate the needed hypotheses. In each six-dimensional dual chart of H, at every nonzero frequency k **both** lifts of k to the full nine-space are nonzero arguments of the original single-zero function. Hence the ternary signed transforms of the small and upper sets have exactly complementary supports there, since their sum and difference are nonzero in F3. At zero the upper total is nonzero and the normalized signed value is +1. Let Z be the nonzero chart frequencies at which the signed small transform vanishes. Compute Z from the genuine points (changing all lower signs leaves Z unchanged). The normalized signed upper populations in the physical quotient are the inverse of +1 at zero, arbitrary ±1 at every Z, and zero elsewhere. Here 64≡1 modulo three. Normalize to +1 on any basis from Z by a common translation of the whole upper pair, which reindexes the ordinary outputs as well. Enumerate all remaining signs. One must **not** allow zero on a required nonzero frequency, or assume the zero frequency also satisfies the disjointness rule.

The two indicator baselines P₀,N₀ mark inverse trits +1,−1 respectively. Their total support cannot exceed the 28 available upper points. After this test normalize the physical colour populations L,M as in the table, and define two actual nonnegative integer correction arrays
    g=(2L+M−2P₀−N₀)/3,     h=(L+2M−P₀−2N₀)/3.
Indeed the subtracted baseline quantities are the least nonnegative representatives of the required residues. Their totals gΣ,hΣ are therefore determined by the inverse sign assignment and the two true global counts. A negative total rules out the phase. On the very same chart the ordinary baseline is W₀=G*(2P₀+N₀)+H'*(P₀+2N₀), and the exact ordinary load is W=W₀+3(G*g+H'*h). Each chart fibre contains four physical sites, so W≥8 pointwise. Put δ=max(0,(8−W₀)/3). Necessarily
    Σδ ≤ gΣ max_y Σ_{x:δ(x)>0}G(x+y) + hΣ max_y Σ_{x:δ(x)>0}H'(x+y).
This is obtained by charging each nonnegative unit only to its translates on the **actual deficit support**. The simpler test uses |G|,|H'| instead of the maxima. All congruences of W₀ for candidates reaching this test are checked. A successful relaxation would not suffice for a construction.

### Fixed manifest

atlas.json supplies rank-eight parent arrays and the 176 entries [N,points]. Each witnesses-q.json outer array is indexed by that same geometry order. A row [mask,k] means one common support-only chart; [mask,k1,k2] means two charts with the actual scalar orientations p=q and p=13−q, respectively. With k=a+256b, 0<a<b<a XOR b, the **physical** chart is H/⟨a,b⟩. Compute its dual from the independent linear characters perpendicular to both a,b, then project each physical point using them. Distinct sites with equal projected labels contribute their multiplicities. The entries a,b are not coefficients of a hypothetical map unrelated to the points. The special [63,−1] at geometry index 95 means the analytic two-slice test in §4, not an accepted chart or omitted type.

For chart discovery only, the number of zeros on a candidate annihilator plane's orthogonal subspace is determined by four Walsh coefficients of the full zero-set indicator, namely (Zhat(0)+Zhat(a)+Zhat(b)+Zhat(a+b))/4. Witness verification computes zeros directly; no discovery budget, claim of optimal chart, or heuristic success probability is a dependency.

| q | common support charts | charts in each separate orientation | structural exception |
|--:|--:|--:|--:|
|1|816|5|0|
|3|6,196|148|0|
|4|11,589|217|0|
|6|20,773|538|1|

In all, 39,374 common charts plus 1,816 orientation-specific charts = **41,190** genuine quotient entries, with **1,986,046** normalized sign assignments. For the orientation-specific entries 1,664 phases survive both colour budgets; 1,542 then fail the whole-mass bound, and the other 122 fail the registered deficit-support bound. results.json gives the exact separate margins and support histograms. Neither scalar congruences nor support size alone suffice for these witnesses.

## 4. The actual exceptional pair: complementary bit fibres force impossible autocorrelation coverage

The sole structurally assigned marking has six minority points in a single relation bin and seven majority points in the other occupied bins. Its actual atlas labels in F2^8, minority first, are
    (0,15,1,2,4,8 ; 176,208,16,224,32,64,128).
No assertion that a different chart could not work is needed. The last seven points lie in the high nibble: after division by 16 their labels are all odd-parity points of F2^4 except one. Split the high space as the even hyperplane V=F2³ plus the line through that missing odd point; let its bit be h in the dual. In the full H=U⊕V⊕F2, U=F2⁴, the two lower sets are thus the six-point circuit A'={0,1,2,4,8,15} in U×0×0, and all nonzero points of V in 0×V×1. Call the seven-site local indicator B'. Swapping which of these two is positive changes the overall lower sign only, so the argument applies to p=6 and 7.

A'hat(0)=6=0 in F3. At u≠0 its ordinary values are ±2: evaluate on four units, 0, and the sum of the units. B'hat(v) is 7 or −1, always nonzero modulo three. Thus for any (u,v), across the two bit choices h the signed lower values (up to overall sign) are A'hat(u)±B'hat(v). For u=0 neither vanishes; for u≠0 exactly one does.

**Retain both actual upper bit slices.** Let T₀,T₁ be the signed physical upper indicators on U×V in bit 0 and 1; a common global upper sign is immaterial. At (u,v)≠(0,0), if u=0 then both whole upper transforms at h=0,1 vanish, hence both slice transforms vanish. If u≠0 then exactly one of the whole upper transforms is nonzero, hence *both* half-sum/half-difference slice transforms are nonzero in F3. At (0,0) the true whole upper origin total is nonzero; its h=1 coefficient vanishes (lower nonzero and the extended physical character here is nontrivial). Both slice sums are therefore nonzero. As a consequence the two slice spectra **individually** have the same known support
    Ω={(u,v):u≠0} ∪ {(0,0)},    |Ω|=121.
No upper signs are chosen, no assumption that the actual upper populations in the bit slices are equal, and no exchange of those populations is needed.

In F3 all nonzero squares are one. Thus each ordinary XOR autocorrelation T_i*T_i, reduced modulo three, has spectrum exactly 1_Ω. Its value at physical direction (x,y) is
    [1 + (16·1_{x=0}−1)·8·1_{y=0}]/128   in F3.
At nonzero (x,y) this is either 1/128 or −7/128, both nonzero. Hence **every one of the 127 nonzero physical directions** in U×V occurs as a difference of two distinct upper points in each bit slice separately. One unordered pair supplies one difference, so each slice has at least 17 points (16 choose 2 = 120). This would require ≥34 upper points, exceeding the actual 28. This is a slice-level square-spectrum/coverage test; applying the ordinary full-H autocorrelation to the 28 points pooled together would not give this count.

## Verification and claim boundaries

Run `node verify.cjs` beside atlas.json and the four witness manifests; stdout equals results.json. The checker reconstructs the insertion census, validates the representative geometries and every marked orbit, reprojects the points for every witnessed kernel, and checks the special slice's support and all 127 nonzero directions. For independent checks one can generate the 4-row relation column census directly by maximum-multiplicity independent bases (1,234 admissible normalized labelled vectors before orbit deletion) instead of puncturing; invert the chart phases with reverse gauge/FWHT and recover ordinary signed loads; compute the terminal as two full h-lifts at each of the 128 frequencies and invert their squared supports. All finite tests certify necessities and obstructions, not realizations of the intermediate histograms.

Lineage: the underlying D9 problem is attributed to Liu in the [fixed project](https://github.com/Destopirow/open-math-notes/blob/185ad7a506a79c4685e4da2a6319df6e13861dee/davenport-fourier-dimension-nine/README.md); the quotient/gauge and two-credit methods predate this note. Its new scoped content comprises the complete true rank-eight 13/28 puncture-and-insertion marked atlas, the physical orientation certificates for all eight scalars, and the two-slice autocorrelation obstruction at the exceptional geometry. The elementary Walsh, affine-code and autocorrelation identities are not claimed as new in the literature. No human peer-review or priority claim.


[Independent A/B audit](AUDIT.md).
