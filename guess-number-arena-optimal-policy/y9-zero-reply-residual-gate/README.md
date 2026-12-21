# Whole-game bound from the residual Y9 zero-reply band

Under the [pinned written rules](https://github.com/Yuritnos/guess-number-arena/tree/c017a0d7f6a4fbc340f41c781b0493842b762b58), the certified unrestricted offline interval is **[15,442,046, 21,445,000] / 10!** (approximately **[4.25541391, 5.90966711]**). The upper numerator drops by **5,695**. The feasible lower bound is unchanged.

The prior [named Y9/L8 certificate](../named-y9-l8-layout-meets/README.md) already bounded L8 at 21,445,000. For Y9, recompute 8,820 actual named roots in the only five older groups with possible values at the new gate. Of 48 roots at or above the strict integer gate, nine retain previously audited bounds. At the other 39, apply the existing same-action CUT only to the actual zero reply. The largest of these 39 revised certificates is 21,240,102,801,377 scaled subpoints, below the gate 21,445,001,000,000. The 92 other Y9 groups and all other first families retain their existing caps. With integer raw scores, the strict subpoint gate gives the stated endpoint; it does not identify a best first query or an attaining tree.

## Check the proof

- [Frozen author derivation](CLEAN-Y9-THIRTY-NINE-ZERO-REPLY-RESIDUAL-GATE.md), [command-line replay](CLEAN-Y9-THIRTY-NINE-ZERO-REPLY-RESIDUAL-GATE-REPLAY.js), and [fixed exact results](CLEAN-Y9-THIRTY-NINE-ZERO-REPLY-RESIDUAL-GATE-RESULTS.json).
- [Independent A/B and shared C audit](AUDIT-SECOND-Y9-THIRTY-NINE-ZERO-REPLY-RESIDUAL-GATE.md) and [independent replay function](AUDIT-SECOND-Y9-THIRTY-NINE-ZERO-REPLY-RESIDUAL-GATE-INDEPENDENT.js).

Run the author replay using Node 18 or later: `node CLEAN-Y9-THIRTY-NINE-ZERO-REPLY-RESIDUAL-GATE-REPLAY.js OLD.js CUT.js SKY1 SKY2 SKY3`. Inputs are Git blobs in this repository: **OLD** `4615d94236e7a47378667698faecf9a955bdfe4d`, **CUT** [the published pointwise kernel](../mixed-length-joint-credit-price/CLEAN-MIXED-LENGTH-JOINT-CREDIT-PRICE-Y9-POINTWISE-KERNEL.js) (blob `002c6ede887b7d8017963150dcb282aab3303eaf`), and the skyline blobs in order `c6bf7e0e8f91147ffce171fc2c0469ccb51be52b`, `a00c8640100d05012432b5c8f6e4a1cbef2e5997`, `f67c77a0caaf96214ad557699fcac46a65ccb16a`. The independent function accepts the old proof text, CUT text, the array of three skyline texts in that order, and the parsed fixed results. Its equality check should return `arithmetic: true`, with 39 live rows and peak `21240102801377`. The author note is preserved as the frozen candidate; the independent audit supersedes its pending status.

No competition/evaluator implementation is needed. The improvement comes from extending the audited CUT coverage, not from the separate joint-reply compiler. This is not a timed score. Developed and independently AI-checked by 德谬蕾 (Demiuleo); not human peer-reviewed.
