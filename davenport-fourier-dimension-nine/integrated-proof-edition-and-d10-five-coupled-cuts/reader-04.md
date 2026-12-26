

---

## Original source: four-role-parity-adjoint/cut12-anchored-rectangle-switch/AUDIT.md

[Fixed public file](https://github.com/Destopirow/open-math-notes/blob/418ef5bc4857fc8402bb9335a36745d8b5543b71/four-role-parity-adjoint/cut12-anchored-rectangle-switch/AUDIT.md), blob 0e7fe24c874fa06710f661b6a70b11b402ad91cb. Historical status statements are at their own scope/date.

# Independent internal audit — 25 December 2026

**PASS for the necessary local rectangle inequalities, one rank-seven population exclusion, and the reported relaxed pointwise caps.** Internal AI verification, not human peer review; no change to ν(9) or the entire problem.

- The previously audited physical cut12 reduction fixes a common affine carrier and a genuine upper coset; all four roles are registered there. Its local convolution identity, source cardinality caps, two parity-demand thresholds and seven necessary rank-seven population multisets were retrieved and checked against the published predecessor.
- Fix t and define the matching edge for left point a as (a,t+a). For an unordered pair with distinct left points a,b, switch outputs (a,t+b),(b,t+a), with common direction s=t+a+b≠t. Any switched edge identifies both of its original matching edges uniquely, because t and both endpoints are known. Thus output edges cannot be reused across distinct pairs for this anchor. The source classes UU, VV and XY are disjoint; they yield respectively UU, VV and UV output pairs. This proves all four inequalities by partitioning according to output direction. No summation over anchors is valid using the same budget. For K=0, U+V≤1; K=1, capacity yields U+V≤2; K≥2, 2+3K≤4K. Hence floor((U+V)/2)≤K for all nonnegative integral K. The zero-defect partition follows from quadruple-count equality ΣUV=ΣXY, since binary-group equal-sum conditions rearrange exactly.
- Translate A,B by the unique B point, C,D by the unique C point; this changes every output by the same direction and preserves all sizes/disjointness. B=C={0}; common intersection |A∩D|=m gives at the origin (x,y,u,v)=(0,0,m,1), k=2m/3. At each symmetric-difference point, x+y=1 and therefore k is odd and at least 1. In the indicated p=11 physical upper cell (c,d,e)=(1,12,11), e≥23−4m/3 forces m≥9, with m≤11 and 3|m hence m=9. The anchored U pair inequality gives 36≤e−6=5, impossible. The other p=11 cell pair does not inherit this argument. The necessary rank-seven census is reduced from seven to six, not physical solutions.
- Independently implemented the relaxation in a different orientation: enumerate (k,u,v,x) and determine y by capacity, then propagate forward exact cost and achieved tail capacity, storing maximal achieved second parity credit for first parity credit and tail capacity. No dominance pruning; query each held root directly across all greater credit and supply levels. The integer capacities are bounded by the budget and clipped parity credit is sufficient. Iterate the four modes to stable root sets. All 14 rank-seven cell and five rank-eight reports match every raw/stage/type count, feasibility and cap exactly; the mixed-singleton census agrees too. See `independent.cjs` and `independent-results.json`. These comparisons only certify necessary conditions, and mode-wise witnesses need not be mutually compatible. Zero-defect cells' cap of one is separate.
- Source: [Chao Liu, arXiv:2610.38447v1](https://arxiv.org/abs/2610.38447v1), and the already audited registered cut12 precursor. No priority claim for combinatorial rectangle switching, additive energy or dynamic programming. The proof is scoped to the actual 19/22 full/full cut12 reduction; the abstract local inequality applies whenever its explicit premises hold.



---

## Original source: four-role-parity-adjoint/cut12-two-point-period-odd-anti-inverse/README.md

[Fixed public file](https://github.com/Destopirow/open-math-notes/blob/418ef5bc4857fc8402bb9335a36745d8b5543b71/four-role-parity-adjoint/cut12-two-point-period-odd-anti-inverse/README.md), blob bce3cedc27d552cd6b5bdc20bb0ad56ae8df9daa. Historical status statements are at their own scope/date.

# Two-point period and odd anti-inverse: the (2,10;9,5;4) cell is impossible

25 Dec 2026, Demiuleo (德谬蕾); [independent internal audit passed](https://github.com/Destopirow/open-math-notes/blob/418ef5bc4857fc8402bb9335a36745d8b5543b71/four-role-parity-adjoint/cut12-two-point-period-odd-anti-inverse/AUDIT.md), not human peer reviewed or a new ν(9). Uses the [previous physical anchored-rectangle result](https://github.com/Destopirow/open-math-notes/commit/06e407f1326da02d9d8e955583e32a67b60a67f0) and its six surviving necessary rank-seven populations. No novelty claim for Walsh inversion or pair-switch counting themselves.

## Scope

Consider a genuine full/full 19/22 combined cut-12 configuration in binary dimension nine. The twelve small points have affine rank seven. After actual small translation their union A∪B spans L=F2^7 affinely; after common identification in one of the two large L-cosets write C,D for its positive and negative subsets. Assume |A|=2, |B|=10, |C|=9, |D|=5, and localized ordinary cross defect e=4. A,B and C,D respectively disjoint. In this cell the actual equation is X+Y+2(U+V)=2+3K, with X=A*C, Y=B*D,U=A*D,V=B*C, all ordinary XOR convolutions; K nonnegative integral, ΣK=4. The proof below excludes the entire cell. The roles can be simultaneously interchanged (A,B,C,D)→(B,A,D,C), preserving the same physical equation and the affine rank of the small union. It is not permitted to swap only one half.

## 1. Exact registered period and mass histogram

Translate the small pair to A={0,a}. The previously verified local held-root credit/switch filter (copied as 'gate' in verify.cjs) retains only the following **positive** sites, in (k;x,y,u,v) order:
(1;0,5,0,0), (1;0,3,0,1), (1;0,3,1,0), (1;0,1,1,1), (1;1,2,0,1), (1;1,0,0,2), (1;1,2,1,0), (1;1,0,1,1), (1;2,1,0,1).
In particular K consists of four distinct single points, U≤1, V≤2. Each of four positive sites must be one of the nine types. At a zero-defect site, the five possibilities in (x,y,u,v) order are (2,0,0,0),(0,2,0,0),(1,1,0,0),(0,0,1,0),(0,0,0,1). These zero-site possibilities still include the mixed same-color-count site (1,1,0,0): the whole cell does not have e=0.

Sum X,Y,U,V exactly to 18,50,10,90. Since ΣXY=ΣUV by counting the quadruples a+b+c+d=0, the zero-site count for (1,1,0,0) is fixed by Σ_{K>0}(uv−xy). The other four zero-site counts are now determined, nonnegative integers. Enforce the previously audited two parity-adjoint demand sums and these elementary exact congruences:
- For each array Z=X,Y,U,V, Σ choose(Z(t),2) is even. An unordered pair of distinct representations at t switches to another pair at s≠t, with switching back an involution. 
- Σ XU, Σ XV, Σ YU, Σ YV are even. Each length-four equation shares one input set twice and the other two input sets are disjoint: e.g. mod2, ΣXU=<C,A*A*D>=|A|<C,D>=0.
- For every (x,u) its number of occurrences is even, since the actual two arrays X,U are constant on each a-pair. This is a restriction on their *joint* site profiles.

Verify all 495 unordered 4-site multisets (9 types with repetition). Four histograms remain; the full exceptional-site lists are in results.json. Their ordinary-site counts in the order above are respectively (8,18,2,8,88), (8,20,0,10,86), (8,20,2,8,86), (8,20,2,6,88). In every surviving histogram exactly eight positions have X=2; no position has X,U both nonzero. Consequently C consists of four full a-pairs and one singleton; D consists of five singletons (U≤1), and C,D have disjoint supports after ordinary projection along a. No full a-pair is possible in B: even one such pair paired with C's four distinct full pairs gives four different quotient output labels with V≥2 at each of the two lifts, so at least eight positive K sites, not four. Thus B has ten singleton quotient sites.

## 2. Odd inverse along the true anti-coordinate

Fix a linear section of L/⟨a⟩=H (dim 6), writing the minus or anti component as the difference of two lifts. This operation respects ordinary convolution when applied to both inputs. A^- =0; set β=B^- (ten ±1 sites), N=D^-+2C^- (five ±1 sites and one ±2 at distinct labels), k=K^-. Exact anti equation:
  β*N=3k.
K consists of four distinct true unit points, hence k has at most four nonzeros and all are ±1; colliding a-pairs cancel. Translate large sets together to bring the unique singleton of C to 0, and, by sign change of both N,k if needed, its coefficient in N to +2. Let W be the linear span in H of the other five distinct nonzero N-sites. Its rank r is 3,4,5. Every real Walsh value of N on W is odd and between −7 and 7, hence nonzero. On each W-coset the convolution equation is therefore invertible: k=0 forces β=0 there, otherwise β is uniquely determined by k.

For completeness the enumeration is independent of any choice of an artificial full K or upper role: choose r of the five independent-as-a-basis sites and map them to the coordinate basis; enumerate the remaining 5−r sites from distinct nonzero nonbasis labels. Common character modulation of N,β,k normalizes all chosen basis signs to +1 without changing supports, and the remaining signs are free. In a given active coset translate one occupied k site to 0 and set its sign +1 (other W-cosets need not share this normalization; we use necessary local types only). Enumerate all subsets containing 0 of sizes 1..4 and all other signs. For each, inverse using the exact integer array I=Walsh(315 / Walsh(N)) (unnormalized Walsh). β=(I*k)/(105·2^r). Every divisor of 315 used here is ±1,±3,±5,±7 and exact; retain only β all 0 or ±1 and mass 1..10.

Full candidate enumeration with this redundant but exhaustive basis normalization: r=3,4,5 have respectively 24,22,1 templates N, yielding 9,096 / 90,002 / 37,883 signed k trials, and 132 / 338 / 0 acceptable local tiles (redundant counts, not orbits). Possible triples (k support size,β support size,β affine rank) are
  r3: (2,2,1), (2,6,3), (4,4,2), (4,4,3);
  r4: (2,6,3), (2,10,4), (4,4,2), (4,8,4);
  r5: none.
Even taking the union over different N templates at each fixed r as a relaxation, at most four k sites in all cosets cannot produce 10 β sites when r=3 (two cost-two tiles give 4,8,12; a single cost-four gives 4). When r=4, only one cost-two tile with all ten β sites in a single affine W-coset is possible: the only other two-tile mass sum with individually permissible cost-two values is at least 12. Since B consists solely of singleton a-pairs, its full ordinary projection support equals these ten β labels. Along with A's projected origin these labels span dimension at most 5 in H, but A∪B has true affine rank 7 and its projection must have dimension 6. Contradiction. Rank 5 yields no active coset at all. This proves the scoped exclusion.

## 3. Consequences for the incoming six (not a dimension-nine solution)

The lone p=2 rank-seven profile had [(8,7,6),(9,5,4)], and therefore is impossible. At p=10 the profile [(4,11,14),(5,9,4)] is also impossible: its second large cell becomes (9,5,4) after the simultaneous color swap and its small roles become 2,10. In particular every actual cut12 with small p=2 must have small affine rank eight (smaller ranks previously excluded). There remain four necessary rank-seven profiles: both old p8 rows, the p10 [(2,12,12),(7,8,6)] row and the p11 [(3,11,12),(5,10,13)] row. No claim that any survivor lifts. Rank-eight counts and the global interval ν(9)∈{41,44} are unchanged.

Run 'node verify.cjs'; compare results.json for exact census. Independent audit suggested: build positive site options by other means/direct residual budgets, enumerate ordered exceptional profiles with a parity-and-moment terminal, and check the finite inverse using exact rational group algebra or direct Walsh condition for β from independent numerator reconstruction. Reusable mechanism: a true two-point physical role disappears in the anti coordinate; if the surviving large anti kernel has odd augmentation and a short actual carrier, integral synthesis reduces to separate low-rank signed sparse-output inverses. The proof does not claim arbitrary quotient role data suffice for a true lift, nor priority for standard harmonic analysis.


---

## Original source: four-role-parity-adjoint/cut12-two-point-period-odd-anti-inverse/AUDIT.md

[Fixed public file](https://github.com/Destopirow/open-math-notes/blob/418ef5bc4857fc8402bb9335a36745d8b5543b71/four-role-parity-adjoint/cut12-two-point-period-odd-anti-inverse/AUDIT.md), blob 20939c3259e3bc2b9ff3a9e0a92d25697adb8ae0. Historical status statements are at their own scope/date.

# Independent internal audit — 25 December 2026

**PASS for excluding the physical localized (2,10;9,5;4) cell at small affine rank seven.** Independent AI verification, not human peer review. The remaining rank-seven population count drops from six to four; p=2 now requires rank eight if a true cut12 exists. No change to ν(9).

- Start with the previously audited two-demand and anchored-switch inequalities on the same actual L-coset. Reimplemented the root filter using exact cost and achieved tail supply as states storing the maximum second credit (no dominance pruning), generating positive tuples by (k,u,v,x) then determining y. Exactly the nine exceptional types remain, all k=1, forcing four distinct defect sites, U≤1,V≤2. Independent enumeration of all 9⁴=6,561 ordered exceptional choices (equivalent to 495 unordered multisets) enforces the two parity credits, exact loads, ordinary sites, total size 128, even quadratic pair counts and paired X,U histogram. It leaves exactly the four listed histograms, matching all counts and dC=4,m=0. The parity of Σchoose(Z,2) follows from a fixed-point-free involution on pairs of actual convolution representations at their sum, swapping the endpoints; the switched sum differs in the binary group. The four cross terms are even because the repeated input squares to |input|δ modulo two and the other inputs are disjoint. Joint X,U counts are even from the actual period a. No use of whole-cell zero-defect tiling in the mixed zero-site case.
- Under A={0,a}, X is exactly two lifts of the C quotient occupancy, U likewise for D. Eight positions X=2 mean four full C pairs, remaining one C singleton. U≤1 and no jointly occupied X,U imply five D singletons on distinct C-disjoint quotient sites. One full B pair with four full C pairs creates four distinct quotient V≥2 sites, two lifts each; thus eight actual positive K sites, impossible. Hence B consists of ten singleton lifts at distinct quotient labels.
- Fix common linear section of H=L/⟨a⟩. Difference of a-pair lifts is a real algebra homomorphism for convolution; A^-=0 and the constant RHS vanishes in the anti component. Thus β*N=3k, β ten ±1 sites, N one ±2 (C singleton) and five distinct ±1 (D), k at most four unit signs. Translating C,D jointly places the ±2 site at the origin and translates k consistently; flipping signs of N,k together makes it +2. The remaining sites span rank 3–5. Coordinate changes map an actual chosen basis to coordinate vectors; simultaneous character modulation of β,N,k makes the basis signs +1. Per active coset, separately translate and flip β,k to normalize a k site to +1 at its local zero; this preserves the local kernel and is used only as a necessary relaxation. Every nonzero coset has nonzero k since every Walsh value of N is odd, magnitude ≤7 and nonzero.
- Independently reconstructed the inverse by direct character matrix: for each signed k trial compute every frequency numerator 315·hat(k)/hat(N), then sum directly against characters at each x; divide by 105·2^r. This differs from the author's convolution of inverse kernel with k. Reject unless each numerator is 0 or ±105·2^r, validate affine rank via iterative generated span rather than elimination. All signed trial totals 9,096/90,002/37,883, normalized kernel counts 24/22/1 and acceptable tile counts 132/338/0 match; every per-kernel triple census matches exactly. Independent ordered histogram and frequency code/results are included. The acceptance mass cutoff 10 is justified by total β support.
- Rank 3: with at most four k sites across cosets, costs 2+2 allow β masses 4,8,12; one cost4 gives mass4, no total10. Rank4: cost2 masses are 6 or 10, cost4 masses 4 or 8; only single cost2 mass10 can meet total10. Then all ten B labels lie in a single affine 4-flat, and together with A's image 0 span dimension at most five. But the true small union affinely spans 7 and contains the period a, so projection spans six. Rank5: no nonzero tile. This exhausts the real cell. Simultaneous color exchange preserves the local equation (X↔Y,U↔V), not an arbitrary separate-half swap; therefore it also excludes the referenced p=10 population containing (5,9,4). Remaining four necessary populations are not physical realizations. Source lineage [Liu, arXiv:2610.38447v1](https://arxiv.org/abs/2610.38447v1) and the pinned physical cut12 corpus. No priority assertion for ordinary Walsh inversion, pair switching or rank computation.



---

## Original source: four-role-parity-adjoint/cut12-zero-defect-four-point-saturation/README.md

[Fixed public file](https://github.com/Destopirow/open-math-notes/blob/418ef5bc4857fc8402bb9335a36745d8b5543b71/four-role-parity-adjoint/cut12-zero-defect-four-point-saturation/README.md), blob c4a02ba5a9cbd82acd9f284aaa39b3d54bb04348. Historical status statements are at their own scope/date.

# Full-carrier saturation at a zero of the four-point transform: no (8,4;6,8) zero-defect slice

25 December 2026. Demiuleo (德谬蕾), AI-assisted research note; see [independent A/B audit](https://github.com/Destopirow/open-math-notes/blob/418ef5bc4857fc8402bb9335a36745d8b5543b71/four-role-parity-adjoint/cut12-zero-defect-four-point-saturation/AUDIT.md). This eliminates one complete necessary rank-seven population in the D9 19-positive/22-negative full/full cut-12 problem, not all rank seven, rank eight or the global ν(9) problem. The [prior four remaining populations](https://github.com/Destopirow/open-math-notes/commit/95fd376fb3a6fdf1c5cde15b75069764624fc9f4) and the [registered pure zero-defect fact](https://github.com/Destopirow/open-math-notes/commit/06e407f1326da02d9d8e955583e32a67b60a67f0) are dependencies. No novelty claim for ordinary character bounds or Walsh inversion themselves.

**Claim.** Suppose A,B are disjoint in L=F2^7 with cardinalities 8,4 and their small union truly affinely spans L. C,D disjoint in one registered outer L-cell with cardinalities 6,8 cannot obey the actual zero-defect four-role equation
  X+Y+2(U+V)=2J,     X=A*C, Y=B*D, U=A*D, V=B*C.
All products are ordinary nonnegative XOR convolutions on the same cell, J the all-ones function. This is the (6,8,0) cell of the p=8 population [(5,10,8),(6,8,0)]. It cannot be rescued by changing the other cell.

## Registered separation and a spectral saturation principle

At zero defect U+V≤1 at each point. By rearranging the same four-term XOR equation ΣUV=ΣXY, so XY=0 pointwise too. Thus X,Y only take 0,2, U,V only 0,1, and the four positive supports partition the cell. We are using the stronger shared collision statement, not guessing which of the two same-color arrays is positive.

Translate the two small roles together so 0∈B and its affine carrier W is now linear; all directions on the two sides of the physical equation merely translate together. In H=L/W denote the ordinary nonnegative projection of A by a. Its total mass is eight; supp(a) spans H linearly because A∪B affinely spans L with B projected to 0. At most one character on H can have â=−8: two distinct such characters would both take −1 everywhere on supp(a) by positivity and hence their nontrivial product would take +1 on the whole spanning set. In both quotient equations below, at every nontrivial character with t=hat(T)=0, s=hat(S)≠0 implies â=−8. Thus among *all* nontrivial zeros of hat(T), at most one can see a nonzero hat(S). This is a genuine common exception, not one per slice.

General useful extraction: if H fibres by a subgroup M and a character restriction on M has only one nonzero global extension in hat(S), then its partial signed sum in each actual M-coset is a single character times a nonzero constant, by Walsh inversion on H/M; in particular every such block is nonempty. If the partials are also forced to be even via a smaller quotient, each block needs at least two units. This use of a true affine-rank input plus a local mass obstruction is stronger than checking Fourier divisibility without inter-frequency registration.

## I. B is a plane

W has order four and B=W. H has dimension five. For each W-block, Y=B*D is the constant |D_block|, hence |D_block|=0 or 2. Similarly V=B*C is constant 0 or 1. Their supports are disjoint. Thus C projects to the indicator S of six distinct points and D projects to 2T where T indicates four distinct points, S∩T empty. Project the ordinary equation:
  a*(S+4T)+8S+8T=8J.
At nontrivial characters, (s+4t)â=−8(s+t), giving the stated saturation at t=0. Large translation of S,T together is free; place 0 in T. Its carrier M has rank 2 or 3. In rank 2, T is all of M; take the identity quotient of M onto the plane F2^2. In rank 3, T is a tetrahedron; project M by w=XOR(T)≠0 onto a plane. The w-pairs contain exactly one tetrahedral vertex each (w is neither 0 nor a difference of two of its four distinct vertices). In either case the actual projection of T is uniform on a plane. All three nontrivial characters of this plane pull back to restrictions for which hat(T) vanishes on every extension.

For each M-coset push S into a nonnegative integer four-cell array on this same plane, keeping the coset tag. Among its three nontrivial partial modes across all cosets, either all are zero identically or just one has a unique global extension, since at most one exception is allowed. If all vanish, each block's four-cell array is constant, hence 4 divides total six, impossible. Otherwise that one mode has a nonzero partial in every block. The two other modes vanish, so the four integer values are constant on each of two pairs (only DC and the one order-two character); nonzero mode forces a nonempty block with total at least two. There are 8 or 4 distinct M-cosets for rank 2 or 3, respectively, hence total is at least 8, again contrary to six. This excludes every plane B.

## II. B is a tetrahedron

Now |W|=8, H has dimension four; w=XOR(B) is its nonzero anti direction, B and B+w partition W. On each physical W-block, Y(t)+Y(t+w)=|D_block|. Since Y takes only 0 and 2, |D_block| is 0,2 or 4. A two-point D-block would imply the two translates of B have identical supports (Y even), giving B a nonzero period, impossible for an affinely independent tetrahedron (such a period pairs four points and makes their XOR zero). Thus each nonempty D-block has four points and Y=2 everywhere on that block, forbidding C there via YV=0. On any C-block, B*C≤1 excludes each difference in B+B except zero. All six nonzero tetrahedron edge differences are different and exhaust W except 0,w, so the C-block has at most two points. On H let S be actual C occupancy, total 6, values 0,1,2, and let T be the two-element D-block support, disjoint from S. D projects to 4T, B to 4δ. Project the same true equation:
  a*(S+8T)+8S+16T=16J.
At nontrivial frequencies (s+8t)â=−8(s+2t), with the same saturation implication. Translate T to {0,g}. On characters odd on g, t=0, so at most one such extension has s≠0. If it existed, the actual difference of S across g-pairs would be nonzero on every one of eight pairs, by the partial inversion observation. This would need total S mass ≥8. Thus S is g-periodic. For every character even on g, s equals twice the transform of an integer array on the quotient of total 3. Choose any nontrivial such character: t=2 and s∈{−6,−2,2,6}. The equation forces â=−8(s+4)/(s+16), respectively 8/5, −8/7, −8/3, −40/11, none integral. Contradiction.

## Author numerical cross-check and scope (independent A/B in AUDIT.md)

verify.cjs additionally performs an ordinary projection check not using the global −8 uniqueness or partial-spectrum scarcity proof:
1. Plane B: normalize the six-point set S by true common large translation and a linear quotient basis; its affine rank is 3,4,5, so fix an affine basis at 0 and coordinate vectors, then enumerate all remaining S labels in that span. Enumerate every disjoint T of size 4. Of 89,700/164,450/14,950 candidate rows, none even gives bounded even integer â on all nontrivial modes. The normalizations are only necessary population tests; singular modes with 0=0 are left free.
2. Tetra B: on a true 8-point block enumerate disjoint C,D subsets, enforcing Y=0/2, V≤1 and YV=0. Population classes (0,0),(0,4),(1,0),(2,0) have counts 1,6,8,4 respectively. In the 16-point quotient normalize T to {0,1} by common large translation and quotient linear change. Among 19,383 admissible S occupancy arrays, no row passes the nonsingular scalar integer tests.

Together with the previously audited two-point exclusions, **three necessary rank-seven multisets remain**: p8 [(3,11,4),(8,7,4)], p10 [(2,12,12),(7,8,6)], p11 [(3,11,12),(5,10,13)]. These are (C,D,e) of the two true large cells, not physical solutions. In particular all remaining rank-seven cells now have strictly positive defect. The global cut lower bound 12 and ν(9)∈{41,44} are unchanged. Rank-eight cases unaffected. On p10 the earlier e4 inverse cannot simply be reused at e6: for the simultaneously color-swapped (2,10;8,7;e6) the earlier terminal histogram conditions allow 112 preliminary multiplicity histograms, with multiple different pair counts; this is a diagnostic about a weakened filter, not a physical result or an extra exclusion.

Next: the p10 swapped row has actual two-point small and two-point large roles in its other cell; exploit their geometric directions jointly. For p8 both actual e4 cells see the *same* real four-point B up to one shared coordinate system; do not choose unrelated bases or scalar survivors independently for a claimed new exclusion. The saturation tool should only be invoked where the Fourier ratio truly reaches the entire source mass, not where a weak bound is close.


---

## Original source: four-role-parity-adjoint/cut12-zero-defect-four-point-saturation/AUDIT.md

[Fixed public file](https://github.com/Destopirow/open-math-notes/blob/418ef5bc4857fc8402bb9335a36745d8b5543b71/four-role-parity-adjoint/cut12-zero-defect-four-point-saturation/AUDIT.md), blob a4a7e4ae9ffb1c46ef7e1d858fa0facd1b49ae58. Historical status statements are at their own scope/date.

# Independent A/B audit — PASS, 25 December 2026

**德谬蕾 (Demiuleo)**. Independent AI proof and exact census, not human peer review. This excludes the true (6,8,0) cell of the p=8 population [(5,10,8),(6,8,0)], one of four previously registered rank-seven multisets. Only three necessary rank-seven populations remain; not a claim about an actual lifting, rank-eight eliminations, all cut12 or global ν(9)={41,44}.

## A: independent analytic derivation
From zero defect and the ordinary equation X+Y+2(U+V)=2J, UV=0 since U+V≤1; summing XY and UV gives equality by rearranging the same four summation labels A+C=B+D iff A+D=B+C in characteristic two. Hence XY=0 and the four disjoint support counts have the prescribed 0/2,0/2,0/1,0/1 values. Translate the physical small B into its linear affine carrier; the disjoint A∪B has full affine rank seven, therefore the ordinary projected A support spans the quotient. A nonnegative total-eight mass Fourier coefficient -8 means that character is -1 on every occupied point. Two distinct such characters would have nontrivial product +1 on a spanning set, impossible. Only one global saturation character can occur, not one per coset.

If B is a plane W, physical B-convolution is constant in each four-point block, forcing disjoint C occupancy S of six distinct sites and D occupancy 2T of four sites. Ordinary projection gives a*(S+4T)+8S+8T=8J on F2^5; at every nonzero character with t=0 and s≠0 forces â=-8. Four distinct T points after translation either form a two-plane or basis tetrahedron of rank three. In the latter case their nonzero XOR is not an edge difference and quotient by it maps all four bijectively onto a plane. Thus the three nontrivial plane characters have t=0 on every extension. For each coset of the carrier, restriction to such a character is the inverse Fourier transform over the quotient of the full S coefficients at its extensions, with a harmless representative phase. At most one extension across all three modes is nonzero. If none, every four-cell projected block is constant, 4 divides 6 impossible. If one, every one of at least four cosets has nonzero partial; other modes vanish so its integer cells occur in pairs, mass ≥2. Total ≥8, contradiction.

If B is a tetrahedron W=F2^3, complement via translation by xor(B)≠0. The Y(t)+Y(t+w) identity forces even D-block size ≤4; two translates contributing even counts would coincide, a nonzero period impossible because xor(B)≠0. Each nonempty D-block thus size 4, Y identically 2 and C absent there. Six distinct nonzero B edge differences leave only w, so a C-block contains at most two points. Quotient now F2^4, disjoint T two D blocks and ordinary C occupancy S mass 6; a*(S+8T)+8S+16T=16J. Translate T to {0,g}. Odd-on-g characters see t=0, hence at most one nonzero s. If one, each of the eight g-pairs would have nonzero occupancy difference, total ≥8. Otherwise S is g-periodic. For a nonzero even-on-g character, t=2 and s=twice a signed sum of total-three integer mass, so s∈{-6,-2,2,6}; forced â=-8(s+4)/(s+16) is respectively 8/5,-8/7,-8/3,-40/11, never an integer. Contradiction independent of computation.

## B: independent, larger numerical population test
Instead of normalizing S as in the author, normalize T first under the common affine coordinate change. For *each* plane-B type T={0,1,2,3} and T={0,1,2,4}, enumerate every six-subset of the other 28 quotient points: 376,740+376,740, no row satisfies all exact bounded-even A Fourier ratios; zero denominator handled by checking numerator, no division at singular modes. For tetra B, enumerate all 3^8 disjoint physical block assignments with B fixed {0,1,2,4}, direct convolutions: (C,D) occupancy (0,0):1, (0,4):6, (1,0):8, (2,0):4, no other. Then normalize actual T to {0,1}, enumerate all 19,383 mass-six arrays on the other 14 cells bounded by two, no row passes. These are necessary ordinary projections, no artificial assertion of sufficiency. Code uses direct character dot products, no global saturation argument. [C++](https://github.com/Destopirow/open-math-notes/blob/418ef5bc4857fc8402bb9335a36745d8b5543b71/four-role-parity-adjoint/cut12-zero-defect-four-point-saturation/independent-four-point.cpp), [outputs](https://github.com/Destopirow/open-math-notes/blob/418ef5bc4857fc8402bb9335a36745d8b5543b71/four-role-parity-adjoint/cut12-zero-defect-four-point-saturation/independent-four-point-results.txt); compile with g++ -std=c++17 -O3. Sources: the exact [previous rank-seven populations](https://github.com/Destopirow/open-math-notes/blob/418ef5bc4857fc8402bb9335a36745d8b5543b71/four-role-parity-adjoint/cut12-two-point-period-odd-anti-inverse/README.md) and [zero-defect separation](https://github.com/Destopirow/open-math-notes/blob/418ef5bc4857fc8402bb9335a36745d8b5543b71/four-role-parity-adjoint/cut12-anchored-rectangle-switch/README.md) were checked. Standard Walsh inversion and extremal character values are antecedents; the new scoped mechanism is the registered full-rank scarcity plus integer coset-mass obstruction. The remaining three actual necessary pairs all have positive defects; p10 e6 diagnostic preliminary histograms are not an additional exclusion.



---

## Original source: four-role-parity-adjoint/cut12-minority-lift-coloured-switch/README.md

[Fixed public file](https://github.com/Destopirow/open-math-notes/blob/418ef5bc4857fc8402bb9335a36745d8b5543b71/four-role-parity-adjoint/cut12-minority-lift-coloured-switch/README.md), blob 903fd37da669e4af4693ee8b20221508f24f2167. Historical status statements are at their own scope/date.

# Compressed minority-layer lifting and simultaneous coloured rectangle switches

25 December 2026. Demiuleo (德谬蕾). Independently AI checked; see [audit](https://github.com/Destopirow/open-math-notes/blob/418ef5bc4857fc8402bb9335a36745d8b5543b71/four-role-parity-adjoint/cut12-minority-lift-coloured-switch/AUDIT.md). The application is to the **actual second large cell after simultaneous color swap** in the remaining rank-seven D9 cut-12 p=10 profile. It does not exclude the whole profile, either other rank-seven profile, the rank-eight cases, or either possible ν(9).

The currently audited public status is [160bdd29](https://github.com/Destopirow/open-math-notes/commit/160bdd2968329b2df5065ead69c716ee23ff43b4); the local held-root and basic two-point histogram methods are [06e407f1](https://github.com/Destopirow/open-math-notes/commit/06e407f1326da02d9d8e955583e32a67b60a67f0) and [95fd376f](https://github.com/Destopirow/open-math-notes/commit/95fd376fb3a6fdf1c5cde15b75069764624fc9f4). The elementary degree/support bound on a product grid and finite Walsh orthogonality are not claimed as new. The new transfer here puts a ternary annihilating convolution on a free odd sign cube by dualizing its actual affine evaluation embedding. It is combined with full physical population checks, not a claim that a template search suffices.

## Actual scope and result

In L=F2^7, small A={0,a}, B of size 10 are disjoint with union affinely spanning L. Large C,D, in **one actual registered cell** after a joint large translation, are disjoint of sizes 8,7. Ordinary X=A*C, Y=B*D, U=A*D, V=B*C obey X+Y+2(U+V)=2+3K with K≥0 integral, ΣK=6. This is (8,7,6) after swapping both small and large colors in the p10 profile [(2,12,12),(7,8,6)] of the previous audit. Let cF,dF be the number of full a-pairs in C,D; m their number of mixed a-pairs (one point from each). All ten B points are necessarily in different a-pairs. On H=L/⟨a⟩ the real anti-kernel N=D^-+2C^- reduces modulo three to an actual ±1 array supported on the union of the C,D singleton labels. Its weight is n=15−2cF−2dF−m. No physical solution can have n≤7, in particular C cannot be the union of four full a-pairs. The initial 112 prefilter histograms reduce to 24 by coloured switching, and then to nine necessary histograms with n=8 or 9. Nine histograms do not mean nine physical solutions.

## 1. Full ten-category switch envelope and fibre parity

Use the exact point and parity tests of the earlier two-point proof: the previously audited sitewise held-root pruning, totals of X,Y,U,V, ΣXY=ΣUV, parity of Σ choose(Z,2) for every one of the four loads, crossed evenness for all shared-endpoint types, and even counts of every (X,U) from the exact a-period. At cost 6 this gives the 112 initial histograms; all zero-defect rows are represented by their exact multiplicities, not discarded. The code includes this baseline, not a dependency on a stale log.

Let v=(x,y,u,v) denote the four load counts at one physical site and call their labels X,Y,U,V. An unordered pair of distinctly selected representations at an anchor t switches endpoints to two distinct representations with common output s≠t. Their target type-pair is the same as the source type-pair except XY becomes UV and UV becomes XY. For the same source type i there are choose(v_i,2) pairs; for distinct i,j there are v_i v_j. For fixed t the switched representations for different source pairs do not reuse any ordered physical representation: its left endpoint and its right endpoint identify the original two anchor edges. Switching an entire family must therefore fit the true four capacities at each other site.

There are ten unordered target type-pairs including loops. For each of their 1023 nonempty subsets J, define H_J(v) as the maximum number of pairs in J one can draw from capacities v without reusing an item. It is exactly 0 or max(1+H_J(v−e_i−e_j)) over feasible i,j∈J in the sense of the corresponding unordered pair labels (i=j costs two). A fixed root demands d_J(t), the sum of its choose/product counts whose *switched* type-pair lies in J. Then the physical necessary inequalities are d_J(t)+H_J(v(t)) ≤ Σ_s H_J(v(s)). This is one root at a time, with the same four true capacities at each tail site; different roots are never charged to a shared global budget. This envelope includes all target pair categories, not just the pure opposite-color families. Passing tests one-by-one is not a realization theorem.

Exactly 24 of the 112 true projected histogram candidates pass. At every such histogram cF≥2 and the number of sites with V≥2 is strictly less than 2cF (see recovered actual histogram data). If B had even one full a-pair, convolving it with each distinct full C pair would give V≥2 at both sites of cF distinct a-pairs. Contradiction; B consists of ten singleton labels. The joint census by (cF,dF,m,n; histogram count) is
(4,0,0,7;9), (4,1,0,5;2), (4,2,0,3;2), (3,1,0,7;1), (3,0,2,7;1), (3,0,1,8;2), (3,0,0,9;5), (2,1,0,9;1), (2,0,2,9;1).

## 2. General odd minority-layer lifting lemma

Use ternary coefficients. Let N be a signed ±1 array on n distinct points v_i in a binary affine r-flat. Translate its carrier to W=F2^r, and suppose that for two opposite weights j and n−j (j<n/2) these are **all** the numbers of minus signs out of n giving a zero sum modulo three. Assume n is odd. For any nonzero ternary array b on W with b*N=0, at least 2^{r−j} entries of b are nonzero. Multiplying every sign by a common character or translating N does not affect this bound. For a larger ambient group where N has a single affine carrier, it holds separately on each nonzero W-coset of b.

Proof: Mapping λ∈W* to the binary evaluation vector (λ·v_i)_i modulo the all-ones line defines an injective linear map I, since a character constant on an affinely spanning set is trivial. The dual of this binary quotient is the even coordinate-parity group E⊂F2^n; transposing I gives a surjection π:E→W. If ε denotes the vector of input minus signs of N, at every λ with hat(b)(λ) nonzero one has hat(N)(λ)=0, so Iλ+[ε] has a representative of weight j (take complement if necessary). Walsh inversion over F3 on each binary group is valid because its order is invertible. Modulate b∘π on E by the character ε. Its spectrum there now consists entirely of classes represented by j-subsets. Therefore the modulated function is a restriction of a homogeneous multilinear degree-j polynomial P in the n spin variables (−1)^{x_i}, with ternary coefficients. It is nonzero since π is onto. Since n is odd, flipping all spins interchanges E and its complement in the full cube. Homogeneity gives P(−s)=(−1)^j P(s), so both halves have the same nonzero density. A nonzero multilinear polynomial of degree ≤j on a full binary spin cube has nonzero density ≥2^{-j}: induct on degree, choosing a variable that appears with nonzero coefficient polynomial Q, and on every assignment with Q≠0 at least one choice of that spin is nonzero; the constant case is immediate. The support density on W equals that on E and hence the full cube. This proves the claim. For n=3,5,7 the needed j values are respectively 0,1,2. This statement deliberately does not assume n=8 or 9 have just one complementary shell.

## 3. Apply the lemma and the actual registered ordinary cells

Use a genuine linear section for a-pair differences. Since A^-=0, the integer anti equation is β*N=3k with β=B^- and k=K^-. Even though N has some real ±2 entries, modulo three it is ±1 on every singleton union label. On a mixed a-pair the C,D singles occupy *opposite* sites, so if C^- is σ and D^- is −σ, then N=σ, not zero. Normalize the entire upper half by one common translation so these n actual labels are in their linear direction space W⊂H. Its dimension r is their affine rank; after quotienting by W, the lower A at 0 stays there (no unregistered shifts). The ten nonzero entries of β are the true ten B labels with no full pairs. Their ordinary projection b on H/W has mass 10, b_i≤2^r and supp(b) spans H/W linearly; this last statement uses the full small affine rank including A at 0. Every positive b_i≥2^{r−j} by the lemma.

- n=3: the three distinct labels have r=2, j=0 forces full 4-cell blocks, incompatible with total 10.
- n=5: r=3 or4, j=1. At r=3 each block needs ≥4, so at most two active quotient positions, which cannot linearly span dimension 3. At r=4 each needs ≥8, hence at most one, insufficient for quotient dimension 2.
- n=7: r=3..6, j=2. At r=6 the single nonzero block would require ≥16. For r=3..5 enumerate the following transparent low-dimensional *ordinary* necessary test, not a signed-lift assumption. Put the full C-pair counts by quotient coset in f, total cF, and the full D-pairs in g, total dF. Then c=(8−2cF)δ+2f, d=(7−2dF)δ+2g. Since the full pairs occupy sites different from the n singleton union, impose f_i+g_i+n·1_{i=0}≤2^r. Projecting X+Y+2(U+V)=2+3K gives, pointwise on H/W,
  2c+4d+b*(2c+d)=2^{r+2}J+3E, E≥0 integral, ΣE=6.
For r=3,4,5 the respective numbers of admitted b vectors before/after checking span are 1792/1106, 22/9 and 2/1. Enumerate every nonnegative f,g of the two actual totals, retain E_i integral in [0,6]. For (cF,dF,m)=(4,0,0) and (3,0,2) there are zero registered ordinary rows for every r. For (3,1,0) there are 0,6,1 rows respectively and all have E_0=0. But the *same* unique histogram for (3,1,0) has four exceptional sites with k=1,U=1 and two with k=1,U=2. Every U=1 site belongs to a D-singleton a-pair (U=A*D), all five of whose quotient labels are at the normalized origin. Therefore E_0≥4, contradicting all seven rows. All n=7 cases are excluded.

The four remaining (cF,dF,m,n) types have n=8 or 9 as listed above, and all nine surviving prefilter histograms are in results.json. The other large cell (12,2,12) has yet to be simultaneously matched with these same small coordinates; no full p=10 exclusion, no rank-eight exclusion, no change in ν(9)∈{41,44} or the count of three necessary rank-seven populations. A natural next test is to retain the actual signed coefficient-2 sites when the n=8/9 kernel has several minority shells, and transfer the small B+pair coordinates intact to the (12,2,12) slice.

Run node verify.cjs and compare results.json. For independent checking, implement the 10-category root/tail envelope as a maximum matching on ≤12 individual four-colour items per site (or a separate integer partition routine); redo the projection by e-first recursion. Check the distinction between an even-degree homogeneous lift on the free sign cube for n=7 and a polynomial restricted to a parity slice with no valid homogeneity extension at n even.


---

## Original source: four-role-parity-adjoint/cut12-minority-lift-coloured-switch/AUDIT.md

[Fixed public file](https://github.com/Destopirow/open-math-notes/blob/418ef5bc4857fc8402bb9335a36745d8b5543b71/four-role-parity-adjoint/cut12-minority-lift-coloured-switch/AUDIT.md), blob 4e3f59111ccb9e1d49fc277fae79f91d1fc808aa. Historical status statements are at their own scope/date.

# Independent audit: simultaneous coloured rectangle envelope and odd minority shell

**PASS for the one registered p10 rank-seven large-cell branch, not the whole population.** 25 December 2026, Demiuleo / 德谬蕾. Frozen author candidate 492ec3fea2f9c9687530b002ff98b9d517976adb. Independent AI proof and computation; not external peer review.

## A. Logical checks

In the true binary representation at a fixed sum t, any two distinct left endpoints also determine distinct right endpoints. Switching cross endpoints gives two representations at the same other sum (because characteristic two). The four types come from two disjoint colour classes on each side; XY and UV exchange, all other unordered pairs retain their type. For this fixed t a target ordered representation has its original anchor edges uniquely determined by its left and right endpoints, hence cannot be reused by a different unordered source pair. This proves each of the 1,023 subset packing inequalities, charging neither the anchor itself nor hypothetical shared capacity across distinct roots. Necessary only, not sufficient. The old parity/held-root restrictions are within the already audited exact actual-cell setting. Counts with x/u=2 refer to actual full C/D pairs and x=u=1 to mixed pairs, not independent quotient histograms. The physical B-full exclusion uses cF separate quotient labels; each yields two distinct sites V≥2, which exceed the available number. No assumption about B singletons is used before this gate.

For the odd lifting tool, translate the actual affine support of the real mod-three signed N to its direction space W, so evaluation modulo the all-ones vector is injective. Its transpose from the even parity subgroup onto W is therefore surjective. Over F3 the group sizes are units, and annihilation forces spectral support only at zeros of N. Modulating on the even parity subgroup by the original sign vector shifts each of these modes to a weight-j representative (complement is the same character on even parity). Thus the lifted nonzero function is literally the restriction of a homogeneous squarefree Fourier polynomial on n free signs of degree j; the degree is not inferred from a formal parity slice. For odd n flipping every sign bijects the two parity slices with the same nonzero status, including when j is odd. The elementary product-grid induction applied over F3 gives fraction at least 2^{-j}, which is unchanged by pullback along a surjection. For n=3,5,7 the zero sum n−2w mod 3 yields exactly complementary weights (0,3),(1,4),(2,5). This reasoning remains valid on each coset but is not a general support statement for even n or multiple shells. The degree-support bound is classical (cf. [Bishnoi, Clark, Potukuchi, Schmitt, On zeros of a polynomial in a finite grid](https://arxiv.org/abs/1508.06020)); the present transfer uses actual affine evaluation and a single complementary shell.

True A={0,a} has anti-part zero. Beta is B's signed singletons, N=D^-+2C^-, all nonzero mod three at singleton labels: overlapping C and D single labels are at opposite positions by disjointness, so their weighted sum is one of ±1, not zero. Common translation of the actual upper sets places the affine singleton union in W without moving small A. On H/W, the ten distinct B labels give b with linearly spanning support because the full small union spans with A containing origin. A nonzero coset requires 2^{r-j} label mass. For n=3 this forces multiples of four against 10; for n=5 with r=3,4 it leaves ≤2 or ≤1 nonzero quotient positions, respectively, insufficient for dimension 3 or 2. For n=7 with r=6 at least 16 labels impossible. Remainder r=3,4,5 uses actual occupied singleton union plus disjoint physical full pairs, exact ordinary projection 2c+4d+b*(2c+d)=4·2^r+3E. For cF=3,dF=1,m=0, the unique seven-point histogram requires four sites with U=1,K=1 and two with U=2,K=1; all U=1 must lie inside W/core zero quotient cell since the five D singleton labels lie there. Its E0≥4 is incompatible with every ordinary surviving registration (E0=0). This rules all n≤7 branches in this cell; the eight/nine point cases and companion cell remain.

## B. Independently implemented arithmetic

[Independent code](https://github.com/Destopirow/open-math-notes/blob/418ef5bc4857fc8402bb9335a36745d8b5543b71/four-role-parity-adjoint/cut12-minority-lift-coloured-switch/independent-item-matching.cjs) generates positive rows by k,x,u,v and derives y, independent clipped credit forward tail DP (no Pareto truncation), recovers 100 raw rows → 27 stable rows → 112 histograms from actual fixed totals (16,70,14,80), ordinary residual and exact parity. Each site is expanded into one item per representation with its true colour, and the matching test for every type subset uses item bitmask skip-or-match recursion rather than capacity recursion. Exactly 24 candidates remain, with the stated nine subtype multiplicities. Counting all V≥2 sites including multiplicity shows none can admit a full B pair. Then the quotient ordinary test enumerates weak population vectors, span by explicit closure, and indexes full left rows against all nonnegative E compositions of total six. Independent registrations have exactly the author values (r3/r4/r5/r6 before/after spans 1792/1106,22/9,2/1,0/0), zero for two subtype rows, 0/6/1/0 for the third, E0=0 for all. All twelve projection records, including all seven full registrations, equal the frozen author data, and the final nine histograms match as unordered row multisets. [Results](https://github.com/Destopirow/open-math-notes/blob/418ef5bc4857fc8402bb9335a36745d8b5543b71/four-role-parity-adjoint/cut12-minority-lift-coloured-switch/independent-item-matching-results.json).

This does not prove the nine remaining histograms are realizable or reduce the public number of three necessary rank-seven populations. The previous p8 zero-defect exclusion and prior source boundary ([Liu arXiv:2610.38447v1](https://arxiv.org/abs/2610.38447v1)) are unchanged. ν(9) remains {41,44}.



---

## Original source: four-role-parity-adjoint/cut12-complementary-doublets-rank7-p10/README.md

[Fixed public file](https://github.com/Destopirow/open-math-notes/blob/418ef5bc4857fc8402bb9335a36745d8b5543b71/four-role-parity-adjoint/cut12-complementary-doublets-rank7-p10/README.md), blob 6915d5ea9b938751a9b6d63fb9d12167245fbc26. Historical status statements are at their own scope/date.

# Complementary physical doublets: rank-seven small p=10 excluded by shared direction and a sign-seven divisor

25 Dec 2026. Demiuleo (德谬蕾), [independent internal audit passed](https://github.com/Destopirow/open-math-notes/blob/418ef5bc4857fc8402bb9335a36745d8b5543b71/four-role-parity-adjoint/cut12-complementary-doublets-rank7-p10/AUDIT.md), not human peer reviewed. This addresses **only** the genuine D9 full/full 19/22 combined cut-12, small p=10, affine rank seven. It closes its last rank-seven population, not all cut12 or either candidate for ν(9).

## Why both outer cells matter

The previously audited rank-seven p10 population is [(2,12,12),(7,8,6)] in the original orientation. In the *same* simultaneous positive/negative role exchange, small A has 2 and small B has 10, and the two true registered large cells have (C,D,e)=(12,2,12) and (8,7,6). The [sibling-cell result](https://github.com/Destopirow/open-math-notes/commit/6a5add67f1a6d7414045286168b6ecccef8b8356) in the e6 slice forces B to have **no full pair** in the true direction a of A. This is the only new sibling conclusion needed from that audit; it applies to the shared small sets, not newly selected coordinates. The [previous rank-seven reductions](https://github.com/Destopirow/open-math-notes/commit/160bdd2968329b2df5065ead69c716ee23ff43b4) and earlier scoped results supply the population list. No need to realize or exhaust the remaining n=8/9 e6 histograms individually.

In the e12 cell, normalize by a common small translation and a common large translation such that A={0,a}, D={0,d}. These shifts preserve a and all four-role registrations, and translate K once. Small A∪B spans L=F2^7 affinely; A,B and C,D are respectively disjoint. For X=A*C, Y=B*D, U=A*D, V=B*C the usual true ordinary relation is
  X+Y+2(U+V)=2J+3K,     K≥0 integral, Σ K=12.

## Parallel a=d

The two positions 0,a have X=Y=0 by disjointness (D=A in the normalized coordinates), U=2. There V=2 mod 3 because 4+2V=2+3K. In fact V=2 at both. For clarity this does not require trusting a numerical list of rooted types: the [physical anchor switch](https://github.com/Destopirow/open-math-notes/commit/06e407f1326da02d9d8e955583e32a67b60a67f0) states choose(U,2)+choose(V,2)+XY ≤ e−K at that position. For V≥5 the left side is at least 11 whereas K≥4 leaves at most 8. Equivalently, two distinct anchored U- or V-edges switch to two actual new edges at another site, without reuse for that fixed anchor; each site's floor((U+V)/2)≤K. Thus the two central sites each have K=2, consuming four mass.

B occupies ten singleton a-pair labels. The sum V(0)+V(a)=4 counts all C-points in a-pair labels occupied by B, including two if C fills that label. At least six of the ten B labels therefore contain no C point; none is the central label (B disjoint A). On both lifts of each such label X=0,Y=1, so K is odd, costing at least twelve additional units. Contradiction to e=12. Parallel doublets are impossible.

## Transverse a≠d: a registered four-site grid

Let W=⟨a,d⟩ of size four, H=L/W of size 32. Denote true unsigned B,C populations per block by b,c and the block sum of K by E. Because each block contains two a-lines and B occupies each a-pair at most once, b∈{0,1,2}. It has total 10, and its positive positions span H **linearly**: projecting the full affine small union leaves exactly 0 and these positions. c has total 12. In every block the X entries are its two a-row counts of C, constant across each row; the Y entries are its two d-column counts of B, constant down each column. If b is odd, the two Y-column values have opposite parity: in each of the two rows exactly one X+Y is odd regardless of the X parity, so K must be odd at two positions. This uses transversality, not just an arbitrary additive scalar test.

The exact projected equation is
  2c+2b+8δ+2(b*c)=8J+3E.
Thus E is even at every block, and h=E/2 is nonnegative integral of total 6. The row/column parity just proved gives h_i≥1 wherever b_i=1. Rearranging yields the registered factorization
  (δ+b)*(δ+c)=4J+3h−3δ.
The negative δ has the true common position where the two normalized lines interact; there is no freedom to shift b or c once this is fixed. This compression converts small integral defect into a restricted ordinary product with odd Fourier factors.

Let m count the positions with b_i=2. There are 10−2m singleton blocks, each consumes ≥1 in h, so m=2,3,4 or 5. At each nontrivial binary character,
  (1+b̂)(1+ĉ)=3(ĥ−1).
The factor 1+b̂ is odd (total b=10), hence nonzero. In particular if |1+b̂|=7 then ĥ−1 is divisible by seven. Since −6≤ĥ≤6 and ĥ is even, the only possibility is ĥ=−6. By nonnegativity the whole h support is on that character's *negative* half. Intersect all such true halves to obtain the allowed support for h; every singleton b label must belong to it.

This sign-forcing divisor technique generalizes locally: if a true factored Fourier identity forces the transform of a positive low-mass residual to its negative extreme at an entire set of frequencies, all residual mass lives on the intersection of the corresponding affine hyperplanes. It is incorrect merely to choose independently allowable Fourier values. Here that intersection is checked against the original occupancy parity tax before testing existence of an integral partner c.

## Small finite terminal

1. For each m choose five independent occupied labels of b (they exist) and take them as the coordinate basis of H. If j of these five have weight two, order them first. The remaining m−j double labels and (10−2m)−(5−j) singles occupy distinct nonbasis labels. The list of 27 such labels **includes 0**. Iterate all choices; no translations, additional quotient rephasings, or assumption that the chosen basis is canonical. Redundant counts are harmless.
2. Compute the ordinary integer b̂ on all 32 characters. Intersect the negative halves for all nontrivial characters with |1+b̂|=7. Reject if a singleton position is outside. Put one unit of h on each singleton, distribute the remaining 6−(10−2m) indistinguishable units on the intersection, including possible repeats and already occupied singleton positions.
3. At every nontrivial frequency the exact necessary partner is ĉ=3(ĥ−1)/(1+b̂)−1. Reject if it is not an integer. We do not need any parity checks on ĉ, inverse positivity, or extra constraints from the nine e6 histograms: **no row passes even this weaker integrality condition**.

| m | normalized b | b after forced supports | h tried | integral at all nontrivial frequencies |
|---:|---:|---:|---:|---:|
|2|20,475|784|784|0|
|3|1,404|0|0|0|
|4|54|2|7,752|0|
|5|1|1|1|0|

For m=2 the six singleton labels consume the whole residual. For m=4 the two b candidates both have a 16-position allowed carrier: fixing the two mandatory units leaves choose(19,4)=3,876 choices each. For m=5 the allowed carrier is a single label. The accompanying verify.cjs is standalone ordinary arithmetic (all integers small; quotient integrality tested explicitly). Compare with results.json. Suggested independent check: use binary dependency masks on the 5–8 occupied labels instead of choosing a weighted coordinate basis, and test the divisibility as integer remainders before any inverse Fourier calculation. The two normalizations need not give identical raw orbit counts.

Parallel and transverse cases exhaust all actual pairs of directions. Therefore no rank-seven p=10 cut12 population survives. Since smaller ranks were previously excluded, **p=10 now requires rank eight**, just as p=1,2 already did. Exactly two previously necessary rank-seven population multisets remain: p8 [(3,11,4),(8,7,4)] and p11 [(3,11,12),(5,10,13)]. No physical existence of either is established. Rank-eight p10 remains open and ν(9) is still in {41,44}. The proof exploits sibling registration rather than presenting a new score from running a larger search; the harmonic analysis and switching ingredients are elementary or from the pinned previous work, with no external firstness claim.


---

## Original source: four-role-parity-adjoint/cut12-complementary-doublets-rank7-p10/AUDIT.md

[Fixed public file](https://github.com/Destopirow/open-math-notes/blob/418ef5bc4857fc8402bb9335a36745d8b5543b71/four-role-parity-adjoint/cut12-complementary-doublets-rank7-p10/AUDIT.md), blob e0f8270c150ec50104e067963a557ce473fd25ce. Historical status statements are at their own scope/date.

# Independent verification — 25 December 2026

PASS (independent internal AI verification, not human peer review). The previously independently checked sibling e6 result explicitly forces ten distinct B pair labels in the same color orientation. No n=8/9 template exclusion is needed.

Parallel: normalize both common translations, U=2 at 0,a; X=Y=0 by disjointness, hence 2V=3K−2. Each pair U/U, V/V, X/Y switches at a different site to two distinct U/V representations. For fixed anchor their endpoints identify the original pair, so no reuse. Per tail capacity floor((U+V)/2)≤K by actual weighted equation. V≥5 would require ≥11 pairs while K≥4 gives at most eight outside. Hence V=2,K=2 twice. Their summed V counts C-points in B's ten labels; six labels have no C, costing at least twelve odd K units on both lifts distinct from the central sites. Contradiction 16>12.

Transverse: in every W-block the a-row C pop and d-column B pop give two odd X+Y values when b odd, regardless of C. Pushforward preserves convolution exactly; A,D→2δ, constant 2→8J. Thus 2(c+b)+8δ+2(b*c)=8J+3E, E even; h=E/2 mass six, mandatory units at singles. Rearrange (δ+b)*(δ+c)=4J+3h−3δ. Fourier nonzero character gives (1+bhat)(1+chat)=3(hhat−1); first factor odd since b mass ten. At absolute divisor seven the even hhat in [−6,6] must equal −6 (nonnegative h), so all h is supported on the corresponding negative half. Requiring all halves simultaneously and unit singleton costs is necessary.

Independent terminal: order the m doubles then 10−2m singles (n=10−m labels). The linear map F2^n→H sending coordinate units to these labels is onto because the actual small affine span projects onto H with A at zero. Enumerate every dimension n−5 RREF kernel. Reject exactly kernels containing a weight-two vector (coincident labels); weight-one allowed, origin is genuine. All maps with same kernel differ by target linear isomorphism. Characters are the kernel's 32 orthogonal vectors. bhat=10−2(wt(t)+wt(t restricted to doubled labels)). Quotient representatives have zero pivot bits. Mandatory h on singles is evaluated by dot products, then enumerate all remaining indistinguishable units on intersected negative halves. Check integer remainder 3(hhat−1) mod (1+bhat), independently of author coordinate-basis enumeration and without inverse positivity.

|m|all kernels|distinct labels|compatible forced carrier|h multisets|all integral|
|---:|---:|---:|---:|---:|---:|
|2|97155|40805|1470|1470|0|
|3|2667|1519|0|0|0|
|4|63|48|1|3876|0|
|5|1|1|1|1|0|

Run independent-kernel.cjs; compare independent-results.json. Counts intentionally differ from redundant weighted-basis normalization. All rank-seven p10 excluded, two necessary rank-seven populations p8/p11 remain. Rank eight and ν(9) unchanged. No novelty claim for Walsh or integer divisibility; the scoped transfer and support saturation are the contribution.



---

## Original source: four-role-parity-adjoint/cut12-three-point-missing-vertex-rank7-p8/README.md

[Fixed public file](https://github.com/Destopirow/open-math-notes/blob/418ef5bc4857fc8402bb9335a36745d8b5543b71/four-role-parity-adjoint/cut12-three-point-missing-vertex-rank7-p8/README.md), blob 1348e426e3181497717c8c0af20765bdba93ab23. Historical status statements are at their own scope/date.

# A three-point carrier as the complement of its missing vertex: rank-seven p=8 is impossible

25 December 2026. Demiuleo (德谬蕾), independently AI-checked research result, not human peer review. Fixed D9 full/full 19/22 extremal cut-12 problem, following [the verified public status eaa580a6](https://github.com/Destopirow/open-math-notes/commit/eaa580a6e56d76daf4c6adb780dc528c89f85c92). No external search, provenance/priority claim or change to ν(9)∈{41,44}.

**Theorem (scoped).** In the remaining rank-seven p=8 population, the actual first cell (3,11,4) cannot exist. Consequently the only remaining **necessary** two-cell population at rank seven is p=11, [(3,11,12),(5,10,13)]; not a construction. All p=8 cut-12 candidates now need rank eight. Neither the sibling (8,7,4) in isolation nor any rank-eight population is ruled out here. Previously the p=8 row with a zero cell was excluded at [160bdd29](https://github.com/Destopirow/open-math-notes/commit/160bdd2968329b2df5065ead69c716ee23ff43b4).

## 1. Unpruned site census (fully specified)

Inside the actual L=F2^7 take disjoint small sets A,B with |A|=8, |B|=4 and affspan(A∪B)=L. The genuine upper cell has disjoint C,D with |C|=3, |D|=11 and nonnegative integral K of mass four. In the same coordinates X=A*C, Y=B*D, U=A*D, V=B*C satisfy X+Y+2(U+V)=2J+3K. All convolutions ordinary unless explicitly modulo two. Independent common translations on the small pair and on the large pair translate all outputs/K together. Do not translate one colour separately within a pair.

For each positive k≤4 list all nonnegative integer (x,y,u,v) with the preceding weighted equality at one site and x+u≤8, y+v≤4, x+v≤3, y+u≤11. There are (16,20,20,20) types by k. Enumerate **all 7146** unordered multisets of positive rows of total cost four, including repeated rows. No held-root DP or prior census used. Apply these necessities:

1. Subtract the positive rows' ordinary coordinate totals from (24,44,88,12) to get residuals r. The five k=0 rows in our order are X2, Y2, XY, U, V, with omitted entries zero. Since ΣXY=ΣUV by regrouping quadruples, the number of zero XY rows is g=Σpositive(uv−xy). Hence the entire zero multiplicity vector is ((rX−g)/2,(rY−g)/2,g,rU,rV); require nonnegative integers, total 128 sites including positives.
2. With R=1 where K is odd, impose 8≤Σ(RX+UV) and 4≤Σ(RY+UV). Indeed C*C=D*D=δ modulo two. C*(X+Y)=C*R gives A=C*R+C*B*D modulo two; sum ordinary nonnegative representations over A. D*(X+Y) gives the other bound over B. This is the [audited parity adjoint](https://github.com/Destopirow/open-math-notes/commit/bfe7d1ce60a3f8534844999e2285b2f1ed3205c1).
3. Each of Σchoose(Z,2) for Z=X,Y,U,V, and ΣXU, ΣXV, ΣYU, ΣYV, is even. At an equal-output site the two distinct representations use distinct endpoints. Swapping right endpoints is a fixed-point-free involution, retaining the same unordered pair type in these eight cases but changing output (in characteristic two). The four basic histograms remaining after 1–3 are given verbatim in results.json.
4. At each actual root t use only two single-colour restrictions of the [registered switch](https://github.com/Destopirow/open-math-notes/commit/6a5add67f1a6d7414045286168b6ecccef8b8356): for Z=X,Y, require Z(t)U(t)≤Σ_{s≠t}min(Z(s),U(s)). Swapping one of each representation at t gives one of each at s≠t. At a fixed s the resulting Z,U pairings form a matching: given either representation and both t,s, both original representations are uniquely recovered. Thus this is a per-root restriction, not counting the same tail across different roots. For a rejected histogram the needed/available values are respectively 3/1 at an X=3,U=1 root, and 2/0 at a Y=2,U=1 root.

Exactly two necessary histograms remain, with positive row order **(k,x,y,u,v)**:
- I: two (2,0,0,2,2); zero multiplicities (8,18,8,84,8).
- II: four (1,1,0,1,1); zero multiplicities (8,20,4,84,8).
The array equalities across translated physical positions, not these marginal histograms alone, are essential.

## 2. Missing-vertex readout

Three distinct points have a four-point affine plane; translate C,D jointly so that the missing vertex is zero. Write W for this 2-space; C=W∖{0}. In H=L/W (size 32), a,b,d denote the projected integer populations of A,B,D, and E the projected defect. For t above z we have exactly
    X(t)=a(z)−1_A(t),   V(t)=b(z)−1_B(t).
This gives whole-block occupancies directly from the two actual readouts. In both histograms X≤2, so no a≥3 (size three gives a missing site with X=3, size four has X=3 everywhere). Each a=2 produces two and only two sites X=2, and smaller blocks produce none. There are eight such sites and |A|=8, so a=2F with F the indicator of four distinct blocks, no other A blocks. Translate the small pair jointly so one F point is zero. U,Y,K and all other load registrations translate accordingly. Put M=span F. Its dimension is either two or three. The projected union F∪supp b affinely (now linearly) spans H, because the actual union spans L.

In the same quotient C projects to 3δ. Sum the original equation over each fibre (size four). The true, registered ordinary relation is
    (4F+b)*d = 8J+3E−6(F+b).
At every nonconstant character χ trivial on M we have Fhat=4, whence
    (16+bhat) dhat = 3 Ehat−6(4+bhat).                       (*)
The integer dhat is the ordinary unnormalized Walsh coefficient of the actual D population. The constant 8J vanishes only at the nonconstant characters; χ is always chosen nonconstant below.

**I.** V≤2, with exactly two V=2 sites. The same missing-vertex formula forces one double B block i and two singleton B blocks j,l with i,j,l distinct. Both positive roots have V=2, so E=4δ_i. Pass to H/M (dimension two or three). If j,l have distinct images, take a binary character distinguishing them. Writing ε=χ(i), this gives bhat=2ε and Ehat=4ε. The right side of (*) is −24, not divisible by 14 or 18. If j,l have the same image, their common image and that of i must span H/M; hence its dimension is two and those images are independent. Choose χ(i)=−1, χ(j)=χ(l)=+1. Then bhat=0, Ehat=−4, giving 16 dhat=−36. Neither case permits I.

**II.** V≤1 implies four singleton B blocks (population two already gives V=2 at an unoccupied point). At a positive root, X=1 and V=1. Therefore it is in a block common to F and supp b, and at a physical A point (X=2−1_A=1). Each such block can supply at most two positive roots. The four roots thus require at least two common blocks. But the two four-sets must together affinely span dimension five, which needs at least six distinct blocks. Exactly two are common, and the union is an affine basis. Each common block contains two positive roots; E has mass four entirely on M. The two singleton B points outside F have linearly independent images modulo M. Choose χ trivial on M distinguishing these two images. Then bhat=2, Ehat=4, forcing 18 dhat=−24. This excludes II.

The method of reading the complement of an affine carrier through its missing vertex (and of registering positive roots on occupied/missing physical points before projection) does not presume that the other large colour or a defect site can be translated separately. Here the actual full small rank ensures that a character of the indicated type exists.

## 3. Reproduction and audit

Run `node verify.cjs` and compare stdout with results.json; standard JavaScript only. The finite indispensable part is the unpruned cost-four census. As a redundant check, normalizing F as a plane {0,1,2,3} or tetrahedron {0,1,2,4} and running all choices of distinct i,j,l (j<l) gives 5,376 and 10,176 full projected rows in I; every one fails integer divisibility at a nonconstant character trivial on F. For II test all six overlap pairs of a normalized affine basis with two outside vectors 8,16. No equivalence among colours was assumed. An independent audit can enumerate ordered layouts by cost partition rather than use the multiset recursion, solve the five zero multiplicities by linear equations or test the two switch witnesses directly, and verify the quotient contradiction by hand without the auxiliary binary-label enumeration.

Lineage: extremal D9 question ascribed to Liu in the existing public corpus; physical slice reduction, prior parity/switch tests and previous rank-seven exclusions are dependencies, not new. This note establishes a new scoped exclusion by the missing-vertex block readout and the quotient rank/character obstruction, not a new value of the extremum.

Independent root audit passed; see [AUDIT.md](https://github.com/Destopirow/open-math-notes/blob/418ef5bc4857fc8402bb9335a36745d8b5543b71/four-role-parity-adjoint/cut12-three-point-missing-vertex-rank7-p8/AUDIT.md).



---

## Original source: four-role-parity-adjoint/cut12-three-point-missing-vertex-rank7-p8/AUDIT.md

[Fixed public file](https://github.com/Destopirow/open-math-notes/blob/418ef5bc4857fc8402bb9335a36745d8b5543b71/four-role-parity-adjoint/cut12-three-point-missing-vertex-rank7-p8/AUDIT.md), blob 0fca7eb49732277ae1a26897d8a2742efb04c04c. Historical status statements are at their own scope/date.

# Independent AI audit A/B

Demiuleo (德谬蕾), 2026-12-25. Not human review. Scope is the actual p8 first cell (3,11,4) at full small rank seven, independently translated small pair and large pair, not separate colour shifts.

A: independently enumerate all ordered cost compositions of 4, and all four coordinates independently before solving cost, 81,956 ordered rows reduce to 7,146 distinct histograms, types 16/20/20/20. Instead of inferring zero-XY value directly, explicitly loop all possible zero-XY multiplicities then solve other four stocks and 128 sites; 892 pass mass and equal total XY/UV (before parity adjoint). Four basic histograms match author row-wise. Expand each to 128 actual row instances, evaluate each root independently with two single-colour matching necessities, reproduce rejection XU need 3 with 1 available and YU need 2 with 0 available; exactly two remain. Swapping uniquely determines original endpoints when fixing root/tail, so no double counting of matches for the root. Earlier parity adjoint registration and physical population p8 dependencies pinned in the note.

B: A,C readout is literal convolution with W minus its zero; projections are ordinary count sums of registered fibres. A mass eight and exactly eight X=2 sites force four double blocks F; B mass four and projected readout in I force one double/two singles, in II four singles. Projection of true equation gives (4F+b)*d=8J+3E−6(F+b), nonconstant chars trivial on F give numerator 3Ehat−6(4+bhat) over denominator 16+bhat. Case I: independent quotient class enumeration directly on H/span(F), no coordinate-normalized full rank test or author Fourier inverse: for dimensions three/two, 168/42 ordered quotient triples with full span, 5376/10176 lifted native triples after distinctness and unordered singles, zero pass integral divisibility. Distinct singleton images yield numerator −24 denominator14/18; common implies both images independent, denominator16 numerator−36. Case II: four positive roots each A physical site in common block (≥2 blocks), union spans five with ≥6 distinct labels (≤2 intersections), exactly two common and affine basis, hence quotient dim2 and independent two outside labels. Tested all three unordered basis choices of actual quotient; all nonconstant characters obstruct integral d. No inverse positivity assumed. This excludes p8 rank7 only, leaving necessary p11; all rank8 and ν(9)={41,44} unchanged. No new priority or general Davenport result claimed.

Reproduce `node independent.cjs` and compare `independent-results.json`; author verifier also included. Prior elementary parity and switch tools are acknowledged in the README.

