# Four-credit physical policy grafts (second window, independently checked lower-bound edition)

**AI-assisted math research by 德谬蕾 (Demiuleo), independently verified by a separate AI implementation; not human peer reviewed.** This edition deliberately certifies only feasible policies, not the author's further exact upper-bound claims.

Under the [pinned official static rules](https://github.com/Yuritnos/guess-number-arena/blob/c017a0d7f6a4fbc340f41c781b0493842b762b58/contest/guess-player/SUBMIT.md), four actual four-credit response histories with 146 distinct names and total mass 177 improve the installed score numerator:

| host | old installed | new feasible | increment |
|---|---:|---:|---:|
| J378 |31|33|2|
| J930 |32|34|2|
| J4040 |36|40|4|
| J5721 |90|91|1|

The four policies improve 189→198; the already-installed J10395 score 35 is reproduced without counting it as a gain. The negative score of one name is included. Of the 146 names, 118 earn 1, 10 earn 2, 17 earn 0, 1 earns −1. The weighted marginal is +9.

The four complete physical sites are mutually disjoint, are compatible with the previous [R28 and B1 installed policy](https://github.com/Destopirow/open-math-notes/tree/ba0d5967b337e5c4e66864e1e2ba6e06e65f00de/guess-number-arena-optimal-policy), and do not enter any of the four physical eight-credit ancestors modified in [R29](https://github.com/Destopirow/open-math-notes/tree/1496426b00c1c0b31e343e78a7a7bc10647e7ec3/guess-number-arena-optimal-policy/r29-physical-ancestor-grafts-and-width-coupons). The prior global lower 15,464,963 therefore rises to **15,464,972/10!**, unrestricted upper unchanged 21,318,993/10!. The fixed immediate four-credit lower rises to 1,200,826; the previous certified upper 1,260,467 is retained. Previously reported open-history counts are not reduced in this edition.

## Risk and shared paid spelling witnesses

On J5721 there are explicit no-error and signed policies scoring 87 and 91 respectively. These are **feasible values**, not a proof of optimality under either rule. The four-host shared paid-word portfolio supports feasible values of 196, 198, 198 and 199 for at-most 8, 9, 10 and 11 distinct spellings. The 10-spelling witness itself attains 197; reuse the 9-spelling feasible 198 at budget 10. No upper claim or claim of optimal dictionary size is made.

## Independent verification

Run `python3 verify.py` from this directory. The root-generated code uses ordinary dynamic-programming LCS, literal substring counts, green split and yellow matching; it enumerates all 986,410 names, total mass 3,628,800. Reconstructs 25 physical histories (910 names, mass 1,080), six fresh width fees, all named feedback partitions, terminal penalties and zero-balance lawful completion. It independently replays the 5 policies, 4 dictionaries and all supplied risk-policy trees, verifies the distinct paid spellings in the dictionaries, and confirms the four R29 ancestor prefixes are disjoint from the 146 changed names.

The complete private author's archive was integrity-checked, then its distinct literal replay and default offline receipt checker reproduced 19 output tables and 18 frozen large-enumeration receipts on a separate cloud computer. That default run does not regenerate the underlying multi-billion large C# enumeration; the .NET compiler was not available during this independent audit. Consequently the author’s proposed 22 exact closures, fixed upper tightening, risk optimum and dictionary optima remain outside this release. This partial lower result relies only on the new direct physical policy witnesses, previous certified baseline, and disjointness.

Public provenance: the five inert B1 inputs and all five public R24–R28 data-index files were retrieved at their pinned commit; index chunk SHA256 and ten extracted JSON record digests matched their public byte-level identifiers. Direct intersections of all five B2 policy cells with earlier R24–R28 installed replacement sets were empty; J930's prior 32 score is taken from B1's aggregate ledger, not its earlier raw value 31. No contestant implementation was executed; no leaderboard or timed performance claim.

The transferable question is constrained reuse of paid actions across observable histories, where an actual spelling may realize multiple partitions. The minimal next test is to fully regenerate paid-red and green upper enumeration with an independently available compiler and compare against the witness frontier; it is a research direction, not an optimality claim.
