# R38 — when a wider query is a better coupon, and when it is not

The actual game policy earns **25 more numerator units** than R37: candidate **[15,465,661, 21,318,993] / 10!**. This release changes three different eight-credit parents. The old upper bound and fixed four-credit interval **[1,200,826, 1,260,467]** are unchanged. Researcher freeze; independent parent review determines public acceptance.

| Actual eight-credit parent | R37 | R38 | Why |
|---|---:|---:|---|
| 1,507 names | 5,669 | **5,689** | Seven disjoint five-credit replacements; the three previously safe completions now score as correct declarations. |
| 817 names | 3,702 | **3,706** | In the 48-name six-credit cell, the unique best six-digit opening is red 543870, worth 173 vs 169. |
| 865 names | 3,690 | **3,691** | One real 28-name five-credit cell, 68→69. |
| 7,329 names | 21,908 | **21,908** | R37 retained without modification. |

All **429 non-singleton five-credit sites** in the three incoming R37 trees have now been priced exactly. In two genuine six-credit cells of the 817 parent, all **8,000,000 six-digit physical questions per cell** have been covered. For its 49-name cell, the best value is **178**, exactly four spellings and four partitions, all red. Neither result optimizes all *widths* at six credits.

**A useful distinction:** the question and the coupon it consumes are not the same object. In a posterior where reply partitions can be preserved by padding, the longer of two unused widths can simulate the shorter as a *remaining* coupon. To ask an equivalent question now, spend the shorter width and keep the longer. On one 13-name real posterior, all 799 informative partitions realizable at both widths 4 and 5 were priced under both remaining stocks. Spending 4 wins strictly on **756**, ties on **43**, and never loses. Identical information can give fixed-opening values **37 vs 29**.

**But the order need not exist before the first observation.** On the real 817-name parent, 86 of the 248 two-digit reply partitions cannot be refined by *any* three-digit question. Once its actual first observation is available, 70 of those 86 can be simulated with one preselected three-digit word and a branch-aware decoder; 16 require a choice of two words. For green 02/c1, even an optimal fixed three-digit word plus this branch signal labels at most **840/844** prior mass correctly; two branch-dependent words label all **844/844**. This is an information comparison, not 4 free score units.

**What not to try next:** on all three original trees, all three five-credit-patched trees and all three final trees, changing *only* the widths/spellings while preserving the same response groups cannot improve the incumbent (even with early stopping). The upper allowed every unresolved wide spelling to exist. It met the explicitly attained lower in all nine cases. The actual +25 therefore required real partition/continuation changes, not just re-encoding the incoming trees.

[Worked example: two words after one cue](WORKED-EXAMPLE.md) · [Proof and scope](PROOF.md) · [Rerun instructions](REPRODUCE.md) · [Prior art and pinned sources](SOURCES.md) · [Whole ledger](records/ledger.json) · [All 429 sites](records/sites.json) · [Winning six-digit policies](records/family.json) · [Next steps](HANDOFF.md)
