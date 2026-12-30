# R75 · Twenty-three winning openings, one best guaranteed score

On the **actual 129-name, five-coin** descendant of A, a deterministic policy can pay every name positively. Its **maximum factorial-weighted score under that requirement is 174**. Exactly **23 of all 12,098,765,440 literal first questions** can start such a policy. They realize five partitions counted with the width used:

| Successful first read | Number of physical words | Exact maximum if all 129 must be positive |
|---|---:|---:|
| GREEN 04, cut 1 | 1 | **174** |
| GREEN 14, cut 1 | 1 | 165 |
| GREEN 04d, cut 1 (any digit d) | 10 | 170 |
| GREEN 14d, cut 1 (any digit d) | 10 | 159 |
| LCS 261 | 1 | 160 |

R74 already excluded the 12,098,060,000 paid openers. This round exhausts the remaining 705,440 cheap ones. **No width-one or width-five opener works**. In particular, the best-balanced width-five opener, with largest reply only 37, is not a solution. Identical first partitions need not have identical values: the four-point and six-point differences in the table are exactly the effect of which width is left for later.

A deployable whole-A policy guarantees positive payoff on **all 7,329** names with score **22,057**, up from 21,983. On four other actual boards, legal replacements also raise the native signed A witness **22,063 → 22,070** and the no-loss witness **22,062 → 22,069**. Only the +7 signed change updates the native candidate interval: **[15,465,875, 21,318,993]/10!**. The independent fixed-four B6 interval remains **[1,201,104, 1,244,489]**. No upper bound on unrestricted all-A positive play is claimed.

[Method](METHOD.md) · [input provenance](PINS.md) · [next targets](HANDOFF.md) · [best 129 policy](cert/opt129-129-04.json) · [full positive A policy](cert/A.positive.new.json). From a clean unpack, run `bash cold.sh` with Python 3, g++, GNU coreutils. No network or solver is needed. The full enumeration and literal replay regenerate the large intermediate ledgers from their digests. This is a computational proof packet, not a human peer review.
