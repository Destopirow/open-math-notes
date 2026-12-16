# The price of learning the length first in two Guess Number Arena posteriors

AI-assisted mathematics and independent exact verification; not human peer reviewed.

Consider the **zero-error support-recovery problem** under the [pinned Guess Number Arena rules](https://github.com/Yuritnos/guess-number-arena/blob/c017a0d7f6a4fbc340f41c781b0493842b762b58/contest/guess-judge/game.py#L37-L106). The goal is to identify the set of digits, not their order. Require the first new question to be Yellow (Y); all subsequent legal feedback modes are allowed. In the restricted variant, require that every first Yellow answer reveal the target's length \(k\). We minimize expected additional nominal query fees in the actual conditional distribution with its actual paid literal lengths.

| Observed initial Yellow word and reply | Unrestricted support recovery | Length-first support recovery |
|---|---:|---:|
| Y04456999, reply 8 (legal constructed history) | exactly 15/11 | exactly 16/11 |
| Y000344568, reply 8 (archived opening) | exactly 109/70 | at least 129/70 |

Thus the required length-first step costs at least 2/7 extra in the archived early branch. The latter restricted optimum is not claimed known. These are not values or bounds for the ordinary guessing payoff.

## Cost certificate and exhaustive first actions

Weight every target of length \(k\) by \((9-k)!\). After the original single Y reply, a support \(S\) of size \(k\) either survives with all \(k!\) orders or fails entirely, so every surviving such support has weight \(k!(9-k)!\). Write \(W\) for their total mass. Once the first new Y word \(q\) is fixed, it induces a deterministic partition of the supports by response, without regard to target order. Its fee \(c\) is 1 for an unused literal width and 2 otherwise. Let \(A(q)\) be the total mass of supports in answer classes having two or more distinct supports. Every zero-error continuation must ask another question on every world in such a class: the history is the same across distinct possible supports, so no answer can yet be certified. Any legal later mode still costs at least one nominal fee. Hence the unnormalized cost is at least \(cW+A(q)\). Equality follows if every singleton cell is decoded immediately and each ambiguous cell admits a legal fresh-width single question that determines the support on that whole cell. This argument is independent of the second question's mode and does not require its own response to depend only on support. Positive error, terminal guessing and advance knowledge of \(k\) are not part of the model. If actual loss of remaining balance rather than nominal fees is used, these lower bounds and attaining witnesses also apply: both states start at 9, and neither of the first two further debits can hit the zero clamp.

For Y the response is the sum of the multiplicities of query digits present in the support. Every possible literal word thus has an equal-fee sorted representative. The independent verifier enumerates **all 92,377** sorted digit words of widths 1 through 9, using all ten digits, and checks the cost lower bound and witnesses. In the length-first restriction it discards any word having an answer cell with two support lengths. A different equivalent census keeps only digits whose support membership varies. Where a constant-membership digit exists, padding with it to each feasible legal width changes responses only by a shared offset, not their partition, and still charges the padded literal width. Both examples have such digits; the full enumeration does not need this simplification.

## The constructed width-eight history

The initial reply 8 proves that 0,4,5,6,9 are present. At length 7 there are six supports formed by adding any pair from {1,2,3,8}; at length 8 there are four supports formed by adding any triple from {1,2,3,7}. They have respectively 5,040 and 40,320 orders per support, 10,080 and 40,320 weight per support, and total \(W=221{,}760\). The initial fee leaves balance 9 and used-width set {8}.

The minimum \(cW+A\) is 302,400 unrestricted and 322,560 length first. Both are attained:
- Ask Y023333778 (fresh width 9). Decode singleton replies directly. On reply 2 ask Y2 (mass 20,160); on reply 6 ask Y12 (mass 60,480).
- To insist on knowing the length first, ask Y122333777 (fresh width 9). On reply 3 ask Y1 (mass 20,160); on reply 6 ask Y3 (mass 80,640). Its first answer cells are length-pure, and the other cells are singleton supports.

All listed second questions are fresh in their actual histories. As a finite auxiliary check, the shortest Y multiset that labels all ten supports in one response would have width 12: the complete census finds none through 11 and one can use multiplicities (1,2,4,5,0) in digit order (1,2,3,7,8). Thus that one-step support classifier is not legal.

## The archived width-nine opening

The fixed official archive's root really is Y000344568. Independent root-only data decoding confirms the reply 8 subtree occupies the half-open inflated byte interval [2786674,4436194). The recorded Python submission was processed only as hash-checked compressed data, not imported or executed. The opening fee leaves balance 9 and used-width set {9}. The conditional posterior support counts, ordered target counts, and aggregate masses, respectively, are:

| Length | Supports | Ordered targets | Weighted mass |
|---:|---:|---:|---:|
| 5 | 1 | 120 | 2,880 |
| 6 | 4 | 2,880 | 17,280 |
| 7 | 12 | 60,480 | 120,960 |
| 8 | 4 | 161,280 | 161,280 |

Hence \(W=302{,}400\), and 0 and 4 are known present across all supports. The exact minimum of the first-action lower bound is 470,880 unrestricted, and 557,280 with length purity. The first is attained via fresh width 8 Y25577799; after replies 2,3,4,5 respectively ask Y9, Y166899, Y1668, Y13669, all fresh, on masses 14,400, 44,640, 34,560, 74,880. The other response cells are singleton supports. There is no attaining witness asserted for the restricted lower bound.

The weighted-cost bound is elementary decision-tree accounting (cf. the classical expected-cost setting of [Hyafil–Rivest](https://doi.org/10.1016/0020-0190(76)90095-8)). The concrete contribution is these reproducible conditional comparisons with the real length-dependent price rule. These continuations neither recover the order nor supply an arena score strategy, and no claim depends on limited portfolio tests or any competition runtime.

## Reproduction

Run `node audit-support-classifier-price.js` for the two exact censuses and the witnessed continuations. It enumerates the 92,377 literal Yellow multisets in each state and takes no inputs. The [exact output](EXACT-RESULTS.json) is supplied for comparison. The optional [archive root verifier](audit-support-price-archive-root.py) checks only the pinned public blob's checksum and its encoded root as inert byte data; follow its header and do not run the archived entrant source.
