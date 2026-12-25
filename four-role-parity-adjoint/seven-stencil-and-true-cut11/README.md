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
