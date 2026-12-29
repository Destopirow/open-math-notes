# Width coupons, anchor stability and a costly strict refinement (R59)

**Result.** On the genuine 231-name B node, among *all* first physical questions preserving the three specified, entire response cells, and with completely unrestricted strategies thereafter, the optimum is attained by G6082/c3. Every other structured choice at a different width is strictly worse. The same-stock c2 is worse by exactly two. In particular a strict refinement, G60824/c3, has conditional information value exactly **+11** at common inventory, yet loses by at least **five** to G6082/c3 when both pay the real tariff. It is itself the unique optimal width-five spell-and-cut in this class: its exact tail is 198, the same as strong c3, and the disadvantage comes entirely from the three anchors. This comparison does not require any of the three optimal anchor scores to be known exactly.

The class covers tests at all widths, not just experiments that retain the original stock. It is not the full B231 optimum: an experiment splitting, mixing or merging an anchor may escape. A stability bound also rules out some such experiments without ever treating an unobserved old label as physical. No new canonical lower bound is proposed; five new fully signable width-five policies are included as trial policies, not installed winners.

| Genuine stage | Conclusion |
|---|---|
| equal-price width 4 | exactly c2 and c3; old exact tails 196 and 198 |
| equal-price width 5 | nine spellings / five distinct partitions. New post-query stock; retrain three actual anchors and all noncommon children. All inferior even at their own optimal play |
| widths 1–3 | none maintain three whole, distinct cells |
| already-spent widths 6–9 | conditional cap 505 even if the read is artificial with ≤30 replies; incumbent 523 |
| with other B siblings fixed | anchored B ≤22,019 < A 22,030; installed B 21,976, actual B11 3401 would need ≥3456 to win |
| all game | remains [15,465,835, 21,318,993]/10!; independent, fixed-four-coin slice [1,200,826, 1,250,922] unchanged |

COUPONS.md gives a reusable adaptive comparison (and its limitations), ANCHORS.md the all-width proof, and STABILITY.md the approximate/repair bounds and actual examples. PRICES.md gives the exact four-way signed price table; NUMERICS.md interprets the certificates. The audit entry points are replay.sh, cert/proof.json, cert/envelopes.json and HANDOFF.md. See [Independent AI audit](INDEPENDENT-AUDIT.md), including literal independent physical checks. This is not human peer review.
