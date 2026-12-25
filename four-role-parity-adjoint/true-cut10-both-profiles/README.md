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
