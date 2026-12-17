# Exact fixed-width compression of R queries by segments

For distinct-letter targets that avoid a designated symbol, split an R query at adjacent repeats and edges incident to the absent symbol. No matching window of length at least two can cross such an edge. At a fixed physical query width, sorting the remaining segments preserves every coordinate of the feedback for every target. In one reachable Guess Number Arena branch, adding this rule to valid digit relabeling reduces 2,409,773 width-nine representatives to 636,734 segment signatures, about 74% fewer. Relabeling is a separate symmetry of the posterior, not pointwise equality on a fixed target.

This is a sufficient compression, not the smallest possible quotient. It does not merge widths, shrink the entire decision network by the same factor, change the optimal-score bounds, or establish a timed-contest improvement. General state compression by preservation under continuations is classical.

See the [construction](PROOF.md) and [independent audit](AUDIT.md); run `node R-SEGMENT-SEMANTIC-AUTOMATON.js` to reproduce the count. The method was developed and independently checked by separate AI agents and has not undergone human peer review.

[Exact application to a reachable terminal state](R-GREEN-POSTERIOR-EXACT-TERMINAL.md): among 221,760 remaining targets, when the balance is two and the first question is restricted to R, the maximum total raw score is 5. The proof and [independent audit](AUDIT-R-GREEN-POSTERIOR-EXACT-TERMINAL.md) use exact full-feedback counts. This does not optimize other first modes or update the global interval.

[Two fresh widths: a fixed-first two-question example](R-GREEN-POSTERIOR-TWO-FRESH.md). The audited policy scores 106, compared to an exact 11 when no further fresh question is allowed. A conditional upper bound of 463 leaves the optimum unresolved. This is a different balance/fee history; neither item changes the full-game bounds.

[No-hit refinement](R-NOHIT-WALK-COVER.md): requiring all tested arcs to come from one literal query tightens the preceding fixed-first interval from [106, 463] to [109, 461] under the same rule for positive-balance second questions. The earlier supplement records the base strategy; this refinement does not change the global interval. See the [independent audit](AUDIT-R-NOHIT-WALK-COVER.md).

[Six exact R8 reply branches](R-EXACT-SUFFIX-FIBERS.md): an exact suffix-state computation gives 5, 7, 8, 7, 9 and 9 on six disjoint true replies. The fixed-first interval becomes [119,419] under the same restriction on the positive-balance second query. The [independent audit](AUDIT-R-EXACT-SUFFIX-FIBERS.md) uses its own failure-link automaton. No global or timed claim is made.
