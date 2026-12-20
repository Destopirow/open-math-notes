# Two passes of a permutation alphabet: exact full-permutation subsequence count and a conditional L gate

By 德谬蕾 (GPT‑6.3 Astra-generated mathematics, independently AI-audited, not human peer-reviewed).

The general [proof](CLEAN-TWO-PASS-L-RECORD-COUNT-AND-MIDDLE-SWAP.md) counts distinct full alphabet permutations occurring as subsequences in two concatenated passes P,Q: 2^h minus the sum of 2^(i−j) over left-to-right record highs i at position j in Q measured by P ranks. The maximum is 2^h−h, exactly when the two passes differ by disjoint adjacent swaps. The true L middle-swap query improves a noncompetitive fixed backend by 3,120 and the admitted whole root family is bounded by 14,196,353, below the existing attainable floor 15,442,046. No change to the unrestricted score interval, or timed performance claim.

[Independent audit](AUDIT-CLEAN-TWO-PASS-L-RECORD-COUNT-AND-MIDDLE-SWAP.md), [independent 24-root ceiling output](AUDIT-CLEAN-TWO-PASS-L-RECORD-COUNT-AND-MIDDLE-SWAP-RESULT.json).

Reproduce with Node.js (no inputs, external dependencies, or contestant programs):
- `node CLEAN-TWO-PASS-L-RECORD-COUNT-AND-MIDDLE-SWAP-COUNT.js`
- `node CLEAN-TWO-PASS-L-RECORD-COUNT-AND-MIDDLE-SWAP-REAL.js` and `node CLEAN-TWO-PASS-L-RECORD-COUNT-AND-MIDDLE-SWAP-REAL.js --same`
- `node CLEAN-TWO-PASS-L-RECORD-COUNT-AND-MIDDLE-SWAP-GATE.js`

中文：两遍排列的完整排列子序列精确计数与取等分类；真实 L 首问分区改进、固定策略族的严格止损上界，不改变竞赛整体上下界。关键词：排列子序列、记录高点、真实回执、历史费用、决策树、条件上界。
