# R78. One exception reverses the price of the first observation
Independent AI root audit passed; deterministic, on the real 129-name, five-coin board of Guess Number Arena. This is not an all-game optimum or a human peer review.

| Per-ticket contract | Best fresh (one coin) | Number of best fresh physical first commands | Best repeated (two coins) | Best over all first commands |
|---|---:|---:|---:|---:|
| No loss, at most two zero returns | **174** | **101** | **181** (R77) | **181** |
| At most one nonpositive return | **175** | **1** | **181** (R77) | **181** |

Every globally maximizing first command in either row costs **two** coins: exactly the 200 `G 24a8b8301` with cut 4 or 5 and independent digits a,b. All 12,098,765,440 legal first commands are covered, combining R77's 12,098,060,000 paid with this packet's 705,440 cheap. This reverses R75's strict every-name-positive result, where a first query *has to spend one* and the best is 174. The extra coin's advantage is seven points for the two-zero contract and six points for the signed contract. A score is the factorial-weighted sum, not a number of distinct names.

Cheap extremizers are different across the two contracts. `G 04 1` is the sole signed maximizer. The same command, and all 100 `G 04a2b 1`, maximize the no-loss/two-zero contract. The latter width-five class cannot be strict on its 41-name unit-weight reply, yet scores exactly 174 under BOTH relaxed contracts. Outside this reply the five strict subtrees score 39,34,30,18,14. On the hard reply all other 40 score precisely one when a single name loses. Exactly nine identities can be that loss at a 174 optimum for fixed G04020. A uniform lottery over them has best-possible minimum success probability **8/9** and best-possible minimum expected return **7/9**. The lottery is selected before observing the name. At the *global* 181 optimum, R77's per-name expected floors 1/2 (two-zero) and 3/5 (signed) now apply among *all* optimum tickets, not merely paid-first ones.

The actual ancestor and whole-A installed 181 policies were already R77 witnesses: 375 = 779, A = 22,083 under the two different contracts. Exact maxima here are only on the fixed 129 and its specified five coins and stock. No stronger ancestor/global optimum or improved native strategy is claimed: native [15,465,894,21,318,993]/10!, no-loss A=22,088, all-positive A=22,076, native A=22,089 all stay unchanged. The separate fixed-four track was B7 [1,201,206,1,243,378] at the author freeze; B8 subsequently independently certified [1,201,232,1,243,062], not an R78 result. The native 186-point subtree permits three zeros.

Reproduce in a clean writable copy: `bash cold.sh` (GNU C++20, Python 3, gzip and sha256sum; no network/solver or participant program). All result files can be absent at start. cert/cheap-upper.tsv contains upper bounds, not asserted exact scores for every row. See METHOD.md, PINS.md, HANDOFF.md.


For lotteries requiring every name to have expected return at least one, the supplement gives the explicit weighted upper bounds 542/3 (lossless, ≤2 zeros per ticket) and 723/4 (≤1 nonpositive per ticket). These are not asserted optimal. Run `bash verify-all.sh` for both the exhaustive core and this short rational check.
