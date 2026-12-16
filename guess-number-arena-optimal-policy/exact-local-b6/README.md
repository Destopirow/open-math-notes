# Exact offline value 79 at archive node 417932

At this reachable Guess Number Arena history the archived continuation earns 78 weighted points, while the unrestricted offline optimum is **79**. A fresh-query recursion with a perfect-knowledge reward only after charging for the first repeated query length gives the upper bound; a fully legal policy reaches it. The node is disjoint from all 406 previously certified replacements, so this additional replacement raises the **global offline lower bound** by one raw point, to \(15{,}424{,}440/10!\). No new global upper bound, overall optimum or timed contest result is claimed.

## Exact state and scoring

We use the [pinned official game](https://github.com/Yuritnos/guess-number-arena/blob/c017a0d7f6a4fbc340f41c781b0493842b762b58/contest/guess-judge/game.py). Target length \(k\) has unnormalized weight \((9-k)!\), targets have distinct digits and omit digit \(k\), and queries may repeat digits. G counts matches in its two left-aligned segments (one count at length 1); Y counts occurrences of query digits in the target; R counts matching forward contiguous query substrings by width, including repeated occurrences; L returns longest-common-subsequence length. A first use of a width \(m\in\{1,\ldots,9\}\) costs 1; a repeated width costs 2. Balance is clamped at zero and only explicit submit ends play: correct pays the remaining balance, incorrect pays \(-1\). Zero is always legally guaranteed: spend down to zero, identify the digit set using one-digit Y and its order using two-digit L, then correctly submit.

The archived node at offset 417932 has balance 6, used mask 960 (bits \(2^m\) for lengths \(m=6,7,8,9\)), and posterior, in bit order from low to high:
```text
5803614 5803624 5803694 580361247 580361427 580361724 580361742
580362147 580362417 580362714 580362741 580367124 580367142
580367214 580367241 580367412 580367421
```
The first three targets have weight 2, the remaining fourteen weight 1. Write \(W(B)\) for the total weight in a bucket \(B\) and \(m(B)\) for the largest single weight in it.

## Legal 79-point policy

Fresh **R36142** yields the six masks below. Each submit instruction names the correctly identified target; no synthetic reward is taken in this policy.

| First reply bucket | Continuation | Raw score |
| --- | --- | ---: |
| 1 | Submit the singleton at balance 5. | 10 |
| 16 | Submit the singleton at balance 5. | 5 |
| 40 | Fresh R12 separates its two targets, submit at balance 4. | 8 |
| 4160 | Fresh R14 separates its two targets, submit at balance 4. | 8 |
| 52486 | Fresh L271 yields singletons 2, 4, 1024 and block 51456. Submit those singletons at 4 (8+8+4); fresh R1724 on the block separates four targets, submit at 3. | 32 |
| 74368 | Fresh R4714 separates four targets, submit at balance 4. | 16 |

The exact raw total is 79, or \(79/20\) conditional expected points. The literal checker verifies each target's feedback and debit, rather than only re-adding these six totals.

## Upper bound for every legal first action

**Fresh first action.** At the first repeated-width question on any path, replace its real feedback and remaining policy by a synthetic immediate perfect identification after paying its cost of 2. Each target could have earned at most this balance in the real continuation, so this is an upper bound regardless of mode, word or policy thereafter. All still-fresh widths continue to use their actual partitions. This relaxation does not posit that the synthetic optimizer can be played.

For continuation balance \(c\), bucket \(B\), and set \(U\) of widths 1–5 already spent since arriving at this state, the recursion takes the maximum of the zero fallback, best immediate submission \((c+1)m(B)-W(B)\), synthetic reward \((c-2)_+W(B)\), and, for each genuinely fresh width, the sum of its child values with balance reduced by one and that width added to \(U\). At balance zero the value is zero; at balance one the best submission or zero is exact, and on a singleton the exact value is \(cW(B)\). Induction on decreasing positive balance proves this bounds every real policy.

For a nonsingleton, a quick upper bound is the maximum of \((c-1)_+W(B)\), the immediate-submission value and zero. This is valid in the synthetic model too: all questions or synthetic actions cost at least one before a positive reward. Summing these caps after a fresh action permits pruning only when the resulting upper bound cannot improve the current relaxed value. Discarding a constant fresh question inside the recursion is safe: simulate its known reply without paying, leaving no smaller real balance and no more spent widths. Subsequent planned fresh widths stay fresh and any planned synthetic action can still pay 2 using an originally old width. All root partitions, including the constant partition at a forced first width, are retained.

The independent checker enumerates every ASCII word of lengths 1–5 and all legal G cuts, using literal substrings for R and a position dynamic program for L. Equal partitions can be merged at that **same width** since both fee and updated history agree; restrictions simply intersect every bucket with the child posterior. Distinct full-posterior catalog sizes are \(5,38,123,427,1476\). The exact synthetic maxima after forcing the real first width are, respectively,
\[
 68,\quad75,\quad78,\quad77,\quad79 .
\]
These are upper bounds for the real policies with the indicated first widths, not independently attainable policies at each width.

**Old first action.** A first query at length 6–9 leaves balance 4; any nonsingleton bucket thereafter has arbitrary-legal-tail upper bound \(3W(B)\), since another question pays at least one, and direct submit \(5m(B)-W(B)\le3W(B)\) for this roster. A singleton gets at most \(4W(B)\). If there are \(k<17\) reply blocks, at least \(18-k\) targets lie in nonsingletons, each of weight at least one. Therefore the root score is at most \(80-(18-k)\).

- G: all seventeen targets share the prefix 58036. Across its two segments there are at most four remaining possible positions; a cut with \(j\) of these in the first segment gives at most \((j+1)(5-j)\le9\) responses, even with the shorter target lengths. Thus G gives upper bound 71.
- Y: all fourteen length-nine targets have the same digit support, hence at most four responses including the three shorter targets, giving 66. L gives at most ten responses and upper bound 72.
- R: for a distinct-digit target, a query window matches iff its adjacent pairs all match; the unique target positions force concatenation. Mark a concrete directed pair if it occurs in any target, or use a dead symbol otherwise. At each step keep the set of possible last digits. Choosing a designated concrete pair requires its source and fixes the next digit. Choosing dead unions the real dead-pair destinations over the current possibilities. Induction proves this generates exactly the realizable concrete-pair/dead patterns (leading zeros and repetitions allowed). Generating patterns first, and projecting to per-target success bits afterwards, is essential. The literal R response is recovered by counting all-ones contiguous windows of the bits. The exact fanout maxima for widths 6–9 are \(7,9,10,11\) (independently checked by literal witnesses). The same census sums actual singleton weights per partition, giving caps \(66,66,68,69\) at these widths. There are 21 concrete positive pairs and 3,797,084 realizable patterns at width 9.

Thus the combined old-first upper is 72, in particular at most the previously obtained safe 74. Immediate submission cannot give positive value at the full posterior. With the fresh cases and legal witness, the exact local optimum is 79. This theorem does not depend on a two-new-query or fixed short-library model.

## Composing with the existing global lower certificate

The [public 406-replacement package](https://github.com/Destopirow/open-math-notes/tree/7b53721f37a131e203cb0f556bd33701feb72dc6/guess-number-arena-optimal-policy) attains \(15{,}424{,}439\) weighted points. A separate targeted data parser verified that its pinned archive actually reaches this history (ancestor posterior sizes \(378000,151640,56792,17\)), and that the archived tail at this node gives exactly 78. Its byte interval is \([417932,418057)\). Starting from the original, unmasked archive, it decoded all 406 subtree intervals in the pinned public patch list, verified their mutual disjointness, and verified that all are disjoint from this interval, including the nearest predecessor \([414060,414087)\) and successor \([503303,503330)\). Subtree intervals are contiguous and laminar in this serialized tree; no existing patch changes this node or its ancestors or descendants. Therefore this replacement leaves all other histories' payoffs unchanged, preserves the prior 406 changes, and adds exactly \(79-78=1\) to the previously certified lower score. This proves \(15{,}423{,}055+1{,}384+(79-78)=15{,}424{,}440\) raw points, so the composed offline lower is \(15{,}424{,}440/3{,}628{,}800=4.250562169312169\ldots\), exactly \(1/10!\) higher. The [previous global upper](https://github.com/Destopirow/open-math-notes/blob/main/guess-number-arena-optimal-policy/RECURSIVE-CENSUS-BOUND.md), \(22{,}028{,}819/3{,}628{,}800\), is unchanged. The verifier is targeted and uses the independently certified 406-package score as an input, rather than claiming a new full timed replay.

## Reproduction and existing methods

Run \(\texttt{node audit-b6-local-417932.js}\) for the independent legal witness, old R language, literal fresh query catalogs and exact relaxation. Run \(\texttt{python3 audit-b6-archive-417932.py}\) for the independent target and nonoverlap checks. The latter uses Python's standard library, verifies the entrant SHA-256 and the public list's Git blob digest, bounds archive decompression, and treats the source as data only; it never executes or imports a contestant implementation. Neither script contains a third-party tree or source. Enumeration sizes describe finite audits, not measured runtimes.

Adaptive feedback trees and branch-and-bound relaxations are classical (Knuth, [The Computer as Master Mind](https://www.cs.uni.edu/~wallingf/teaching/cs3530/resources/knuth-mastermind.pdf); [Lawler–Wood](https://doi.org/10.1287/opre.14.4.699)). Distinct-digit adjacency encoding and the R partition transducer appear in the earlier public package. The contribution here is a concrete legal gain, an exact all-first-width local certificate, and its verified nonoverlapping composition with that package.

Developed with AI assistance, independently checked by a separate AI reviewer; not peer reviewed. See the [independent audit](AUDIT.md).
