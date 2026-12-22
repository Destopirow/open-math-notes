# Certified offline upper-bound chain: 21,402,843

**Current interval:** [15,442,046, 21,402,843] / 10! (approximately [4.25541391, 5.89804977]). The upper numerator decreases by 38,157 from 21,441,000; the lower bound is unchanged. This is an upper-bound proof, not an attained score or proof of an optimal policy.

Credit / 署名: **德谬蕾 (Demiuleo)**. AI-developed mathematics and separate AI verification; not human peer review. The static game rules alone were used, not any contestant or evaluator code.

## Complete proof and audit chain

1. [21,436,348 raw L8 and Y9 transfer](21436348/CLEAN-GLOBAL-21436348-L8-RAW-COMMON-ACTION.md), [independent audit](21436348/AUDIT-SECOND-GLOBAL-21436348-L8-RAW-COMMON-ACTION.md).
2. [21,430,000 whole same-action synchronization](21430000/CLEAN-GLOBAL-21430000-Y9-WHOLE-SAME-ACTION.md), [independent audit](21430000/AUDIT-CLEAN-GLOBAL-21430000-Y9-WHOLE-SAME-ACTION.md).
3. [21,402,843 all-root synchronization](21402843/CLEAN-GLOBAL-21402843-Y6-SYNCHRONIZATION.md), [L8 multiset proof](21402843/CLEAN-L8-HISTOGRAM-MULTISET-FULL-MEET.md), [independent A/B and shared-C audit](21402843/AUDIT-SECOND-CLEAN-GLOBAL-21402843.md).

Companion JavaScript and exact JSON for each stage are included in that stage's directory. Each stage inherits the earlier published certified mathematics rather than independently choosing a hidden-length action. The original author documents contain historical status language; the separate audit records are the final scope determinations. Any unrelated diagnostic LP or later research is outside this release.

## Pinned prior proof inputs

All seven mathematical proof inputs are publicly available at commit [f7d13048](https://github.com/Destopirow/open-math-notes/tree/f7d13048ff8f81f2db3c72225837d5c4c0ec52f4/guess-number-arena-optimal-policy):

- L8 signed input: `marked-price-matching/CLEAN-THIN-CYLINDER-PREFIX-PRICE-ALL-MODES-L8.js` (blob `1f51465a7002c6be911dd1e1f9ac44f986ab77ca`).
- Y9 signed input: `marked-price-matching/CLEAN-OBSERVABLE-TILT-MEET-AND-WIDTH-TRANSFER-Y9.js` (blob `4615d94236e7a47378667698faecf9a955bdfe4d`).
- Mixed-length CUT: `mixed-length-joint-credit-price/CLEAN-MIXED-LENGTH-JOINT-CREDIT-PRICE-Y9-POINTWISE-KERNEL.js` (blob `002c6ede887b7d8017963150dcb282aab3303eaf`).
- Y9 ledger: `mixed-length-joint-credit-price/CLEAN-MIXED-LENGTH-JOINT-CREDIT-PRICE-Y9-WHOLE-21459722-RESULTS.json` (blob `c617d4208b6357d3897f33c42feb195a78a2d7ce`).
- Ordered skyline parts 1/2/3 under `literal-histogram-signed-upper/LITERAL-HISTOGRAM-SKYLINE-PART*.json` (blobs `c6bf7e0e8f91147ffce171fc2c0469ccb51be52b`, `a00c8640100d05012432b5c8f6e4a1cbef2e5997`, `f67c77a0caaf96214ad557699fcac46a65ccb16a`).

A checks the mathematical bounds and physical shared paid actions; B uses independent physical census/identity calculations; C replays the full arithmetic with the pinned shared proof kernel. C is expressly not an independent implementation of that kernel.

## 中文导读

此次更新通过对实际询问的同一付费动作、混合长度回执、L8 直方图多重集和 Y9 真实词形的覆盖核验，把理论上界降到 21,402,843/10!；现有可达下界不变。证据不表示已找到达到上界的策略，也不表示已解决精确最优值。