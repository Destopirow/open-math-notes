# Independent B: the r7 L17 and r8 R-star/L18 fixed local trees

**Both fixed policies pass independent literal replay.** They apply only to two different visible replies of the genuine first question Y023456789. This is not an unrestricted optimum, a complete tree over all initial replies, or a proposed change to the canonical game bounds. No planner, author decoder/scorer, or contestant/evaluation program was executed/imported. Only frozen policy data and definitions of the serialization were used from the author. The strategy itself is the author's fixed payload, not an independently discovered policy.

## Frozen payloads and transport

Stored notes treated as data:
- `CLEAN-EARLY-L-GUARD-RANK-GAP-FIXED-212628-MANIFEST.json` exact SHA-256 `cb6e2fb7f3e301fad31fef296c4aa315e1a599836790f1dfa4347c6564fbd7a0`. 30 listed base64 parts all match their own declared length and SHA-256. Joined base64 text 1,421,888 bytes SHA-256 `9765a1797163205a210decca5b8f595f4177c29ec890b1827fe7835131060946`. Independently decoded original 3,751,698 ASCII bytes SHA-256 `85726b57fd676c8883d826637b5fb8f5329b6031c8db031e807f43d9b91a6578`.
- `CLEAN-GUARD-EXCLUSIVE-STAR-R-PHYSICAL-PACKET-FIXED-104098-MANIFEST.json` exact SHA-256 `9315fa6afeeac99dec5448155f1fee1cb4f68226a6d40c8f986578dc9b98591f`. 18 listed base64 parts all match their own declared length and SHA-256. Joined base64 text 876,440 bytes SHA-256 `16da6f64756b1cbd3de47fe714df87276f329e688480763af4db22885dff9b88`. Independently decoded original 2,114,023 ASCII bytes SHA-256 `1b5bf5a299277aae7bef198f8f6db185aaf8f5757d00ca37fd1a50830cf10cd7`.

I read the team decoder to identify the format, namely an LSB-first flag byte followed by literal byte or little-endian 16-bit backreference and byte length＋3. I wrote and ran a separate bounds-checked decoder and rehashed its reconstructed bytes before JSON parsing. Fixed artifact notes do not contain executable steps beyond the inert query/child/leaf records; a JSON null denotes the explicitly defined legal zero-recovery macro, not a free terminal score.

## Independent physical and score replay

Recorded static written rules pin `c017a0d7f6a4fbc340f41c781b0493842b762b58`, written-rules blob `46a37c05d7717993d3446d5f4214353a26152e3f`. Independently generated every legal distinct-digit target of length k=0,…,9 omitting digit k, yielding 986,410 targets and full raw weight 3,628,800. Executed both real question prefixes on the matched scope, with no free type/support information. Real first Y leaves balance 9; the next physical L17 or R10809090 uses a previously unspent width and leaves 8. Subsequent queries pay 1 for a fresh length or 2 for a repeated length, shared across modes; balance clamps at zero. Y counts physical query occurrences against the hidden support, G compares real positions (a unary legal no-cut reply uses the tree's stored key 10 for one match), L uses bit-parallel LCS with independent scalar differential checks, and R uses target position runs with direct literal windows differential checks (R width 1 yields an empty tuple). The R tree serialization maps the physical counted windows to their equivalent break-run length list, not to an extra direction tag.

Every prescribed policy question and selected tree reply validated; every matching world executes exactly one actual S. For every null path we first paid actual unary Y until zero, then obtained every digit's membership and order via literal Y/L insertion comparisons, and submitted the reconstructed string. Correct S scores real balance, and wrong S is penalized −1, including at zero under these rules. Verified all evaluated leaves were legal S strings. No conditional stepping used information other than the matching public prefix and true literal replies.

| Fixed continuation | Physical targets | Raw prior | Positive correct | Zero correct | Wrong | Raw positive gross | Raw wrong penalty | Net raw |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| r7, L17 | 362,880 | 403,200 | 110,937 | 244,237 | 7,706 | 220,621 | 7,993 | **212,628** |
| r8, R10809090 with L18 relay on R-zero | 403,200 | 403,200 | 65,106 | 333,394 | 4,700 | 108,798 | 4,700 | **104,098** |

For r7, each short k=7 target has raw weight two, so the 287 incorrect short submissions count 574 in the raw penalty. True L17 labels 0/1/2 give 57,266 / 79,621 / 75,741. For r8, actual R labels (empty / one hit / two-adjacency chain / two isolated hits) give 45,874 / 35,943 / 7,629 / 14,652; the empty arm contains 2,119 wrong submissions. All zero outcomes listed here are actual recovered-and-correct S, not an omitted submit. Relative to the previously verified same-branch 110,519 and 102,058, respectively, improvements are +102,109 and +2,040; no replay of the older branches or the matched R7 head comparators was performed in this assignment.

Independent hosted timing: retrieve/hash 30 r7 plus 18 r8 parts and both joined base64 strings 11.650 s total. Reconstructed hash and decode r7 4784 ms, r8 2805 ms; parse/validate and independent physical replay r7 8924 ms, r8 13223 ms. Production R-key cross-check against literal physical windows performed 641 times at r7 and 3345 times at r8; scalar LCS cross-check 8488 and 16753 times respectively.

## Reproduce and extend

Run `node AUDIT-CLEAN-FIXED-R7-L17-R8-STAR-L18-TWO-LOCAL-TREES-FINITE-INDEPENDENT.js <manifest.json> <directory containing listed .b64 part basenames>` once per manifest. It verifies the pinned overall identity, every part, concatenation, exact reconstruction, admissible fixed data and true output ledger. Timing fields may differ. Script SHA-256 `bfec422568ef3f910747188a085f2a70fd3aed9769f236f7280a5dfda990a7c6`; audit result SHA-256 `1906c1588bde29fa77c98739777664279043d6fce1476a735cff601f495f9f4b`.

A useful next test is a common frozen paired-head evaluator for the causal r7 width claim: freeze L1117 and L1701 data independently of their planners, verify L17 and L1117 produce identical observations on each actual r7 target while their paid masks differ, then replay both competitors through the same independent scorer instead of attributing their signed scores just from head histograms. Publishing these two fixed local constructions alone does not establish a new whole-game bound.

Publication transport note: private note-path prefixes have been removed from the two manifests and the measured result JSON. Thus their original manifest-text and result SHA-256 values above refer to the audit originals, while each data part hash, full compressed-text hash, raw tree hash and checker hash remain unchanged. The runner reads manifest-listed basenames.
