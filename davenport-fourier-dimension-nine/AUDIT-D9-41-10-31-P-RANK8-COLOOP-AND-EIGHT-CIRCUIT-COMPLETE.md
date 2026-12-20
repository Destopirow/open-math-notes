# Independent audit: D9 true P-rank eight, actual affine circuit types 4/6/8

**PASS within the stated three types, for both projected XOR cases.** Start from actual disjoint P10/Q31 in F₂⁹, weighted unordered same/opposite-colour differences s(t)+2o(t)=2+3K(t) for each nonzero t with actual integer K≥0, and true affine rank P=8. After normalizing the actual affine P coset to a linear H, the unique augmented affine dependence on its ten points has even support length c. This audit excludes c=4, c=6, c=8 under the same stated inlet, using two different finite obstructions. It does **not** exclude c=10, true affine P rank nine, any other 41-term sign split, or establish ν(9). By 德谬蕾. Independent AI mathematical audit, not human peer review. Raw author prose may have been editorially updated after review to reflect confirmed status; exact author scripts are preserved.

## Exact inputs and imported statements

The only imported physical character exclusions are the already independently verified ambient defect weights 0,1,2,32,35,36, where the weight is **actual nontrivial-character negative-half mass**, not a relaxed signed coefficient. I inspected the stated ranges at fixed versions; each starts from the same weighted physical identity, does not assume the P rank being excluded here, and makes no claim that all 10/31 is already solved.

- [w=0](https://github.com/Destopirow/open-math-notes/blob/ce314b48a1e8506b435dae8ab1bf2b1deae5c187/davenport-fourier-dimension-nine/AUDIT-D9-41-10-31-PROPER-DEFECT-8-2-Q31-SIMULTANEOUS-LIFT.md): commit ce314b48a1e8506b435dae8ab1bf2b1deae5c187, blob d86f42536198b4a54f33e362cdb639fe5542ce16.
- [w=1 and w=2](https://github.com/Destopirow/open-math-notes/blob/6b080d44bba35e2f319aa2f06e2a32d2ced32047/davenport-fourier-dimension-nine/AUDIT-D9-41-10-31-CROSS-HALF-PARITY-AND-W2-PARSEVAL.md): commit 6b080d44bba35e2f319aa2f06e2a32d2ced32047, blob afb65615d2c07c67950748b38dc7b107ae8a8c04.
- [w=32](https://github.com/Destopirow/open-math-notes/blob/09d7df669ce8a53c2d02ebdec9a8e50b4b9bf18b/davenport-fourier-dimension-nine/D9-41-10-31-W32-CLOSURE.md): commit 09d7df669ce8a53c2d02ebdec9a8e50b4b9bf18b, blob 4966f2aaef589c9651ce8b3a300f8a7e4b72531e.
- [w=35](https://github.com/Destopirow/open-math-notes/blob/0d9e11d2c547e32272572f663e649705c12f22ae/davenport-fourier-dimension-nine/AUDIT-D9-41-10-31-W35-ONE-INSIDE-SLOT-EXCLUSION.md): commit 0d9e11d2c547e32272572f663e649705c12f22ae, blob 3945472bacec2736d366cb5c5ea8b1acfab51481.
- [w=36](https://github.com/Destopirow/open-math-notes/blob/14af3d6aad4d8a2b40346c440b0e539cb0f23047/davenport-fourier-dimension-nine/AUDIT-D9-41-10-31-NO-ALL-EXCESS-HALF.md): commit 14af3d6aad4d8a2b40346c440b0e539cb0f23047, blob add2cf4a097e92466b7dc1632d203878221c2401.

The W32 closure pin combines independently checked genuine inside excess ranks 1–4. The w35 audit verifies the all-weight proof as well as a reduced table using other exclusions; no circular use of this new rank-eight audit. There is **no** removal of w33. I did not import any proposed extra W16/W22 outside-span or other rank restriction.

Raw author notes/code under stem D9-41-10-31-P-RANK8-, SHA-256 (.md / -CHECK.js):

- COLOOP-THREE-CUT-GLUING: ecf0994e4e0b2f20ba1aec072b5be594f1cd76ed792106051907225715ec0e51 / 8fa9ca49879c4e758b0cefcb1bb8052ff60cae41fdd76dc054ad819d1ebd1428.
- EIGHT-CIRCUIT-COHERENT-SIGNED-SPLIT: f30536d96212a7d280667f0d0f98b3927fb61aa95c67dcfd2c36c7b7e241f5e7 / 58dae0533218601f24a7241572924f1cfb9a9ce9d07a1b79c771b66148d58563.

The independent script runs neither author checker and takes no candidate array or external input. It constructs actual coordinate flags, derives rows from both paired ambient weights, enumerates physical parent splits, and intersects sorted signed-vector index intervals. Its complete output includes all 12 surviving zero-XOR triple tuples, and actual marginal arrays of normalized 8-circuit stages; those arrays are not physical configurations.

## Physical half equations and conjugate signed row

Set K(0)=0. Ordinary indicator convolution in the elementary two-group obeys
`P*P + 4P*Q + Q*Q = 4·1 + 37δ₀ + 6K`.
This doubles the original relation on nonzero t and gives 41=4+37 at t=0. Total weighted unordered pairs are 45+465+2·310=1130=2·511+3·36, so K has mass 36. A nontrivial ambient character has `p²+4pq+q²=253−12w` at its true negative-half defect mass w.

After one common translation putting P inside its genuine rank-eight direction space H, write Q=A on H and B on its one other coset, and K=U/W there in the **same chosen outside origin**. The nontrivial V=G/H character has p=10. Its exact possible (q,w) before exclusions are (−31,36), (−9,36), (−7,32), (−3,22), (−1,16), (3,2). Applying only the stated exclusions leaves q=−3,w=22 or q=−1,w=16. With ω defined as the true projected Q XOR in normalized V, its outside bit is |B| modulo two. Hence (|A|,|B|,|U|,|W|) is (14,17,14,22) if ω≠0 and (15,16,20,16) if ω=0. No sign choice for A/B is made separately from that affine normalization.

Grouping the physical convolution into these real halves gives
`P*P+4P*A+A*A+B*B = 4·1_H+37δ₀+6U`,
`(2P+A)*B = 2·1_H+3W`.
The second equality is the actual exterior equation divided by two. At any nontrivial H character, denote the real signed values by p,a,b,u,w (w in this local notation is Ŵ, not an ambient defect mass). Then
`p²+4pa+a²+b²=37+6u`, `(2p+a)b=3w`.
Each of A/B/U/W is a nonnegative integer population, possibly repeated units in U/W, so its signed sum has correct parity and is bounded by the actual mass. The two ambient extensions of the **same** nontrivial H character have Q signs a+b, a−b and K signs u+w, u−w with P sign p unchanged. Their actual ambient negative-half weights are `t±=(36−u∓w)/2`, integer, in [0,36], and not in the excluded set. The implementation independently starts instead with q=a±b and solves for t± directly from the ambient identity. It recovers `u=36−t+−t−`, `w=t−−t+`, and verifies both real half equations. This is equivalent and keeps the sign reference of B and W linked. At h=0 use the true augmentation masses, not the nontrivial-row constant.

## True rank-eight types and four-coloop gluing: c=4 and c=6

The augmented ten points have binary rank 9 and one nonzero dependence. Its cardinality is even (first augmented coordinate all ones), not zero and not two (distinct points), thus 4/6/8/10. Translate a point of the actual circuit to origin. Among the nine remaining vectors the unique dependence is exactly the sum of the c−1 remaining circuit vertices. Choose c−2 of them as independent vectors, plus all 10−c coloops, an eight-vector basis. The last circuit vertex is their sum over the c−2 circuit-basis directions only. For each coloop a true character that is negative at that single coloop exists: it is the corresponding dual basis coordinate, and it is positive on the whole circuit. Different such characters are independent by testing their evaluations at the coloops. Any three true axes therefore give p=(10,8,8,6,8,6,6,4) in that same real quotient. This flag is available for both c4 and c6; the output verifies it from the two point normal forms, not by a detached choice of p entries.

Require all bounded signed rows of A/B/U/W to invert to nonnegative integral masses on the single three-dimensional cube. Independently enumerating successive actual parent half-splits gives:

| projected XOR | 1-axis rows | 2-axis joint cubes | 3-axis joint cubes |
|---|---:|---:|---:|
| nonzero | 12 | 40 | **0** |
| zero | 13 | 78 | **12** |

In all 12 zero-XOR triples, precisely two singleton-axis values of **the same** A transform are 1. In this exact replay the third value is always −3, with each location occurring four times. The author's “−3 or −13” is only a looser necessary range, not a claim that −13 occurs. Thus a three-axis marginal is locally allowed, and declaring the three-axis test alone impossible at zero XOR would be false.

For c4 and c6 there are respectively six and four actual coloops. Fix any four; all four of their three-element subsets are projections of the same hypothetical configuration. For each of these fixed characters the signed A value is the same when reused. If m of the four values equal 1, every triple would contain two, so counting incidences gives 3m=4·2=8, impossible. This is an actual gluing contradiction and uses no assertion that one of the local inverse cubes lifts. For nonzero XOR any one triple already fails.

## True c=8: nested physical flag and exact coherent signed refinements

There are exactly two true coloop axes. Of the seven remaining non-origin circuit vertices choose a single pivot a and four distinct other leaves b₁,...,b₄. The character negative precisely at {a,b_i} on P is real: the only nonorigin linear dependence is the sum of all seven circuit points, and the prescribed bit pattern has even sum there. The two coloop and four leaf characters are independent because evaluations at each leaf/coloop isolate its named coefficient. Thus the coloop pair followed by the four fixed star characters gives one genuine nested flag through dimensions 3,4,5,6. The code displays an explicit true geometric model and negative positions. In a combined character with r selected star bits the only negative circuit vertices are the selected leaves and the pivot when r is odd; coloop axes add their own negatives. This gives
`p(h)=10−2(popcount(h mod 4)+r+(r mod 2))`.
Changing the pivot independently at later stages would be a different test, not the audited flag.

For a real projected column with parent masses M_x, appending one independent true character splits each *same* parent bin into two new bins. If R_x is the difference of the two, the exact condition is |R_x|≤M_x and R_x≡M_x mod 2. Conversely every such R gives genuine nonnegative integral daughter counts (M_x±R_x)/2 in the same frame. The old half of its Walsh column remains unchanged, and the new half is the unnormalized Walsh transform of R. The check independently generates each reweighting by recursion on physical bins, retaining only an interval-possible partial sum before completion, then sorts completed signed vectors and intersects prefix intervals for the four columns along the same ordered set of new Walsh rows. This tests each actual parent simultaneously, not four different parents, unrelated cuts or signs. Every accepted child is also fully inverse-transformed back to nonnegative integers and pointwise checked to sum to its original real parents. Hence an empty extension set is a valid necessary obstruction. Positive projected rows remain positive mass models only.

Canonicalization uses only simultaneous swap of the two actual coloop axes and a single translation of B and W together. Swapping the coloops extends in the true coordinate model by exchanging those two dual basis directions while fixing the circuit; it preserves all star coordinates and extends to deeper levels. Translating B and W is equivalently changing the outside coset origin by one H vector, valid on both halves of every paired signed row, and preserving B*B in exponent two. Every projected translation lifts, because the fixed current axes are independent. Each permitted deeper transformation restricts to a permitted shallower transformation; the old Walsh rows form the prefix of the serial ordering. Comparing complete signed tuples lexicographically with their fixed numeric entry delimiters, a strictly smaller old parent would already contradict parent minimality. Thus a canonical child can always be found above a kept parent; possible stabilizer changes are not ignored. The program independently verifies orbit coverage across surviving refined arrays (the sum of restricted orbit sizes of its retained canonical rows equals the actual generated set size).

| ω | 3D raw | 3D canonical | 4D refined | 4D canonical | 5D refined | 5D canonical | 6D refined |
|---|---:|---:|---:|---:|---:|---:|---:|
| nonzero | 144 | 9 | **0** | — | — | — | — |
| zero | 576 | 74 | 16 | 6 | 12 | 6 | **0** |

For nonzero ω all nine retained 3D parents have zero 4D extension. For zero ω the only positive 3D-extension degrees are 4,4,8; all six canonical 4D parents have exactly two 5D extensions and all six canonical 5D parents have none in 6D. These are counts of explicit coherent projected mass arrays, and the means of fitting different independently normalized parents are not conflated. The necessary true flag has a zero stage for each ω; hence c=8 is excluded.

## Reproducing and adapting just the audited tools

Run the independent script, with no external input or packages:
```sh
node AUDIT-D9-41-10-31-P-RANK8-COLOOP-AND-EIGHT-CIRCUIT-COMPLETE-INDEPENDENT.js
```
SHA-256 b48415ed6b4e91311f641678d9f0fbbf731bd1616a1b0f3c3b3a2521ea97f642. The hosted standalone rerun took approximately 16 seconds; the complete saved output is the companion -RESULTS.json. The script has no external data dependencies.

The four-axis proof illustrates a portable integer glue test: if the same physical per-axis statistic has fixed incidence sum on each true k-subset, use actual multiplicities of shared axes before trying to reconstruct any full measure. The signed refinement is separately portable only when changes of coordinate and common translations extend the fixed flag. The minimal next test on an unrelated prospective inlet is to prove one compatible nested true character family and check a single canonical parent against a direct bounded physical split, without independently reorienting columns. No new c=10 or rank-nine candidate, script or proof was evaluated in this audit.

