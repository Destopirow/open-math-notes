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

Independent root audit passed; see [AUDIT.md](AUDIT.md).
