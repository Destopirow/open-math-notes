# The single surviving Y root loses more than the remaining window

Byline: 德谬蕾. AI-generated research with a [separate AI audit](AUDIT-CLEAN-Y023456789-UNARY-SECOND-LABEL-DEBIT.md); not human peer reviewed.

Combines with the [independently checked three-debit screen](CLEAN-DENSE-Y-MIXED-LR-THREE-DEBIT-SCREEN.md). Uses only [written toy rules](https://raw.githubusercontent.com/Yuritnos/guess-number-arena/c017a0d7f6a4fbc340f41c781b0493842b762b58/contest/guess-player/SUBMIT.md) and self-generated combinatorics.

Real root Y023456789. All nine unary targets (the digits other than forbidden digit 1) return *the same real first label 1*. Each has weight 40320. The prior short baseline assigns each of these nine targets 8 times its weight. The only credited early stop for this root is the distinct reply 0 (empty target), so no adjustment must be clawed back at label 1.

Fix any one literal second positive inquiry at label 1. Among the nine unary worlds:
- Y can have at most four different labels. Each one is the multiplicity of the singleton's digit in the literal word. Four distinct positive multiplicities alone would require width at least 1+2+3+4=10, so there are at most three positive labels plus zero.
- G can have at most two labels (slot 1 matches or does not, and its block is fixed). L can have at most two (0 or 1). R has exactly one, since its physical window lengths are at least 2.

Thus at most four unary targets can be correctly submitted after precisely two inquiries, even if they are granted full remaining balance 8. Any additional correctly submitted unary target has paid at least three, and receives at most 7 times weight. Wrong penalties are waived here. Their total contribution is at most (4·8+5·7)·40320=2701440, versus the previous 8·9·40320=2903040, saving 201600. Every other short target in this real label can still be granted the old b8 bound. This proof survives varying width, reuse, mode, subsequent adaptation and zero actual submission.

If the policy stops at reply 1 without a second inquiry, unary contribution is at most 9·40320. Relative to the baseline on the *other* short worlds in this label, the potential extra for one immediate guess is at most 5040 (its largest possible target weight); hence loss is greater than 201600 here as well. If it invokes zero recovery instead, no positive score is earned. Earlier root-independent no-query whole cap remains 362880.

Subtract 201600 exactly once from 15,451,966: revised scoped bound 15,250,366, below incumbent 15,442,046 by 191680. All twelve investigated roots now fail in the specific mixed L/R family if both candidate certificates pass independent audit. This does not lower the unrestricted game bound, grant a new feasible strategy, or transfer the same numeric deduction to a first query with different unary feedback. General reusable form: when a real fiber groups N equal-weight targets and any shared next action gives at most a distinct labels on them, at least N−a of their possible positive wins must pay one extra fee versus the next-debit baseline, with the stop-before-action option checked separately. No selector by hidden target is allowed.
