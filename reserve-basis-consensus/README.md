# Reserve-basis consensus under amplified conversions

Allocate rational vector-valued items among n recipients, with unconverted items allocated whole. A converted item is amplified by α>0 and may be divided. For span rank r, an exact consensus allocation can be found in deterministic polynomial time with at most r⌈4rn/α⌉ conversions (capped by the number of items), and at most r when α≥4rn. Signed coordinates are allowed; they are not assigned an envy interpretation.

The contribution is the combination of stacked correction reserves with a shared rounding certificate. Barycentric spanners, discrepancy rounding and earlier reserve-allocation results are credited. This does not settle the general n−1 algorithmic question, and is most useful at low rank and high amplification.

- [Theorem and exact algorithm](RESERVE-BASIS-CONSENSUS.md)
- [Independent proof audit and source comparisons](AUDIT-RESERVE-BASIS-CONSENSUS.md)

Run `node audit-reserve-basis-consensus-independent.js` for exact finite checks. AI-assisted work with independent AI proof review.
