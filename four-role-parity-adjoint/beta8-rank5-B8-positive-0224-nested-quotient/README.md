# Positive rank-five [0,2,2,4] B8: two nested physical quotients

**Demiuleo (德谬蕾), 25 December 2026 Beijing.** AI-assisted author research and [independent AI mathematical/computational audit](AUDIT.md), not human peer review. In the actual z=−4 tetrahedral small-P0, beta-weight-eight branch, the affine rank-five relation-column shape [0,2,2,4] with maximum absolute signed Walsh coefficient 8 has no completion for **any** h=dim(U∩V)=0,1,2. This is a template exclusion. The two B6 signs on this same support were already published; their reciprocal is *not* valid here. The three other positive rank-five shapes were already treated in distinct proofs. Together with the independently checked other three positive rank-five shapes, this completes all four such support templates in the actual branch. See [coverage audit](AUDIT.md) for the exact synthesis. Higher ranks and other branches are not addressed; ν(9) stays in {41,44}.

## Input registration, not independent signs

Public dependencies below are in the [fixed four-role tree](https://github.com/Destopirow/open-math-notes/tree/2312019e44a82b39a51430ff2e1a72ff2e046b2f/four-role-parity-adjoint). The ordinary and signed banks, nonzero-XOR alignment and ordinary K registration are inherited; a successful loose quotient would *not* prove a physical lift.

* `beta8-rank5-B6-pair-pair-tetra/H2-B-OUT.md`, `H2-B-IN.md`, `H1-AXIAL.md`: the true eight sites are 0,16,8,24,4,2,1,23, XOR b=16. Modulo b the original coordinates have a double pair at 0,8 and a simple affine plane {1,2,4,7}. Set the new E-basis to old 3,5, set s to old 1 and t to old 8. In canonical local coordinates, E={0,1,2,3}, s=4,t=8, and the unsigned beta kernel is B=2(δ_0+δ_t)+δ_s*J_E. A common actual character makes all eight beta signs equal because the maximum is eight. The sign σ=±1 is read from the bank, so the folded signed beta is **σB** at the same actual shift v (and same local offset as the ordinary kernel).
* `PLUCKER-REAL-BENT-PRODUCT-DIRECTION-ALIGNMENT.md`, `beta8-ordinary-blocks-and-signed-templates/README.md`, `beta8-signed-quotient-bank/README.md`: folding along b turns R into a true singleton. Use the common actual large-side registration R'=δ at origin, k'=α', with α'²=4δ. Here A is the image of J_U; K has mass four, dominates |k'|, and is congruent to k' modulo two. The four V-coset K masses equal those of A (fixed by the outer quotient), and all subsequent folds retain these truths. If b∉U then α' has four unit entries, hence K=A in the b-fold. For b∈U, α' is a signed double at one of the two A sites; K must be even, and need not initially equal A.
* In h1,b∈U the two projected U sites are in outer labels 0 and 1. Pick the outer-1 generator in U, which aligns their internal coordinates. The two K masses of two are each a double singleton. One is already at the true A site by the α' impulse. The ordinary difference between these labels is B*(Z_i−Z_j)=±6(δ_0−δ_z), up to a common local shift. The zeros of B̂ in the 16-site coordinates are 4,9,10,11,13,14,15 and span the whole dual (9⊕10=3, 9⊕11=2, hence 1, and 9⊕1=8). Evaluating at the zeros forces z=0; thus K=A in every h1 case, independent of the signed beta. This is the already-audited *ordinary* displaced-defect argument, not a new B6 signed assumption. Also K=A in h0 because b∉U; h2 does not require K=A when the projected rank is <2.
* Let C,D be unsigned large counts and P,Q their signed counterparts, so P≡C, Q≡D mod 2 and |P|≤C, |Q|≤D. Define T=C+2D, Z=2C+D, W=P+2Q−3δ, N=2P+Q. Post-b equations on the 16-site local grid, with the true four outer labels, are
  ```
  A*T + B_v*Z = 8J + 3K;          α'*W + σB_v*N = 0 .
  ```
  Here B_v may have a local offset. It is included below, not silently normalized when v is anchored within the projected U. Total C,D are 15,14. The bank gives population masses C_i,D_i, signed sums p_i,q_i, the true projected α impulse/outer signs, σ and v. Source blobs at `3a484a61231f5d9ebd1675c03a40da13fa5c9736`: ordinary `79c69dcf01a9e3ec212fe015fe2a6020adeeaa1f` and signed 5-8 shard `17a48959e4c604413464ff10972089100951ccee`. All 800 rows are accounted for, 320/264/216 by h.

## New local structure: t-difference and equal s-halves

With local x=e+i s+j t, e∈E, i,j∈{0,1}, every physical outer cell has
```
W(e,i,0)−W(e,i,1) = k_i          independently of e;
sum_(e,j) W(e,0,j) = sum_(e,j) W(e,1,j) = w/2,
```
where w=p+2q−3·1_(origin cell) is that cell's registered augmentation. Indeed zeros of B̂ comprise the six characters nontrivial on t and E (either s character), and the character nontrivial only on s. Since α̂' never vanishes, at each such local frequency Ŵ vanishes on every outer extension. Invert first on the outer group, then on the s coordinate: the six zeros say exactly that the t-difference is E-constant separately for each i, and the final zero gives equal s-halves. A signed translation of B changes none of these zeros.

Project away E, ordering the resulting four sites by x=i+2j. In each cell the projected W, denoted w(x) here, satisfies for i=0,1
```
w(i)+w(i+2)=w/2,        w(i)−w(i+2)=4k_i .
```
Thus w is divisible by four in augmentation and w(x)≡w/4 (mod 2) at **every** one of the four sites. Since W≡C+δ, the unsigned projected c(x)+δ_(origin cell, x=0) has exactly that parity at every x. This conclusion uses the unfurled 16-site zeros before folding; it need not follow from the four-site operator alone. In an intermediate projection keeping one nonzero E-bit λ, the t-differences at its two bit values are equal **even** integers 2k_i. These retained congruences are the compatibility conditions that make the second-stage check decisive.

After projection along E, B_4=[2,4,2,0] at [0,s,t,s+t], and the ordinary uniform term is 32J. The equations retain their form, with α,A,K projected and with adequate local capacities relaxed. For each known cell population we enumerate weak four-part compositions c,d, the parity gate above, and for signed checks all coefficients P,Q in [−c,c], [−d,d] in steps of two with exact p_i,q_i. Test both displayed W constraints. Set f=(translated B_4)*z and send=σ(translated B_4)*N. No modular division of a singular Walsh relation is used. The following exact finite joins specify which necessary physical constraints are being tested.

### h0 and h1 nonzero augmentation

In h0 choose the outer splitting by U. K=A has one unit at local zero in every label. All f vectors must be identical, as both the A*T term and RHS are identical across labels. Require
```
sum_i T_i + f = 32J+3δ_0 .
```
Pair the first two local lists against the other two at their common f. Cover all four local offsets θ of B without assuming v independent of U. No signed assignments are needed beyond the local parity gate. All 320 rows excluded.

In h1 let block labels be (0,1) and (2,3), with the lift of outer-1 chosen in U. The within-V direction projects to g∈{0,1,2,3}, including g=0 for collapse. The A stencil in each left label is H=δ_0+δ_g, K_0=K_1=H, K_2=K_3=0. Within each block (i,i+1) the two opposite source f vectors are equal, hence f_i=f_{i+1} for both blocks. With L_i=T_i+T_{i+1}, set
```
G_i=32J+3K_i−H*L_i .
```
If v=0 or 1 require G_i=f_i in both blocks; if v=2 require G_0=f_2 and G_2=f_0. The 192 h1 rows with some nonzero w are all excluded already by this ordinary join and four-site parity, allowing all four θ and all g. Rows with identical h,v,C,D and componentwise |w| need only be checked once in these *ordinary-only* steps.

### h2: pair by the actual beta shift

All of U projects within the local four-site group. Its ordinary A is 4δ_0, twice one of the three lines through 0, or the whole four-site indicator. Generate every signed α compatible with A and its registered augmentation ±2, parity, and squared norm 4. These are exactly impulses ±2 at an A site in ranks zero/one, or four unit bent signs in rank two. (They follow by pushing forward a genuine bent plane.) In rank two K=A; for an impulse at a we generously allow K_0=2δ_a+2δ_k for **any** k of four sites. All other K labels are zero. This even covers rank-loss cases where stronger constraints might hold. For v=0 test all θ; for v=1 one may choose the lift of v at the beta center without changing the U coordinates, since U has no outer component.

For each i independently form four-site entries and
```
send_i=(f_i, σ B_{4,θ}*N_i),     want_i=(32J+3K_i−A*T_i, −α*W_i).
```
If i=i⊕v require send_i=want_i on the **same** entry. Otherwise find a pair with send_i=want_{i⊕v} and the converse. The other pair must also pass under exactly the same A,α,K,θ. Nonnegative ordinary contributions permit rejecting negative residuals in advance. Across 216 physical bank rows, all 9,984 tested loose geometry/sign/K/offset registrations have at least one failed self or paired block. No h2 completion, including arbitrary allowed residual K. These registrations are not counted as distinct physical orientations.

### h1 zero augmentation: retain the configurations, then refine

The remaining 72 signed rows have p=−δ, q=2δ, v=2 outside the outer U-line. We may therefore take θ=0 and still use the true outer-1 lift in U. For each g, enumerate the two local signed stencils α_0, α_1 above H, with registered sums (a signed 2 in the one registered outer label, zero in the other). For g=0 this is one double singleton; for g≠0 one equal-sign pair and one opposite pair. This gives 7 registrations per row. For every ordinary candidate pair in each block, now retain all signed entries passing the W half-sum/difference tests. For block (i,i+1) the signed residual wanted from the other block is the negative of
```
( α_0*W_i + α_1*W_{i+1},   α_1*W_i + α_0*W_{i+1} ).
```
Compare it with the two sends σ B_4*N in the other block, and conversely, while retaining both ordinary compatibility equations. Of the 504 registrations, matching records occur only in 32 physical bank rows and only at g=0. Enumerating **every** signed/unsigned four-site configuration, not just distinct residual signatures, leaves 80, on the following four populations (C;D):
```
(3,4,2,6; 4,2,8,0)    (3,4,6,2; 4,2,0,8)
(1,6,4,4; 10,0,2,2)   (5,2,4,4; 2,8,2,2).
```
These are loose necessary configurations, not lifts.

When g=0, the true local shared direction after b-fold is either zero or contained in E. Because E has rank two, one can choose a **nonzero** λ:E→F2 annihilating that direction. If it is already zero any nonzero λ works. Retain λ, together with s,t; this is an actual intermediate quotient by a line of E. Extend λ to be zero on chosen s,t, the U outer lift and the beta outer lift. The eight sites are x=i+2j+4λ; the actual kernel is B_8=2(δ_0+δ_t+δ_s+δ_{s+λbit}) (support indices 0,2,1,5). The full plane term maps with multiplicity two. The uniform term is 16J, not 32J. Since the shared direction still collapses, each left label's A is 2δ_0, K=A, and α is a signed double in the one outer label fixed by the row. There is no extra unknown α location here: the U lift is used for label 1 and the internal shared direction was killed.

For each of the 80 coarse configurations, at each site separately split the four nonnegative counts (c+P)/2,(c−P)/2,(d+Q)/2,(d−Q)/2 arbitrarily between λ=0 and λ=1. Selecting 0 through each total for the first side fixes the remainder; thus every compatible integer lift to these eight sites is considered. Keep the t-difference equality and evenness above, and test the two original equations exactly by matching the two blocks as before, now with A=2δ_0 per left label, signed α=±2δ_0 in its true label. If the impulse is in the odd outer label, swap the two demanded W vectors in each block. Positive ordinary caps are used only for safe early pruning. **Zero** complete matches. There is no need to solve for the omitted E bit or any signed minus phase, since every actual completion would already survive this projection.

## Reproduce and independently audit

Run `node verify.cjs /path/to/open-math-notes > replay.json`, then `diff -u results.json replay.json`. The program checks the two full input Git blob IDs before decoding in the Node CLI, recomputes the original basis change and all 16 Walsh coefficients, and checks all 800 source rows with small exact integers. The author also executed this pure computation on the complete pinned texts read through GitHub, without using the user's device. Exact scope/row/option/join census is in results.json. Early rejection only uses necessity/nonnegativity, not approximation or an execution cutoff. SHA-1 is used only to identify the pre-existing Git input blobs.

**Checks of highest value:** (1) derive the coarse parity and even equal third-bit differences directly from the actual signed zero frequencies; keep the defect at the registered physical origin and verify allowed common splittings when v belongs to the U image. (2) Independently generate the 80 full coarse configurations, especially both outer signed-impulse locations; split their two species and both signs, use the 16J scale and literal eight-site equations. For h2 in particular do not assume the K residual is at an A site. The two B6 signs' reciprocal, an independent per-cell gauge, a nonempty loose join, and a template-to-global leap would all be invalid shortcuts.

**Precedents and contribution.** The unsigned pair-pair-tetra stencil, ordinary rigid h1 K registration, general Plücker lemma, true rank-five signed bank, and Fourier inversion are earlier ingredients; see the fixed paths above. The previous [positive intersecting two-plane proof](https://github.com/Destopirow/open-math-notes/tree/2312019e44a82b39a51430ff2e1a72ff2e046b2f/four-role-parity-adjoint/beta8-rank5-B8-positive-intersecting-1133-axial) has a different stencil and its four-point capacity witness does not transfer. The contribution here is this shape's t-difference/s-half parity and a registered rank-one refinement selected to annihilate a shared direction **only after** the coarse physical equations force that direction into E. It closes the final scoped positive rank-five shape in combination with prior results and independent verification. No general priority claim. The independent replay and four-template coverage check are provided in [AUDIT.md](AUDIT.md), with [separate verifier](independent.cjs) and [results](independent-results.json). No unsupported extension to rank six/seven.
