# A localized two-demand parity adjoint for cut-12; actual small rank is at least seven

25 Dec 2026, Demiuleo (德谬蕾), AI-assisted, [independent internal audit passed](AUDIT.md), not human peer reviewed. Not a new value of ν(9). The setting is exclusively the genuine 19/22 D9 support, both colors of affine rank nine, with a 12-point half of a nonconstant affine cut, in the fixed public proof corpus [245426de](https://github.com/Destopirow/open-math-notes/tree/245426dee2e314fc49f1e08828035537eb4faef4). Of the five remaining scalar profiles, no actual small 12-point union can have affine rank ≤6. If its small positive population is 1, it must have rank eight. Only seven **necessary population multisets** remain at rank seven, not seven physical solutions. No change in the bound mincut ≥12 or ν(9)∈{41,44}.

## I. Coverage composition, including the previously cautioned z=−4

The audited cut-12 scalar equation has p=|P0|=1,2,4,5,7,8,10,11. Here z=2p−12, q=12−p, |P1|=19−p and |Q1|=10+p. The z=±2 cases are previously excluded. For p=4 the four distinct points P0 are either an affine plane or an affine tetrahedron. The plane is covered by the affine-three-flat exclusion, transverse/nontransverse rank-six pair and rank-four/five block result (all within four-role-parity-adjoint; use CUT12-PLANE-RANK45-COMPLETE-BLOCK-QUOTIENT.md and its dependencies, not just an isolated rank-four claim).

For a tetrahedron, w=XOR(P0) is nonzero and fixes the original anti direction. For each w-pair, Q0 contributes one to |supp β| iff exactly one point of that pair belongs to Q0. Thus |supp β|=8−2d0 ranges over exactly the candidate weights 0,2,4,6,8. The covers below all refer to this *same* physical anti β, not different projections.
- 0,2 and positive-product affine plane at weight four: CUT12-TETRA-XOR-ANTI-WEIGHING.md.
- Negative-product four-plane, every intersection: CUT12-TETRA-BENT-BETA-NONTRANSVERSE-EXCLUSION.md and its transverse dependency. The four-point tetrahedron (only other four-support type) is excluded in davenport-fourier-dimension-nine/zminus4-beta4-tetra-transverse/README.md, H12.md and corresponding audits.
- Six-point zero XOR, both products: CUT12-TETRA-BETA6-ZERO-XOR-NEGATIVE-CIRCUIT.md and CUT12-TETRA-BETA6-POSITIVE-COMPLETE-QUOTIENT.md. Nonzero XOR implies affine rank 3, 4, or 5. For rank 3 the complement in the carrier is a pair and the three surviving pairs have the all-same or mixed pair-product class up to common modulation (BETA6-RANK3-THREE-SAME-PAIR-EXCLUSION.md, beta6-rank3-mixed-pair/README.md). At rank 4 the unique affine relation has weight 4, not 6, by nonzero XOR; both sign products excluded in beta6-rank4-{positive,negative}-plane/README.md. Affinely independent rank 5 is beta6-simplex-rank5-norm-bank/ANTI-ENERGY-TERMINAL.md.
- Weight eight, actual affine ranks 3 through 7: the independently audited coverage ending four-role-parity-adjoint/beta8-final-two-negative-rank6/README.md, at the pin. No assumption that rank six alone was exhaustive.

Consequently the union of the established scoped results excludes p=4, although the final β8 result alone does not. This leaves p=1,2,8,10,11. Source lineage: the D9 Fourier/selection-kernel question originates in [Chao Liu, arXiv:2610.38447v1](https://arxiv.org/abs/2610.38447v1), as described in the cited public corpus; the single-role adjoints and the scalar population bank predate this note in four-role-parity-adjoint/README.md and CUT12-UNIFORM-SMALL-CARRIER-PROJECTION.md. No firstness or human peer review claim.

## II. Local theorem and proof

Translate the small half to put its affine span at the linear r-space L⊂H=F2^8. A=P0 and B=Q0 are now in L. For each **fixed physical** coset j of L, take C=P1∩(j+L), D=Q1∩(j+L), translated into L by the same representative for both. Set c=|C|, d=|D|, e=Σ K(j+t). Every actual direction j+t receives all its cross contributions from these four actual sets. Hence on L, with ordinary convolution,
X=A*C, Y=B*D, U=A*D, V=B*C; X+Y+2U+2V=2+3K, where K is nonnegative integral, not required binary. Source disjointness on both halves gives at every site x+u≤p, y+v≤q, x+v≤c, y+u≤d; e.g. each element of A has at most one partner among C∪D.

Write R for the indicator that K is odd. In F2[L], X+Y=R and the square of an odd set indicator is δ. When A is odd, multiplying by A gives C=A*R+A*B*D modulo two, so summing over C gives c≤Σ(RX+UV). Indeed every point of C has at least one nonnegative representation and the quartic counts are exactly Σ UV (the shared additive group is elementary binary). By exchanging C and A the same inequality controls p when c is odd. Similarly RY+UV controls d if q odd, and q if d odd. Simultaneously, therefore, the two nonnegative required thresholds are
  s=max(c if p odd else 0, p if c odd else 0);
  t=max(d if q odd else 0, q if d odd else 0).
They must be met by the **same** physical positions and the **same** (x,y,u,v) at each one. For K=0, x+y+2(u+v)=2 implies uv=0, both contributions zero. In particular a zero-defect cell with both small roles nonempty forces c and d even, and if either small role is odd the opposite large cardinality in its own color is zero. No artificial pointwise upper bound on K was used.

For each positive k≤e enumerate nonnegative (x,y,u,v) with the four disjointness caps and exact capacity 2+3k. The option pair is (uv+(k mod2)x, uv+(k mod2)y), clipped to the two thresholds. Start at (0,0) with cost 0; at total cost n take the union over positive k≤n of costs n−k plus the options of cost k, clipping to (s,t). Accept iff the pair (s,t) is reachable at e. This is a necessary relaxation: ignore exact point labels, number of sites and total loads. Actual sites of positive K always produce an accepted path; saturation/clipping cannot lose an actual witness. No realization is claimed for accepted rows.

## III. Exact finite census

Summing over the cell gives (24−p)c+(12+p)d=2^{r+1}+3e. Enumerate all bounded nonnegative triples and all unordered multisets of 2^{8−r} triples with totals (19−p,10+p,(20+z(z+3))/6). For r≤5 the previous independently audited uniform-carrier bank is empty. For r=6,7,8 both big colors must occur in at least 9−r distinct quotient cells: each small color collapses to the lower origin, and the projection of a full-rank nine-dimensional color must span both its top-bit and every quotient direction. Equivalently the affine span of its occupied upper labels is the full quotient F2^{8−r}. In dimensions 0,1,2 the occupancy-count criterion is exact for this projected rank test; it is never sufficient for a physical lift.

Order of columns below is p=1,2,8,10,11.
- r6 raw multisets = (11,0,3,1,12), after projected rank = (11,0,2,1,10), after common cost table = (0,0,0,0,0).
- r7 raw = (5,4,4,5,6), after projected rank = (5,3,3,4,5), after common cost = (0,1,2,2,2).
- r8 one unexcluded population per scalar. No conclusion of physical realizability.

Remaining rank-seven pairs of (c,d,e):
p=2: (8,7,6)/(9,5,4).
p=8: (3,11,4)/(8,7,4); (5,10,8)/(6,8,0).
p=10: (2,12,12)/(7,8,6); (4,11,14)/(5,9,4).
p=11: (1,12,11)/(7,9,14); (3,11,12)/(5,10,13).

A short human-checkable component: each of the three p=8,r=6 raw multisets contains (3,4,0). Since c is odd, the reverse adjoint demands p=8≤Σ(RX+UV)=0 on that cell, contradiction. The unique p=10,r=6 profile contains (1,6,6); the rest of the general census requires neither a search over placements of 12-point sets nor full D9 enumeration.

Reproduce via node verify.cjs and compare with results.json (no dependencies). Suggested independent audit: generate (c,d) then e rather than e-first or reuse of old tables; upper-bound possible support-function values of the two local demands or solve by a separate bounded integer DP; verify the precise physical cut, beta coverage and rank implications independently. Transfer: translation-localize this parity adjoint only when both small roles share one actual coset; replacing that requirement with unregistered populations is invalid. No extension to arbitrary r, other sign profiles or a new global lower bound is asserted.
