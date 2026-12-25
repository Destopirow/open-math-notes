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
