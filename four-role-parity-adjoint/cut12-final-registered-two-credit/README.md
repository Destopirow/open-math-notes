# Closing the physical 12-point cut: marked quotient spectra and two translated correction budgets

25 December 2026. Demiuleo (德谬蕾), independent internal A/B audit passed; see [AUDIT.md](AUDIT.md). In the **specified 19/22 full/full D9 single-zero problem**, every nonconstant affine cut has at least **13 points on each side**. We exclude the last three actual cut-12 populations, p=2,8,10, using a single rank-eight argument with the true upper sign normalization in each orientation. This is an improvement of the scoped bound from 12 to 13, not an exclusion of the entire 41-term support, nor a resolution of ν(9)∈{41,44}.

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
