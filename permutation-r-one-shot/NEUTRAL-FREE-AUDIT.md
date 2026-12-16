# Independent audit: only target-alphabet symbols

**PASS.** This proof uses only the \(k\) target letters, with repeats in the query allowed. The entropy lower bound also holds in larger query alphabets, so shrinking the permitted alphabet leaves the sharp leading constant unchanged. The result is not about the original contest's length cap or adaptive score.

## Reconstruction

- Treat the literal query as alternating genuine blocks and two-letter connector chunks. A window of width at least three not entirely in a genuine block is too long to lie wholly in a connector chunk. It crosses a genuine-block/connector boundary, which consists of equal adjacent letters. This also handles equal symbols at both ends of a connector, one-letter blocks in the abstraction, and windows crossing more than one connector. The duplicated letters can corrupt width two; the decoder intentionally ignores all width-two measurements.
- The [nonnegative spill compiler](SHARP.md) is unchanged at the retained widths \(j\ge3\), apart from two symbols instead of one at each join. The group capacities over \(j=5,\ldots,J-1\) sum to \((J-5)(J-4)/2\ge k\) for the stated \(J\). A missing main digit places that vertex among the last \(J-2\). All decoded arcs occur in both width-three and width-four scans.
- Subtract compiler offsets and exact packed contributions of previously decoded arcs as integers. This makes the remaining per-row sum strictly less than the packed base. The width-three scan sees exactly one additional arc compared with width four, from the antepenultimate to the penultimate vertex. Differences of powers zero and one identify its endpoint labels over the field. Restoring this arc to the width-four moments gives a complete Vandermonde system for the known unresolved vertices.
- The resulting map stops at the penultimate vertex. Its two zero entries are precisely the penultimate and final vertices; the former was identified by the moment difference. Adding the missing last arc recovers the permutation. The extra reserved width changes \(J\) only by a bounded amount. The \((.75+o(1))J\) packed-weight budget and the compiler's \(O(J^2)5^J(k+1)^J\) total length retain their earlier bounds and hence the constant \(\sqrt2\).

## Separate exact checks

The reviewer rebuilt a literal four-letter query of length 77,890 and recovered all 24 permutations. A separate [finite script](verify-neutral-free-small.mjs) enumerates 3,375 three-block chains on three letters. It checks all 138,105 crossing windows of width at least three, including 59,535 windows visiting both connector chunks. On all 5,040 seven-letter inputs it also recovers the truncated successor map by Lagrange interpolation in a small field, identifies the two zero entries, and restores the last arc. These tests are diagnostics and not needed for the asymptotic proof.

The absence of repeats in the hidden targets is essential to the connector argument. The two-width moment comparison relies on counting query-window positions and is not inferred for a standard substring-membership oracle. This is an independent internal AI check, not external peer review or absolute priority certification.
