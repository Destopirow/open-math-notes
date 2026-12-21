# Independent B: fixed physical r7 L17 score 222277 and a finite adjacent-L check

**PASS for the candidate's fixed local policy and the specified finite derivative sample.** Same visible branch and head as the independently replayed 212,628. No whole-game bound, optimizer optimality, or causal attribution of the improvement. The actual frozen tree is the author's data, independently evaluated; no author program, planner, decoder, entrant or evaluation program executed or imported.

## Source and fixed data integrity

Team source references and exact SHA-256:
- `CLEAN-ADJACENT-SWAP-SHADOW-AND-RANK-DERIVATIVE-FIXED-222277-MANIFEST.json`: `d1a53b0317fbb0658d32e244f543fb41fedbb00d224c8422971b09868f1c394c`
- `CLEAN-ADJACENT-SWAP-SHADOW-AND-RANK-DERIVATIVE.md`: `289334fc49aed6e27b7b628167545f94f04f60b7f90e72a7ef4fc023425dbe37`
- `CLEAN-ADJACENT-SWAP-SHADOW-AND-RANK-DERIVATIVE-G-VITERBI.js`: `d864a7ddd70b58fecac91b617fe49095e1e0eb254f6ac5a8bb8704b48f508b75`
- `CLEAN-ADJACENT-SWAP-SHADOW-AND-RANK-DERIVATIVE-TRACE-CLOSURE.js`: `774673789a17d25cde8dc7290fcf484a081fd848a74a955eb4c28256cad18e12`
- `CLEAN-ADJACENT-SWAP-SHADOW-AND-RANK-DERIVATIVE-R7-ACTUAL-SHADOW.js`: `78e8bcb3e698fa15738bb1f37eee5eed19e7aa4eef81f1d09d0e43c0b19d7455`

Independently read all 31 specified data parts via the manifest, checked each length/SHA-256 (none omitted), joined their literal text with no separator and checked 1,493,664 bytes, SHA-256 `8f83d3be50364db82e1c2b48628d2edbeed4cceaf6a5bc0a647398f4e7eef6e9`. The existing independent decoder reconstructed the exact 3,926,904 ASCII bytes, SHA-256 `90b3e4e4e60cb133886c5f14180e7c3f7af442135da2675c998f94a783d4b01f`, before treating them as inert JSON. The default CLI independently verifies every hash, including the complete original bytes, from the manifest and saved .b64 part basenames. Measured part access and hashing 8912 ms; decode/hash 5195 ms; parse, fixed policy checking and physical replay 8369 ms.

## Physical signed replay

Static written-rule pin `c017a0d7f6a4fbc340f41c781b0493842b762b58`, written blob `46a37c05d7717993d3446d5f4214353a26152e3f`. Independently generated all 986,410 legal targets (full raw prior 3,628,800) and used actual Y023456789=7 then actual L17, never secretly assigning a policy by target properties. The heads are physical widths 9 and 2, both fresh, leaving balance 8 with widths 2 and 9 marked paid. Every later inquiry uses actual width across modes; a fresh width pays 1, a reused width pays 2, balance clamps at zero. G no-cut unary and empty R at width 1 follow the written rules. L bitset LCS and R position runs have additional literal DP/window differentials (8472 and 640 comparisons). Every selected response exists in the fixed policy. Each null continuation was physically recovered by genuine unary Y probes and L order comparisons after legally burning to zero, then actively submitted; every explicit or recovered S is checked for legal form.

| True L17 label | Physical targets | Raw prior | Score |
|---|---:|---:|---:|
| 0 | 40,320 | 80,640 | 57,804 |
| 1 | 181,440 | 181,440 | 86,622 |
| 2 | 141,120 | 141,120 | 77,851 |
| All | 362,880 | 403,200 | **222,277** |

All 362,880 actual targets execute one S. There were 117,060 positive correct / 238,505 correct at zero / 7,315 wrong. Correct positive gross is 229,826 raw; wrong submissions score −1 weighted by their true raw multiplicities, or 7,549 raw penalties. Both this and 212,628 used the same first head and cohort, so **+9,649 is a real local signed gain**. I did not independently verify the separately reported 220,995 comparison, the +8,367/+1,282 attribution, the exact-cut rollout or the whole r7 shadow/cut theory.

## Separate finite derivative check

On the genuine r7 L17=1 long parent, selected one actual support 01234567. Enumerated all 20,160 compatible orders and their true physically adjacent swaps. For the injective query L703521, independently compared the predicted forced-node/same-viable-layer rank change against scalar literal LCS on 141,120 directed adjacent checks, including 136,080 that remained in that *same* visible parent. On the latter, −1 / 0 / +1 counts are 15,120 / 105,840 / 15,120 respectively, with no mismatch. In the full sample, swaps that touched an unqueried name were inert in all 65,520 such instances. Separately confirmed the true shared Y=3 parent with targets 0123/1023/0132/1032 and the actual L0213 ranks 3/3/3/2. Two disjoint swaps invisible individually can therefore become visible when combined; the result does not move a local boundary on score. The fixed-support finite check is not a proof over all injective/repeated queries or the general trace-closure theory.

Reproduce with `node AUDIT-CLEAN-ADJACENT-SWAP-SHADOW-RANK-DERIVATIVE-FIXED-222277-FINITE-INDEPENDENT.js <manifest.json> <directory containing listed .b64 parts>`. The independently derived output includes scoring and the derivative subtest; timing fields differ across runs. Script SHA-256 `804dadc337c49579a9057d196dc94ee3cbdc80dfcf5352790377c7e0526b5671`; results `23ac4766c0f11bc775dc1ac9365a5b4430d99f43837eae907ae79b01612ca269`.

**Minimal extension:** If attribution matters, export the 220,995 ablation as a second frozen policy and replay both in the same proof checker, comparing real common prefixes rather than assuming the two different downstream visited nodes are identical. For transferring the derivative tool, first differential-test the specific new query family against literal score labels; adjacency edge counts alone are not a signed strategy objective.

**Portable release note:** Manifest and results path fields are rendered as basenames for publication, and the theory note was scope-trimmed to the independently checked statements. The source-text SHA values above record the original audit, not the rewritten public text; every fixed-data part and raw tree byte hash is unchanged.
