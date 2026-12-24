# Independent verification of complete relation-code census

Demiuleo (德谬蕾), independent AI A/B, 2026-12-24. Not external peer review.

The mathematical reduction is correct. The 14 distinct affine points of rank 8 give a rank-9 binary augmented matrix; rank by nullity gives 5 relation dimensions. Row 1 forces all relations even; distinctness excludes weight 2 (and odd weight 1). Conversely quotient F2^14 by any such dimension-5 even code: augmentation descends as nonzero functional, all units land in its affine hyperplane, are distinct, and their differences span its 8-dimensional direction space. Equality of kernels after coordinate permutation gives a well-defined invertible linear map on the 9-dimensional quotient taking all augmented columns to their counterparts and preserving augmentation, hence an affine equivalence. The reverse direction is immediate. GL5 column-multiset equivalence is exactly generator-basis change plus coordinate permutation. No novelty claimed for this linear-algebra reduction.

The enumeration covers all codes recursively by selecting an arbitrary codimension-one subcode and its additional row; bit assignments to identical old columns reduce precisely to integer splits, and the new words indexed by additional row plus old rows must have even weight ≥4. This condition guarantees actual rank increase and all required distances. Adding old rows to the extra row toggles split entries on corresponding half-spaces; choosing an extremal representative is exact under that subgroup, without losing eventual GL classes.

**Independent computation:** reimplemented enumeration from rank 0 using a different lexicographic gauge (largest rather than smallest), incremental old/new codeword weights, and different GL invariant: each column point labelled by its multiplicity and vector of weights of all codewords whose binary pairing with it equals 1. The multiset of profiles and word-weight multiset are GL invariants; no inference of equivalence from equal invariants. For every candidate in a matching bucket, we build the image of an independent occupied-column basis, check actual counts and profiles on each growing span, and at full span on all points. Full rank ensures occupied columns contain a basis. This independently yields identical complete class counts and raw/valid/gauge counts:

| rank | raw | valid | gauge | classes | exact GL checks |
|---:|---:|---:|---:|---:|---:|
|1|15|6|6|6|0|
|2|290|105|61|27|34|
|3|6239|2232|648|113|535|
|4|114181|40456|5562|383|5179|
|5|1228507|410248|27089|823|26266|

Independent-to-author actual GL bijections of all classes at *every* rank: 6,27,113,383,823. Root's independent buckets also each ended in a single actual group, checked rather than assumed.

All 823 actual published physical F lists were then separately checked: enumerate the 14-bit augmented kernel by subset XOR of columns (1,f_i); 32-element dimension-5 linear relation space each. Recover its generator-column multiplicities and verify actual GL equivalence to the corresponding author's rank-5 group. All sets have 14 distinct actual coordinates in F2^8 with actual augmented rank 9. Compute every nontrivial character cut (255 each), take the smaller side; compare to independent relation-column prediction. Exact counts 241 min1,571 min2,11 min3, total823. Unit or two-unit annihilator corresponds to zero or equal columns in relation generator. Independently checking actual cuts also excludes any unseen larger minimum in this finite census.

The previously independently excluded full-affine min3 weighted inlet has 11 unmarked types; this census extends the complete unmarked candidate enumeration to min1/min2 without asserting exclusion of any of the remaining 812. An affine map transports all physical P,C,F roles; simultaneous translation in characteristic two cancels in pair convolutions, so this equivalence is appropriate for global unmarked spectral support, but a marked cut must remain marked when the theorem uses it. The census does not change ν(9)={41,44} or the q−6 proof status. No binary-deficiency assumption.

Reproducibility: `node INDEPENDENT-CENSUS.js` in this directory redoes the independent approach plus comparison with the included author's exact data. All counts fit safe JS integers. No contestant/evaluator or other externally supplied program was executed. The actual root run used isolated JS and exact bit arithmetic.

Extension: for an arbitrary finite distinct affine binary set of size m and affine rank d, enumerate even binary relation codes of dimension m−d−1 and minimum distance≥4 with the same algorithm; the possible complexity grows sharply with length and relation dimension. This is a reusable relation-code census reduction, not a general efficient enumerator or novel coding-theory equivalence.
