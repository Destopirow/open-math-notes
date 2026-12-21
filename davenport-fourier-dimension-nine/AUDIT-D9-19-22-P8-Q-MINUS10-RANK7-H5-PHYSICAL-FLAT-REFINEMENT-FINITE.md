# Independent finite B: P8/q−10 true K0 linear rank 7, h=5 only

**PASS for the finite arithmetic conditional on the specified true input and common physical-flat reduction.** This B certificate does not itself certify the upstream geometric/phase reduction (A); the separate [integrated A proof](AUDIT-SECOND-SEAT-P8-Q-MINUS10-RANK7-H5-TRUE-FLAT.md) now checks those antecedents. It does not cover h=7, rank 6, the total q−10 axis, the 19/22 profile, or ν(9). I read the author's checker as a reference and did not execute/import it. Reproduction: save the independent sibling script and run `node AUDIT-D9-19-22-P8-Q-MINUS10-RANK7-H5-PHYSICAL-FLAT-REFINEMENT-FINITE-INDEPENDENT.js`. There are no data files required. Measured independent hosted execution: 43 ms for the scoped tap and coarse check and 11,388 ms for the full refined terminal. The result file records the same run; the 48 “witnesses” in the JSON are **projected candidate rows rejected later**, never physical witnesses.

## Inputs and coverage

Inputs are read only as team mathematical definitions:
- `D9-19-22-P8-Q-MINUS10-RANK7-H5-PHYSICAL-FLAT-REFINEMENT.md`: SHA-256 `6293d09e9651373769c3050045032ee80bd76d30407b320cdbaa4a78a95330ea`.
- `D9-19-22-P8-Q-MINUS10-RANK7-H5-PHYSICAL-FLAT-REFINEMENT-CHECK.js` (read, not run): SHA-256 `1228b1ac4d342e437d1bdd19c8a95c06b1f5dfa72fd34a34fdb74073a5882d8a`.
- `D9-19-22-P8-Q-MINUS10-RANK7-RELATION-TAP-PARTIAL.md`: SHA-256 `9c0d0e6518e2975df028b574cbb9386ffc739f0623b1cde37c10443bae664ae2`.

I rebuilt the scalar minima at the actual eight units `1,2,4,8,16,32,64,31` over all 255 non-DC characters and all 256 possible C XORs. The only necessary common phase left is `u=omega_K=96`; minimum total F square energy 272, anti contribution 0. The annihilator nonzero label is 128. Four ambient weight-seven characters (63,95,191,223) are exactly two omission characters, each with its two extensions differing by 128. This is a finite check of the signed tap using its stated physical identity, not a proof of the identity or of the geometric saturation.

For the specified phase-normalized coarse candidates C4 and C2 on opposite t sides, using the inherited physical F sign/placement prescription, I enumerated all actual nonnegative integer mass-19 histograms P directly (not from the author's inverse enumeration). The scalar totals are 8 Walsh candidates, 4 integer nonnegative P, and 2 actual nonnegative integer K1 quotients. The central 4-cell identity independently gives both K0=(6,2,0,0). One row is P=(5,2,4,8), C=(0,2,4,0), F=(10,0,2,4), K1=(20,4,12,28). The other is just the linear shear fixing 0,1 and swapping 2,3.

## Full independent refined terminal

Assume the author’s A-level flat step: a single common L of dimension 4 in U of dimension 6, all four true subcells then have 16 points, F3 is in one L-coset, and P2/F2 are normalized to their own subcell 0 by a joint translation of P,C and an independent translation of F. The projected central weight is 64 per subcell, plus 37 at the physical origin, with 6K0. The projected exterior is 32 plus 3K1; this distinction is essential. The central label2/3 are zero-defect, so the two ordered halves each have right side 32. In subcell notation A,B,D=P0,P1,P3, E,J=C1,C2, X=F0, with actual masses 5,2,8,2,4,10, respectively, and P2=4 delta0, F2=2 delta0, F3=4 delta_z. The derived exterior label1 contains 2 F3*P2 = 32 delta_z, not 16, and F3*C2 contributes 4 J shifted by z.

I precomputed exact packed XOR pair-products, using four unsigned byte lanes with no carries (partial first-row nonnegative coefficients at most 108), and found X by a lane-wise remainder after checking parity and sign. For the other central zero row I formed an independent translation-remainder comparison. For surviving rows I used direct pair-products on the original simultaneously refined 16 slots, checking both central zero labels again. All terminal candidates and all 16 central numerators are included.

| Stage | Count |
|---|---:|
| All refined integer mass histograms A,B,D,E,J | 32,340,000 |
| Nonnegative integral X of mass 10 | 3,938,824 |
| Extensions by z satisfying other central zero row | 11,856 |
| True exterior label1 coefficient 32+3r, r nonnegative integral of mass 4 | 48 |
| True 16-cell central coefficient check | 0 |

All 48 have the full exterior residual of mass four in one actual projected subcell (12 rows for each location). In every row already the same true central slot (coarse label 0, subcell 1) fails: the required coefficient is 64/6=32/3 (16 rows) or −26/6=−13/3 (32 rows). Both numerators are 1 mod 3. No loose sign cancellation, no extra pruning from this conclusion, and no assertion that a nonnegative coarse solution lifts.

**A boundary and extension.** A should establish the physical shared signed phase, the genuine P2 anchored plane, F3 transversal with a common planar shadow, and simultaneous compatible subcell translations from the original roles (including that K0 support remains in labels 0/1). This B result verifies the integer consequences, not those antecedents. Try an independent hand modular lemma for the terminal: from the two zero-box identities and 4-delta exterior deficit derive the universal nonzero residue at (0,1). A minimal validation is reducing the 48 frozen integers mod 3; all equal 1, but this finite fact does not prove a reusable lemma.

Independent script SHA-256: `9ab2e3f8b961412806954e8c80637d2515a8f17c53c7efaf6ba7280a31dca291`. Results SHA-256: `86845b41959134742ce077a97461f1ae0f990d2f841e83d4e9abdcc0dbc44aef`.
