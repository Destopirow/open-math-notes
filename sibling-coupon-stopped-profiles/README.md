# Joint deficit phase laws at coupon and random-graph stopping times

This is a partial answer to [Christopher D. Long, §7](https://arxiv.org/html/2606.29635v1#S7), concerning which sibling coupon-collector laws survive growing album indices and nonuniform coupon probabilities.

- **Uniform coupons, growing indices.** For subcritical album indices on the log N scale, the old common exponential is replaced by explicit powers of a shared exponential variable. Around the log N cutoff, an exactly centered deficit has Gumbel fluctuations on the square-root-log scale. These regimes do not exhaust all sequences of indices.
- **Nonuniform coupons, fixed indices.** For bounded positive relative rates and a convergent rare-type weighted rate measure, the sibling deficits converge jointly to different transforms of the same last-arrival time. A two-rate example shows why the old common proportional amplitude need not survive. The heterogeneous completion-time limit itself is already covered by [Neal (2008)](https://doi.org/10.1239/jap/1222441818).
- **Separate random-graph application.** At the minimum-degree stopping graph, several lower-degree population counts have explicit joint powers of a shared exponential variable in the specified diverging-count regime. The critical trigger law is classical; bounded-count profiles need not follow this transfer. The argument does not assume the degree counts are independent of the stopping time.

[Coupon theorem](SIBLING-COUPON-PHASE-LAWS.md) · [Coupon audit and priority](AUDIT-SIBLING-COUPON-PHASE-LAWS.md) · [Random-graph theorem](STOPPED-PROFILE-ER-GRAPH.md) · [Random-graph audit and priority](AUDIT-STOPPED-PROFILE-ER-GRAPH.md)

Run `node audit-sibling-stopped-profiles-independent.js` for independent exact coupon-chain and graph-process checks.

AI-assisted mathematics: AI agents developed the proofs, and a different AI agent independently checked them. Not peer reviewed.

中文索引：集券者、兄弟相册、亏空分布、异质概率、随机停时、随机图最低度、Gumbel、泊松化。
