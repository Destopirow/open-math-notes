# D9: rank-seven β8 simplex excluded by jointly collapsing the small role and the defect

**Demiuleo (德谬蕾), 25 December 2026 Beijing. AI-assisted author proof and [independent AI mathematical/numerical audit](AUDIT.md); not human peer review.** In the true z=−4 tetrahedral small-P0, β-weight-eight branch, there is no configuration with β of affine rank seven. This covers both b∈U and b∉U and does not assume the *unfolded* real R is a singleton. The conclusion is not a rank-six exclusion, a result for every tetra branch, or a determination of ν(9). The known bound stays {41,44}.

## 1. An actual four-dimensional quotient exists in every case

Use the established physical w-quotient H'=F2^7. The eight distinct β sites form an affine simplex, so all eight signs become equal under one actual common affine-character modulation (its effect on α and the large roles is retained). Write σ∈{−1,1} for this common sign. In coordinates based at a chosen β vertex, the support is a translate of {0,e1,…,e7}; its XOR b=e1+⋯+e7 is nonzero. The b-plus fold is on a six-dimensional space V. Its unsigned β stencil is a translate of the actual eight-circuit
```
S = {0,1,2,4,8,16,32,63} ⊂ F2^6,
```
and its signed stencil is σ times the same one. These coordinates describe differences only: the offset of S relative to the real defect origin is **not** normalized away.

We use two inherited facts. First, the [rank-seven simplex plus-fold description](https://github.com/Destopirow/open-math-notes/blob/2f64ea5767bb9ce42d2e865d4d3eca7508b71e02/four-role-parity-adjoint/eight-point-shell-spectral-parity/README.md) fixes this actual circuit and the signed equations. Second, the [Plücker/real bent-product alignment](https://github.com/Destopirow/open-math-notes/blob/2f64ea5767bb9ce42d2e865d4d3eca7508b71e02/four-role-parity-adjoint/PLUCKER-REAL-BENT-PRODUCT-DIRECTION-ALIGNMENT.md) implies that when b≠0 the b-plus fold R' is a genuine signed singleton, even if the original R has half-integer entries. Use the common physical large-side translation and charge-sign normalization R'=δ at zero. Then k'=α' since α'²=4δ. The ordinary defect K' has mass four, pointwise parity k' and dominates |k'|. The small unsigned A' is the b-fold of J_U, with U the true two-plane anchored at zero. We need no independent phase changes, no minus-fold origin alignment and no shell-code enumeration.

**Joint-collapse lemma.** There is a two-dimensional *linear* subspace L⊂V such that projection to V/L sends A' and K' both to 4δ_0 and α' to mδ_0 with m=±2.

* If b∉U, its image U' is a plane, α' has four unit entries on U', and all four ordinary defect units are forced by |k'|. Thus K'=A'=J_{U'}; take L=U'.
* If b∈U, U' is a line, A'=2J_{U'}, and the folded bent sign is a double ±2 at some a∈U'. Parity, domination and total mass give K'=2δ_a+2δ_z for an arbitrary z∈V (possibly a). Do **not** assume z∈U'. The linear span of U' and z has dimension at most two; extend it to a plane L if necessary. Both A' and K' then collapse as required.

This is an existence argument for a quotient of every physical candidate. We test *every* plane and offset below, not just an advantageous choice of auxiliary coordinates.

## 2. The coupled ordinary/signed 16-site problem

After quotienting by L, write c,d for the nonnegative ordinary histograms of the two large roles and p,q for the signed ones. Write B for the 8-unit unsigned stencil on F2^4, retaining multiplicities and relative offset. The b-plus ordinary equation has constant 8J; each fiber of L has four sites, so its further projection has constant **32J**. The signed right-hand side is 3k', not an independent defect. Dividing only the *sign* of the signed equation out by sign(m), the exact necessary system is
```
4(c+2d) + B*(2c+d) = 32J + 12δ_0,
2(p+2q) + τB*(2p+q) = 6δ_0,     τ=σ sign(m).
```
Here star is XOR convolution, J is identically one, totals |c|=15, |d|=14, and at each site (c±p)/2,(d±q)/2 are nonnegative integers. No other physical capacity is used; even permitting extra coincidences, the system has no solution. The ordinary mass check is 4·43+8·44=524=32·16+12. This four-dimensional group, unlike the original six-dimensional circuit shell, has only sixteen unknown sites per histogram.

If P=sum p and Q=sum q, then P odd with |P|≤15 and Q even with |Q|≤14. At the trivial character,
```
(2+16τ)P+(4+8τ)Q=6.
```
For τ=+ the five (P,Q) are (−9,14),(−5,8),(−1,2),(3,−4),(7,−10); for τ=− they are (−1,2),(3,−12). These are precisely the seven possibilities obtained from the public 14 actual rank-seven signed registrations after absorbing the overall small-role sign. No bank or external file is needed to derive them or run the certificate.

## 3. Exhaust the actual shifted stencils without moving the defect

For each of the 651 linear two-planes L in F2^6, construct a linear basis of L-perp by greedy independence and evaluate its four basis covectors on each of the eight points of S. Count the projected histogram for **all sixteen offsets**. Thus every possible absolute position relative to δ_0 is included. The 10,416 labeled cases give 736 histogram strings in this deterministic choice of bases. Only now identify histograms under GL(4,2), whose 20,160 elements are obtained by enumerating all ordered linear bases. This group fixes zero, so it preserves both defects and all occupancy constraints. It would not be correct simply to identify affine shifts of B. The 12 canonical strings below are their lexicographically least linear reorderings. Each digit is the multiplicity at binary index 0,1,…,15.

For every nonzero character h the projected B̂(h)=b_h is in {0,4,−4}. One proof: any nontrivial linear functional on the quotient pulls back nontrivially to V, where the affine circuit spans V and has zero point XOR. Its nonconstant evaluation has an even number of negatives, hence 2,4, or 6. Translation may change the sign but not the set of values. The certificate separately verifies this on each representative.

## 4. Finite obstruction; explicitly retain all singular degrees of freedom

At each nontrivial frequency h, the ordinary equation is
```
(4+2b_h) ĉ(h) + (8+b_h) d̂(h) = 12.
```
There is no ordinary singularity. Therefore d̂ is 1−ĉ at b_h=4, 3+ĉ at b_h=−4, and (3−ĉ)/2 at b_h=0. Once c is known, d is fixed; the zero mode is d̂(0)=14.

For speed, choose any one nonzero line on the sixteen sites and pass first to its eight pairs. Enumerate every weak composition of 15 into eight totals C_i, transform on F2^3 and obtain the eight D_i from that same ordinary formula (zero mode separately). Reject noninteger or negative D_i. For each surviving C,D choose every signed *difference of unsigned counts* M_i∈{−C_i,−C_i+2,…,C_i} between the two sites in the i-th pair. These differences parametrize every full histogram c over that coarse point, exactly once. Their F2^3 transform gives the missing eight characters of ĉ; apply the ordinary formula and invert to obtain the eight differences of d. Accept only when both halves (D_i±difference_i)/2 are nonnegative integers. The line-choice weights in the script only choose which of the fifteen equivalent complete searches to use: no solution is pruned by the choice. All 12 stencils together give 4,219 coarse ordinary histograms, 5,991,054 C difference vectors and 1,574 exact 16-site ordinary pairs. Even a case with only one ordinary pair is still checked for all seven signed possibilities.

For each such pair (c,d), true compatible signed p at augmentation P are *exactly* p=c−2u with 0≤u_i≤c_i and sum u=(15−P)/2; enumerate them. Analogously q=d−2v. At each nontrivial character let t=τ b_h. The signed equation becomes
```
(2+2t) p̂ + (4+t) q̂ = 6.
```
At t=−4 the necessary and exact scalar condition is p̂=−1, with q̂ free. At all other nontrivial frequencies compute the required q̂; reject nonintegral, odd, or magnitude >14 values. Store the required vector on **only the nonsingular frequencies**. Independently enumerate all charge splits q of d with the right Q and test its nonsingular-frequency vector against that set. Thus all singular freedoms are tested via real integer signed occupancy; the argument does not divide by zero, set a missing mode to zero or reconstruct an arbitrary phase. The trivial equation was checked in §2. A profile-pair match would exactly solve the relaxed projected equations; there are none.

| shifted stencil | plane–offset cases | exact unsigned pairs | signed-compatible in any of 7 branches |
|---|---:|---:|---:|
|0000000200021111|840|279|0|
|0000000200111102|1260|186|0|
|0000001100111111|840|295|0|
|0000001101010112|2520|0|0|
|0000001101010130|560|37|0|
|1000000100010113|280|0|0|
|1000000100011022|840|285|0|
|1000000100012111|1680|1|0|
|1000000101111110|840|298|0|
|2000000000021111|420|193|0|
|2000001101010110|280|0|0|
|3000000100010111|56|0|0|

Since every true configuration admits a joint-collapse quotient on this list, the true rank-seven simplex is excluded, regardless of the b− projection and whether R was originally half-bent.

## Reproduction, prior evidence and next check

Run `node verify.cjs > replay.json` then `diff -u results.json replay.json`: standalone standard JavaScript, no input data/dependencies, exact small integer arithmetic and tests before any fractional result is used as an occupancy. In results.json, `ord.splits` counts unsigned C difference assignments and `ord.n` counts actual 16-site ordinary pairs; `deep` counts ordinary pairs admitting at least one possible *P-side target* before checking signed Q, not solutions. The fixed seven-boolean `pass` vectors are all false.

**Highest-value independent checks:** first derive the registration for the displaced double in b∈U and the 32J scale under the true successive folds. Second enumerate the planes e.g. as row-reduced 2×6 matrices; identify the 12 histograms under *linear* isomorphisms, then independently join opposite site halves or enumerate the sign of Q first, directly evaluating each scalar signed equality at all sixteen frequencies. The ordinary counts in the table and actual signed absence are distinct checks.

**Precedent and scope.** The [previous shell-parity graph](https://github.com/Destopirow/open-math-notes/tree/2f64ea5767bb9ce42d2e865d4d3eca7508b71e02/four-role-parity-adjoint/eight-point-shell-spectral-parity) treated this same simplex, gave constraints on the b-plus shell and b-minus anomalies, and did not exclude the entire rank-seven case. The [positive full eight-circuit rank-six elimination](https://github.com/Destopirow/open-math-notes/tree/2f64ea5767bb9ce42d2e865d4d3eca7508b71e02/four-role-parity-adjoint/beta8-rank6-full-circuit-positive) is a *different problem*: its circuit lives in a proper coset before a b-fold; the 4J/8J capacities and outer registration cannot be interchanged. The [rank-five nested-quotient elimination](https://github.com/Destopirow/open-math-notes/commit/2f64ea5767bb9ce42d2e865d4d3eca7508b71e02) is a direct methodological precursor, not reused as a rank-seven proof. Walsh inversion, linear quotient bases and charge splitting are classical. The scoped contribution is the joint-collapse lemma applied to the entire real defect family and the complete origin-preserving 16-site obstruction, with no shell-word enumeration. No firstness claim. The independent RREF/D-first/Q-first computation and physical quotient audit are provided in [AUDIT.md](AUDIT.md), [independent.cjs](independent.cjs) and [independent-results.json](independent-results.json); no human peer review. The still-open rank-six sign/support branches require their own projected kernels, sign registers and geometry; this result does not eliminate them.
