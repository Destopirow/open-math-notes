

---

## Original source: four-role-parity-adjoint/all-profile-doublet-terminal/README.md

[Fixed public file](https://github.com/Destopirow/open-math-notes/blob/418ef5bc4857fc8402bb9335a36745d8b5543b71/four-role-parity-adjoint/all-profile-doublet-terminal/README.md), blob dff3f9f3690ee9df62be89bf65181efc955ae3b1. Historical status statements are at their own scope/date.

# Removing the doublet alternative for **every** sign population

25 December 2026, Demiuleo (德谬蕾). Independently checked analytically and computationally; see AUDIT.md.

**Global consequence.** Every hypothetical 41-term signed single-zero spectrum on F₂⁹ has a nonconstant affine cut with at most **14** points on one side. The [previous all-profile cut theorem](https://github.com/Destopirow/open-math-notes/commit/b41a581e53d60c0be55fce175a8bc705278ec92e) left one alternative to this: minimum cut exactly 15, with an actual 2/13/13/13 parallel codimension-two partition. The old [doublet analysis](https://github.com/Destopirow/open-math-notes/commit/3ae9074fea5f3e088b6a30ad85f890cfb3e018ad) forbade that alternative for 19/22 full/full only. Here the **population-agnostic** doublet theorem is rederived and verified, explicitly allowing a monochromatic pair of clouds and all normalized global sign totals. The live 13/28 and 16/25 sign profiles both have necessary minimum-cut size **10,11,12,13 or 14**, with separate population/defect rows below. Neither of these two sign profiles is excluded, and ν(9)∈{41,44} is unchanged.

## 1. What remains valid before choosing *any* colour profile

Assume a genuine 41-term object with minimum cut 15. If a 15-point side stayed full affine rank eight after any two deletions, the [colour-independent robust-15 companion lemma](https://github.com/Destopirow/open-math-notes/commit/0a3658ddfbce46a154216654f1c66f5ef7fd6fb3) would contradict its partner of size 26. Therefore some 7-flat has at most two points. The three parallel neighbours of a cell of size m must each contain at least 15−m, by taking their true hyperplane unions. For m≤1 this gives ≥43 points in total; for m=2 the neighbours must be exactly 13,13,13. Write the doublet as 0,a in its physical seven-space L, and B,C,D for the signed clouds on the three other cosets.

All three clouds have affine rank seven surviving deletion of one point, **without any rank assumption on either global colour**. On each nontrivial frequency of L the real unsigned four-cell Walsh lifts have magnitude ≤41−2·15=11. If one 13-cloud had magnitude ≥11 there, the other odd clouds have magnitudes at least 1. When the unsigned doublet cancels, the maximum of the absolute lifted sums is the sum of the three magnitudes, ≥13. Otherwise the doublet has magnitude 2 and the maximum is at least the sum of the four magnitudes minus twice the smallest; with the remaining two odd magnitudes this is again ≥13. This excludes both constant and all-but-one-constant cloud characters.

The actual weighted pair count at the doublet displacement a is W_a=s_a+2o_a=2+3K_a for ordinary same/opposite unordered pairs of the original spectrum, K_a≥0 integral. A direct profile-free upper bound: fold the true signed spectrum along a. Each same-sign pair reduces its occupied count by one, each opposite-sign pair by two. On the annihilating eight-space the restricted function still has precisely its original zero. Thus 41−W_a≥[ν(8)=30](https://github.com/Destopirow/open-math-notes/tree/b41a581e53d60c0be55fce175a8bc705278ec92e/davenport-fourier-dimension-eight-exact-thirty), i.e. W_a∈{2,5,8,11}. This uses the genuine physical direction, not a binary-defect assumption or a sum of independent upper budgets.

## 2. Universal role bank; no inherited 19/22 sign restrictions

Let K={λ∈L*:λ(a)=0} and represent its other coset by t+K. Call the corresponding support sizes e₊(X),e₋(X) for a signed cloud. At λ≠0 all four Walsh lifts of the F₃ word (A,Bhat,Chat,Dhat) are units, where A is the doublet transform. If A is a unit, either the three other entries are all zero or all units (in the latter case their product with A is −1). If A=0 exactly one of the three is a unit. At λ=0 only the full origin lift vanishes: exactly one of the four entries is zero and the remaining three are equal units. These statements follow by checking the Walsh map on F₃⁴; relative phases beyond incidence are not used for exclusion.

* **Pure:** normalize the doublet to ++, so its DC is −1 modulo 3. Two clouds B,C then have DC=−1 and D has DC=0. The positive populations b,c satisfy 2b−13≡2c−13≡−1, hence b,c∈{0,3,6,9,12}, b≤c; d∈{2,5,8,11}. There are 15×4=**60** ordered-by-role rows. The normalized positive total 2+b+c+d is *derived*, never prescribed. In particular **b=c=0 is allowed**. The ordinary sector has one common support after adding the origin to D's spectrum; the other-sector B,C,D supports partition 64 sites.
* **Mixed:** the doublet DC vanishes. Normalize the three nonzero cloud DCs to +1, so b,c,d∈{1,4,7,10,13}, sorted. This gives **35** multisets, each with its own normalized total 1+b+c+d. The other sector has common support; ordinary supports have all three DCs and partition the other 63 frequencies, so their raw weights sum to 66. All monochromatic allowed populations are retained.

The earlier 18 pure and 9 mixed rows used totals 19 or 22 and a colour-rank condition. Those are not used to obtain these 95 rows. For each X define wₐ(X) by actually counting its internal physical pairs at a. Only now impose wₐ(B)+wₐ(C)+wₐ(D)+wₐ(doublet)∈{2,5,8,11}, where the last summand is 1 pure or 2 mixed. This is the same actual a in every cell. The common sizes and the 64/66 exclusive totals above are simultaneously imposed. Reversing all signs of one cloud for computing modular support and wₐ does not change the descriptor, but its original role-population b,c,d is still used in the join.

## 3. Complete coverage, cross-profile reuse and the new registrations

The fixed physical atlas contains all 241 rank-seven 13-sets. Their five-dimensional even affine relation kernels characterize them up to affine equivalence and point permutations. The verifier reconstructs the 32,870 collision-free contractions of the previously audited 176 rank-eight parents and validates every representative. Rank robustness retains 172 no-coloop sets. On each enumerate all q=min(p,13−p) marked orbits using its genuine affine stabilizer (full relation-bin linear maps, all ties and equal-bin permutations), then **every** nonzero direction a. Counts at q=0,…,6 are 172/957/3,594/9,664/19,729/31,299/39,303, hence 104,718 sign marks and 13,299,186 pointed tests. The folded weights are computed exactly as (|U|±hat U(a))/2 from the integer Fourier transform of the ternary nonzero indicator U; no specific profile occurs here.

The 60 pure rows give 1,124 compatible scalar triples; the 35 mixed rows give 650 across 20 rows. A useful transfer check: recomputing the union of pointed marks able to occur in **any** expanded row yields exactly the same **2,925** row IDs, in the same order, as the old 27-row study. directions.json is byte-for-byte the old file. This coincidence does *not* imply the same triples or registrations. Compare the sorted absolute integer Walsh spectra of all three putative common carrier indicators as a necessary GL/affine invariant (restoring D's origin only in the pure case). The result is 474 concrete pure triples across 20 rows and 1,534 concrete mixed triples across 20 rows, as against the old 140 and 744. Repetitions by pointed presentations are deliberate, not distinct global orbits.

In true shared coordinates, fixing a makes the registration on the two sectors necessarily

    (z,0) ↦ (Mz,0),       (z,1) ↦ (Mz+s,1),       M∈GL(6,2).

A physical translation only changes Fourier phases. Pure B,C must have the *same* ordinary common support under M, while their other-sector sets must become disjoint under M and some s. For mixed clouds, M and s must match the other-sector common sets; the ordinary exclusive sets with DC removed are compared under the **same M without s**. The third cloud is already present in the scalar/common-histogram qualifications; testing the first pair is then sufficient upon obstruction. Incidence at 0 is not an excluded overlap in the mixed case.

The verifier compares covariant difference counts |P∩(P+x)| on the common carrier, distinguishes zero, adds rooted membership only in the pure case, and refines by additive colour-pair multisets. It exhausts source-basis extension over all independent target images compatible on the entire growing span. Every complete M and all permitted s are checked directly on actual sets; colour/histogram equality is never accepted as an isometry. Pure: **237** distinct requested pairs, 64 with a genuine common registration, **16,300** common maps and **1,043,200** exclusive placements. Each must overlap in at least **4** sites. Mixed: **395** distinct pairs, 362 with a genuine common registration, **250,792** actual (M,s), each ordinary exclusive intersection at least **3 nonzero sites**. Neither sector admits the zero overlap a true partition needs.

Of these 632 rooted pair requests, 384 exactly match the old fixed public study (including its per-pair statistic), while **248** are genuinely additional (97 pure, 151 mixed). In particular it would have been insufficient to cite the old 384. This closes the true mincut-15 doublet for arbitrary colour totals; combined with the earlier universal ≤15 cut and 15-site companion result it proves the new **≤14** upper bound on the minimum cut. This does not prohibit every size-two 7-flat in a configuration with a smaller minimum cut: the 13-cloud neighbourhood and its rank robustness came from the mincut-15 premise.

## 4. The two other actual sign profiles

Counts below retain the normalized total or its global sign reverse; they are overlapping subsets of the universal census and should not be added across profiles.

| global sign split | doublet | role rows (including empty) | hist-qualified concrete triples | distinct first-pair requests | exclusive placements after common registration | least actual overlap |
|---|---|---:|---:|---:|---:|---:|
| 13/28 | pure | 12 | 86 | 86 | 70,656 | 4 |
| 13/28 | mixed | 7 | 202 | 110 | 68,472 | 5 |
| 16/25 | pure | 16 | 185 | 95 | 166,912 | 4 |
| 16/25 | mixed | 8 | 450 | 218 | 142,272 | 3 |

For a 41-term spectrum the minority positive count P, after reversing signs if necessary, satisfies P≡1 mod 3, P(41−P)≥202 by the sum of the true weighted pair equation. Therefore P∈{7,10,13,16,19}. The [7/34 closure](https://github.com/Destopirow/open-math-notes/blob/b41a581e53d60c0be55fce175a8bc705278ec92e/davenport-fourier-dimension-nine/D9-41-7-34-CLOSURE.md), [10/31 audited graph](https://github.com/Destopirow/open-math-notes/blob/b41a581e53d60c0be55fce175a8bc705278ec92e/davenport-fourier-dimension-nine/D9-41-10-31-COMPLETE-INLET-AUDIT-GRAPH-AUTHOR.md), and [19/22 closure](https://github.com/Destopirow/open-math-notes/commit/b41a581e53d60c0be55fce175a8bc705278ec92e) leave P=13,16. They are not used for the upper bound ≤14.

Now take any cut with m≤14 sites on its small side and p of the P positives there. Its actual four populations are (p,m−p; P−p,41−P−m+p), all nonnegative. Let the two partner counts be c,d. Ordinary coverage gives m(41−m)≥256: each of the 256 cross-layer differences must have an actual pair. The cross-defect total is

    e = (p c+(m−p)d+2[p d+(m−p)c]−512)/3,
    0≤e≤L=(P(41−P)−202)/3,    2p−m≠0 (mod 3).

The last condition is the true nonzero small DC; e is the sum of the *actual* nonnegative K over the opposite-side difference half. These simple exact necessary tests (L=54 or 66) yield the following p lists. No assertion that listed values have actual extensions or survive all earlier specialized work.

| m | P=13 admissible p | P=16 admissible p |
|---:|---|---|
| ≤9 | none | none |
| 10 | 9,10 | 9,10 |
| 11 | 8,9,11 | 8,9,11 |
| 12 | 7,8,10,11 | 1,2,4,5,7,8,10,11 |
| 13 | 0,1,3,4,6,7,9,10 | 0,1,3,4,6,7,9,10,12,13 |
| 14 | 0,2,3,5,6,8,9,11 | 0,2,3,5,6,8,9,11,12 |

For example the P=16,m=14 entries have excesses 30,20,17,15,16,22,27,41,50, respectively. All exact (p,e) values are in results.json. At P=16,m=12,p=4 the scalar e=0 is ruled out independently by the [full rank of the true 16/25 defect support](https://github.com/Destopirow/open-math-notes/tree/b41a581e53d60c0be55fce175a8bc705278ec92e/davenport-fourier-dimension-nine/16-25-proper-defect): it would put every nonzero defect inside the difference hyperplane with that cut normal. This separate input removes one of the 32 scalar entries for P=16, leaving a necessary list of 31; P=13 has 25 scalar entries. In particular the two surviving sign profiles both have minimum-cut size **10 through 14**, not an unresolved 15-point or 2/13/13/13 branch. This is a necessary interval, not a claim of sharpness. In the m=10 row the two splits really are strongly minority-heavy on the small side; their e are respectively 15/26 for P=13 and 7/16 for P=16. The old full-rank-colour restrictions of 19/22 must not remove the p=0 or p=m rows for these other profiles.

## Reproducibility and limits

Run `node verify.cjs` beside atlas.json, directions.json, previous-pairs.json and pairs.json. Output is results.json. The geometry atlas, marked-direction roster and previous 384 pair summaries are from the fixed [earlier doublet package](https://github.com/Destopirow/open-math-notes/tree/3ae9074fea5f3e088b6a30ad85f890cfb3e018ad/four-role-parity-adjoint/codim2-triple-blocking); the verifier regenerates the unrestricted roles before checking any roster, rederives all 632 pair summaries, and separately verifies every prior record is retained. A minimum of 65 denotes no common registration; not a real overlap count. Useful independent checks are to generate the 95 DC rows directly from physical signs/full Walsh lifts, compute the two folded supports by direct character evaluation instead of one indicator Walsh, compare the 248 new roots separately, and extend a basis in the opposite direction while preserving the one shared linear part. The result is not a profile closure for 13/28 or 16/25 and not a determination of the global extremum. No priority or human peer-review claim.



---

## Original source: four-role-parity-adjoint/all-profile-doublet-terminal/AUDIT.md

[Fixed public file](https://github.com/Destopirow/open-math-notes/blob/418ef5bc4857fc8402bb9335a36745d8b5543b71/four-role-parity-adjoint/all-profile-doublet-terminal/AUDIT.md), blob 0f1e1b4afa5cfacb6c47ed63c40c035b478d6f87. Historical status statements are at their own scope/date.

# Independent AI mathematical and computational audit

Private freeze 3b33a5172a2186014d2f99f70aa66e54de3d998c. All seven fixed blobs downloaded byte-exact, atlas/directions/previous pairs identical to the previously independently audited 3ae9074fea5f3e088b6a30ad85f890cfb3e018ad public package. Author verifier stdout reproduced results.json exactly. Independent A/B PASS, not human peer review.

A: The previous all-profile <=15 cut theorem is not a color restriction. Assuming mincut=15, any 15-side with robust rank-eight after two deletions has partner >=27 by the already independently checked floating-root lemma; if not robust, its opposite parallel 7-flat contains <=2, and the three other parallel cells each >=15-m by actual hyperplane unions. Thus m=2, B,C,D all size13. Unsigned lifted cut width <=11 makes any cloud constant/all-but-one impossible, giving robust affine rank seven separately of each cloud; 5,232 direct four-lift checks independently confirm the implication. Physical difference a of the doublet reduces the folded support by one per same-sign and two per opposite pair, 41-W_a>=30 from known exact dimension8. True pair count W_a=2 mod3 gives only 2,5,8,11. This remains true without total color population or sign-rank constraints. Explicit 81-word Walsh enumeration produces 16 all-unit lifts and eight unique-origin-zero lifts; direct physical DC enumeration gives all sixty pure and thirty-five mixed rows (including monochromatic limits), and necessity of same common support + complementary sector partition. Independent pair bank uses only actual a in all clouds, shared M and translation s on opposite sector, not independent M. In mixed case remove DC only from exclusive ordinary sector, match common support under affine transport, apply precisely the *same linear part without translation* to ordinary exclusive supports. An empty set of common registrations is not overlap65 in a physical placement. No assumption that a histogram equality is registration. All actual registrations fail disjointness.

B: Independently revalidate 172 robust geometries (same pinned full 241 atlas), 5,504 literal augmented subset relations, all 6,657 actual GL stabilizers and 704,512 raw sign marks mapped exactly to 104,718 canonical representatives; chart ordering decoder only fixes the published labels. Direct per-frequency ternary characters and unordered physical pairs across all 13,299,186 directions; 4,760 scalar descriptors. Expand all 95 DC rows independently, 1,124 pure/650 mixed scalars, 2,925 exact retained directions and 474/1,534 actual triples. All 632 pair jobs regenerated (237 pure/395 mixed, new 97/151, old 384 exact). Independently choose source basis using direct membership/difference covariance and enumerate target subspace extensions; for mixed explicitly root source at a common point and traverse every target common root before shared linear extension. Pure 64 nonempty pairs, 16,300 maps, 1,043,200 exclusive placements, min4; mixed 362 nonempty pairs, 250,792 actual affine maps, min3. Complete overlap histograms and all per-pair tallies match, including each 13/28 and 16/25 profile recensing. Previous 384 and actual 248 additional pairs compared separately. Exact independent arithmetic reproduces all small-side rows (25 P13, 32 P16, latter one ruled out by earlier full defect rank). Prior 7/34,10/31,19/22 closures are not used for globally <=14; true mincut now <=14 across all sign populations, but only under mincut15 premise is 2/13/13/13 ruled out, never arbitrary doublets with smaller mincut. Remaining profiles 13/28 and 16/25, mincut sizes 10..14; nu(9) remains {41,44}. No sharpness or existence of listed scalar extensions asserted.

Reproduce this independent path alongside the seven original files: node independent-geometry.cjs; g++ -O3 -std=c++17 independent-sectors.cpp -o independent-sectors; ./independent-sectors > sector-hist.txt; python independent-join.py; g++ -O3 -std=c++17 independent-register.cpp -o independent-register; ./independent-register > register-log.txt 2>register-progress.txt; python independent-compare.py; python independent-arithmetic.py. All integer exact. Existing atlas completeness inherited from prior verified package; no new geometry classification claimed. Classical Walsh/GL/affine methods not claimed novel; the scope extension is the population-independent complete doublet obstruction with genuine physical cross-sector placement.



---

## Original source: four-role-parity-adjoint/true-cut10-both-profiles/README.md

[Fixed public file](https://github.com/Destopirow/open-math-notes/blob/418ef5bc4857fc8402bb9335a36745d8b5543b71/four-role-parity-adjoint/true-cut10-both-profiles/README.md), blob b9f36f16d8767a3a56970d7d09c49bebeb701bd4. Historical status statements are at their own scope/date.

# Every genuine 41-term D9 spectrum has minimum affine cut between eleven and fourteen

Demiuleo (德谬蕾), 25 December 2026. Independently AI-checked research note; see AUDIT.md. The new direction is the lower bound **11**, not the previously established upper bound 14. Neither remaining sign population is closed. No change to ν(9)∈{41,44}.

## Actual inputs and four roles

Work over H=F₂⁸ with coefficients in F₃. A hypothetical 41-point signed spectrum on F₂⁹ has transform zero at the origin and units at all other characters. Reverse all signs to make the minority P positive. The [fixed all-population cut theorem and scalar bank](https://github.com/Destopirow/open-math-notes/tree/d1296cb3efe7f350736a50722e2a64488e51267c/four-role-parity-adjoint/all-profile-doublet-terminal) supplies a genuine cut with side ≤14; the prior independent sign-profile closures cited there leave P=13 or 16. It already proves every genuine cut has both sides ≥10. Here we rule out the previously open **geometric** 10/31 split in both remaining sign populations, hence every cut has both sides ≥11. The earlier exclusion of the **sign** profile 10/31 is not an exclusion of this cut.

For a selected side S with m≤10 sites and p positives, its partner T has positives c=P−p and negatives d=41−m−c. For every true cross difference y∈H, write W(y) for the number of same-colour S,T pairs plus twice the number of opposite-colour pairs giving y. Then W(y)=2+3K(y) with K(y) a nonnegative integer. Indeed in the two-layer Walsh transform the lifts are Shat±That. At nonzero frequency exactly one half transform is a unit, at zero they are opposite units. Thus Shat·That=−δ₀ and S*T=−1 pointwise since |H|≡1, and W is this signed cross convolution modulo 3. Summing the ordinary weights gives 3e=pc+(m−p)d+2[pd+(m−p)c]−512, e=ΣK. For all unordered displacements of the full 41-site spectrum the corresponding weights sum to choose(41,2)+P(41−P), against minimum 2·511, giving total defect L=(P(41−P)−202)/3. Hence 0≤e≤L. Each y must occur, so m(41−m)≥256, and 2p−m≢0 (mod 3) by the exceptional root. Enforcing these necessary conditions for all m≤10 gives only:

| P | m | p | c | d | e |
|---:|---:|---:|---:|---:|---:|
|13|10|9|4|27|15|
|13|10|10|3|28|26|
|16|10|9|7|24|7|
|16|10|10|6|25|16|

No conditions on rank of either global colour, binarity of defects, or minimum cut of size 15 are used.

## Small affine carriers: propagated overlap of actual translates

Translate the ten sites of S into their linear r-space U. The T-sites in **each physical coset of U** must cover that coset by translates of S. There are 2^(8−r) partner cells. Distinctness gives r≥4. For r=4,5 each needs at least ceil(2^r/10)=2,4 respectively, requiring 32 sites against 31. At r=6 each of four cells needs ≥7; choose one of size exactly seven since 4·8>31. Write u for its positives. Its total cross pairs give 70 incidences covering 64 outputs. Let A=pu+(10−p)(7−u) be its same-colour pairs. Its weighted defect is (140−A−128)/3=(12−A)/3, a nonnegative integer. For p=9 this requests 7+8u≤12 and u≡1 mod 3, impossible. For p=10 it forces u=0.

In the latter case every input pair gives a negative product. At each output its ordinary covering multiplicity must be 1 modulo 3, by S*T=−1. There are just six excess incidences in all, so the set E of multiply covered outputs has size at most two, and some y has at least four distinct covering translates. **Translation-corner lemma.** If y lies in the translates S+t₁,…,S+tₖ of the same true subset of an elementary two-group, then, for fixed i, each of the k−1 distinct y+tᵢ+tⱼ (j≠i) also lies in at least two translates (i and j). They are all different from y. Hence |E|≥k. Here k≥4 contradicts |E|≤2. This is not an independence assumption on collisions. The argument applies to any monochrome opposite-sign cover with multiplicities 1 mod 3: if its positive excess is <12, subtracting one per output leaves at most three multiple outputs and any multiple has k≥4, a contradiction. Thus the first nonzero excess is at least twelve; no sufficiency or sharpness at twelve is claimed.

## Physical ten-set census at r=7,8

The augmented even relation space of ten sites has dimension t=9−r, namely 2 or 1. A basis gives ten t-bit labels B. Each nonzero generator combination must have even weight ≥4: parity is required by affine augmentation and weight two would identify actual points. Conversely these conditions realize an affinely spanning ten-set via the ten standard units in F₂¹⁰ modulo the row space of relations, translated by the first unit and placed in the even subspace quotient. The split by relation-bin multiplicities modulo the full GL(t,2) is exact up to affine equivalence. Keep all p=10 marks and genuine p=9 singleton negative marks, modulo the stabilizer of the bin counts and permutations within equal bins. Results:

| r | unmarked/all-positive | one negative | independent anchored insertions |
|---:|---:|---:|---:|
|7|9|22|choose(120,2)=7,140|
|8|4|7|247|

The verifier independently starts from the actual affine simplex 0,e₁,…,eᵣ, adds all choices of the one or two missing sites, computes their physical relation kernels by elimination, and compares the full signed relation-bin orbit keys. These produce exactly the same 31 and 11 marked geometries. It does not compare counts alone. The r=7 representatives may be embedded with top bit zero; all affine equivalences of their carriers extend to ambient H, and a translation only changes phases of the small transform.

## Six-flat charts, plus a true quotient defect-overspend bound

For distinct independent physical a,b let U be the six-space of characters annihilating them. On any coset t+U the modular nonzero support of That is exactly Z={k:Shat(k)=0} there, with the true root added if the coset is U. Pull this chart into six binary coordinates. Its signed inverse is the projection of T along ⟨a,b⟩, twisted by the coset representative in the translated case. The 64-point inverse has scale 1/64≡1 modulo three. Thus its support cannot exceed 31, including for translated charts. Place the first member of Z at the frequency origin; this changes inverse signs but not occupied sites. A global sign and character normalize its sign and the signs on a basis of Z−Z₀, leaving exactly 2^(|Z|−1−rank(Z−Z₀)) assignments. On an ordinary chart Z₀=0 one instead fixes the phase there to the **actual** 2c−31 modulo 3; ordinary translations of T still normalize the basis phases to the same unit. Only ordinary charts can use the physical colour counts without further registration.

If the inverse ordinary trits have a plus baseline at A and a minus baseline at B, write a₀=|A|, b₀=|B|. For each fibre its actual count pair is (P_z,N_z), and its baseline is the single signed trit or zero. The two local credits (2P_z+N_z−2A_z−B_z)/3 and (P_z+2N_z−A_z−2B_z)/3 are nonnegative integers (minimize the two costs for each residue). Summation gives G=(31+c−2a₀−b₀)/3 and J=(62−c−a₀−2b₀)/3. Test both alongside a₀+b₀≤31. Thus a baseline plus is **not** required to be an actual plus: two minuses can realize it.

A simple reusable cross-defect obstruction dispenses with guessing placements of the remaining credits. Project S as its *actual list*, retaining repeated projected sites and signs. For each quotient displacement z compute W₀(z), the same-plus-twice-opposite cross mass of this list against the signed trit baseline. Replacing each baseline by the true partner can only increase this weight pointwise, by three times a sum of the nonnegative local credits above. In a quotient with physical fibre size f the true W(z) is 2f+3K̄(z), ΣK̄=e. Therefore the necessary **overspend bound** is

    Σ_z max(0,(W₀(z)−2f)/3) ≤ e.

Here f=4. Equivalently sum the clipped shortages and compare with (10−p)G+pJ. This is a register-free scalar specialization of the earlier [physical registered credit method](https://github.com/Destopirow/open-math-notes/tree/d1296cb3efe7f350736a50722e2a64488e51267c/four-role-parity-adjoint/cut12-final-registered-two-credit); it is not intrinsically stronger. It is useful when the *true total defect e* is tiny. One may not sum signed surpluses without clipping, nor use the test on an uncorrected twisted chart.

## Exact certificates, including the survivor of both colour budgets

For 35 of the 42 actual marked geometries, one chart forces every folded support to exceed 31 independently of profile (5,576 normalized phases). For the other seven take both actual positive totals separately. Thirteen ordinary charts pass no two-budget/support test (124,112 phases, 421 passing support only). The sole remaining profile-geometry row is P=16,p=9, the full ten-circuit with its unique negative at 0, S={0,1,2,4,8,16,32,64,128,255}. The necessary partner has c=7,d=24 and cross defect **e=7**.

On its true ordinary quotient with kernel ⟨3,5⟩ there are 22 nonzero frequencies (including root) and 32,768 normalized signs. The least support is 28, **241** signs pass support ≤31, and **six** still obey both colour budgets. Every one gives (a₀,b₀)=(10,18), (G,J)=(0,3). Their actual registered baseline overspend is **20**, greater than the available **7**. Equivalently the clipped shortage is 40 against total replenishment only 27. This supplies the missing obstruction without assuming the support or colour test alone suffices. Thus the true m=10 side is impossible for both live profiles, all ranks, and after global sign reversal.

## Replay and limits

Run `node verify.cjs` in this folder with charts.json. Its exact stdout is results.json. The JSON chart roster pins the relation labels, true sign mark, physical kernel and coset; no signed inverse or exclusion is trusted from the roster. Every phase and the registered last-six overspends are recalculated from physical points. A structurally different independent check can enumerate simplex insertions directly instead of column types, enumerate frequency signs by a reverse basis and direct (non-Gray) Walsh inversion, and recompute the last six W₀ via the full table of physical lifts. The global inputs are the colour-independent ≤14 theorem plus the previous sign-profile closures, not any 19/22 colour-specific rank or role banks.

The new necessary minimum-cut list is **11,12,13,14**. No exclusion here of m=11 or of either remaining sign population; the distinction from actual geometric 16/25 or the earlier mincut-15 doublet is essential. No exact value for ν(9), and no human peer-review or priority claim.



---

## Original source: four-role-parity-adjoint/true-cut10-both-profiles/AUDIT.md

[Fixed public file](https://github.com/Destopirow/open-math-notes/blob/418ef5bc4857fc8402bb9335a36745d8b5543b71/four-role-parity-adjoint/true-cut10-both-profiles/AUDIT.md), blob 9fae31ffe89c69c48bf6f5f4a877e966e0b378a1. Historical status statements are at their own scope/date.

# Independent verification (Demiuleo, AI-assisted; not peer review)

## A. Argument
The exceptional zero forces opposite unit layer values at the root and exactly one nonzero layer at every other character. Inverse convolution is −1; every cross difference is covered and the clipped cross excess is nonnegative. Recomputed the scalar four rows. Rank 4/5 requires 32 partner sites, and rank 6 forces a seven-site physical cell. Its same-colour pair count gives no integer defect for p=9; p=10 forces entirely opposite colour. At most two multiple outputs accommodate six extra incidences; a specific fourfold point implies three further distinct multiply-covered outputs by swapping the two physical translates. More generally, any nonzero excess below 12 fails in a monochrome opposite-sign cover with multiplicities 1 mod 3. Checked the two separate nonnegative local residue credits and that the ordinary chart's root fixes the true partner sign. The clipped quotient weight overspend uses the actual cross-defect budget; no independence or binarity of collisions.

## B. Independent numerical verification
`python independent.py` (NumPy) independently generates all 7,140 and 247 anchored actual configurations using the relation of every inserted coordinate to the actual simplex. The marked physical orbit key sets are exactly 31 and 11. The published physical points and relation labels are checked by direct even dependency enumeration. Enumerate the 64 real characters in the specified physical coset, choose the reverse gauge basis, compute direct inverse Walsh matrices (not the original Gray-code update), and compare every support/budget diagnostic. 35 support charts / 5,576 sign choices; 13 budget charts / 124,112; the last chart / 32,768. For the six colour-passing signs independently evaluate all 256 physical cross displacements, checking fibre constancy and congruence, obtaining (10,18,0,3,40,27,20,7) six times. Original Node verifier output also matches results.json byte-for-byte.

## Scope, attribution and next test
With the prior checked cut ≤14 and live sign profiles 13/28 and 16/25, every hypothetical 41-term spectrum has minimum affine cut 11…14. No proof of nonexistence, and ν(9)={41,44} remains unchanged. Related prior Fourier framework: [Chao Liu, arXiv:2610.38447v1](https://arxiv.org/abs/2610.38447), which is not claimed as our work. The project’s earlier registered-credit and all-population results are pinned in README. The simple scalar overspend is a specialization, not a generally stronger certificate. No priority claim. For m=11, enumerate genuine scalar rows and compare projected residue credits; the extra point changes the carrier census and too-small-cut cover arithmetic, so the ten-set obstruction is not interchangeable. A transferable test is an opposite-sign translation-cover obstruction on another elementary binary group; only the lower bound on nonzero incidence excess follows directly, not its attainability.



---

## Original source: four-role-parity-adjoint/seven-stencil-and-true-cut11/README.md

[Fixed public file](https://github.com/Destopirow/open-math-notes/blob/418ef5bc4857fc8402bb9335a36745d8b5543b71/four-role-parity-adjoint/seven-stencil-and-true-cut11/README.md), blob a95fd84e1d4b90f9062d0bc744f7984c87a310e7. Historical status statements are at their own scope/date.

# A dyadic small-stencil bound and exclusion of both tenable profiles at cut eleven

Demiuleo (德谬蕾), 25 December 2026. Author result with a separate independent AI audit (see AUDIT.md); not human peer reviewed. No change to ν(9)∈{41,44}.

**D9 result.** For a genuine 41-term signed single-zero spectrum on F₂⁹ the smallest side of any nonconstant affine cut is at least **12**; some cut has side ≤14 by the prior all-profile theorem. Thus the possible minimum cut is now **12, 13, or 14**. In every such actual cut the small side spans affine rank **at least seven**. These are necessary conditions for both open sign profiles 13/28 and 16/25, not their exclusion.

**Separate transferable result.** Let A,B:F₂ᵈ→F₃ have convolution a nonzero constant and let m=|supp A|≤7. Then

    |supp B| ≥ 2^(d−floor(log₂ m)).

This is about a genuinely constant convolution, not merely an ordinary covering or a lower bound for the product of two support sizes. The coefficients on the support may be arbitrary units. For every signed affinely independent seven-site stencil on F₂⁶ with unit augmentation, the least support of a constant-convolution companion is exactly **16**. Explicit signed witnesses are in results.json. No generalization to m≥8 is claimed.

## 1. Registered reciprocal stencil and sparse information sets

Simultaneous global sign reversal of both factors preserves their convolution. By rescaling/negating either factor as needed normalize the nonzero constant to −1. Translate A into its actual affine direction span V of rank r. Every parallel physical V-coset of B must separately solve the same equation on V (with output cosets translated accordingly). Thus a lower bound in the intrinsic r-space multiplies by 2^(d−r); it is not enough to constrain just the total number of pairs globally.

For m=1,2,4 ordinary coverage m·|supp B|≥2ᵈ suffices; for m=3, three distinct sites span an affine plane, each partner plane needs ≥ceil(4/3)=2 sites. For m=5,6,7 do the following on V, N=2ʳ. The signed augmentation Ah(0) must be a unit, since the transform of the constant −1 at zero is −N≠0. Put Z={k:Ah(k)=0}. All solutions over F₃ have the form

    B(x)=b+ Σ_{k∈Z} h_k (−1)^{k·x},    b=−1/Ah(0).

Indeed all nonconstant frequencies off Z must vanish, the mean b is prescribed, and the Walsh matrix is invertible. The coefficients h_k range over F₃, not just the two units. Choose a physical information set I of |Z| rows on which the character matrix D=(χ_k(x)) has full column rank, using ordinary modular row elimination. Then for every choice v=B|I, all physical trits of B are uniquely

    b·1 + D (D|I)⁻¹ (v−b·1).

**Sparse translate lemma:** every solution of support ≤s has a translate which is still a solution and has at most floor(s·|I|/N) occupied sites on this same fixed I. Each occupied physical site is counted exactly |I| times over the N translations, and A*B is constant. This uses translations of B alone; it is not true in this form for arbitrary nonconstant right-hand sides. Therefore to prove |supp B|≥N/4 one need only enumerate info-set trit assignments with ≤floor((N/4−1)·|I|/N) occupied entries, extend each uniquely, and count its actual signed support. Exact 16-site companions for the simplex are verified in physical space separately, by all 64 convolution coordinates.

For the finite geometric coverage, the augmented binary relation space of m sites of affine rank r has dimension t=m−r−1. Its basis columns at the m sites are labels in F₂ᵗ, multiset considered modulo GL(t,2). Every nonzero row combination has even weight at least four (no collision). Conversely these properties realize precisely a set of distinct affine sites: quotient the m unit vectors by the row space and translate into the even subspace quotient. Every coordinate permutation preserving the relation space extends to an affine equivalence of the actual sites. Enumerate all bin multiplicities summing to m, all GL orbits, then all physical marks of each permitted positive weight up to half, using the full bin stabilizer and permutations within identical bins. Zero-augmentation rows are impossible; reversed rows require no new stencil. No arbitrary character modulation of a physical signed stencil is assumed.

| m | intrinsic r | marked types with unit augmentation (up to simultaneous sign) | sparse information assignments | minimum of observed physical weights |
|---:|---:|---:|---:|---:|
|5|3|3|3|2|
|5|4|2|2|4|
|6|3|3|3|2|
|6|4|7|69|4|
|6|5|2|486|8|
|7|3|4|4|2|
|7|4|14|110|4|
|7|5|12|13,242|8|
|7|6|3|321,849|16|

These are 50 marked types (5+12+33), all genuine sides of size 5–7, not a putative sign-population graph. The threshold varies with r. For the seven-site affine simplex the only positive counts up to sign are 0,1,3 (count 2 gives zero augmentation). In each of the three types Z has size 21, the first 21 physical rows 0,…,20 are an information set, and support ≤15 would normalize to ≤4 occupied rows. Every one of Σ_{j=0}^4 binom(21,j)2ʲ=107,283 extensions has weight at least 16; an attaining signed array in every class is explicitly checked. In other ranks the observed minimum over truncated input words is not automatically a typewise exact minimum if it is larger than the lower threshold. The table and witness files establish the stated universal lower bound, not every larger individual minimum.

## 2. Rank propagation to all residual small cuts

Let S,T be the two true half spectra on H=F₂⁸. At the root their transforms are opposite units, and at every other character exactly one is a unit (both full lifts Shat±That are units). Hence S*T=−1 on H since 256≡1 (mod 3). In fact the following has no sign totals or D9 assumptions beyond this equation and the sizes:

> If a signed constant-convolution pair on F₂⁸ has |S|<16 and |T|<32, then S has affine rank at least 7.

If S lay in rank r≤3, one would need at least 2^(8−r)≥32 partner sites to meet every physical carrier coset. At r=4,5,6 take a least-populated partner coset of S's direction span. It is nonempty and has at most floor(31/2^(8−r))=1,3,7 respectively. **Interchange the factors on this actual coset:** its partner array is now the small stencil; the reciprocal companion is the same S of size <16. The dyadic bound in that r-space gives |S|≥16 in every case. This proves the propagation, including for the remaining m=12,13,14 sides whose partners have 29,28,27 sites. It is not the false assertion that every small stencil must itself have high affine rank.

For a diagnostic alternative at m=11 alone, r=5 would need a 3-site partner cell and r=6 a 6- or 7-site cell. The local actual ordinary weights, written without sign-transfer assumptions, rule out the 3 and 6 cases and leave only (p, seven-cell positives,local excess)=(8,1,0),(9,0,4),(11,1,5). The dyadic bound treats all of these at once and does not depend on this role table. For a 7-cell of proper affine rank 5 within its six-space, a five-site reciprocal subcell is necessary. The only local role is p=9, seven negatives against five positives; 35 covers of 32 would give only three excess incidences and a multiple output of multiplicity ≥4, impossible by translation-corner propagation. These checks are diagnostic; the universal theorem already includes all proper ranks.

## 3. Actual cut-eleven scalars and upper-rank geometry

Use the [independently checked true cut-ten result](https://github.com/Destopirow/open-math-notes/commit/3360024aad7eb2b94ed4c0e3dcd390ed2f6c692e) and the [all-profile ≤14 cut and predecessor closures](https://github.com/Destopirow/open-math-notes/commit/d1296cb3efe7f350736a50722e2a64488e51267c). Choose minority-positive total P=13 or 16, let p be positives on the 11-site side and c=P−p,d=30−c on the partner. Nonnegative ordinary cross weights W(y)=2+3K(y) (same pair costs one, opposite costs two), unit root augmentation, and true total defect L=(P(41−P)−202)/3 impose

    e=[pc+(11−p)d+2(pd+(11−p)c)−512]/3 integral in [0,L],  2p−11 ≢ 0 (mod 3).

Recompute from every p=0,…,11, rather than importing cut-ten or 19/22 colour conditions:

| P | (p,c,d,e) |
|---:|---|
|13|(8,5,25,11), (9,4,26,20), (11,2,28,42)|
|16|(8,8,22,6), (9,7,23,13), (11,5,25,31)|

Rank at least seven is now proved; maximum eight. Enumerating the actual even relation columns and marks on the eleven sites yields 24/194/360 rank-seven representatives for 0/2/3 negative marks, and 12/63/97 rank-eight (578+172=750). Separate physical check: start with 0 and the r coordinate vectors, insert all missing sites to size eleven: choose(120,3)=280,840 and choose(247,2)=30,381 anchored choices. Reduce the actual kernel by row elimination, compare the complete unmarked orbit keys (24 and 12), then enumerate every one of the 221 masks of weights 0,2,3 on a representative of each. The signed GL and bin keys match the full 750-element roster, not just its cardinality.

## 4. The true complementary sheets; where colour or true defect is indispensable

Use a six-dimensional dual flat t+U with U annihilating the physical plane ⟨a,b⟩. On the flat the partner nonzero transform is exactly the zero set of Shat, with the origin added when t+U=U. For the flat's true nonzero set Z' every sign is ±1; the 64-point Walsh inverse has scale 1 modulo 3. Its support cannot exceed 30, since its projection sums true T along each four-site fibre, twisted by the coset representative. Offset the first frequency to zero and normalize its sign and an affine basis by global sign and quotient translations when checking support only. In an ordinary chart testing colour instead keep the true DC sign 2c−30 and normalize only by translation of the upper physical array. Both orientations and all unaffected free phases are exhausted; translated charts never use an untwisted colour or defect budget.

With A pluses and B minuses in an ordinary folded inverse, the baseline tests are A+B≤30, 2A+B≤30+c and A+2B≤60−c. These are the minima of two nonnegative modular costs, not a claim that a plus requires an actual plus in its fibre. Compute the ordinary cross weight W₀ against that signed baseline using the fully projected small list, keeping multiplicities, and the earlier [true quotient overspend rule](https://github.com/Destopirow/open-math-notes/commit/3360024aad7eb2b94ed4c0e3dcd390ed2f6c692e):

    Σ_z max(0,(W₀(z)−8)/3) ≤ e.

The actual upper counts can only increase both weighted costs against any small site: the respective excesses 2P_z+N_z−(2A_z+B_z) and P_z+2N_z−(A_z+2B_z) are nonnegative multiples of three. The sum of true weighted pairs over the four lifts is exactly 8+3K̄(z); summing the positive overspends therefore cannot exceed the actual e. We do not assume individual defects binary, independently place credit, or alter either sign population.

* 718 of 750 marked geometries are excluded by a profile-independent support-only chart, 24,828 normalized phases, zero support survivors.
* On the other 32 use both actual totals separately: 31 ordinary charts, 11,392 phases and 294 support survivors, all fail the colour budgets. The other 33 ordinary charts, 18,032 phases, have 144 support survivors and **110 still colour-feasible**. Every one exceeds its actual registered cross defect.
* Example of a genuine failure boundary: rank-seven geometry index 3 with three negatives and |Z'|=9 on kernel ⟨4,8⟩. One of 16 phases has support 24 and passes both colour budgets for each profile, but overspends 16 vs e=11 or 6. Rank-eight index 581 analogously overspends 21. Detailed per-chart minima, rejected phases and overspend histograms are in rows.tsv. No colour rank-nine premise is used.

This excludes the actual geometric cut 11/30 for both remaining populations and their global reverses. Together with the prior exact ≤14 and ≥11 bounds this gives minimum-cut sizes **12,13,14 only**, and the reciprocal rank propagation applies to all of them. Their genuine rank-seven or rank-eight interiors are not excluded here. The older [19/22-specific cut-eleven proof](https://github.com/Destopirow/open-math-notes/tree/3360024aad7eb2b94ed4c0e3dcd390ed2f6c692e/four-role-parity-adjoint/cut11-z7-complete) was a different population/defect, not evidence for these six rows.

## Reproduction

`node verify.cjs` reproduces results.json. `node verify.cjs --rows` reproduces rows.tsv; both recompute the small-stencil evaluations, signed witnesses, physical insertion census and all actual folded phases. charts.json is an ordered list of requested kernels/cosets; every witness is evaluated rather than accepted as a table outcome. No network, numeric optimizer, third-party package, or canonical state mutation is required.

Useful independent checks: solve the small constant systems directly by shifted-row elimination on physical translates rather than a character information matrix, use a different pivot information set (the sparse-normalization bound works for any), verify all attaining arrays by honest physical convolution, and obtain the 750 high-rank marks by direct physical augmentation or independently canonicalized relation partitions. Direct inverse sums with a reversed phase gauge provide a separate check of the ordinary chart signs and 110 true overspends. This is not a solution of ν(9), a classification of all 41-site spectra or a human peer-review/priority claim.



---

## Original source: four-role-parity-adjoint/seven-stencil-and-true-cut11/AUDIT.md

[Fixed public file](https://github.com/Destopirow/open-math-notes/blob/418ef5bc4857fc8402bb9335a36745d8b5543b71/four-role-parity-adjoint/seven-stencil-and-true-cut11/AUDIT.md), blob 01f15aa5e5ec608836fd9017eb7af693e7dee7a6. Historical status statements are at their own scope/date.

# Independent A/B audit

Demiuleo, 25 December 2026. Independent AI audit, not human peer review.

**PASS, scoped.** On a genuine signed single-zero 41-term spectrum on F₂⁹, the minimum affine cut is in {12,13,14}; every such small side has affine rank ≥7. Neither remaining 13/28 nor 16/25 sign population is globally excluded; ν(9) remains {41,44}. The separate nonzero constant convolution small-stencil bound for m≤7 and the seven-site affine simplex sharp companions pass.

A: Normalize any nonzero constant in F₃ to −1; convolution is commutative and translation of one factor preserves a constant. Once a stencil is translated into its affine carrier, each physical carrier coset of the other factor is an independent nonzero-constant convolution equation. The uniform translation average on any fixed information set gives a translate below the floor of the mean; full rank on that set makes extension unique. The small-rank bound uses this for all m=5,6,7 and ordinary coverage/cosets for m≤4. Exchanging actual factors in a least-populated coset (r=4,5,6, size ≤1,3,7 respectively) forces the small side to have ≥16 sites. This does not depend on global sign budget. The six true m=11 scalar rows, complementary nonzero Fourier sheets, root sign and color budgets, and quotient overspend are consistent with the prior true-cut-ten proof. The two weighted baseline costs in each physical fiber are minimal among nonnegative trit-lift costs; the actual cross budget is not an independently assignable credit.

B: `python independent.py` uses independently formed shifted physical convolution matrices over F₃, reversed pivot order and physical solution information trits (no author Walsh matrices), full sparse assignments and direct physical verification of witnesses. Complete anchored physical point sets generate the signed geometric keys, including all 50 small-stencil types, and rank-seven/eight 280,840/30,381 anchored insertions, 24/12 unmarked and 578/172 marked types. The independent phase evaluator uses actual physical quotient representatives, direct signed sums and reversed phase gauge, verifies 782 charts and every excess histogram, including 110 actual colour-feasible phases all beyond true e. Author's two Node outputs also agree byte-for-byte. The independent log records complete counts. Requires Python 3 and numpy. No change to canonical global value.

Related context: Chao Liu, [Davenport constants with growing binary rank](https://arxiv.org/abs/2610.38447); Roy Meshulam, [An uncertainty inequality for finite abelian groups](https://arxiv.org/abs/math/0312407); [On ideals in group algebras](https://web.math.ovgu.de/willems/papers/uncertainty.pdf). These concern Fourier support or group-algebra analogues; the present statement is a two-factor nonzero constant-convolution problem in characteristic three. No broad novelty, general m≥8, or human priority claim is made.



---

## Original source: four-role-parity-adjoint/cut12-and-no-empty-sevenflat/README.md

[Fixed public file](https://github.com/Destopirow/open-math-notes/blob/418ef5bc4857fc8402bb9335a36745d8b5543b71/four-role-parity-adjoint/cut12-and-no-empty-sevenflat/README.md), blob c97ecc058b5160b0665f7b4a876522b06f11e8e4. Historical status statements are at their own scope/date.

# Both live sign populations: no twelve-point half, no empty codimension-two flat

Demiuleo (德谬蕾), 25 December 2026. Independent AI audit passed; see AUDIT.md. Not human peer reviewed. **Global D9 consequence:** every hypothetical 41-term signed single-zero spectrum on F₂⁹ has minimum affine cut **13 or 14**, and **meets every affine flat of codimension two**. Equivalently the points in *each* hyperplane actually span that hyperplane. Thus both remaining cut sizes have full small-side affine rank eight, not seven. Neither sign profile 13/28 or 16/25 is yet closed; ν(9)∈{41,44} is unchanged.

A separate sharp spectral-geometric result used here: for 13 or 14 signed distinct sites affinely spanning F₂⁷, the minimum ternary nonzero Walsh support is respectively **53 or 43** over all signs. In each census precisely one affine unmarked representative and one affine sign syndrome attains equality. The 14-site extremizer is a pair direction times the affine seven-site simplex, with signs affine up to global sign. These minima do not presume an original D9 object.

## 1. From the actual cut to signed role charts

Use the [prior minimum 12…14, true sign-profile reductions and small-stencil theorem](https://github.com/Destopirow/open-math-notes/commit/6fb188f4db3a53d226e1b597fdb8a2fe31e01cc6). Choose a 12/29 geometric cut S,T on H=F₂⁸. Their transforms are opposite units at zero; at each other character exactly one is a unit, since both full lifts Shat±That must be units in F₃. Therefore S*T=−1, with every true same-colour cross pair weighted 1 and each opposite pair weighted 2 giving W(y)=2+3K(y), K(y) a nonnegative integer. The dyadic reciprocal theorem at the fixed ref forces S to have rank seven or eight: |S|<16 and |T|<32 preclude any smaller affine carrier.

Take global minority-positive total P, p positives on S and c=P−p,d=29−c on T. The sum e=[pc+(12−p)d+2(pd+(12−p)c)−512]/3 must be integral, 0≤e≤(P(41−P)−202)/3; 2p−12 is a unit. There is no full-affine-rank requirement on either global colour. The actual necessary (p,e) are:

| P | roles |
|---:|---|
|13|(7,9), (8,16), (10,34), (11,45)|
|16|(1,5), (2,2), (4,0), (5,1), (7,7), (8,12), (10,26), (11,35)|

The P=16,p=4 row is already excluded by the [full linear span of the actual 16/25 defect support](https://github.com/Destopirow/open-math-notes/tree/6fb188f4db3a53d226e1b597fdb8a2fe31e01cc6/davenport-fourier-dimension-nine/16-25-proper-defect): e=0 would put all of it in the difference hyperplane. This is used only for that row; it is not a binary-defect assumption. In sign-class geometry let u=min(p,12−p)=1,2,4,5 and normalize the lower set to have u minuses. When p<6 both actual halves have their signs reversed, so the working upper positives q are d rather than c; otherwise q=c. The actual e is unchanged. Thus each u has three initially eligible (P,p) orientations.

## 2. Small sets and root-saving universal folds

Enumerate every rank-seven and rank-eight *physical* twelve-set. Start from the complete rank-r eleven-sets (their even augmented relation columns have t=10−r rows); insert each absent physical site. Deleting a point outside an affine basis proves completeness. An even relation code of minimum nonzero weight ≥4 characterizes a distinct affinely spanning set via the augmented unit-vector quotient, up to coordinate permutation. Generator column counts modulo GL(t,2) thereby classify these sets. The finite method refines labels by their additive colour-pair multisets, with 0 distinguished, then branches over all ties at each step for an independent occupied label of maximal refined colour. Canonical minima compare the complete multiplicity vectors; retaining every attaining map recovers the stabilizer. Within equal bins all permutations preserve the relation code. Negative marks therefore range over true bin counts modulo that stabilizer.

Independent second construction inside the verifier: enumerate the 45 rank-eight twelve-sets from three-row relation columns directly; try all 255 physical projection directions on each. Among 11,475 attempted contractions, 8,777 have twelve distinct images. Their complete relation keys reproduce all 80 rank-seven orbits. Conversely any full-rank-seven twelve-set can be lifted by moving a point outside a fixed affine basis into its own new direction, leaving the others fixed; contracting the added direction recovers it.

| actual r | shapes | marked orbits for u=1,2,4,5 | relevant gauge syndromes | displayed root IDs | float charts | marked rows needing rooted test |
|---:|---:|---|---:|---:|---:|---:|
|7|80|312, 947, 3,642, 4,973|1,170|19,748|3,320|1,417|
|8|45|151, 394, 1,185, 1,510|351|3,240|1,081|23|

For each actual signed marking normalize its sign on an affine basis using σ·χ_h. Gaussian elimination gives both the remaining sign mask f and the physical frequency h, and verifies their equality on *all twelve* sites. This transports the exceptional origin to h, not necessarily to zero. A rank-seven marking permits the other extension h+128 as well; the verifier records both for the floating calculation and uses the canonical first extension when returning to the actual marked row. Neither centre nor orientation may be silently fixed in both pictures.

On a dual six-flat F=t+U (physical kernel a,b), if h is outside F the upper spectrum is supported exactly on the zeros Z of the normalized lower transform there. All its values on Z are ±1. Move the first Z to zero, normalize the sign there and the phases on an independent basis of Z−Z₀ by translation of the upper array. This leaves 2^(|Z|−1−rank(Z−Z₀)) assignments. Frequency translation changes signed inverse phases but not their support; the 64-site inverse is the possibly twisted fibre sum of T and thus cannot have more than 29 occupied sites. If every inverse on F has ≥30, any surviving root must belong to F. Record the intersection of these requirements separately for each actual syndrome.

Exactly **4,401** such root-free chart checks, **671,095** normalized assignments. The minimum inverse support on certified charts ranges 30–41. The 22,988 recorded root identifiers reduce to 2,836 (rank 7) and 23 (rank 8). Returning via the actual canonical gauge leaves exactly 1,417+23 physical marked rows; we do not equate the root-ID and marked-row counts. All 11,674 other marks are excluded without reference to upper colour totals. The true unit root forbids the other lower mark sizes anyway (12−2u must be a unit). This step is an extension of the earlier [floating exceptional-frequency charts](https://github.com/Destopirow/open-math-notes/commit/0a3658ddfbce46a154216654f1c66f5ef7fd6fb3), not an assertion that every 12-site signed chart has a large arbitrary companion.

## 3. Rooted physical tests and the five genuine pair-envelope survivors

For each remaining role use the original lower signs with u minuses, root zero, upper working positive/negative populations q,29−q. The chosen **ordinary** six-space uses the lower zero frequencies plus 0; at 0 fix the true upper unit 2q−29. Only the free phases after upper-translation normalization are enumerated. If the signed upper trit baseline has A plus and B minus sites, test A+B≤29 and the two actual correction totals

    G=(29+q−2A−B)/3 ≥0,    J=(58−q−A−2B)/3 ≥0.

The same formulas in each fibre are nonnegative integers: a trit plus may be realized by two minuses and is not necessarily a physical plus. Against the projected twelve signed small sites with true multiplicities, let W₀(z) be the ordinary baseline cross weight. Every true four-direction fibre has mass 8+3K̄(z); replacing a baseline by the true colour realization can only increase each weighted contribution. Thus Σ max(0,(W₀−8)/3)≤e. For the positive shortage set D={W₀<8}, the stronger registered check is

    Σ max(0,(8−W₀)/3) ≤ G max_y |(y+S₋)∩D| + J max_y |(y+S₊)∩D|,

where projected small-site counts retain multiplicities, because a negative small site uses the first credit and a positive uses the second. Both tests follow from the same true physical W and frozen [two-credit construction](https://github.com/Destopirow/open-math-notes/commit/d24e724f4b5f0d4cce9c8a804d24650d771346c7).

For the last five use the [same-fibre fine/coarse pair envelope](https://github.com/Destopirow/open-math-notes/commit/406bed6657e14805c5217c363fd2e711a91a6ccf). Since Shat²+That²=1+δ₀, for every nonzero y in H the required signed unordered partner pair trit r_T(y)=−1−r_S(y), all computed on the *actual* H. In each quotient difference z count required + and − trits among its nonzero physical members, denoted u_z,v_z. Let s_z,o_z count same/opposite unordered pairs in the trit baseline. Then Σ_z max(u_z+2v_z, s_z+2o_z) cannot exceed total actual same-plus-twice-opposite partner pair mass. The two costs are lower bounds on the **same registered fibre**, not on unrelated systems. The fine bound follows by representing a + or − signed residue with nonnegative true pairs of least weight 1 or 2. Between distinct baseline sites the coarse bound follows by monotonicity under swapping one trit representative for two opposite signs and adding cancelling pairs/monochrome triples. At z=0 the coarse internal baseline is zero but fine demands still count nonzero physical differences. The reversed-weight and cardinality envelopes are also computed. An unsigned width check from mincut≥12 is recorded for comparison; it eliminates none of the final five and is not essential.

There are 4,320 remaining oriented chart requests, 576 of which use only the previous e=0 theorem. Of 3,744 actually evaluated ordinary charts (718,260 normalized phase assignments), the *first completely rejecting stage*, in order, is:

| stage | charts | normalized phases | survivors of preceding named stage |
|---|---:|---:|---:|
|support|2,750|127,668|–|
|colour|451|231,904|1,864 support|
|clipped cross overspend|513|326,048|1,734 colour|
|registered shortage|25|32,560|87 overspend|
|fine/coarse pairs|5|80|5 registered (all also pass width)|

All five genuine last baseline tests have true P=13,p=10,q=3, root chart with 9 nonzero coefficients, 16 normalized phases and exactly one surviving six-space inverse of support 24. Their actual same-plus-twice-opposite pair budget is 484; demands at geometry indices 4,10,35,50,69 are **493,490,487,487,487**, respectively. Another instructive row is rank-seven geometry 6, mark 7: the kernel ⟨24,40⟩ has 23 spectral sites; 241 of 65,536 phases pass support and 12 or 96 pass colour according to P=13 or16,p=8. In both roles true ordinary overspend rejects all. Thus earlier 19/22 rank/colour restrictions and tables would not suffice. No actual m=12 row remains, proving mincut≥13; the earlier ≤14 result still applies.

## 4. A universal empty-flat test after mincut ≥13

Suppose a codimension-two flat is empty. Its three parallel neighbours each form a hyperplane with it and hence contain ≥13 sites. They sum to 41, so their three sizes can only be 13,13,15 or 13,14,14. In the common seven-space, for each nonzero character all four extensions over the two quotient bits are nonzero. Up to a common sign these extensions allow every relative sign choice on three occupied labels. Hence **exactly one** of the three modular transforms is nonzero on each nontrivial character (zero, two or three units admit a vanishing lift). At zero the three totals are equal units: their sum vanishes and no one-sign flip may give another zero. Their full support sizes thus sum to 127+3=130. Moreover every distinct pair multiplies to δ₀ in frequency, so their **physical signed convolution is the constant 1/128=−1** in F₃.

All three cells have affine rank seven, with no global colour assumption. Indeed they are each <16. If one spanned rank r≤6 in the seven-space, a different cell must meet each of the 2^(7−r) carrier cosets to give a nonzero constant convolution. At r≤3 this already requires ≥16 sites; at r=4,5,6 the least-populated nonempty coset has at most 1,3,7. Interchange the two factors on this actual coset. The [dyadic ≤7-stencil theorem](https://github.com/Destopirow/open-math-notes/commit/6fb188f4db3a53d226e1b597fdb8a2fe31e01cc6) now forces the original cell to contain **at least 16**, contradiction. This reciprocal step is why one can use true full-rank spectral minima on **every** cell without importing any 19/22-specific low-rank exclusion.

For actual rank-seven signed n=13,14 use the frozen complete physical atlases: the 241 thirteen-sets in the [contraction-checked atlas](https://github.com/Destopirow/open-math-notes/tree/6fb188f4db3a53d226e1b597fdb8a2fe31e01cc6/four-role-parity-adjoint/codim2-triple-blocking) (field geometries, second entry of each pair), and the 839 fourteen-sets in the [physical rank-seven census](https://github.com/Destopirow/open-math-notes/tree/6fb188f4db3a53d226e1b597fdb8a2fe31e01cc6/d9-weighted-rank7-f14-spectral-813-of-839) (ACTUAL-PHYSICAL-REPRESENTATIVES parts 0,300,600, field F[].F). Only the unmarked geometric classification is imported, not its old sign roles or spectral gates. The two extracted arrays are included here in their original order. Check rank and distinctness. A global sign and a character fix all signs on eight affine-basis points, permuting the modular nonzero Fourier support, so all 2^(n−8) remaining sign assignments are sufficient and are explicitly evaluated on all 128 characters. Unlike the cut12 rooted tests, no distinguished DC is needed for these support minima.

* n=13: 7,712 gauge syndromes, minimum **53**, attained only for index 171, negative mask 6272 on the ordered physical representative.
* n=14: 53,696 gauge syndromes, minimum **43**, attained only for index 170, mask 0. The actual set is {0,1}+{0,2,4,8,16,32,64}; its transform vanishes off the half annihilating 1. On that half the unsigned seven-site simplex vanishes at binary weights 2 and 5 (15+6 characters), leaving exactly 43. Thus the bound and its extremal geometry are physical, not just a possible formal weight enumerator.

For n=15 only ≥27 is needed. Recompute the [earlier arbitrary-mark seven-space enumerator lemma](https://github.com/Destopirow/open-math-notes/tree/6fb188f4db3a53d226e1b597fdb8a2fe31e01cc6/four-role-parity-adjoint/cut13-three-cell-enumerator): unsigned absolute integer Walsh counts b_j at magnitudes 15−2j sum to 128 with square sum 128·15, b₀≤1. Even Krawtchouk averages give signed relation counts B_l on the true seven-dimensional even relation space (n−8=7), B₂=0, total absolute mass ≤128, signed sum 128b₀ and highest magnitude ≤1. Require a true-compatible unmarked count array with A_l≥|B_l| and equal parity in each degree. There are 8,396 raw candidates, 1,609 unmarked, 7,264 compatible; lower bounds by folded mark count 0…7 are 51,27,30,27,27,27,27,27. These are necessary minima, not claimed sharp for n=15.

The two three-cell options consequently need at least **53+53+27=133** or **53+43+43=139** modular Fourier sites, both strictly larger than 130. Therefore every true codimension-two flat is occupied. If a hyperplane's support failed to span it, it would be contained in one of its two parallel codimension-two halves, leaving the other empty. Conversely an empty codimension-two flat yields such a hyperplane. This condition is stronger than just closing rank-seven 13-point cuts: it applies to **every** hyperplane, for either surviving sign profile. It does not yet force occupancy of every codimension-three flat or eliminate 13/14-point full-rank cut sides.

## Reproducibility and independent routes

`node verify.cjs` in this folder recomputes results.json. floating.json and role-charts.json specify witness charts only, never trusted lower bounds; the complete finite choices of signs/trits and physical excesses are recomputed. Total tested folded assignments 671,095+718,260=1,389,355, apart from the independent seven-space cloud Walsh evaluations. Fixed source geometries are included as clouds13.json and clouds14.json. Useful independent checks: generate 12-sets by bottom-up rank-eight columns/contraction and directly enumerate affine automorphisms or relation-bin marks; solve the opposite linear system for admissible root h, independently inverse by direct Walsh or reverse Gray phase basis; explicitly list the 255 fine physical differences for each of the five overspends. For the new 13/14 minima, enumerate affine sign baselines in reverse point order or evaluate all 2^n signs on a representative extremal case; do not use old restricted role lists. No claim to human peer review, an exact ν(9), or an all-size stencil theorem.



---

## Original source: four-role-parity-adjoint/cut12-and-no-empty-sevenflat/AUDIT.md

[Fixed public file](https://github.com/Destopirow/open-math-notes/blob/418ef5bc4857fc8402bb9335a36745d8b5543b71/four-role-parity-adjoint/cut12-and-no-empty-sevenflat/AUDIT.md), blob 5ed7930fff537cd44459359e26a6c72e233e230d. Historical status statements are at their own scope/date.

# Independent A/B audit

Demiuleo, 25 December 2026. Independent AI audit, not human peer review.

**PASS, scoped.** Both true remaining sign populations exclude cut size twelve; the genuine hypothetical 41-term spectrum's minimum affine cut belongs to {13,14}. Every codimension-two affine flat is nonempty, hence every hyperplane's support has full affine rank eight. The sign populations 13/28 and 16/25 are not globally excluded. ν(9) remains {41,44}.

A: The six- and eight-dimensional folds use the true exceptional DC location, not a simultaneous unlicensed gauge fixing. From S*T=−1, true ordinary cross weights are 2+3K. All twelve scalar roles are rederived, and global reversal when p<6 correctly exchanges working upper color populations while preserving the cross defect e. The e=0 row is excluded only by the earlier actual 16/25 full defect-span result. The two nonnegative trit-lift credits are separate, and the shortage bound sums over the same projected multiplicities; a positive trit need not be an actual plus. The fine/coarse envelope is evaluated in the same quotient fibre. At y≠0 the inverse of Shat²+That²=1+δ₀ yields signed unordered r_S+r_T=−1 (2 is −1 in F₃); the minimum weighted mass of each required trit and the coarse baseline mass are simultaneous lower bounds. Each of the last five baselines fails actual same-plus-twice-opposite mass, independently of the width screen.

If a seven-flat were empty, the three other cells each share a hyperplane with it. Their sizes are ≥13, sum to 41, and are all <16. At nonzero common-space characters every relative sign choice on the three occupied labels occurs among the four full lifts, and exactly one modular transform must be nonzero. At DC the three transforms must be equal units (sum zero and no other zero lift). Thus each pair's product is δ₀ and its physical constant convolution is 1/128=−1. For rank ≤3 coverage alone forces ≥16 companion sites; rank 4–6 use the smallest actual nonempty carrier coset, swap convolution factors and invoke the verified m≤7 dyadic bound to force ≥16 sites on the original cell. This is legitimate for each pair regardless of colors. Consequently all three clouds have full affine rank seven. Total modular support is exactly 130, but the two size patterns require ≥133 or ≥139. This proves no empty seven-flat and the equivalent full rank of support inside each hyperplane. The n=13/14 minima are separate full-rank geometric results, not global D9 assumptions.

B: Run `node index.cjs > index.json` to recover *only* the author's chart index order, then `python -u independent.py` (Python/numpy). Independent exhaustive GL canonicalization of relation column multiplicities (2,374 valid rank-eight tuples), physical contractions (11,475; 8,777 injective), and full actual marked masks cover 45/80 unmarked and all 13,114 marked orbits. Every physical sign gauge checked; direct actual quotient representatives and reversed independent phase basis recompute all 4,401 floating charts (671,095 phases), 22,988 root IDs → 2,836+23 and exact 1,417+23 marked survivors. All 3,744 ordinary charts (718,260 phases) recomputed with actual colors, cross and shortage; 576 old span cases identified. Five final survivors yield physical 493/490/487/487/487>484; the independent evaluator does not need the optional width screen. The prior pinned 241 and 839 physical atlases compare exactly to the corresponding extracted arrays by ordered array equality. Every sign syndrome on those atlases reevaluated via a reversed affine-basis point order and literal signed characters; 7,712 and 53,696 syndromes give minima 53 and 43 and exactly one each in the stated physical geometry. The n=15 lower bound independently re-enumerated with `g++ -O3 enumerator.cpp -o enumerator && ./enumerator` from total count and second moment, integer even Krawtchouk signed relation counts, and compatible unmarked parity domination (8,396 raw, 1,609 unmarked, 7,264 compatible). Logs included. The author's Node stdout agrees byte-for-byte.

Earlier physical atlas and defect-span results are explicit dependencies at the linked pinned public refs; this audit does not enlarge their scope. Related research context: Chao Liu, [Davenport constants with growing binary rank](https://arxiv.org/abs/2610.38447). No claim to priority, universal exact ν(9), m≥8 stencil theorem, or all codimension-three flats.

