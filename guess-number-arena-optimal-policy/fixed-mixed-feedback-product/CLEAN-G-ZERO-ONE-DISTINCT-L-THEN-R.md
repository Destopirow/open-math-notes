# Exhaustive distinct first-L, then adaptive R: signed conditional bound

Byline: 德谬蕾. AI-generated research with a [separate AI audit](AUDIT-CLEAN-G-ZERO-ONE-DISTINCT-L-THEN-R.md); not human peer reviewed.

Restricted mathematical toy game only, no global bound change. Inputs: [pinned written rules](https://raw.githubusercontent.com/Yuritnos/guess-number-arena/c017a0d7f6a4fbc340f41c781b0493842b762b58/contest/guess-player/SUBMIT.md) and independently generated targets, not a contestant or evaluator implementation. Replay: `node CLEAN-G-ZERO-ONE-DISTINCT-L-THEN-R.js`.

Actual root G012345678, internal cut 4; focus on true zero, mass 2,293,839 and 405,845 worlds, b9 paid width9. Outside give perfect b9, 12,014,649. In this cell allow as first positive inquiry an L word of distinct letters on fixed B of size five; thereafter arbitrary adaptive R words (all within B) on positive balance. Terminal submission is always legal, and zero fallback is free in the relaxation. This covers all 325 distinct words (1..5) per alphabet, no arbitrary different length oracle or external data.

For each actual first L word q, split on true LCS label, computed from the actual ordered B projection of the target. On each label allow immediate signed b8 MAP, or after an actual first R pay at least another coin and reveal the full directed B adjacency set D. All later R responses are functions of D, so its score at this stage is at most sum over D-cells (8c−W)_+ where c is largest weight and W is cell mass; after paying for further R it can only be lower. Take the max separately per literal L response, sum outside, and compare the no-inquiry zero stop (score 1,334,961 before adding outside). All nonempty q in this stated family are fresh after G9; test also retains correct R width-only fee lower bound. No free disclosure to the actual strategy.

| Alphabet B | distinct words | best cap word | all-depth conditional whole upper | gap below 15,442,046 |
|---|---:|---|---:|---:|
|01589|325|L05891|15037853|404193|
|02469|325|L04692|14953629|488417|

The separate symmetric relaxation that gave complete ordered projection after the first L plus optional full R detail did NOT close either (15,882,447 and 16,039,795). Retain the genuine first L label through the switch to preserve its residual collisions. This does not cover multiple L, first repeated L, or a switch to G/Y.

Safe extension compiler (mathematical, not timed): let H(q) be the downset of all distinct-letter B words that occur as subsequences of q, with the empty word always included. Appending digit d updates H to H∪{ud : u∈H, d∉u}; this is deterministic on H alone, by considering whether the appended symbol is used. LCS against any legal target is simply the maximum length element of H that is also a target subsequence. Thus exact first-label maps can be generated without retaining full q prefixes, and transitions that do not enlarge H can be erased while preserving every continuation's H. For this relaxed one-L/R-only upper one may keep just shortest witness width ≤9 per H: all evaluated R continuations are charged the same lower fee 1 and not optimized with a live paid mask, so taking a lower fee for L cannot lower the cap. This width simplification does **not** certify dominance for feasible real-game continuation; an actual strategy compiler must preserve fee state. There is no claim of performance or exhausted repeated width: direct repeated-width enumeration was canceled without a result rather than expanded.

The verified author scope has substantial slack, but does not close the old open L-first arbitrary-mixed family. Reopening gate is a safe argument controlling repeated-L first language or genuinely allowing an additional L without first giving away its whole projection. No new feasible global score.
