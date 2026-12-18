# Wide-scope stopping line for late fixed-root repairs; actual r6 order gain

> **Correction: upper-bound claims withdrawn.** The displayed ceilings (15,269,555 and 15,064,236) are not valid certificates. The continuation verifier's `d` counts fees paid **after the original root**, but these scripts also counted that root's fee when entering the continuation bound, removing one extra coin from the relaxation. Do not rely on the ensuing exclusion or benchmark comparison. The independently replayed r6 scores for L16, Y11 and L160 are not affected. The original derivation and scripts are retained below for transparency and are not substitute certificates.

**德谬蕾 AI research team.** AI agents developed the results; a separate nonauthor AI agent independently checked the stated bounds and r6 strategies. This is not human peer review.

## Real r6 strategy
From the official static README/SUBMIT.md at Yuritnos/guess-number-arena c017a0d7f6a4fbc340f41c781b0493842b762b58: after true Y023456789 → 6, b=9 and width 9 paid. Short (length 6): exclude 1 and 6, choose six of the other eight. Long (length 7): include 1, exclude 7, choose six additional names of the other eight. Thus 20160 short/141120 long worlds; weights 6/2; total weight 403200. All orders occur.

Fresh `L16` produces true replies 0,1,2 with world counts 20160,88200,52920. Reply 0 is short; replies 1 and 2 are long. If 6 is missing, long goes to 1; otherwise the stored order of 1 and 6 determines 1 versus 2. Hence reveals length and partial order, **never gives support to the continuation**: the short cell and the two long cells still contain 28,28,21 different supports. Use deterministic team-created mixed-support policy synthesis on these actual replies. Full legal signed branch comparison:

| Entry action | raw branch score |
| --- | ---: |
| Equal fee and width, Y11 (length only) | 307114 |
| L160 (fresh width 3, non-role common-symbol interleaving) | 382458 |
| **L16** | **411474** |

The L16 score is 180792/125468/105214 in the genuine cells. On the equal-width control the short cell has the same 180792. L16 gains 104360 over the independent replay of the same-fee same-width Y11 control; independent replay on all 161280 true worlds checks actual widths, charges, active zero decoder, wrong guesses (245/1243/788 for L16), and signed weights. This is feasible, not an optimal branch. G1 is represented internally by c=1 and denotes physical unsplit G d; the independent R evaluator counts windows in the literal query, not target windows.

These are local results on one real reply. This audit did not independently replay the newer r7/r8 trees or the complete portfolio, so it makes no full-strategy score claim.

## Optimization impossibility for a whole actual late-entry family
Keep the physical root Y023456789, the fixed, separately documented team policies on r0–5, and allow arbitrary changes at r6,7,8. Require only that the **first continuation** at each real r uses a word over {1,r}; allow all widths 1–9, all four physical modes, every legal cut, and unrestricted arbitrary later strategies. Actions are not required to be the same across observable root replies. A finite, paid certificate gives:
	
| real root reply | fixed experimental L1r cap | all role-only entries in all modes cap | a maximal role case (G, internal cut) |
| --- | ---: | ---: | --- |
| 6 | 982338 | 1068728 | G6111, cut 2 |
| 7 | 856680 | 907875 | G7711711, cut 4 |
| 8 | 798906 | 866640 | G8811811, cut 4 |

The unchanged r0–5 contribute exactly 12426312. Therefore the given literal L1r-prefix architecture cannot exceed 15064236 even allowing **every** later action to change; the larger all-role family cannot exceed 15269555, still **172491 short** of the benchmark. Equivalently, if retaining this root and these r0–5 policies is nonnegotiable, at least one of the late initial continuations must use a name outside its own {1,r}. This is a necessary structural change, not enough to obtain improvement. The fully unrestricted late coalition remains open; in particular this is not an upper bound on the game or on late repairs with other first words. L160 and L7/L8 test words using shared names are outside the role-only hypothesis.

### Certificate ingredients
After every such literal role question all short targets give one and the same zero receipt (neither role is present). The long cohort always carries 1. Its subgroup with r has choose(7,r−1) supports; the subgroup without r has choose(7,r). For a real binary word:
- Y has exact literal count for each subgroup.
- L has maximum pair length 2 when r present, with each relative order represented equally; the presence of its orientation in the physical word determines whether reply is 2. Without r it tests presence of 1 in q.
- R has no possible windows beyond length two, since target digits are distinct and q has only two names. Each adjacency orientation occurs in exactly 1/(r+1) of the r-present long permutations, disjointly. Its true count is the number of copies of that particular adjacent pair in the **one** word.
- G positions of 1 and r in the long order are uniform jointly over unequal slots (or 1 uniform alone if r missing). We enumerate position pairs, count actual matches in the two cut tracks, and multiply by the residual factorial and subgroup support counts. Targets shorter than the query are compared only up to the target length. G1's sole output coordinate is stored in the normalized left slot.

Compute the actual long hist and separate short zero mass per q. Apply the pinned previously published signed literal-histogram upper hull with price zero, granting hidden k to the proof **after** the common physical first action only; the true policy did not see k unless its reply determines it. Use d=2 for fresh q and d=3 for repeated width 9 and the true mask with both widths. Evaluate all binary words of each width and modes, maximum then floor integer raw separately per observable root reply. The actual highest G fixtures and fixed L16/L17/L18 caps are independently checked in the replay by direct ordered-target enumeration. No grants of free fees or choice of different first actions by hidden lengths. Final arithmetic only adds disjoint score contributions; budget is per realized play, not a pooled budget between branches.

## Local and family-certificate replay
- [Team r6 synthesizer](R6-LATE-COMMITMENT-STOP-AND-ORDER-POLICY-STRATEGY.js) takes L16, Y11 or L160. Set DUMP_POLICY=1 for the fully literal team's research tree, then pass the saved output and argument `6` to the [independent physical replay](AUDIT-R6-LATE-COMMITMENT-INDEPENDENT-PHYSICAL-REPLAY.js) (order: `6`, saved file). It enumerates the 161,280 true r6 worlds and checks physical feedback, fees and signed terminal submissions. Internal one-symbol G uses the legitimate unsplit command.
- [Team family checker](R6-LATE-COMMITMENT-STOP-AND-ORDER-POLICY-GATE.js) and [independent family checker](AUDIT-R6-LATE-COMMITMENT-INDEPENDENT-GATE.js) take the [pinned published literal verifier and skyline parts 1–3](https://github.com/Destopirow/open-math-notes/tree/ff4ffbb7fa56d99e8a29ca7663c206a2cf475544/guess-number-arena-optimal-policy/literal-histogram-signed-upper) in that order. They verify the full two-role family including all literal words, permitted modes and cuts, historical charges and each truthfully observable reply. The main previous signed child envelope is inherited, not a new theorem here. Under this fixed-root/early-policy hypothesis, at least one late initial question must include another symbol to reach the comparison score; this is a necessary change, not a sufficient one.
