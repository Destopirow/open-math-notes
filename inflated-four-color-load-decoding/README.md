# Decoding distinct leaf weights from one inflated four-color specialization

Take an unknown tree core with distinct positive integer weights and attach leaves in proportion to these weights using a sufficiently large known common multiplier. One four-color power-sum specialization at t=1 determines the core and its weights within this class, even when different subsets have the same weight sum. The [proof](PROOF.md) separates color loads and then uses a two-tag elimination to recover the edges. Earlier reconstruction from the full chromatic symmetric function is credited; the result reduces the data required under high inflation. It is not a classification of all caterpillars or a claim for unit inflation or repeated weights.

See the [independent audit](AUDIT.md) and run `node audit-chromatic-triangular-loads.js` for exact checks. Developed and independently checked by separate AI agents; not human peer reviewed.

[Addendum: repeated sibling-leaf weights](SIBLING-COHORT-ADDENDUM.md). The same observation and threshold also recover the tree and weights whenever every repeated-weight cohort consists entirely of leaves sharing one neighbor. This does not cover equal-weight leaves at different parents. See the [independent audit](SIBLING-COHORT-AUDIT.md) and run `node audit-chromatic-twin-cohorts.js`.
