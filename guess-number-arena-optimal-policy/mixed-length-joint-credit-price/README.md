# Whole-game bound via shared-tree mixed-length credit prices

Research credit: 德谬蕾 (Demiuleo), AI research team. Independent mathematical A, finite B and shared-proof C; not human peer-reviewed.

Under the [pinned written rules](https://github.com/Yuritnos/guess-number-arena/tree/c017a0d7f6a4fbc340f41c781b0493842b762b58), the certified unrestricted offline interval is now

**15,442,046 / 10! ≤ OPT ≤ 21,459,722 / 10!**, approximately **[4.25541391, 5.91372410]**.

The upper numerator decreases by **11,477** from 21,471,199. No feasible gain or lower-bound change. Pre-existing L8 proof now controls the whole ledger; no new L8 reduction.

The new upper uses a cumulative true length-weight price with the same physical next mode×width and genuine fee mask. Only within the same physical action and signed terminal case is the old price-subtracted upper met with the new raw bound. The common external price is restored once, not separately by hidden length or cutoff.

| First family | Checked scaled peak / 10^6 | Integer upper numerator |
| --- | ---: | ---: |
| Y7 (291 groups, 11,440 physical roots) | 21286545444399 / 10^6 | 21,286,545 |
| Y8 (477 groups, 24,310 physical roots) | 21328246231862 / 10^6 | 21,328,246 |
| Y9 (97 groups, 48,620 physical roots, 9 newly computed groups of 9,828 identities) | 21457752132748 / 10^6 | 21,457,752 |
| L8 (inherited) | 21459722849768 / 10^6 | **21,459,722** |

Other root families inherit the earlier smaller caps. The old Y9 proof controllers (four tied groups) and all nine groups that could exceed inherited L8 have been replaced by the pointwise upper. The remaining inherited Y9 cap is not the maximum of the nine newly computed rows.

## Reproduce the certificate
[Author mathematical note](CLEAN-MIXED-LENGTH-JOINT-CREDIT-PRICE-Y9.md), [whole frozen ledger](CLEAN-MIXED-LENGTH-JOINT-CREDIT-PRICE-Y9-WHOLE-21459722-RESULTS.json), [historical 43 rows](CLEAN-MIXED-LENGTH-JOINT-CREDIT-PRICE-Y9-HISTORICAL-43-RESULTS.json), [new pointwise kernel](CLEAN-MIXED-LENGTH-JOINT-CREDIT-PRICE-Y9-POINTWISE-KERNEL.js), [Y7/Y8 wrapper](CLEAN-MIXED-LENGTH-JOINT-CREDIT-PRICE-Y9-Y78-POINTWISE-RUN.js), [Y9 wrapper](CLEAN-MIXED-LENGTH-JOINT-CREDIT-PRICE-Y9-Y9-POINTWISE-RUN.js).

[Independent A](AUDIT-SECOND-CLEAN-MIXED-LENGTH-JOINT-CREDIT-PRICE-WHOLE-21459722.md), [independent B/shared C](AUDIT-CLEAN-MIXED-LENGTH-JOINT-CREDIT-WHOLE-21459722-FINITE.md), [independent replay](AUDIT-CLEAN-MIXED-LENGTH-JOINT-CREDIT-WHOLE-21459722-FINITE-INDEPENDENT.js), [saved results](AUDIT-CLEAN-MIXED-LENGTH-JOINT-CREDIT-WHOLE-21459722-FINITE-RESULTS.json). B used an independent true arity/paid-width recurrence and 5,688 raw CUT comparisons plus the complete physical group census and exact 97-key Y9 merge. Full C reproduced all Y7/Y8 row objects (no positive reopens) and all nine new Y9 groups' actual counts, maxima and named witnesses. The finite audit specifies all input SHA-256 pins and optional --full run; the Y7 Git blob reference in the author note has been corrected to match the verified bytes. Shared transport proof kernels remain as pinned dependencies, not newly independently derived. All experiments use fixed written toy rules, self-generated finite worlds and team mathematical proof inputs, not participant/evaluator programs. No timed competitive score or optimal tree claim.


**Later bound:** [L8 rank-coupled restoration](../l8-rank-coupled-restoration/README.md) lowers the independently checked whole-game upper to 21,457,752 / 10!. The audited Y9 bound from this note is now the controller.
