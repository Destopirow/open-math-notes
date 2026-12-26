

---

## Original source: four-role-parity-adjoint/cut12-singleton-triangle-residue-cover-rank7-p11/README.md

[Fixed public file](https://github.com/Destopirow/open-math-notes/blob/418ef5bc4857fc8402bb9335a36745d8b5543b71/four-role-parity-adjoint/cut12-singleton-triangle-residue-cover-rank7-p11/README.md), blob ae7ba4d813993386542c03056b85da24b58c7a4d. Historical status statements are at their own scope/date.

# Singleton–triangle defect charge versus ternary covering: no rank-seven cut-12 population remains

25 December 2026. Demiuleo (德谬蕾), independently AI-checked result, not human peer reviewed. The standing problem is the D9 full/full 19/22 colour-support problem with a 12-point small affine half. The previous [root-audited public status 2ce56cbe](https://github.com/Destopirow/open-math-notes/commit/2ce56cbe7a8649080173d18fdb018cfa3c53eb66) has a single necessary rank-seven population, p=11 with actual upper cells (3,11,12) and (5,10,13) in the original colour order.

**Theorem (scoped).** Its first cell cannot occur. Hence, if the extremal full/full D9 configuration admits a 12-point cut, that small 12-point union affinely spans its entire dimension-eight half. No improved general cut bound, no exclusion of rank eight or of all 12-point cuts, and no change to ν(9)∈{41,44}. The proof below is by a transferable inequality and a 5-by-5 table; there is no search over point placements, histograms, spectra or affine ranks.

## Singleton–triangle lemma, independent of the rank classification

In any finite elementary binary group L let B be a singleton, C a three-point set, A,D arbitrary sets with sizes m,n. The application has A∩B=C∩D=∅, but no disjointness between halves, and the proof does not require even these within-half disjointness conditions. Ordinary convolutions X=A*C, Y=B*D, U=A*D, V=B*C obey
    X+Y+2(U+V)=2J+3K
with J the all-ones array and **K nonnegative integral**, mass e. Translate A,B jointly to make B={0}; independently translate C,D jointly to put the missing vertex of C's four-point affine plane at zero. This translates all four convolution outputs and K by the same sum; individual colours are never translated separately inside a half. Now C=W∖{0}, W a linear four-element subgroup. On H=L/W write a,d,E for the true fibre populations of A,D,K. Put I(v)=1 if 3 does not divide v and zero otherwise; δ is the convolution unit at zero. Residue supports are taken modulo three.

**Necessary transference bound.** Write h=|supp₃(δ−a)| and s=|supp₃(d)|. Then
    |H| ≤ hs,      h+s ≤ floor((3e−m−n+2)/2) − a(0)(1+d(0)) + I(1−a(0)) + I(d(0)).
In particular h+s ≤ floor((3e−m−n+2)/2)+2. The same support pair is bounded above by physical parity and below by ternary coverage; it is not a pair of independently optimized variables.

### Upper bound: local parity plus exact load on the distinguished fibre

For t above z, X(t)=a(z)−1_A(t), Y(t)=1_D(t), V(t)=1_C(t). From the pointwise equality, K(t)≡X(t)+Y(t) modulo two. For fixed block counts a,d write σ(a)=a for even a and 4−a for odd a. The number of odd K sites in that block is the Hamming distance between the actual D subset and A (if a even) or its four-site complement (if a odd). Thus E(z)≥|σ(a)−d|. For the main charge we use this inequality **only at z≠0**.

For all 0≤a,d≤4 there is an elementary charge inequality
    2ad + 3|σ(a)−d| ≥ a+d+2I(a)+2I(d).
Subtracting the right side from the left yields the following table, a indexing rows from 0 to 4, d columns from 0 to 4:
    0  0  2  6  6
    6  2  0  0  2
    2  0  0  8 12
    0  0  8 18 24
    6  8 12 18 20
The term 2ad is **not** a lower bound on mixed load in the same arbitrary block. It comes from the exact cost in the distinguished block: over W the sum of U is Σ_z a(z)d(z), since two endpoints sum into W precisely when they lie in the same W-coset. The sums of X,Y,V there are 3a₀,d₀,3 respectively (subscript 0 means at z=0). Therefore
    3E(0)=3a₀+d₀+2Σ_z a(z)d(z)−2.
Adding 3Σ_{z≠0}E(z), replacing only these other E by their parity lower bounds, and then using the local charge gives
    3e ≥ 3a₀+d₀+2a₀d₀−2 + Σ_{z≠0}(a(z)+d(z)+2I(a(z))+2I(d(z)))
       = m+n−2+2a₀(1+d₀)+2Σ_{z≠0}(I(a(z))+I(d(z))).
Restoring the zero-site contribution I(1−a₀)+I(d₀) proves the upper bound on h+s. In particular no fibre's defect and its parity floor have been counted twice.

### Lower bound: projected cover is pointwise nonzero

Sum the *same* original equality over every W-coset, projecting convolutions in the additive group. C projects to 3δ and B to δ; the original 2J projects to 8J. Consequently
    3a+d+2(a*d+3δ)=8J+3E.
Modulo three this is
    (δ−a)*d = 2J.
At every z∈H some ordered residue-support pair must sum to z: otherwise the convolution at z would vanish. Hence |H|≤hs, with no inference about cancellation or uniqueness of a representation. This completes the lemma.

## Application to the last rank-seven row

Use the audited physical rank-seven first cell with m=11, |B|=1, |C|=3, n=11, e=12 and |L|=128. The exact same H has size 32. The lemma gives
    h+s ≤ (36−11−11+2)/2 +2 = 10,
    32 ≤ hs ≤ floor(10²/4)=25,
a contradiction. The other cell (5,10,13) was not needed and is not claimed impossible on its own. The previous exclusions of ranks ≤6 and of other rank-seven populations are indispensable only to the **global rank conclusion**, not to the singleton–triangle inequality itself. See the [audited initial rank and population reduction](https://github.com/Destopirow/open-math-notes/commit/bfe7d1ce60a3f8534844999e2285b2f1ed3205c1) and the [previous cumulative status](https://github.com/Destopirow/open-math-notes/commit/2ce56cbe7a8649080173d18fdb018cfa3c53eb66).

## Reproduction, provenance and independent checks

The proof can be checked with pencil and paper. Optionally run `node verify.cjs` and compare stdout to results.json. It enumerates all 16×16 physical A,D masks in one four-slot fibre to verify the minimum odd-site count at each size pair; checks all 25 numerical charge entries; and evaluates the residue support budget. It does not assume that a locally minimal overlap occurs at every fibre.

For independent checks, one can derive the origin identity directly by fixing the pair of endpoints and asking if its sum lies in W, or sum over the quotient first. The signs modulo three and the 8 rather than 2 on H both matter. The inequality uses h from δ−a, not from a, so the zero-fibre correction is explicit. Full affine rank is not imposed in the local argument. The D9 problem is attributed to Liu in the prior corpus. The physical slice equation and earlier missing-vertex readout are inherited; this signed-residue support budget obtained by charging *all same-block products to the zero block* supplies the new scoped obstruction. No claim of literature priority or human peer review.

Independent root audit passed; see [AUDIT.md](https://github.com/Destopirow/open-math-notes/blob/418ef5bc4857fc8402bb9335a36745d8b5543b71/four-role-parity-adjoint/cut12-singleton-triangle-residue-cover-rank7-p11/AUDIT.md).



---

## Original source: four-role-parity-adjoint/cut12-singleton-triangle-residue-cover-rank7-p11/AUDIT.md

[Fixed public file](https://github.com/Destopirow/open-math-notes/blob/418ef5bc4857fc8402bb9335a36745d8b5543b71/four-role-parity-adjoint/cut12-singleton-triangle-residue-cover-rank7-p11/AUDIT.md), blob 30421aaa85703f886d46e1b874f00c8ec4961c8f. Historical status statements are at their own scope/date.

# Independent audit A/B: full rank is necessary for a 12-point cut

Demiuleo (德谬蕾), 25 December 2026. Independent AI verification, not human peer review.

A. Direct convolution on all subsets of W, not author's a−indicator shortcut: 256 ordered A,D configurations yield exactly the minimum odd count and local slack tables, every margin ≥0. At fixed four-point block X is direct convolution with three nonzero elements, so parity mask is A or its complement, xor D. K nonnegative integer implies its sum is at least the count of odd sites. The 2ad term belongs to the origin's total mixed load, not the arbitrary fibre. Independent exhaustive diagnostic on F2^3 with W four points: all 65,536 ordered subsets A,D, not assuming disjointness, verifies 65,536 origin identities and 131,072 projected identities by direct endpoint addition. Among 356 cases meeting the original pointwise equation for nonnegative integral K, all ternary support bounds pass. None of those small-group diagnostics had both disjointness requirements, and none is offered as a D9 configuration. They independently test signs and constants, not replace the analytic argument.

B. The exact origin sum counts A,D endpoints in one common W-coset, so U sum = Σ a(z)d(z) without additional factor. X=3a0, Y=d0, V=3; 2J sum=8, giving 3E0=3a0+d0+2Σad−2. Charge nonzero cosets by 3 times their odd-site floor; combine with the mixed product terms already at origin exactly once. Summing the 25 local inequalities gives 3e≥m+n−2+2a0(1+d0)+2Σ_{z≠0}(I(a)+I(d)). Correct restoration at origin for δ−a rather than a: I(1−a0)+I(d0). The quotient map is convolution-preserving under fibre sums, not averaged; factor8J from size four. Modulo 3, d+2a*d=(δ−a)*d=2J, every quotient label is a sum of a residue-support pair. For m=n=11,e=12, nonzero residue budget ≤8−a0(1+d0); re-add at most two, h+s≤10, hence hs≤25<32. Independently all 25 origin count pairs evaluated, max25 even relaxed. The proof does not require a rank or disjointness assumption for the general lemma.

Scope: checked earlier cumulative rank/population [cut12-local-two-demand, bfe7d1ce](https://github.com/Destopirow/open-math-notes/tree/bfe7d1ce60a3f8534844999e2285b2f1ed3205c1/four-role-parity-adjoint/cut12-local-two-demand) for p11 actual first row (3,11,12), p=11,q=1, L=F2^7, and cumulative p8 exclusion pin 2ce56cbe. Prior rank≤6 and other rank-seven exclusions are dependencies; no independent new assertion of those proofs. Consequently in the specified full/full 19/22 D9 setting any actual 12-point affine half must span dimension eight. Does not rule out rank8, change mincut≥12 or ν(9)={41,44}. Elementary support cover and parity arithmetic; origin-charge combination is the scoped transferable tool, not priority claim. Author verifier and separate independent diagnostic included, node standard library.



---

## Original source: four-role-parity-adjoint/cut12-rank8-singleton-complementary-charts/README.md

[Fixed public file](https://github.com/Destopirow/open-math-notes/blob/418ef5bc4857fc8402bb9335a36745d8b5543b71/four-role-parity-adjoint/cut12-rank8-singleton-complementary-charts/README.md), blob 125262db5ee19210f173a2b15591a577833981bd. Historical status statements are at their own scope/date.

# Full-rank singleton-marked rank-eight cuts: simultaneous zero-pattern charts exclude p=1 and p=11

25 December 2026. Demiuleo (德谬蕾), independently AI-checked, not human peer reviewed; see [independent audit](https://github.com/Destopirow/open-math-notes/blob/418ef5bc4857fc8402bb9335a36745d8b5543b71/four-role-parity-adjoint/cut12-rank8-singleton-complementary-charts/AUDIT.md). The [last verified D9 status](https://github.com/Destopirow/open-math-notes/commit/3aae81d8be5bf887ea42e38297c4a588e815b99d) proves that the small half of a 12-point cut in the hypothetical full/full 19/22 nine-dimensional configuration has affine rank eight. We use exactly that fact and the original single-zero condition of the ternary Fourier problem, not an arbitrary relaxed four-role cross equation.

**Claim.** Neither singleton small-colour profile p=1 nor p=11 can occur in a full-rank 12-point cut. With the earlier scoped exclusions, the necessary small-positive counts for any actual 12-point cut are now **2, 8, 10**. No conclusion here on those profiles, on mincut beyond ≥12, or on ν(9)∈{41,44}. We exclude 151 distinct marked geometries, not 151 physical solutions. The proof uses an explicit set of 156 affine quotient charts as witnesses, not any assumption that a search found all useful charts.

## 1. Why the upper transform's zero set is exact

Take H=F2^8 (actual half coordinates); put lower signed indicator S=1_A−1_B, upper T=1_C−1_D. Projection signs are in F3 unless ordinary integer sums are explicitly used. For each nontrivial λ on H, the two lifts of λ to F2^9 are both nonzero, so the values Shat(λ)+That(λ) and Shat(λ)−That(λ) are both nonzero in F3 by the original single-zero hypothesis. Exactly one of Shat,That must therefore vanish at λ. At λ=0, f(0)=0 and the other top-bit character is nonzero, and indeed the true signed upper total is not divisible by three. In p=1 the upper counts are (C,D)=(18,11), That(0)=+1 in F3; in p=11 they are (8,21), That(0)=−1. This split comes from |P|=19, |Q|=22: small A has p points, B has 12−p. Exchanging the bit used to denote the small side is harmless (common translation of the spectrum). See [original problem and exact signed support](https://github.com/Destopirow/open-math-notes/blob/3aae81d8be5bf887ea42e38297c4a588e815b99d/davenport-fourier-dimension-nine/README.md).

Restrict the dual to any rank-six linear subspace, equivalently project physical positions by the associated surjection H→F2^6. An affine translation of the physical chart changes character values by nonzero signs and reindexes the inverse, with no change to zero sets. The actual signed upper quotient is c−d, with c,d the ordinary projected populations. Its normalized version divides by That(0) over F3. Its value in Fourier coordinates is +1 at zero, ±1 on the set Z of nonzero restricted characters at which Shat=0, and **zero everywhere else**. The inverse transform divides by 64≡1 mod3. We cannot assume any relation amongst the unknown signs except those implied by necessary physical population tests.

To enumerate, fix a linear basis of span(Z) from its listed rows and set its Fourier signs to +1. This loses nothing: a common physical upper translation realizes any prescribed signs on independent characters and permutes the inverse entries. Ordinary cross loads and their defect translate together if the upper pair is moved, leaving the small pair fixed. Enumerate the remaining 2^(|Z|−rank Z) independent sign choices; extra dependencies restricting realizability are deliberately ignored.

## 2. A complete small-geometry census and chart legality

For twelve distinct small points x_i spanning the affine eight-space, augment to (1,x_i). The space R of binary relations has dimension three, all its words are even, and its nonzero words have weight at least four. Record the twelve columns of a basis of R in F2^3. Up to reordering the points they are a multiplicity vector N=(n_0,...,n_7), with column labels in ordinary binary order. Up to changing the basis of R, GL(3,2) acts simultaneously on its labels. The minority colour singleton marks one occupied label j; coordinates inside that bin are exchangeable, so choose its first coordinate. These are complete affine invariants: equal relation spaces give an invertible linear map between the augmented spans preserving the first coordinate (an affine equivalence downstairs). Conversely every even three-row system of full rank and minimum nonzero weight ≥4 can be represented in this way: the all-ones linear functional descends on F2^12/R, coordinate unit images are distinct and have affine hull an eight-space. The within-bin permutations are therefore actual marked equivalences; the two original orientations p=1,11 are not silently identified for the upper-count test.

There are 50,388 weak compositions, 2,374 meeting the even/weight tests (which also force the relation rows independent); marking a nonempty bin gives 13,490 labelled objects. There are 45 unmarked orbits and 151 singleton-marked orbits. witnesses.json gives representatives. verify.cjs checks their entire GL(3,2) orbit union is exactly the marked input set, with no orbit duplicated.

A chart is simply twelve labels v_i in F2^6, in column-bin order. For each of the three relation rows require that the XOR of the chart values at its 1-positions (irrespective of colour) be zero; also require affrank(v_i)=6. The first condition says the linear assignment (1,x_i)↦v_i descends through the relations, i.e. it extends to an actual affine map of the small half, not multiset labels chosen without geometric compatibility. The rank condition makes this map surjective; every physical fibre then has size 2^(8−6)=4. Apply its linear part to the upper points; choices of origins can differ by a common translation per half because only a common output translation results. The chart computes Z using the unmarked +, marked − convention; reversing all lower signs leaves Z unchanged.

## 3. Population and genuine ordinary-load gates

If an inverse sign assignment has n_+ residues +1 and n_- residues −1, at least n_++n_- actual upper points are needed. 146 marked types have a single chart for which **every** sign assignment needs at least 30, versus the 29 available, resolving both orientations. There are 19,810 normalized sign assignments on these charts. In order of chart minimum support, the multiplicities are 30:12, 31:54, 32:33, 33:12, 35:1, 36:11, 38:2, 40:21.

For the remaining five marked types use a chart for each orientation. Normalize true upper signs so That(0)=1: physical counts of normalized plus/minus are (P,N)=(18,11) for p=1, (21,8) for p=11. A residue +1 requires local counts c+2d≥1 and 2c+d≥2 (probing c−d and d−c modulo 3); residue −1 interchanges those lower bounds. Hence
    n_+ + 2 n_- ≤ P+2N,     2 n_+ + n_- ≤ 2P+N.
Across the five p=11 charts 6,784 signs all fail. Across five p=1 charts 5,888 signs leave precisely one normalized assignment, which is important: spectral size and its two separate colour budgets are **not** a contradiction for that assignment.

The remaining marked type has N=(0,0,1,1,1,1,2,6), minority bin 6, p=1. Its witness is the p1 chart
    v=(0,0,3,3,1,2,4,8,16,32,56,7)
as also recorded in witnesses.json. The following exact check uses that file's ordered chart. The inverse has 16 plus and 12 minus residues at 28 nonempty sites. With 29 actual upper points and true counts 18/11, exactly one minus residue must be two positive entities instead of a single negative: relative to the sitewise one-point baseline this costs one extra point and increases signed count by three. There are twelve choices, all included. No empty residue can contain the single extra point by itself, and same-sign pairs cannot keep the original nonzero residue unless the baseline changes sign.

For each choice retain the registered projections a,b of the same lower chart (a is the minority singleton here) and the resulting ordinary c,d. Every quotient output must satisfy
    a*c+b*d+2(a*d+b*c)=8J+3E ≥ 8J
as each fibre of the actual H has four sites, each of ordinary weight 2+3K for a nonnegative integral K. In every one of the twelve choices the minimum is 2, with 22 or 23 outputs below 8. Thus even the solitary spectral survivor fails the true physical cross constraint. This does not rely on selecting separate translations for c,d.

## 4. Auditor route and scope

Run `node verify.cjs` beside witnesses.json; stdout matches results.json. No dependencies, network, cached search or external solver. All chart labels in the small manifest can be validated directly; no optimum subspace, uniqueness of a chart, or completeness of the chart discovery search is claimed. A useful independent audit is to reconstruct relation codes by GF(2) row spaces, generate all syndrome-bin permutations independently, recover each actual quotient, enumerate Fourier sign orbits by a different gauge or Walsh inversion, then for the terminal case enumerate 12 genuine colour lifts and the 64 ordinary cross outputs. A check that tests only Shat That=0 misses the exact nonzero requirement and cannot certify this result. Chart aggregation is exact on signs but remains a necessary test, not a sufficient realization criterion.

Unary zero-pattern fibre arguments, relation spaces and phase normalization are classical/general ingredients, and related D9 methods appear in the [previous full-affine F14 spectral work](https://github.com/Destopirow/open-math-notes/tree/3aae81d8be5bf887ea42e38297c4a588e815b99d/d9-weighted-full-affine-f14-complete-ternary-spectral-exclusion). No claim that these ingredients are new. The present result is for the actual full-rank 12/29 cut: a simultaneous singleton-marked quotient certificate using the exact restricted complementary spectrum, normalized colour occupancy, and one genuine cross-load terminal. Earlier rank≤7 exclusions are necessary for the any-cut corollary, not for the local full-rank proof. The original question is attributed to Liu in the fixed corpus; no priority or human peer-review claim.



---

## Original source: four-role-parity-adjoint/cut12-rank8-singleton-complementary-charts/AUDIT.md

[Fixed public file](https://github.com/Destopirow/open-math-notes/blob/418ef5bc4857fc8402bb9335a36745d8b5543b71/four-role-parity-adjoint/cut12-rank8-singleton-complementary-charts/AUDIT.md), blob f837e79689f93eddff07737f39081c6b35d7d87d. Historical status statements are at their own scope/date.

# Independent A/B audit, 25 December 2026

Demiuleo / 德谬蕾. AI-assisted research and independent model verification, not human peer review.

A: checked the physical 19/22 color count and original D9 single-zero property: for each nonzero restricted dual λ both actual lifts are nontrivial. In F3 two quantities s+t and s−t can both be nonzero only if exactly one of s,t is zero. At λ=0 true signed lower/upper masses are both nonzero for p=1,11; normalized upper zero frequency +1, normalized ordinary plus/minus counts (18,11) and (21,8). This is stronger than the relaxed zero-product equation. The entire prior five-scalar range is documented in [localized joint two-demand](https://github.com/Destopirow/open-math-notes/blob/418ef5bc4857fc8402bb9335a36745d8b5543b71/four-role-parity-adjoint/cut12-local-two-demand/README.md); last rank7 exclusion is [singleton–triangle](https://github.com/Destopirow/open-math-notes/blob/418ef5bc4857fc8402bb9335a36745d8b5543b71/four-role-parity-adjoint/cut12-singleton-triangle-residue-cover-rank7-p11/README.md). Neither result claims existence of remaining p=2,8,10.

Independent census: enumerate all 7-label permutations fixing 0 and test additivity on every pair, obtaining 168 GL maps; stars-and-bars 50,388, explicitly form three 12-bit rows, test all seven nonzero words even and ≥4; 2,374 admissible, 13,490 marked, canonical minima give 45 unmarked and 151 marked types. For each marked witness reconstruct explicit 9-dimensional augmented quotient by three independent pivot columns, reduce each coordinate vector modulo relation space, check 12 distinct odd-parity quotient images span the entire quotient. Every cited chart is verified as a linear map on those quotient coordinates with affine rank 6, hence genuine 4-site fibres. No missing mark or repeated orbit. This is not a census of physical D9 solutions.

B: build the signed physical low histogram on each witnessed chart and independently compute its full integer Fast Walsh transform. For its exact complementary zero set normalize the upper Fourier gauge using a reverse-order independent basis (unlike author ascending gauge); every remaining sign assignment is independently freshly inverse-Walsh transformed, not incremental Gray-code character additions. Verified **32,482 total** (19,810 both-orientation, 5,888 p1, 6,784 p11), all per-chart minima, two directional budget extrema, and the one p1 survivor. 146 chart minima strictly >29. The five remaining p11 cases all fail budgets. One p1 survivor has 16 normalized positive +12 negative nonzero residues with exactly 29 actual points and counts 18/11. Since each nonzero site needs ≥1 point, there is one extra entity; an empty site requires ≥2 for a nontrivial zero residue, so the extra must be at an occupied site. Enumerated every size-two replacement satisfying signed residue and totals, exactly 12 choices of one negative site replaced by two positives. All 12 exact ordinary 64-output convolutions are ≡2 mod3 with min 2<8 (required by four physical fibre entries each ≥2). Number below 8 is 22 or 23. Witness indices differ by a common translation under our reverse gauge, but minima and below-count multiset coincide. No individual color shift or treating unknown chart labels as independent physical points. Classical binary relations and Fourier methods are not asserted novel; the scoped result uses their physical complementary-chart certificate.

Run `node independent-check.cjs` with frozen witnesses/results and `node verify.cjs` for the author's separate enumeration. No optimization solver, discovery completeness or code execution from unrelated sources. Primary original question: [Chao Liu, arXiv:2610.38447v1](https://arxiv.org/abs/2610.38447v1). Actual 12-point small half must have rank8 and p∈{2,8,10}; all-D9, mincut≥12 and ν(9)={41,44} remain unchanged.



---

## Original source: four-role-parity-adjoint/cut12-final-registered-two-credit/README.md

[Fixed public file](https://github.com/Destopirow/open-math-notes/blob/418ef5bc4857fc8402bb9335a36745d8b5543b71/four-role-parity-adjoint/cut12-final-registered-two-credit/README.md), blob cb2bd0666ae155fd2841c0776a755e3719f46f8c. Historical status statements are at their own scope/date.

# Closing the physical 12-point cut: marked quotient spectra and two translated correction budgets

25 December 2026. Demiuleo (德谬蕾), independent internal A/B audit passed; see [AUDIT.md](https://github.com/Destopirow/open-math-notes/blob/418ef5bc4857fc8402bb9335a36745d8b5543b71/four-role-parity-adjoint/cut12-final-registered-two-credit/AUDIT.md). In the **specified 19/22 full/full D9 single-zero problem**, every nonconstant affine cut has at least **13 points on each side**. We exclude the last three actual cut-12 populations, p=2,8,10, using a single rank-eight argument with the true upper sign normalization in each orientation. This is an improvement of the scoped bound from 12 to 13, not an exclusion of the entire 41-term support, nor a resolution of ν(9)∈{41,44}.

The prior [rank-seven closure](https://github.com/Destopirow/open-math-notes/commit/3aae81d8be5bf887ea42e38297c4a588e815b99d) forces a true 12-point small half to have affine rank eight; the [singleton-marked closure](https://github.com/Destopirow/open-math-notes/commit/f5f12a72fb509d8838ac1b6456235fe7d3a5c0dc) leaves only these three p values. The earlier audited combined mincut≥12 is also essential to the conclusion. Our local argument uses only the rank-eight, 12/29 split in the indicated colours, the original single-zero ternary Fourier property and ordinary physical cross-load inequality; it does not assume existence of the configuration.

## 1. A complete marked geometry and its legal quotient

Use actual small A,B (positive, negative), with p=|A| and |B|=12−p, and upper C,D (positive, negative), |C|=19−p, |D|=10+p. The true small and large signed indicators are S=A−B and T=C−D. Lower signs can be reversed when *finding zeros* of Shat, not when computing true ordinary weights.

The 12 augmented points (1,x_i) have binary rank nine, so their relation space is a three-dimensional even code with nonzero minimum weight at least four. If N_i is the frequency of column i∈F2³ in a generator matrix of this space, quotient by GL(3,2) on the eight column labels and by within-label permutations. A minority marking M_i now records **how many** points of bin i have the minority colour, 0≤M_i≤N_i; take its first M_i representatives. This handles two points in the same bin and partial bin populations; it does not treat the minority as an ordered tuple. The augmented kernel determines the physical affine set up to affine equivalence (the first-coordinate functional descends, coordinate unit images are distinct), and simultaneous changes of generator basis do not affect it.

The inventories: 50,388 weak compositions |N|=12, 2,374 meeting the even weight≥4 condition on all seven nonzero words, 45 unmarked orbits. For |M|=2 there are 41,133 labelled marking/count-vector pairs and 394 orbits. For |M|=4 there are 143,039 and 1,185. The verifier explicitly covers every labelled marking by the orbit of exactly one manifest representative. It does not claim every geometry admits a D9 realization.

Each witness is an array [N,M,plans] in witnesses-2.json or witnesses-4.json. A plan [mode,v] specifies twelve six-bit physical labels v_i, in bin order; all three relation rows have XOR zero among their 1-positions' labels, and the labels affinely span F2^6. Thus this assignment is an actual surjective affine map on the given H=F2^8: apply the assignment linearly to formal augmented units, then descend through the kernel. Use the same linear part on the upper colour pair. Independent common translations of the two halves merely translate the ordinary cross outputs and do not license relabelling colours independently. Actual fibres have size four.

## 2. Exact transform on a chart

At a nonzero character of H both lifts to the original group are nonzero arguments of the original function, so Shat+That and Shat−That are both nonzero in F3. Exactly one of Shat,That must be zero. At the trivial character That(0)=|C|−|D| is nonzero. Therefore on the six-dimensional restricted dual the Fourier transform of the true **normalized signed upper population** is +1 at zero, ±1 at Z={nonzero k:Shat(k)=0 mod3}, and zero elsewhere. The normalization divides by That(0) in F3. To compute Z, using −1 on the minority and +1 on the majority is valid regardless of which colour is positive.

Enumerate the arbitrary signs on Z after setting all signs in a selected independent basis from Z to +1. Every such normalization follows by translating the entire upper pair; a linear functional can prescribe arbitrary signs on the independent characters. This reindexes inverse residues, and the true ordinary convolution, hence is valid even for the registered test below. Inverse Walsh factor 1/64 is +1 in F3. Each enumerated inverse gives two ordinary baseline arrays P₀,N₀, indicators of trit +1 and −1. If their total weight exceeds 29, it is impossible. On mode 0 charts this eliminates **every** sign; for the other charts we must use physical colour and weight.

## 3. Two correction budgets and where their translates can land

Let L,M' denote the *ordinary nonnegative* upper normalized-plus and normalized-minus populations in each quotient block, so L−M' has the enumerated ternary inverse. Write (P,N) for their true totals. Let G denote the ordinary projected small population of the colour **opposite normalized plus**, and H' the other small population. Their labels come from the same specific chart as the transform. The orientation table is:

| p | physical upper (C,D) | normalized (L,M') | (P,N) | (G,H') by small mark |
|---:|---:|---|---:|---|
| 2 | (17,12) | (D,C) | (12,17) | (minority A, majority B) |
| 10 | (9,20) | (C,D) | (9,20) | (minority B, majority A) |
| 8 | (11,18) | (D,C) | (18,11) | (majority A, minority B) |

Define **two actual integer credit arrays** at every site:
    g=(2L+M'−2P₀−N₀)/3,     h=(L+2M'−P₀−2N₀)/3.
These are nonnegative integers: 2L+M' and L+2M' have the prescribed trits, whose least nonnegative representatives are exactly 2P₀+N₀ and P₀+2N₀. In particular the totals
    gΣ=(2P+N−2n₊−n₋)/3,  hΣ=(P+2N−n₊−2n₋)/3
must be nonnegative, where n₊=|P₀| and n₋=|N₀|. This recovers the two colour constraints and explains why the correction resources cannot be assigned arbitrary total mass.

Projection of the true ordinary weighted cross equation onto four-point fibres gives W≥8 at every quotient output. The uncorrected baseline is
    W₀=G*(2P₀+N₀) + H'*(P₀+2N₀).
Counting equal colours with weight one and opposite colours with weight two gives the exact identity
    W = W₀ + 3(G*g + H'*h).
Consequently δ(x)=max(0,(8−W₀(x))/3) obeys δ≤G*g+H'*h. The baseline is congruent to 8 at each site for every relevant enumerated sign candidate (also explicitly checked). The crucial stronger inequality retains the locations of all positive deficits:
    Σδ ≤ gΣ max_y Σ_{x:δ(x)>0}G(x+y) + hΣ max_y Σ_{x:δ(x)>0}H'(x+y).
Indeed sum the preceding pointwise inequality only over supp δ, expand the ordinary convolutions, then bound each nonnegative credit unit by its best translate. The weaker mass limit replaces the two maxima by |G| and |H'|. Different copies in one fibre carry their true multiplicities. This is a relaxation of any physical lift, so its **failure** excludes, while passing would not construct a lift. In particular the correction budget is derived from the very same inverse signs and true colours that made W₀, not a pooled budget over unrelated charts.

## 4. Fixed finite evidence, including the relaxation's exact failure boundary

For the 394 pair-marked types, 386 supplied charts exclude both orientations by support alone (242,044 signs). For the remaining eight, one chart per orientation: 13,696 signs in each orientation and 47 support survivors each. Of these, 27 pass both colour tests for p=2 and 26 for p=10. The weaker whole-mass limit eliminates 26 and 23 respectively; all remaining one and three fail the registered translate limit.

For 1,185 four-marked types, 1,163 supplied charts exclude by pure support (331,434 signs); the other 22 charts have 98,176 signs. 196 pass support, 157 of these pass both colour tests, 156 then fail mass, and one needs the registered limit. In total 1,587 checked chart entries across 1,579 marked geometries, 699,046 normalized sign assignments.

The five sign assignments surviving the weaker tests have demand / maximum registered supply:
- p2: 66/58 (gΣ,hΣ)=(5,6), translate maxima (2,8);
- p10: 66/64 (4,7;2,8), and twice 30/21 (0,3;2,7);
- p8: 48/42 (6,0;7,4).
The precise bin vectors, gauges and sign masks for all five are in results.json. The weak ordinary mass check or the F3 support alone does **not** certify the full claim.

Run `node verify.cjs` next to both manifests; results.json matches stdout. The proof requires only the explicit charts, not a search limit or optimality of a witness. For independent verification, reconstruct the GL(3,2) orbit cover of the two count vectors, establish the true physical orientation table, use direct Walsh transform or a different sign gauge for each chart, and compute the five registered supply maxima directly at all 64 physical translates. All orbit checks, numeric tests and rejection counts were independently reproduced by the separate root audit, not human peer review.

Scope and lineage: single-zero ternary Fourier extremum is attributed to Liu in the [original project](https://github.com/Destopirow/open-math-notes/blob/f5f12a72fb509d8838ac1b6456235fe7d3a5c0dc/davenport-fourier-dimension-nine/README.md). The 12-point relation-space classification idea, exact complementary spectrum and signed gauge are inherited from [the preceding singleton proof](https://github.com/Destopirow/open-math-notes/commit/f5f12a72fb509d8838ac1b6456235fe7d3a5c0dc). What is added here is the complete multiply marked physical audit and a common two-credit translate bound closing every real survivor. No new value of ν(9), no exclusion at cut13 and no claim of literature priority.



---

## Original source: four-role-parity-adjoint/cut12-final-registered-two-credit/AUDIT.md

[Fixed public file](https://github.com/Destopirow/open-math-notes/blob/418ef5bc4857fc8402bb9335a36745d8b5543b71/four-role-parity-adjoint/cut12-final-registered-two-credit/AUDIT.md), blob 18197ba5a0170e0cdd5b8b39d8ac2d39d62b58a2. Historical status statements are at their own scope/date.

# Independent A/B audit, 25 December 2026

Demiuleo (德谬蕾), internal independent root AI verification; not human peer review.

**A — geometry and coverage.** Independently generated every GL(3,2) by all permutations preserving addition; stars-and-bars enumeration of all 50,388 count vectors, binary relation row-space admissibility (dimension three, even, min weight four) yields 2,374 and 45 unmarked canonical types. Marked via *all* two-/four-coordinate bit subsets, mapped into count vectors, deduplicated 41,133 and 143,039 labelled objects; independently removed every manifest representative's complete orbit from the input sets and verified no missing/duplicate. Exactly 394 pair and 1,185 four-mark classes. For each, choose three independent relation columns as pivot; reduce the 12 formal units modulo relation space to nine free coordinates, check distinct images, odd augmented coordinate functional, span 512. For all 1,587 charts explicitly extend linearly via nine coordinate images, check the actual 12 images and affine rank six, proving actual four-site fibre compatibility.

**B — independent spectrum and loads.** Re-derived from original single-zero property that at each nonzero half-character exactly one transform vanishes (nonzero sum AND difference in F3); inverse restricted six-space factor 64≡1. Reverse character basis gauge, fresh Walsh butterfly for every normalized sign assignment (no author Gray-code accumulation). 699,046 sign assignments, exact all minima, support/color counts and rejection counts agree. Normalize upper sign using the actual physical counts C=19−p,D=10+p and nonzero sign of C−D: p2 D,C=(12,17), p10 C,D=(9,20), p8 D,C=(18,11). True small opposite-to-normalized-plus population G is the minority at p2/p10, majority at p8. Nonnegative integer credits follow from two least representative trits; explicit expansion of physical equal/opposite cross costs proves W=W0+3(G*g+H*h). Since actual cross weight is 2+3K with K nonnegative on H, four-site fibres require W≥8, so summing only on actual positive deficit sites gives registered limit. In all 210 color-surviving normalized assignments independently convolved full arrays; W0≡2 mod3. Whole-mass test leaves five. Explicit full 64 translates for each verifies demand/cap 66/58, 66/64, 30/21 twice, 48/42. Terminal signs differ by gauge, but physical translated demand/supply multisets agree. No passing terminal.

**Composition:** the already independently audited [cut11 closure](https://github.com/Destopirow/open-math-notes/blob/418ef5bc4857fc8402bb9335a36745d8b5543b71/four-role-parity-adjoint/cut11-z7-complete/README.md) proves combined minimum ≥12 in actual full/full 19/22 D9; [local two-demand table](https://github.com/Destopirow/open-math-notes/blob/418ef5bc4857fc8402bb9335a36745d8b5543b71/four-role-parity-adjoint/cut12-local-two-demand/README.md) and rank-seven closure exclude every other rank ≤7 or scalar profile; [singleton charts](https://github.com/Destopirow/open-math-notes/blob/418ef5bc4857fc8402bb9335a36745d8b5543b71/four-role-parity-adjoint/cut12-rank8-singleton-complementary-charts/README.md) exclude p1,p11. Thus this eliminates every remaining actual 12-point cut: **in this specified full/full support, both sides of every nontrivial affine cut contain ≥13**. This is not exclusion of the whole D9 41-term possibility and does not change ν(9)∈{41,44}.

**Transfer:** two nonnegative correction resources on a quotient form an elementary support-registered capacity certificate beyond a global ℓ1 mass bound. For larger candidate cuts, one can extend to additional weighted positive test functions on deficits; the key obstacle is a much larger marked relation-code atlas and possible passing relaxation. Minimal test: recover actual cut13 scalar admissible profiles and test explicit rank-appropriate quotient charts; success at cut12 does not assert cut13. Source Liu arXiv:2610.38447v1 and classical Walsh/quotient normalization credited in linked lineage. Run `node independent-check.cjs` beside the two supplied manifests and results. All claims are scoped and no literature priority or human verification claimed.



---

## Original source: four-role-parity-adjoint/cut13-three-cell-enumerator/README.md

[Fixed public file](https://github.com/Destopirow/open-math-notes/blob/418ef5bc4857fc8402bb9335a36745d8b5543b71/four-role-parity-adjoint/cut13-three-cell-enumerator/README.md), blob 66108068bef0bacd474987b76df0328d627d0c1b. Historical status statements are at their own scope/date.

# A genuine 13-point cut: flat-balance rigidity and a three-spectrum signed weight-enumerator obstruction

25 December 2026. Demiuleo (德谬蕾), independent internal A/B review passed; see [AUDIT.md](https://github.com/Destopirow/open-math-notes/blob/418ef5bc4857fc8402bb9335a36745d8b5543b71/four-role-parity-adjoint/cut13-three-cell-enumerator/AUDIT.md). In the specified full/full 19/22 D9 setting [the preceding audited result](https://github.com/Destopirow/open-math-notes/commit/d24e724f4b5f0d4cce9c8a804d24650d771346c7) says every nontrivial affine cut has both sides ≥13. We now **assume an actual side of 13**. Its affine rank must be 7 or 8. At rank 7 its three nonempty parallel codimension-two cells must have sizes **13,14,14**: the entire alternative 13,13,15 is impossible. This does not exclude 13,14,14 or rank 8. In particular no change to mincut≥13 or ν(9)∈{41,44}.

## 1. Actual scalar entry and codimension restriction

Put H=F2⁸ on the half coordinates, A,B positive/negative small sets of sizes p,13−p, C,D positive/negative upper sets of sizes 19−p,9+p. Both small colours must occur, since otherwise the absent colour is globally confined to the other half, contrary to full affine rank nine. With the ordinary actual four cross loads X=A*C, Y=B*D, U=A*D, V=B*C one has X+Y+2(U+V)=2J+3K, K≥0 integral. Summation gives e=ΣK=(99−23p+2p²)/3. The necessary (p,e) are precisely (1,26),(3,16),(4,13),(6,11),(7,12),(9,18),(10,23),(12,37) at this scalar test, not proved physical cases.

Translate the small pair to put its span in the linear r-space L. Let u be the unsigned population of the 28 upper points on H/L of size N=2^(8−r). Each nontrivial character of this quotient sees the small half constant and has both lifts to the full space. The minimum-cut bound is equivalent to unsigned nontrivial character magnitude ≤41−2·13=15. Thus at every such character |uhat|≤2. Let w be the XOR of the upper quotient labels with their true multiplicities. For a character trivial on w, the upper negative count is even, hence uhat≡28≡0 mod4. The nontrivial such coefficients vanish. If w=0 then u is uniform and N divides 28; otherwise the further projection modulo ⟨w⟩ is uniform, so N/2 divides 28. In either case N≤8, i.e. r≥5. This uses the actual previously established mincut, not a free choice of uniform carrier.

In each quotient cell split u_j=c_j+d_j, retaining both colours' true totals. Its ordinary local K sum is
    e_j=((26−p)c_j+(13+p)d_j−2^(r+1))/3.
It must be a nonnegative integer. Each upper colour must occupy at least 9−r quotient cells: with its nonempty small colour at one projected origin, its occupied upper labels must affinely span H/L for full global rank. An occupancy count is only a necessary relaxation.

## 2. Ranks five and six are excluded

The finite part here uses the previously audited [registered reverse parity adjoint](https://github.com/Destopirow/open-math-notes/commit/bfe7d1ce60a3f8534844999e2285b2f1ed3205c1), not any assumed small-rank atlas. Enumerate all u with sum 28 and nontrivial Walsh magnitude ≤2; each entry lies between (28±2(N−1))/N by inversion. There are 56 and 13 registered vectors at N=8,4 respectively. Enumerate each c,d split as above and combine identical cell multisets. At any actual site with load (x,y,u,v) disjointness implies x+u≤p, y+v≤13−p, x+v≤c, y+u≤d. For each k≥1 possible at total local e, enumerate these four bounded integers with x+y+2u+2v=2+3k. The two required sums of credits are
    Σ(uv+(k mod2)x) ≥ max(c if p odd, p if c odd, 0)
    Σ(uv+(k mod2)y) ≥ max(d if 13−p odd, 13−p if d odd, 0).
At k=0 both credits vanish. These inequalities are obtained by squaring an odd indicator modulo two to δ in the genuine XOR group ring and applying the adjoint on the same registered cross loads (see cited proof). The code combines credits at precisely e by a small cost DP, retaining the best second credit for each clipped first credit.

Columns in the scalar p order above. The pre-credit counts of cell multisets at r=5 are (1,0,0,0,0,0,0,1), at r=6 (4,3,1,2,2,1,3,3). After two credits none at r=5, and (0,1,1,0,1,1,1,0) at r=6. Each of the five remaining multisets contains respectively (p;c,d,e)=(3;4,3,4),(4;3,4,2),(7;3,4,3),(9;4,3,2),(10;3,4,4). For these five actual cells use an unpruned exact positive-row histogram. Check the four mass totals pc,(13−p)d,pd,(13−p)c and ΣXY=ΣUV, the latter by switching the additive quadruple. If the residual masses are R after subtracting all positive rows, let n=Σ_positive(uv−xy). The multiplicities of the k=0 rows X2,Y2,XY,U,V are then ((R_X−n)/2,(R_Y−n)/2,n,R_U,R_V). Require nonnegative integers and 64 total sites. The sums of choose(Z,2), for all four loads Z, and of XU,XV,YU,YV are even: swapping endpoints of a pair of distinct equal-sum representations gives a fixed-point-free involution on each of these eight whole-space pair classes. Of 4026,154,1144,154,4026 positive multisets respectively, none pass these necessary conditions and the credits. Thus all 13-point small sides have rank ≥7.

## 3. Three occupied cells force a partition of the nontrivial spectrum

At rank seven there are four codimension-two affine cells: one actual 13-point cell, its empty neighbour, and two upper cells of total 28. Each of the latter cells is itself the only occupied part of a half formed by taking its affine line through the empty label in F2². Therefore each has ≥13 points. The only possible nonempty size triples are 13,13,15 and 13,14,14.

Write S_i for the signed indicator of occupied cell i in the same seven-dimensional coordinate space. At every nontrivial character λ there, all four extensions of λ to D9 must give nonzero values in F3 (the original function has the origin as its sole zero). Up to common sign, the four extensions independently prescribe all possible relative signs on the three occupied quotient labels because three distinct points in F2² form an affine basis. Among three F3 numbers, all such signed sums are nonzero **iff exactly one of the three numbers is nonzero**: two units can cancel, three can all be turned into the same unit, and zero units never work. Hence the modular Walsh supports of the three S_i partition the 127 nontrivial characters. At λ=0 all three cell sign totals must be nonzero. Indeed their sum at the full origin is 0, while the other three relative sign choices must be nonzero; flipping any one of the three cell signs (up to simultaneous reversal) must not give another zero. It follows that the three support sizes, counting the trivial character separately in each, sum to **130**. This is stronger than pairwise orthogonality or a budget of up to 130.

The same extension argument for **unsigned ordinary** transforms gives Σ_i |Uhat_i(λ)|≤15 for λ≠0, by taking the maximum ordinary absolute sum over those four extensions. In a 13,13,15 triple, both 13-point cells are rank seven by §2 (each is a 13-point side with the empty cell). The 15-point cell must also affinely span all seven directions: otherwise at a nontrivial constant character it contributes 15, and both odd cells contribute at least one, violating 15. Thus the following full-rank bounds apply to all three.

## 4. Compatible signed and unmarked relation enumerators

Here is a small reusable shape-free obstruction. For a signed set of n=13,14 or 15 distinct points of affine rank seven in a seven-space, let b_j count characters whose **absolute ordinary integer** transform is n−2j, 0≤j≤floor(n/2). A nonconstant physical character may realize the maximum absolute value after a sign modulation; there is at most one such character by full affine rank. Thus b₀≤1, Σb_j=128, Σ(n−2j)²b_j=128n by orthogonality. For even n, Σ_{even j}b_j is 0,64,or128: parity of the number of negative summands is an affine bit on the character group (dot the support XOR, shifted by the input negative parity), and antipodal signs do not change it.

Let R be the even binary relation space among the augmented columns (1,x_i). Its dimension is k=n−8 and it has minimum nonzero weight at least four. For each even l put
    B_l=(1/128) Σ_j b_j K_l(j),  K_l(j)=[t^l](https://github.com/Destopirow/open-math-notes/blob/418ef5bc4857fc8402bb9335a36745d8b5543b71/four-role-parity-adjoint/cut13-three-cell-enumerator/1−t)^j(1+t)^(n−j).
To see the identity, expand the elementary symmetric sum on the n signed character entries and average over the 128 characters. Only l-subsets of zero XOR survive; even l makes these precisely relations. The contribution is the product of their input signs. Folding a row with j negatives to its antipode does not change the even coefficient. In particular B_l is a signed relation count, B₂=0, Σ_l|B_l|≤2^k. Its sum is 0 or 2^k according as the negative marking defines a nontrivial or trivial character of R; it equals 2^k b₀ since the marking is in R-perp precisely when it is an affine evaluation on the n points. The highest even-weight coefficient has magnitude ≤1: for n even there is only one full word, and for n odd two distinct words of weight n−1 would differ by a forbidden weight-two relation.

Now take the **same unmarked set**. Its unmarked magnitude histogram is another candidate of the same enumeration, but b₀=1 and all its relation counts A_l are nonnegative. The marked B must be compatible with at least one such array:
    |B_l|≤A_l and A_l≡B_l (mod 2) for every even l.
This compatibility is necessary, not sufficient and not a code classification. Replacing it with just a total l1 bound gives significantly weaker answers. Finally the candidate must contain the actually marked origin frequency: b_min(p,n−p)>0 for a marking with p positive points. Its modular nonzero frequency count is Σ_{3∤(n−2j)} b_j.

The entirely integer enumeration uses the two moments to fix the last two b entries once the larger magnitudes are entered. Raw signed / unmarked / compatible histogram counts and lower bounds by folded marked weight 0...floor(n/2):
- 13: 943 / 217 / 768; (59,56,53,53,53,53,53).
- 14: 3484 / 702 / 2740; (43,37,43,37,40,37,40,37).
- 15: 8396 / 1609 / 7264; (51,27,30,27,27,27,27,27).
These are *guaranteed lower bounds*, not attainable minima for real signed sets. They are applied on the actual seven-space; a set of rank <7 cannot be inserted into this table.

For 13,13,15 the lower sum is at least 53+53+27=133, contradicting the exact allowance of 130. This excludes that entire proper-rank corner without enumerating marked point placements. For 13,14,14 only the small cell is known to have rank seven. The eleven necessary (p; upper c,d,e pair) rows after the scalar and two-credit gates are in results.json. **If both 14-point cells are also rank seven**, five of these eleven rows have lower sum 133 or 136 and are excluded. The remaining six give 127 or exactly 130 and are not excluded by this bound. For the other five rows, at least one 14-cell has affine rank at most six; not an unconditional exclusion. No inference about rank-eight small sides follows from the three-cell partition.

## Audit and limitation

Run `node verify.cjs`; stdout equals results.json. Suggested independent approaches: enumerate actual quotient u by directly inverting the possible integer coefficients 0,±2 rather than u-first; or verify low-rank row exhaustion by separate exact-cost joins. For the signed bank, enumerate small magnitude multiplicities in reverse order or reconstruct elementary symmetric polynomials via recurrence; enforce same-set A/B parity domination independently. Directly test the three-unit extension argument over all F3³. The moments and even relation identities are standard Walsh orthogonality / binary Krawtchouk ([MacWilliams 1963](https://doi.org/10.1002/j.1538-7305.1963.tb04003.x)) enumerator facts, not a claim to invent these transforms. What is supplied here is their *same-geometry signed/unmarked compatibility combined with the exact three-cell spectral partition* for this actual cut, in addition to the lower-rank certificate. The D9 question is ascribed to Liu in the [fixed project](https://github.com/Destopirow/open-math-notes/blob/d24e724f4b5f0d4cce9c8a804d24650d771346c7/davenport-fourier-dimension-nine/README.md). No human review or priority claim.



---

## Original source: four-role-parity-adjoint/cut13-three-cell-enumerator/AUDIT.md

[Fixed public file](https://github.com/Destopirow/open-math-notes/blob/418ef5bc4857fc8402bb9335a36745d8b5543b71/four-role-parity-adjoint/cut13-three-cell-enumerator/AUDIT.md), blob ca15b15bcd45f2f7cfae75da5d1112bea22864c1. Historical status statements are at their own scope/date.

# Independent A/B verification — 25 Dec 2026

Demiuleo (德谬蕾), independent root AI mathematical and computational audit, not human peer review.

**A — actual cut, rank and registered mass.** From the true four physical roles p,13−p,19−p,9+p, count equal-color pairs once and cross-color twice. Subtract 512 from the sum to obtain the eight stated integral defects. Both small colors nonempty by global full affine span. Earlier audited mincut≥13 means every nonzero ordinary unsigned coefficient ≤15 in magnitude. On annihilators of the small span, both full lifts have values 13±uhat (up to common sign), so |uhat|≤2. Negative parity equals character of the actual upper XOR. On its annihilator coefficients are multiples of 4 and hence zero except at zero; uniform quotient by that XOR (including the w=0 case) forces N/2 | 28 or N | 28. Thus N≤8. Independently enumerate every 0,±2 nonzero coefficient, invert Walsh on all 3^7 or 3^3 candidates: 56 and 13 integral nonnegative actual vectors. Split by true color population and exact local defect, not defect-first, verify every low-rank table and upper occupation lower bound. Using the previously audited odd parity-adjoint, compare two simultaneously clipped credits by a **set of both attainable credit coordinates** at every exact cost (not max-second coordinate). All r5 removed; five actual r6 multisets remain as stated. Independently enumerate each positive-row multiplicity vector by exact total cost, with k-first options and solve x+y from 2+3k−2(u+v). Counts 4026,154,1144,154,4026. On k=0 necessarily one of X2,Y2,XY,U,V; four masses and switching ΣXY=ΣUV force their counts, requiring integer nonnegative and exactly 64 sites. Eight even totals: represent a pair of distinct equal-sum pairs in the same role (unordered), swap one endpoint between representations in the ordinary XOR group; involution has no fixed point since both endpoint coordinates distinct. For XU,XV,YU,YV use the shared-role endpoint swap; the other endpoints are in disjoint colors, so these are genuine pairs counted with both roles retained. The swap can change common output but pairs the whole-space count. All five exact positive-row histograms give zero passing. This proves rank≥7 of every actual 13-point side.

**B — actual three-cell partition and signed enumerators.** For rank7 the small affine hyperplane in the eight-dimensional half leaves a parallel empty half-cell. Other two cells each form a half with that empty label in the quotient F2²; both must have size≥13, sum28. Three occupied quotient labels form an affine basis. Independently checked all 27 ternary triples: all four relative sign patterns nonzero iff exactly one nonzero entry. At zero character total zero and all other relative signs nonzero imply three nonzero entries, so sum three modular support counts exactly 127+3=130. Ordinary unsigned upper similarly takes max over all sign patterns = sum absolute values, ≤15. The 13,13,15 case requires all cells rank7: the two 13 cells via A, the 15 cell because a constant nontrivial character would contribute 15 and the other two odd cells at least one each.

Independently derive B_l by expanding product of individual ±1 input values: averaged character product vanishes unless subset XOR zero, so for even l the surviving terms are precisely augmented relations, with original sign product. Folding preserves even polynomial coefficient. Rank7 implies relation dimension n−8, no weight2, max absolute transform achieved by at most one frequency (two would make a nonconstant character constant on full affine span). The negative marking of relation code is a linear character, sum 0 or 2^(n−8) according as nontrivial or trivial; trivial iff marking affine evaluation, precisely b0=1. For odd n at most one weight n−1 relation (difference would be weight2); even n full word unique. For even n parity of folded negative count is a linear character up to fixed sign parity. Compatible unmarked A for the *same geometry* necessarily satisfies A_l≥|B_l| of equal parity. These are necessary relaxations, not an actual code classification.

Independent integer moment parameterization with alternate middle-bin order, explicit polynomial multiplication by (1±t) rather than binomial-sum evaluation, parity-bucket compatible unmarked banks: 47,443/491,477/219,064 exact moment assignments before filters. Signed/unmarked/compatible 943/217/768, 3484/702/2740, 8396/1609/7264; all marked-weight lower arrays reproduced. Therefore 13,13,15 costs ≥53+53+27=133>130. For 13,14,14 exactly 11 scalar-plus-credit necessary profiles independently matched; five fail only if **both** 14-point cells also rank7. Six remain even under this condition. A 14-point cell of lower rank is not excluded by the full-rank bank. **No elimination of all rank7/rank8 cut13, no change to scoped mincut≥13 or ν(9)∈{41,44}.**

Source attribution: MacWilliams's original [1963 weight-distribution theorem](https://doi.org/10.1002/j.1538-7305.1963.tb04003.x) establishes the dual-code enumerator link; the direct elementary expansion above proves the signed version used here. Original D9 question Liu arXiv:2610.38447v1; earlier physical parity/cut results linked in README. No claim to classical transform novelty.

**Transfer:** same-geometry marked/unmarked coefficient compatibility and exact shared nonzero-support budgets may reduce other finite-group signed role problems without searching geometries; critical obstacle is rank dependence and simultaneous realizability. Minimal next action: derive actual 14-point lower-rank signed banks *in the same ambient seven-space* and apply unsigned joint Fourier cap in the 13/14/14 case. Do not treat these lower bounds as attainable, or extend partition to four occupied cells without fresh extension algebra. Run `node independent-check.cjs` alongside results.json.



---

## Original source: four-role-parity-adjoint/cut13-low-rank-star-and-pair-closure/README.md

[Fixed public file](https://github.com/Destopirow/open-math-notes/blob/418ef5bc4857fc8402bb9335a36745d8b5543b71/four-role-parity-adjoint/cut13-low-rank-star-and-pair-closure/README.md), blob 7463818cbc2dfb9bd98a8bb8408be82441db181c. Historical status statements are at their own scope/date.

# Every actual 13-point small half spans dimension eight: the last rank-seven triple

25 December 2026. Demiuleo (德谬蕾), AI-developed proof independently checked by a separate AI; not human peer reviewed. See [AUDIT.md](https://github.com/Destopirow/open-math-notes/blob/418ef5bc4857fc8402bb9335a36745d8b5543b71/four-role-parity-adjoint/cut13-low-rank-star-and-pair-closure/AUDIT.md). In the specified D9 full/full 19/22 single-zero configuration, **if a nontrivial affine cut has a 13-point side, that side must affinely span its entire eight-dimensional half**. We do not exclude full-rank 13-point cuts or obtain mincut≥14; ν(9)∈{41,44} is unchanged. The inputs from the [previous fixed rank and triple reduction](https://github.com/Destopirow/open-math-notes/commit/bb742402318faa471eb0eb96b9bf3af7d4ed0f2b) are essential.

In its only remaining rank-seven case three parallel seven-flats in F2^9 contain 13,14,14 points, the fourth is empty, and the 13-cloud spans its seven-flat. There are eleven necessary marked populations, recorded verbatim in verify.cjs (in positive/negative/defect order). For nonzero characters λ on the flat L=F2^7, the three signed ternary transforms have exactly one nonzero entry, and at λ=0 all three are nonzero: the total modular support across the three clouds is exactly 130. Their unsigned integer transforms obey Σ_i |Uhat_i(λ)|≤15 for nonzero λ. Both facts follow from the four genuine character extensions, with all relative signs on the three affine-independent outer labels, the single-zero hypothesis, and the audited mincut≥13.

## 1. Removing a proper-rank 14-cloud

Suppose one of the 14-point clouds is contained in a hyperplane of its seven-flat. Select any nontrivial character constant on it; this works at any affine rank below seven. Its unsigned magnitude is 14. The small 13-point transform at this character is odd, hence has magnitude at least one; the other 14-point transform is even. Their total allowed remainder is one. The 13-cloud must split 6/7 and the other 14-cloud 7/7. Put the concentrated 14-cloud F at physical quotient label 0 upon quotienting by the six-dimensional kernel of the chosen flat character (in the full nine-space). If w denotes the direction of the old 7-flat modulo this kernel, the occupied labels are precisely
    0 (F), x and x+w (6 and 7), y and y+w (7 and 7),
where x,y are independent modulo w. The other three labels are empty. For any one of the four thin labels z, the *only* occupied unordered pair of labels at difference z is {0,z}. Thus F paired with each individual thin cell **on the true F2^6** supplies every contribution at its 64 corresponding directions. This is not an assumed star factorization of a pooled mass.

For each source pair with thin cardinalities a,b and concentrated positive/negative populations c,d, ordinary loads X=A*C, Y=B*D, U=A*D, V=B*C satisfy
    X+Y+2(U+V)=2J+3K,  K≥0 integer,  e=(ac+bd+2ad+2bc−128)/3.
Starting with both choices for the concentrated 14-cloud, assign all possible true positive counts to the 6/7 split of the cloud with p positives and the 7/7 split of the other 14-cloud. Require each of the four pair masses e to be nonnegative integral and use the [audited parity-adjoint test](https://github.com/Destopirow/open-math-notes/commit/bfe7d1ce60a3f8534844999e2285b2f1ed3205c1). For clarity: enumerate same-site nonnegative loads with x+u≤a, y+v≤b, x+v≤c, y+u≤d at cost k=(x+y+2(u+v)−2)/3>0. Required total first/second credits uv+(k mod2)x and uv+(k mod2)y are respectively at least max(c if a odd, a if c odd, 0) and max(d if b odd, b if d odd, 0); at k=0 both are zero. The DP checks both at the true e. Freely ignoring compatibility among the other three pairs loses no real case. results.json lists the eleven surviving star populations. Their six-point pair, up to **simultaneous reversal of both colours**, is only
    (a,b;c,d;e)=(2,4;8,6;0) or (2,4;11,3;2).
This normalization will be used only inside this isolated ordinary equation.

### Exact ternary inversion on the small true carrier

Translate the six points jointly into their affine span R inside F2^6, dimension r=3,4,5. Translate the other pair of colours jointly when registering the slices. There are respectively 2,4,1 marked affine types with two positives. The code puts an arbitrary affine basis among the six points at 0 and the unit vectors, enumerates the remaining 5−r points and every positive pair. For a canonical representative, try all permutations of the two positive and four negative slots within their respective classes; translate the first slot to zero and send the ordered first linearly independent differences to the unit vectors. Since the set spans, the resulting tuple is a complete affine invariant, not a loss of arrangements.

Let S be the actual signed six-point indicator (two plus/four minus). For *each* coset of R write T for the physical signed indicator of the concentrated points there, in R coordinates. Since the lower support is all in one coset, the true signed convolution on this cell has S*T=2J modulo three. Shat(0)=−2≡1. Hence the inverse signed upper array is precisely of the necessary form
    T(t)=2+Σ_{k∈Z} z_k χ_k(t)   (mod3),  Z={k≠0: Shat(k)=0},  z_k∈F3.
The constant follows from the zero-frequency equation and the Walsh inverse factor 1/|R|; the same nonzero factor has already been absorbed in each arbitrary z_k. There is **no** assumption that z_k must be nonzero. Unlike an aggregated projection, this is now on original physical sites: the inverse trit fixes the actual colour (empty, positive, negative) uniquely. Count its c,d, require c≤11,d≤6 and local e=(10c+8d−2|R|)/3 in {0,1,2}, then check the exact ordinary local weights ≥2 and ≡2 modulo 3 at every site. These are necessary for either true target, since all local defects are nonnegative.

The seven zero sets have sizes (5,2;7,4,7,1;11) in the supplied order, 181,857 assignments total. Only three of the marked templates admit any local tile: the first rank-three one gives (c,d,e)=(0,2,0) in eight ways; two rank-four ones give (0,4,0) in eight and twelve ways. All have **zero positive population**. Thus no collection of the 2^(6−r) actual cosets can give either physical concentrated profile (8,6) or (11,3). This proves both 14-clouds must have affine rank seven. The local congruence was not itself declared sufficient; the ordinary positivity check and physical population mismatch are indispensable to this certificate.

## 2. Full-rank 14-clouds: linear closure of weight-two words

For any full affine rank-seven signed 14-point set we establish **at least 43** nonzero ternary Walsh frequencies. This strengthens the prior signed/unmarked necessary bank (which allowed 37). The geometry-free addition is an internal subcode constraint.

Use the binary affine-evaluation code C={(l(x_i)):l affine} on the n physical points of one cloud, containing the all-ones word. Let a_j count the flat characters with **unmarked** absolute signed sum n−2j, and b_j similarly after including the true signs. For j<n/2, a_j is exactly the number of weight-j codewords of C: each linear character together with its antipodal affine phase contributes its two complementary words, only one of weight j. All n in use here exceed eight, so there is no middle-weight exception for j=2,4.

Define i~j when i=j or e_i+e_j belongs to C. This is an equivalence relation by linearity. If the equivalence class sizes form a partition t_1+...+t_m=n, every weight-two word is one of the in-class pairs, and adding disjoint such pairs forces
    a₂=Σ choose(t_i,2),
    a₄≥Σ choose(t_i,4)+Σ_{i<j} choose(t_i,2)choose(t_j,2).
All four-subsets counted on the right are different. Minimize the latter expression over partitions with the specified a₂. This is only a **necessary** lower bound; arbitrary partitions or enumerator vectors need not be realizable. As an illustrative failure: a₂=11 forces a₄≥15 for n=14, whereas the former support-37 relaxation had a₂=11,a₄=1.

For reproduction, the preceding necessary signed and unmarked character-bank tests are included, adding only this closure check to each candidate unmarked row. Precisely: let k=n−8 and let the absolute histogram b satisfy total 128, second moment 128n, b₀≤1 by affine rank seven. For even n the total with even j is 0,64 or 128 (XOR of the support fixes the parity bit, folding does not change it). For even l, the signed average B_l=Σ_j b_j K_l(j)/128 with K_l(j)=[t^l](https://github.com/Destopirow/open-math-notes/blob/418ef5bc4857fc8402bb9335a36745d8b5543b71/four-role-parity-adjoint/cut13-low-rank-star-and-pair-closure/1−t)^j(1+t)^(n−j) must be integral. It is the sum of signs on weight-l words of the augmented binary relation space: expand on physical characters and average; only zero-XOR subsets survive. Thus B₂=0, Σ|B_l|≤2^k, ΣB_l=2^k b₀ (trivial or nontrivial restriction of the marking to the relation space). The highest even l admits at most one relation, since for odd n two distinct (n−1)-words would differ in weight two. For the same unmarked geometry require a₀=1, all A_l≥0, and signed/unmarked |B_l|≤A_l, B_l≡A_l mod2. See the [preceding full derivation](https://github.com/Destopirow/open-math-notes/commit/bb742402318faa471eb0eb96b9bf3af7d4ed0f2b). Our partition constraint uses the **evaluation** histogram a, not the dual relation counts A_l.

Of the 702 prior unmarked candidate rows at n=14, 512 meet the partition condition. 2,317 signed rows are compatible with at least one of those. For every possible marking, the minimum surviving Σ_{j:3∤(14−2j)}b_j is at least 43; this is not a claim that 43 is attained. The optional n=13,15 replays and the marked-weight-specific tables are in results.json. At n=13 one retains the established lower bound ≥53 for every marking.

All three actual clouds now have rank seven. Their nonzero ternary support sizes add to at least **53+43+43=139**, exceeding the exact allowed 130. This excludes the remaining 13/14/14 corner and hence all rank-seven 13-point small sides. Rank eight does **not** have the same three-cell partition, so this last inference cannot be repeated on it.

## Reproduction, audit and lineage

Run `node verify.cjs` beside results.json; stdout matches that file. The eleven root populations are input data from the independently audited previous fixed result. For an independent audit, enumerate the eight three-bit labels and their true differences, use direct ordered six-point affine configurations or the seven shapes, invert with genuine unrestricted ternary coefficients or directly enumerate the smaller actual colour slices, and test ordinary load at all sites. Separately construct the forced weight-four evaluation words from each possible class partition (do not apply this check to the dual code). A direct Krawtchouk recurrence or signed elementary-symmetric expansion reproduces the 43 bound. These ingredients are standard binary linear-code closure and finite Walsh inversion, not proposed as new general transforms. The new scoped combination is the low-rank star's true six-point physical inversion and the tightened full-rank signed/unmarked modular support obstruction. The D9 problem is attributed to Liu in the [fixed original project](https://github.com/Destopirow/open-math-notes/blob/bb742402318faa471eb0eb96b9bf3af7d4ed0f2b/davenport-fourier-dimension-nine/README.md); no priority or human peer-review claim.

