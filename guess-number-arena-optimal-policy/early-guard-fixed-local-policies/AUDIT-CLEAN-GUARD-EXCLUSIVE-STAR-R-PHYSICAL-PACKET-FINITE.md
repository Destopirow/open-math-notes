# Independent finite B: the exclusive-guard open star and its actual zero relay

**PASS for the named physical R/L first questions, exact population counts, alternating-head frontier, and a separate zero-recovery witness. The continuation score 104,098 was not verified in this head-only B run; subsequent independent fixed-tree B now verifies it separately.** Scope: the single actual first question Y023456789, its seven visible outcomes r=2,…,8, the exact two r8 support types, and the specified fixed-center alternating R family. No unrestricted R/later-policy optimality or global score/interval claim.

## Independent generation and rules

Used the recorded static written game-rule pin `c017a0d7f6a4fbc340f41c781b0493842b762b58` (written-rules blob `46a37c05d7717993d3446d5f4214353a26152e3f`). Regenerated all 986,410 legal targets by length and available-digit bitsets; raw weight is (9−k)! for a target of length k. The full raw weight was 3,628,800. Independently counted all contiguous query-window occurrence indicators by actual substring searches (repeated query windows each count). R width 1 is the empty vector; no unary R label. L for two distinct digits is the actual LCS: 2 iff both are present in queried order, 1 for a singleton or for both reversed, else 0. No G is used in this independent finite check. A fresh width costs 1 and reuse costs 2, regardless of mode; zero is clamped but requires a real submission, and any incorrect actual submission still scores −1. No author, participant, or evaluator program was executed/imported.

Team note bytes accessed only as source/reference (SHA-256):
- `CLEAN-GUARD-EXCLUSIVE-STAR-R-PHYSICAL-PACKET.md` `8cc0162498deb57f1fae1b872b5a1445b7a79144076879c55f000a7ebc158a91`
- `CLEAN-GUARD-EXCLUSIVE-STAR-R-PHYSICAL-PACKET-EXACT-HEAD.js` `98d3d23e161839b49e1fefb2bfabe40979dc18c1774a62d65619a1267abc39a1`
- `CLEAN-GUARD-EXCLUSIVE-STAR-R-PHYSICAL-PACKET-ALL-SEVEN.js` `4f50cee441afae90c14e0826aae1398dc7323721d5210cc94f6bdd8efc2cb1e4`
- `CLEAN-GUARD-EXCLUSIVE-STAR-R-PHYSICAL-PACKET-L-RELAY-CENSUS.js` `c15b65ae5c56390d07472353522858ad8a0570bb9930988d5746ea3bcac30586`
- `CLEAN-GUARD-EXCLUSIVE-STAR-R-PHYSICAL-PACKET-ADAPTIVE-CHAIN-CODES.js` `5671b60a0f04066f9119946bc61068e2977604527911f06b65f4f3dc31093c5e`
- `CLEAN-GUARD-EXCLUSIVE-STAR-R-PHYSICAL-PACKET-FULL-R8-L-RELAY-REPLAY.js` `a0da3a25cc20b7adb41227b7a6d353e0ca87784070d6cfc90325af9154f73dfa`

## Real same-root result

At Y023456789→r, raw mass is 403,200 for every r=2,…,8; the short/long parts are 40320·(9−r) and 40320·(r+1). The visible head `R(10r0(r+1)0(r+1)0)` has one width-eight word for that r. The only nonzero vectors (coordinates R2,R3 then zeros) are short (2,0), long (1,0) and long (2,1). The two long hits can only use the true adjacent triple 1→0→r: the initial endpoint deliberately drops the 0→1 orientation. The short exclusive guard is counted twice whichever orientation is truly present and cannot create the long triple.

| r | Positive R raw | R-zero followed by L(1r)=2 raw |
|---:|---:|---:|
| 2 | 22,320 | 13,680 |
| 3 | 39,600 | 25,200 |
| 4 | 56,880 | 39,600 |
| 5 | 74,160 | 56,880 |
| 6 | 91,440 | 77,040 |
| 7 | 108,720 | 100,080 |
| 8 | 126,000 | 126,000 |
| Total | 519,120 | 438,480 |

The latter mass is strictly on the zero vector, disjoint from the positive-R set. Union 957,600 = 19/72 of this one first root’s total prior, not a payoff. For all r, L0 identifies short, and L2 certifies both actual guards and forward order, with exactly the same width/fee/paid set as Y11 (mapped to 0 for L0, 2 for L1 or L2). Not a paid-set equivalence with unary Y1. At r≤7 actual zero-R L1 may mean guard r is absent or reversed: e.g. r2 hidden `014` and `214`. At r8 1 and 8 are both mandatory on the long type, so L1 certifies opposite order there only.

## Named r8 comparisons and safe zero

Short support 02345679 (40,320) and long support 012345678 (362,880). Width 7 `R0808090`: positive short 10,080, positive long 80,640, zero 312,480. Width 8 `R10809090`: positive short 10,080; positive long singleton 110,880 and actual chain 5,040; mixed zero 277,200 (30,240 short and 246,960 long). Both are fresh after the first Y9 and leave balance 8; gain is **35,280 positively typed targets**, not score. Width-eight zero then actual fresh L18 leaves balance 7 and its labels 0/1/2 have 30,240/120,960/126,000 targets. The old closed width-nine header `010809090` costs two after Y9 and produces the same physical vector (2,0,…) on actual short `90234567` and long `801234567`; no hidden direction tag resolves it.

Separately enumerated all legal ordered neighbor states of true center 0 within each real support, including one missing endpoint. Every such state accounts for exactly (k−2)! words: either a fixed length-three block in a length-(k−2) ordering, or a length-two block at a specified end. An alternating R word can match only within that local word. Across both starting kinds and alphabet {1,8,9}, fixed center 0 and short-guard coverage in both orientations plus positive-label type separation, independently found maxima by width 1,…,9: **0, 0, 10,080, 10,080, 10,080, 50,400, 90,720, 126,000, 126,000**. Width eight is first with a separate nonzero hit for each long guard not depending on the other guard.

For all 277,200 actual width-eight zero targets, ran an independent feasible fallback after L18: pay Y0 until balance reaches zero, then physically reconstruct support by unary membership and order by binary-insertion L comparisons, then actively submit the constructed string. All 277,200 correctly submit at zero, with maximum 38 physical questions including prefix. A deliberately wrong active submission at zero returned −1 on every such target. This checks a recoverable boundary, not the author’s assignment of which targets use that boundary.

## Unverified score, reproducibility, next action

The known full r8 L-relay file first builds continuations using a planner (`tree`), then replays its own in-memory tree. It does not expose a serialized fixed root or reader input. No fixed policy artifact was located in the published notes or the obvious frozen candidate paths, and no search or planner was run for this audit. **104,098 with 65,106 correct positive / 333,394 correct zero / 4,700 wrong remains the author's reported result, not an independent B score.** Alternative roots, G relays, support-coding optima, other policy winners and any claimed scoring benefits beyond this evidence are unreviewed here.

Run `node AUDIT-CLEAN-GUARD-EXCLUSIVE-STAR-R-PHYSICAL-PACKET-FINITE-INDEPENDENT.js` with no inputs. Independent actual time 7,135 ms for the literal census and all zero recoveries, 192 ms for the restricted finite alternating-head screen. Script SHA-256 `43e690dc1ada1377e1e0960a9a12c5a31848c3dc35b2b72cfe33d0566e69ca13`; results `2a519ddc2697b27caae246c9d22554216641b9b2ba0d10efcea52f8e99c7ca3b`.

For a transferable next test, freeze the selected strategy as a pure data DAG (question/cut, exact child map, explicit S or finite zero-recovery action independent of target). Independently replay the 277,200 true zero-R targets with L labels as inputs, checking active S and paid widths; then replay the three fixed nonzero arms without running the optimization. For generalizing the head alone, test each alternative omission as a separate root and require actual short/long guard exclusivity rather than add their prior masses.
