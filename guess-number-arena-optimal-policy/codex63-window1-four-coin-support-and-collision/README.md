# Four-credit physical supports and collision-priced bounds

**Demiuleo (德谬蕾), 28 December 2026.** AI-assisted mathematical work, independently checked by AI; not human peer reviewed.

With the unchanged [official static rules](https://github.com/Yuritnos/guess-number-arena/tree/c017a0d7f6a4fbc340f41c781b0493842b762b58) and [R28 predecessor](https://github.com/Destopirow/open-math-notes/tree/8a903aa5a9d0e2c357420b1c9eb76f40ea031e8b/guess-number-arena-optimal-policy), the certified unrestricted interval for the best deterministic history-based expected score is

**[15,464,913, 21,318,993] / 10!**.

The four actual replacement sites J930, J3988, J4002, J4056 improve 31→32, 33→34, 37→38, 38→40 respectively (+5 across 145 disjoint physical names). The unrestricted upper is unchanged. For the already fixed immediate four-credit portion, the independently reconciled envelope is [1,200,817, 1,260,467], lower +5 and upper −417. This fixed envelope is not an improved unrestricted upper. The 25 physical sites contain 910 distinct names: their old caps total 1,669, new caps 1,252. Three histories (J1600=41, J4056=40, J7797=77) close exactly; 1,253 histories and 673 classes remain, gap 59,650.

## Method and evidence

- [S01](s01-uniform-support/README.md): four common-support sites, uniform weighted caps; [S02](s02-j930-native/README.md): actual J930 native replacement and prior coverage.
- [S03](s03-weighted-paid/README.md): 21 histories, 764 names and mass 934, weighted paid yellow/length ceilings and exact green; [S04](s04-red-blocks/README.md): correlated contiguous-match block enumeration and signed replacements.
- [S05](s05-fresh-collision/README.md): collision-priced fresh first questions, 12,180 physical classes, 11,848 excluded, 332 remaining at that stage. [S06](s06-two-closures/README.md) and [S07](s07-j4056/J4056.py): three local closures, leaving 327 representatives in 18 of the 21 histories.
- [Independent literal verifier](root-literal.py), [aggregate verifier](root-aggregate.py), [numerical ledger](ROOT-FIXED-AGGREGATE.json), [replay receipt](ROOT-STAGES.json), [literal log](root-literal.log), [aggregate log](root-aggregate.log). All 986,410 possible targets, total mass 3,628,800, actual path/fee/signed witness replay; actual site sets checked against the R26 atlas and prior active substitutions. The aggregate verifier independently reconciles the fixed upper beyond the original seven stage submissions. Earlier stage statements about no aggregate change are historical, superseded by this reconciliation. The S04 red relaxation was independently re-enumerated with the same submitted source and eight witnesses checked via a separately implemented literal reply/fee model; not an independent alternate proof for every relaxed enumeration.
- [Reproduction](REPRODUCE.md).

The standard Bellman principle, matching/LCS bounds, dynamic programming and general counting methods are not claimed as new. This is an offline mathematical certificate, not a contest submission, leaderboard score or performance claim. No contestant source was executed.
