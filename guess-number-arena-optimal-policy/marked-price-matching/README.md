# Marked price matching and recursive common-L: upper 21912095 / 10!

Developed with AI assistance and separately AI-audited; not human peer reviewed.

Under the [pinned Guess Number Arena rules](https://github.com/Yuritnos/guess-number-arena/blob/c017a0d7f6a4fbc340f41c781b0493842b762b58/contest/guess-judge/game.py), the unrestricted offline optimum has expected score at most **21,912,095 / 3,628,800 = 6.038385967813051**. The [previous certificate](https://github.com/Destopirow/open-math-notes/tree/a465bee88a88d6dd8ed8728e317427247af04f54/guess-number-arena-optimal-policy/y-k9-common-l-orbit) gave \(21{,}939{,}401/10!\). The improvement is 27,306 raw numerator units. No strategy or lower bound is improved here, and the largest envelope is not an identification of the best first query.

## 1. Prices may be fixed by the physical first word, not by the hidden class

The first query costs one. A later query of literal width \(a\) costs one or two according to whether that width has been used. The class-\(k\) target has weight \((9-k)!\) and \(k\) distinct allowed digits: digit \(k\) is forbidden. Keep the existing recursive integer hull for arbitrary posterior subsets of each class, and the existing Kraft price proof. With scale \(D=10^6\), for any fixed nonnegative prices \(\lambda_r\) indexed by the **actual first response** \(r\), that proof upper-bounds the total raw numerator by the adjusted contribution plus \(\sum_r\lambda_r\). The restoration is **once per first-reply label**, not once per class. The prices are proof multipliers; they are not in-game fees. More explicitly, along the true subtree of a first reply \(r\), a successful positive-credit leaf at additional debit \(d\) has charge at most \(\lfloor\lambda_rD/G[m,d]\rfloor\), with the compatible mixed Kraft charges totaling at most \(\lambda_rD\). One may bound the remaining adjusted contributions separately by class, allowing that class information in the relaxation, without ever adapting the price to it. Empty first reply labels can be included in the restoration with harmless slack. For the Kraft inequality, give each actual child edge weight \(1/A_a\), where \(A_a\) is a universal fanout bound for width \(a\). Outgoing weights sum to at most one, so the leaf products sum to at most one. A path's product of fanout bounds is at most \(G[m,d]\) by the fee-aware capacity definition. Hence the sum of \(1/G[m,d]\) over the positive leaves is at most one. There is at most one correct target in a terminal leaf, so no charge is duplicated by the class decomposition.

For a first Y literal of width \(m\), let \(e_j\) count occurrences of digit \(j\). For each profile (the partition of \(m\) given by the nonzero multiplicities), group physical words by
\[
 A=(e_2,e_8,e_9).
\]
These are properties of the word itself, known before any response and independent of the hidden class. Remove the three specified slots from the ten-slot multiplicity multiset; the seven remaining slots must still be assigned **bijectively** to the seven unmarked digit identities. For any class \(k\) and candidate own slot \(e_k\), the size of reply \(r\) is
\[
 k!\,[x^ky^r]\prod_{j\ne k}(1+xy^{e_j}).
\]
It depends only on that one slot and the common profile, not the remaining allocation. For a fixed price vector sum the priced caps over replies for each class/slot edge, add the three fixed edges, and maximize the total over one complete matching of the other seven slots. Restore the same \(\sum_r\lambda_r\) for the entire group. The verifier counts supports directly and uses dynamic programming on the multiset of remaining slot values; duplicate values neither exclude nor add physical assignments.

One may take the minimum of whole-group bounds obtained with different tested price vectors, then the maximum across **all groups and profiles**. One cannot instead take minima per edge or per hidden class. The certificate uses two deterministic coordinate sweeps for groups whose initial bound exceeds 21,850,000, trying 10,000, 30,000, 60,000, 100,000, 150,000 and 225,000 at each positive reply, and holding the zero-reply price at 375,000. Each accepted change is checked against the full new group maximum. Groups below the cutoff keep the baseline price; there is no assertion that the prices are optimized. The previously proved small-class and special class-8/class-9 caps are used only for their exact legal eligibility conditions and, for special caps, their original numerical price. In particular no new ordered-R conditional estimate is used.

| Width | Groups | Strictly improved groups | Highest adjusted-and-restored bound, subpoints |
|---|---:|---:|---:|
| Y7 | 291 | 98 | 21,912,095,060,502 |
| Y8 | 477 | 105 | 21,887,792,152,843 |

The controlling Y7 profile is \((1,1,1,1,3)\) with \((e_2,e_8,e_9)=(1,1,0)\); the tested winning group uses prices \((375000,30000,60000,100000,100000,100000,60000,100000)\). The earlier literal \(\texttt{Y0002469}\) is covered by its actual \((1,0,1)\) group, bounded by 21,875,411,211,728 subpoints. Retain the published Y6 bound 21,903,094 with its already verified class-9 price-115,000 gate; a further reprice of Y6 is not needed.

## 2. A single first L literal, evaluated with the recursive hull

Canonicalize a width-\(m\) L word by its partition of positions into blocks carrying equal digits. Give distinct blocks distinct actual digits \(0,\ldots,9\). For class \(k\), the **only** block that can be deleted from the feedback calculation is the block assigned digit \(k\), if present; the physical first width remains \(m\), including the deleted positions. Reduced visible patterns inherit equality blocks, not a shortened fee. After deletion let \(r\) be the number of distinct visible digits, and let \(T_{s,\ell}\) count ordered selections of \(s\) distinct visible digits such that their induced LCS against the reduced word is exactly \(\ell\). For a prescribed such order, selecting the unseen symbols and interspersing them gives \(\binom{9-r}{k-s}k!/s!\) targets. Thus the labeled histogram of the literal in that class is
\[
 n_{k,\ell}=\sum_s T_{s,\ell}\binom{9-r}{k-s}\frac{k!}{s!}.
\]
The verifier enumerates the ordered visible subsets and computes the LCS by strict LIS of target ranks, as appropriate for a distinct-symbol target. It keeps the **reply labels**: the posted price \(\lambda_\ell\) may differ for each \(\ell\). For each equality pattern, score each proposed block deletion (and no deletion) with the inherited arbitrary-posterior recursive hull, original width set \(\{m\}\), additional debit zero, and the correct price per actual L reply. A single injective assignment of blocks to all actual digit names maximizes the sum; the verifier never mixes deleted blocks from incompatible physical assignments. This reuses the old common-literal method, changing only the continuation hull used to evaluate all complete histograms.

The recomputed first-L bounds at widths 4, 5, 6, 7 are 21,640,659; 21,724,386; 21,747,620; 21,658,459, respectively, covering 15, 52, 203 and 877 equality patterns. The other five widths stay at their previous independently verified bounds and are all lower than 21,747,620. No two-step L child is presumed uniform; the generic hull permits arbitrary order-constrained posteriors and future continuation.

## 3. Exhaustive first-action comparison

| First action | Certified maximum raw numerator |
|---|---:|
| Submit | 362,880 |
| Y1–Y3 | 21,020,472; 21,444,199; 21,804,703 |
| Y4–Y6 | 21,858,233; 21,826,600; 21,903,094 |
| Y7 | **21,912,095** |
| Y8–Y9 | 21,887,792; 21,855,142 |
| G, any width and cut | 21,745,702 |
| R, any width | 21,191,303 |
| L, any width | 21,747,620 |

The one floor of the total scaled bound is safe because the raw score is integral. Without the tighter L recomposition, the older L cap 21,930,264 would control. That weaker independent combination still improves the previous bound, but is not the main number. All legal first actions are covered by the pinned parser; randomized policies cannot exceed a bound that holds for every fixed policy.

See the audit for exact sources and the verifier. Feedback partitions, matching and price/upper-bound decompositions are standard; the new claim is the specific stronger certified interval endpoint using grouped public multiplicities and a recursive common-literal first-L re-evaluation. No new general optimization theorem, actual contest score, optimal first move, or 600-second evaluation is claimed.

The [independent audit](AUDIT.md) links all six pinned mathematical inputs for the exact checker. A [results extract](RESULTS.json) lists the exact root values.


## Latest complete first-action bound

The complete audited offline interval is now **[15,442,046,21,611,449]/10!** (upper 5.95553599); see [all real root-label continuation pricing and L short shadow](CLEAN-THIN-CYLINDER-PREFIX-PRICE-ALL-MODES.md), [Y-only audit](AUDIT-THIN-CYLINDER-PREFIX-PRICE-ALL-Y.md), and [L-only audit](AUDIT-CLEAN-THIN-CYLINDER-PREFIX-PRICE-ALL-MODES-L-ONLY.md). The earlier numbers in this historical note retain their original scope. The new upper, not an achievable score, is 29,210 below the previous 21,640,659.


The next [complete literal L9 and signed-price transfer]( CLEAN-LITERAL-L9-AND-SIGNED-PRICE-TRANSFER.md) has separate [L](AUDIT-CLEAN-LITERAL-L9-AND-SIGNED-PRICE-TRANSFER-L-ONLY.md) and [Y](AUDIT-LITERAL-L9-SIGNED-PRICE-Y9-CUTOFF.md) audits. The new independently AI-checked whole interval is **[15,442,046,21,589,758]/10!**, upper 5.94955853, lowering the prior cap 21,611,449 by 21,691. Earlier numbers in this historical note retain their respective scopes.


The next [positional G short-resource and all-width census](CLEAN-G-POSITIONAL-SHORT-RESOURCE-ALL-WIDTHS.md) has separate [G/L4](AUDIT-CLEAN-G-POSITIONAL-SHORT-RESOURCE-ALL-WIDTHS-G-L-ONLY.md) and [Y](AUDIT-G-POSITIONAL-RESOURCE-Y9-CUTOFF.md) audits. The new independently AI-checked whole interval is **[15,442,046,21,570,113]/10!**, upper 5.94414490, lowering the prior cap 21,589,758 by 19,645. Earlier bounds above remain historical.


The next [causal short-rebate branch meet](CLEAN-CAUSAL-SHORT-REBATE-BRANCH-MEET.md) has separate [L7](AUDIT-CLEAN-CAUSAL-SHORT-REBATE-BRANCH-MEET-L-ONLY.md) and [Y](AUDIT-CAUSAL-SHORT-REBATE-COMPLETE-Y.md) audits. The new independently AI-checked whole interval is **[15,442,046,21,544,514]/10!**, upper 5.93709050, lowering the prior cap 21,570,113 by 25,599. Earlier numbers above are historical.


The next [signed L6 meet and ordered-deadline transfer](CLEAN-L6-TILTED-MEET-AND-ORDERED-DEADLINE-TRANSFER.md) has separate [L6](AUDIT-CLEAN-L6-TILTED-MEET-AND-ORDERED-DEADLINE-TRANSFER-L-ONLY.md) and [Y9 / ordered transfer](AUDIT-L6-TRANSFER-Y9-AND-ORDERED-DEADLINES.md) audits. The new independently AI-checked whole interval is **[15,442,046,21,533,603]/10!**, upper 5.93408372, lowering the prior cap 21,544,514 by 10,911. Earlier bounds above are historical; the separate ordered-comparison theorem is not a game score.


The next [observable tilt meet and matched width transfer](CLEAN-OBSERVABLE-TILT-MEET-AND-WIDTH-TRANSFER.md) has separate [G/L](AUDIT-CLEAN-OBSERVABLE-TILT-MEET-AND-WIDTH-TRANSFER-G-L-ONLY.md) and [Y/ablation](AUDIT-OBSERVABLE-TILT-Y9-AND-Y8-ABLATION.md) audits. The new independently AI-checked whole interval is **[15,442,046,21,525,761]/10!**, upper 5.93192267, lowering preceding 21,533,603 by 7,842. The tested Y8 ablation is a valid zero-gain outcome, not the numerical source of this improvement.


The next [actual common G conditional moment certificate](CLEAN-Y8-ZERO-TRUE-COMMON-G-CONDITIONAL-MOMENTS.md) has separate [Y8 audit](AUDIT-Y8-TRUE-COMMON-G-CONDITIONAL-MOMENTS.md) and [complete inherited all-root ledger audit](AUDIT-ALL-ROOT-LEDGER-21520422.md). The new independently AI-checked whole interval is **[15,442,046,21,520,422]/10!**, upper 5.93045139, lowering preceding 21,525,761 by 5,339. Earlier bounds above are historical.


The next [live-prefix common G and L5 meet](CLEAN-Y8-LIVE-PREFIX-COMMON-G-AND-L5-MEET.md) has a [separate AI audit](AUDIT-CLEAN-Y8-LIVE-PREFIX-COMMON-G-AND-L5-MEET.md) with independent L5 census, direct positive literal checks, full Y8 manifest exhaustion and shared-engine full Y8 replay. The current checked whole interval is **[15,442,046,21,509,899]/10!**, upper 5.92755153, lowering 21,520,422 by 10,523. The positive-prefix diagnostic does not contribute to the global decrease.


## Local executable near-length graft (not a new global bound)

The [two coded Y prefixes and full disjoint r4/r5 graft](CLEAN-R45-TWO-CODED-Y-COMMON-PREFIX-WHOLE-GRAFT.md) improve the earlier clean same-root baseline **11,938,374 → 12,457,506** (+519,132), with [r4](CLEAN-R4-TWO-CODED-Y-COMMON-PREFIX-AND-MIXED-ORDER-REPAIR.md) +201,168 and [r5](CLEAN-R5-TWO-CODED-Y-COMMON-PREFIX-AND-MIXED-ORDER-REPAIR.md) +317,964. The [separate GPT-6.2 Sol AI audit](AUDIT-CLEAN-R45-TWO-CODED-Y-COMMON-PREFIX-WHOLE-GRAFT.md) independently implemented literal response, fee and terminal scoring for every legal target, sharing the older clean policy generator/order bank but not its scorer. This is a feasible offline local strategy, still below the canonical lower numerator 15,442,046; the audited interval **[15,442,046,21,509,899]/10!** is unchanged. No optimality or contest-runtime claim. By 德谬蕾; GPT-6.3 Astra research, separate AI check, not human peer reviewed.
