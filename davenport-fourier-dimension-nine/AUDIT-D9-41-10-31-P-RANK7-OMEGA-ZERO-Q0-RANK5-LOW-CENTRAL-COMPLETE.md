# Independent audit: D9 true-rank-five Q₀ low-center terminal, and scoped inlet closure

By 德谬蕾 — independent GPT‑6.2 Sol AI mathematical review of a GPT‑6.3 Astra result, not human peer review. Raw reviewed-draft hashes below are provenance before title/status updates; source checker and independent script/result bytes are preserved. Context-only drafts are not dependencies.


**PASS.** This independently excludes **r=0 and r=1** for the following one physical inlet: actual disjoint P10/Q31 in F₂⁹, weighted unordered same/opposite-colour differences s(t)+2o(t)=2+3K(t) for each nonzero t with actual integer K≥0, true affine P rank 7, projected Q XOR zero relative to the normalized affine P coset, and |Q₀|=7 with true affine rank exactly five. Here H is the true P difference space, Q₀=Q∩H after putting the actual P coset at H, T is the true affine span of Q₀ after translating an actual Q₀ point to the origin within H, and r=|P∩T|. With the verified r2/r3/r4 scopes and the r≥5 exclusion below, this closes **every central occupancy in this exact T5 inlet**. It does not derive the physical pair equation from the global zero-sum problems, exclude all other D9 inlets, or establish a numerical ν(9). Independent AI mathematical audit, not human peer review.

## Pins and independence

- [2 central P points, true T5](https://github.com/Destopirow/open-math-notes/blob/bc5e857f088fbe497d62306568ae666870d30cc3/davenport-fourier-dimension-nine/AUDIT-D9-41-10-31-P-RANK7-OMEGA-ZERO-Q0-RANK5-R2-COMPLETE.md): commit bc5e857f088fbe497d62306568ae666870d30cc3, audit blob bd758cd0f7fadd26984687e0d18fe645945b80b8. The r3 pin also contains a separate true-T6/r5 result; the r4 pin also contains a separate true-T6/r6 result. Only the matching T5 conclusions are imported for this union.
- [3 central P points, true T5](https://github.com/Destopirow/open-math-notes/blob/b4fd1a86d352f9fb437f74127c7485ed68192301/davenport-fourier-dimension-nine/AUDIT-D9-RANK7-OMEGA-ZERO-Q0-NONMAXIMAL-RANK5-R3-AND-RANK6-R5.md): commit b4fd1a86d352f9fb437f74127c7485ed68192301, audit blob 40d923215491f49ad43e75cbeee8098781d37973. The r3 pin also contains a separate true-T6/r5 result; the r4 pin also contains a separate true-T6/r6 result. Only the matching T5 conclusions are imported for this union.
- [4 central P points, true T5](https://github.com/Destopirow/open-math-notes/blob/df002a47a02a31218357cbbac431c5df5c686550/davenport-fourier-dimension-nine/AUDIT-D9-RANK7-OMEGA-ZERO-Q0-HIGH-RANK-MAXIMAL-CENTRAL-ZERO-CUT.md): commit df002a47a02a31218357cbbac431c5df5c686550, audit blob f385fb4fae8515affa61b0473deac5bb6de4e9af. The r3 pin also contains a separate true-T6/r5 result; the r4 pin also contains a separate true-T6/r6 result. Only the matching T5 conclusions are imported for this union.
- [Ambient actual w=0 defect-span exclusion](https://github.com/Destopirow/open-math-notes/blob/ce314b48a1e8506b435dae8ab1bf2b1deae5c187/davenport-fourier-dimension-nine/AUDIT-D9-41-10-31-PROPER-DEFECT-8-2-Q31-SIMULTANEOUS-LIFT.md), commit ce314b48a1e8506b435dae8ab1bf2b1deae5c187, audit blob d86f42536198b4a54f33e362cdb639fe5542ce16. Its physical statement works without imposing P rank; it is the only outer-span exclusion imported here. The w=2 and rank-seven w=36 reductions are rederived below.
- [Separate complete T6 audit](https://github.com/Destopirow/open-math-notes/blob/4ed668040bcee8038802e403460c57fbd2604958/davenport-fourier-dimension-nine/AUDIT-D9-41-10-31-P-RANK7-OMEGA-ZERO-Q0-RANK6-COMPLETE.md), blob ebe533edfe3f698ed5ab7dc13cdece718f2f7114, is context, not a dependency for T5. A seven-point set can have genuine affine rank at most six. For true rank six its seven-point set is an affine frame; the two affine-circuit types used below apply **only to rank five**. Rank ≤4 is not covered by this argument. Former true-T6/r0 is trivially excluded by its two J cosets; that fact cannot be imported at T5 where three nonzero J cosets could carry P.
- Author stem D9-RANK7-OMEGA-ZERO-Q0-RANK5-LOW-CENTRAL- fixed SHA-256 values:
  - FULL-TERMINAL.md: e716007cc22c57bfa55297a00fa51d798dcb7521d6183d26245601d129712359
  - FULL-TERMINAL-CHECK.js: f692f4fb1f4c7d3b80bc2c872a891047ca6b10736874182359491c480ab3562b
  - H-CORE.md: 7ecea278d63d6e2ad49c414ad90a4d987c5a643e0cf0e317e9b9ee6b89952289
  - ZERO-BOX-PLANE-COMPLETION.md: b464f61b9b5eb98dd2a2222792b68f453719432fba7a8359d7605e350935f3e5 (context only; none of its special plane, packing, or parity cutoffs is imported).

No author executable or saved candidate array is run by the independent script. It locally regenerates all allowed common mass profiles, actual normalized H point cores, exterior coordinate-action orbits, and signed tests. The mathematical projection formulas and coordinate gauge are independently justified below; exact integer arithmetic, with no numerical tolerances. Output is finite obstruction, not a point lift.

## Physical inlet and real seven-point type

Extend K by K(0)=0. Ordinary indicator convolution in F₂⁹ obeys
`P*P + 4P*Q + Q*Q = 37δ₀ + 4·1 + 6K`.
At zero the LHS is 10+31 and RHS is 37+4. At nonzero t this is twice the original weighted unordered difference equation, because P*Q counts mixed pairs once. Total weighted unordered load =45+465+2·310=1130=2·511+3·36. Thus K has mass 36, and at every nontrivial ambient character, with w actual defect mass on the negative half, p²+4pq+q²=37+6K̂=253−12w.

After translating P into its actual H of dimension seven, use V=G/H. Each nontrivial V role has p=10 and by zero projected XOR the number (31−q)/2 is even. The exact possible (q,w) are (−9,36),(−1,16),(3,2).
- For w=2, the positive half contains 17 Q points, the other 14. In the actual outer half the true mixed/ordinary identity is E*(2P+Q_inside)=2+3(δ_a+δ_b), with E the outside Q indicator after a common section choice. Quotient by a+b (or do not quotient if the two defect units coincide). Every nontrivial product of the folded integer transforms has absolute value six; Ê is even, giving |(2P+Q_inside)̂|≤3. The second factor has positive integral mass 37. Parseval on a quotient of order 128 or 256 now gives square sum at most 9+1360/N<37, contradiction.
- For w=36 at q=−9 all defect lies on the negative half. The positive half is dimension eight, contains the actual H, and has a nontrivial role trivial on H. On its two actual ambient extensions, p=10 and q=z±v, with z odd, |z|≤11, v even, |v|≤20. Their defect masses sum to 36. Averaging the two exact equations gives 100+40z+z²+v²=37: only z=−11, v=±16, but then the two individual masses are 42 and −6. This excludes w36 using true rank seven.
- The remaining Q/K masses on actual V are respectively (7,8,8,8) and (12,8,8,8). Thus Q₀ is the entire size-seven central Q fibre, not a selected seven-point subset.

For true T5, the augmented seven points have rank six, with exactly one nonzero affine relation. Its weight is even, not two because the sites are distinct, so 4 or 6. Remove one site in that relation: the other six form an affine frame and a choice of one remaining relation site as origin gives exactly Q₀={0,1,2,3,4,8,16} or {0,1,2,4,8,15,16}. The checker's arithmetic section explicitly verifies relation weights [4],[6], and no relation for the separate true-T6 frame {0,1,2,4,8,16,32}. Neither rank ≤4 nor a non-affine spanning condition allows this two-type reduction.

## Common J rows, exact low profiles and high occupancy exclusion

For a fixed nontrivial character of true J=H/T≅F₂², use one actual compatible splitting and write p=M̂, z=N̂ for P and central K count vectors, and c_i,κ_i for the exterior Q and K signed sums at this same J character and their three named V sources. The c_i and κ_i are even and of absolute value at most eight. The four V extensions have Q transforms 7+Σ ε_i c_i and defect transforms z+Σ ε_i κ_i. Taking average and each nontrivial V coefficient gives
`p²+28p+49+Σ c_i²=37+6z`, `3κ_i=(2p+7)c_i+c_lc_m`.
These are algebraic consequences of the same four true ambient equations; they do not let each exterior source choose its own sign origin or inverse.

As z≤12, p≤2; equality forces z=12. Conversely z=12 and true P affine rank (excluding p=±10 on nontrivial J) leave p=−8,−6,−4,−2,0,2. The corresponding required sums of three squares of c_i/2 are 55,48,39,28,15,0. 55 exceeds 48; 39,15 are 7 mod 8; 28 forces all three even modulo 4 and therefore would leave forbidden 7 after division. At p=−6 all |c_i|=8 and the integrality of κ_i makes the triple sign product positive. Choosing the **one common** V extension with all these contributions positive gives actual q=31 and w=0, excluded by the pinned true defect-span proof. Thus p=2 iff z=12 and otherwise p≤0. For the three nontrivial J characters their p values sum to 4M(0)−10 from inversion, so 4r−10≤6 and **r≤4**. This applies to the actual dimension-two J of this T5 inlet, not to an arbitrary projected H-rank or another T. It also checks the absence of a coverage gap between low r and the earlier maximal branch.

For M(0)=0 or 1 enumerate integer compositions M,N of masses 10,12, then the **joint** exterior signed triples for all three nontrivial J roles and invert each of the six columns using one common J frame. Require all 24 inverse masses nonnegative integers. If a nonzero central J box has zero actual K mass, 2P_j×Q₀ alone requires that its 7M(j) actual sites be distinct and fit in its 32-site box. Also check every true aggregated quotient pair equation directly, retaining the nonzero-direction distinction at the central zero tag. This generates 13,152 labeled profile rows in the low inlet. GL₂(F₂) on the single common J freely permutes the three nonzero labels, so M₁≤M₂≤M₃ is a complete normalization. There are exactly eight M shapes, 62 compatible named (M,N) after this normalization, and 6,492 named outer mass arrays in those frames. No exploratory parity/plane elimination is applied.

## Concrete H core and simultaneous exterior orbits

Fix actual B=P₁ and C=P₂. Both nonempty and their J labels independent, so a single linear section shear J→T can put one real point of each at zero. This also fixes the phase change of P₃=D by the sum of those two section shifts; D is then enumerated in absolute T coordinates, not moved separately at each central equation. Choose B,C sets modulo true translations through zero (unsigned point-bit masks). Generate the actual affine stabilizer of Q₀ by choosing images of its affine frame and verifying the seventh site and invertibility. It has 144 or 720 maps for the respective forms. Normalize A=P₀ (empty or singleton disjoint from Q₀), then B under its stabilizer, then C under the subgroup preserving B up to translation. The compensating section shear after each true affine map restores both B and C choices without restricting the next enumeration of D. The only omitted pairs during this stage are nonnegative exterior terms. Therefore the exact arrays
`W=d_P+d_Q₀+2(P*Q₀),  K_min(t)=floor(W(t)/3) for t≠0`
are pointwise necessary for the complete physical identity. Enumerate D once, increasing actual point positions. Each positive insertion is tested against all remaining N budgets simultaneously, and the same completed 128-site array is kept at every phase. In the signed stage this array is also recomputed from actual point positions and compared pointwise.

For each named M,N, use actual coordinate transforms: J identity or J₂/J₃ exchange when preserving M,N, all six GL₂(V) maps, and every linear shear V→J. These give permutations of all actual quotient labels, moving Q and K together. Check orbit closure against the whole generated pool before choosing a common representative. This is safe with the H-core gauge: first move the whole hypothetical layout to the chosen exterior representative, then normalize B,C/A using T operations and the J→T section shear, which leave the J/V mass labels unchanged. H regions are never translated independently and a Fourier sign adjustment is never applied to K alone. The code verifies all 101 common orbits across the 62 M,N inputs, even those with no surviving H cores.

For every representative, the trivial T character yields real mass equations: in each central J difference tag j, the undivided RHS is 128+37δ_(j,0)+6N_j; in each true exterior (i,j) tag the divided RHS is 64+3K_(i,j). These come from 32 sites times the constant of 4 for the undivided identity, not from an unverified Walsh phase. The code checks them directly in addition to the equivalent aggregated ordinary/mixed pair count equation.

| M | named N budgets | four-circuit core–budget rows | six-circuit rows | core × true exterior orbit checks |
|---|---:|---:|---:|---:|
| (0,2,3,5) | 2 | 0 | 0 | 0 |
| (0,2,4,4) | 4 | 66 | 0 | 70 |
| (0,3,3,4) | 7 | 0 | 0 | 0 |
| (1,1,3,5) | 1 | 0 | 0 | 0 |
| (1,1,4,4) | 3 | 5 | 0 | 5 |
| (1,2,2,5) | 4 | 0 | 0 | 0 |
| (1,2,3,4) | 11 | 19 | 0 | 21 |
| (1,3,3,3) | 30 | 248 | 0 | 613 |
| Total | 62 | **338** | **0** | **709** |

These counts refer to concrete local point placements compatible with necessary capacities. They are not layouts satisfying all physical equations, and the same local layout may appear against several budgets.

## Nontrivial true T role: one simultaneous test, every remaining candidate fails

Fix a nontrivial θ on T, with one common coordinate frame for all labels. A∈Z[J] is the vector of the four true signed P sums, b is the true signed Q₀ value at label zero, and X_i∈Z[J] are the twelve signed Q sums grouped by true exterior V source. Fourier transformation **over T alone** sends the original full 4·1 constant to zero but retains 37δ₀. In the central V label the original identity is
`Σ_i X_i*X_i = 37δ₀ + 6(signed K_min + signed spare) − A*A − 4bA − b²δ₀`.
In the exterior (i≠0), each undirected exterior same-colour source pair is counted in both directions in the full convolution. Dividing by two gives exactly
`(2A+bδ₀)*X_i + X_l*X_m = 3·signed K_i`
where l,m are the other two actual V sources. Here * is unnormalized convolution on the **same J labels**. The first equation's coefficient at j=0 is a sum of squares; j≠0 still supplies distinct jointly constrained self-convolution coefficients.

The checker enumerates every possible integer signed sum in each named column: an actual box of Q mass n allows only −n,−n+2,...,n; an exterior K mass m similarly bounds its transform; and in each central j, the true residual pointwise nonnegative K−K_min has fixed total s_j=N_j−Σ K_min, hence signed spare belongs to −s_j,−s_j+2,...,s_j. Reusing the same X vectors in all sixteen equations is essential. The check allows every independent signed combination consistent with these necessary ranges at one θ, even if some are not jointly liftable. For each tested θ, join the third vector by the exact central zero coefficient, then test the other three H and all twelve exterior rows. Continue to the next true character only if at least one joint vector triple exists. Every candidate has some character with **none**.

Independently confirmed first-failure histogram: **681** at binary label 1, **27** at label 2, **1** at label 3, total exactly 709. No prior optional parity rejection was used: the three true H cores at M=(1,2,3,4), N=(3,0,3,6), otherwise removable by the XOR screen, all occur explicitly with their actual point sets in the output and fail here at θ=1 as well. This completes r=0/1; a separate per-role feasible vector would not, conversely, be evidence of a true physical lift.

## Reproduction and bounded extension

The run uses no data files, packages or author code:
```sh
node AUDIT-D9-41-10-31-P-RANK7-OMEGA-ZERO-Q0-RANK5-LOW-CENTRAL-COMPLETE-INDEPENDENT.js
```
Independent script SHA-256 d481cad9d50f409ef60374c419cbe0e71a8a776028ccc8e506c7a618d113d190. Full matching executed output is frozen in the companion -RESULTS.json (about twelve seconds in pure hosted JavaScript). No Windows, Codex or paid resources.

The transferable step is “floor the same actual positive point load before Fourier transform, then keep one central spare mass **per physical box** while joining all exterior sources on one common character.” The smallest portability test is to take one proposed related real inlet, independently derive its full physical pair convolution and one true trivial-character mass table, then check whether an empty single-character simultaneous row still arises without discarding any actual phases or merging the central reserves. Merely shrinking a projected row list is not proof of a real configuration's nonexistence. No additional inlet was explored here.
