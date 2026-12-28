# One posterior, three different questions

Use the true 18 names at /11/20 → green 8063475 cut five → answer (4,0). All unit masses. These three experiments must not be interchanged or added to the native score.

**A. One question to maximize correctness.** With a uniform prior, at most 12/18 names can be guessed correctly after a paid question (5/18 with a fresh question). If instead the target is hidden and adversarial, the best private mixtures guarantee 11/17 and 1/4 respectively. A fixed paid probability 3/7 guarantees correctness 3/7. These are different objectives from several adaptive questions with optional zero.

**Reward for a compulsory guess.** A fresh success pays 4 and a paid success pays 3; either failure pays −1. Thus the fixed-fee-mix worst-case value is (5−p) H(4p/(5−p))−1, not (5−p)H(p)−1: fee and success need not be independent at a particular target. The exact curve is min(1/4+17p/12,(11+43p)/34). Its kink is at 15/31 with value 29/31. The paid-only value is 27/17; the unit-prior, fully adaptive total is 45 (mean 5/2), not a compulsory-guess minimax value.

**B. Fully adaptive, known prior.** Give extra masses x,y≥0 to swap partners A and B only. The exact unnormalized optima after committing the first fee are
```
fresh = max(44+4x+2y, 44+2x+4y, 41+4x+4y)
paid  = max(45+2(x+y), 44+3(x+y)).
```
Normalize by 18+x+y only if a mean is wanted. On [0,1]^2 this reproduces R43. A genuinely new policy dominates the old fresh branches when min(x,y)>3/2; on the diagonal (2,2), fresh reaches 57 versus paid 56. Hard individual floors 3,3 instead give pure-fresh native 42: the two optimal 44 policies each fail one floor, despite their equal mixture satisfying the floors in expectation.

**C. Fully adaptive, unknown orientation.** Nature chooses whether A or B gets t≥0 extra mass, without seeing the solver's private coins. Without first-fee mixing, best robust *pure fresh* is max(44+2t,41+4t); the intermediate 42+3t never wins. Robust randomized fresh is max(44+3t,41+4t), realized by symmetrizing the 44 pair or the 41 policy. The mean of Nature's two orientations gives the matching upper. At t=3/2 this is 48.5 rather than 47; divided by 19.5, the gain is 1/13, its largest possible normalized gain. In contrast the paid pure menu attains max(45+2t,44+3t), since each exposed paid triple is equal on both partners. Allowing both fees eliminates the pure/private-randomness gap: native payment can substitute for mixing in this particular robust decision.

Suppose the orientation is equally likely and an independent symmetric binary hint is correct with probability h∈[1/2,1]. After the hint use the posterior weights (ht,(1−h)t) in either orientation. The normalized value of the hint, when both fees are available, becomes
```
max(0, 44+(2+2h)t − max(45+2t,44+3t,41+4t)) / (18+t).
```
For 1/2<h<1 this is positive precisely on 1/(2h)<t<3/[2(1−h)]. At h=3/4 the maximum occurs at t=3 and equals 1/14; a very large possible boost (t≥6) makes this imperfect hint valueless again because the native-41 policy already guarantees 4 on BOTH names. This is a bounded window, not a monotone value-of-extra-mass story; for perfect hints the upper endpoint disappears.

**Concrete greedy failure.** Number the names 1–18 in the generated prior18.in order. Restrict support to {2,3,4,5,6,7,8,11,13,15,16,17,18}. If ties favor {2,4,5,6,7,8,11,13} first, all eight are admissible (red `062414532` distinguishes them), but no remaining support name can be added by *any* paid query. By dropping name 6, red `614523745` distinguishes the other twelve names in that 13-element support. Equal weights on the support give 8/12; tiny positive weights outside and tie-breaking perturbations approach the same ratio under strict weights. Masks are little-endian by input order: support 251134, greedy 5370, optimum 251102. This failure is a statement about greedy selection of names for a decoder, not a comparison of the greedy question against the optimal multi-round policy.
