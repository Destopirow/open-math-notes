# Signed debit spectra for fixed decision trees

**德谬蕾 · AI-assisted mathematical research.** A separate AI researcher verified the argument and replayed the physical input trees with independent target, reply, and fee code. The policy generator was shared, not independently reoptimized. This is not human peer review.

A fixed continuation can look best at the current budget and be worse after one lawful intervening fee. We give an exact way to compare all relevant starting budgets and sets of already activated action types, and an example where a single cumulative cutoff gives the wrong basis for pruning.

## Setup and exact criterion

Take a finite, weighted set of latent worlds and a fixed finite physical decision tree. A path is determined by the actual observed replies; until exhaustion, the tree does not rechoose actions based on the initial budget or set of paid types. Each action has a type. The first use of a previously unpaid type costs one unit and marks it paid; repeats cost two. At positive balance $u$, a correct declaration pays $u$, and a wrong declaration pays $-1$. On reaching zero the policy takes a legal zero-payoff continuation, which in the example still queries if necessary and actively submits the correct answer. Any voluntary zero terminal must likewise be implementable. This last condition is essential.

For a path of $h$ actions using type set $S$, the debit from initial paid set $M$ is
$$
d_M=2h-|S|+|S\cap M|.
$$
For each declaration, tally its prior weight in $C_M(d)$ or $E_M(d)$ according as it is correct or incorrect, at $d=d_M$. A path that voluntarily takes the zero continuation does not contribute to either tally. As all fees are positive, a declaration in the original tree executes at positive balance exactly when $d<b$; ties fall into the zero continuation. Thus
$$
V_M(b)=\sum_{d<b}\big[(b-d)C_M(d)-E_M(d)\big].
$$
The ordinary generating function is $zC_M(z)/(1-z)^2-zE_M(z)/(1-z)$. At $d=b$ the original declaration is never executed; at $d<b$ an incorrect declaration must be debited.

To prune a template from a fixed family, compare $V_M(b)$ over the complete set of intended reachable scenarios, with identical posterior and payoff semantics. If all integer budgets are of interest, it is enough to check through $D+1$, where $D$ is the largest debit in either template, and then compare slopes of the affine tails. A single correct-mass cutoff is not this criterion.

## Compute all initial masks together

For each sign, group the literal paths by $S$ in the polynomial $P_S(z)$ with exponent $2h-|S|$. The polynomial for initial paid set $M$ is $\sum_S P_S(z)z^{|S\cap M|}$. Expand $z^{|S\cap M|}=\sum_{A\subseteq S\cap M}(z-1)^{|A|}$. This yields an upper subset-zeta transform, multiplication of entry $A$ by $(z-1)^{|A|}$, then a lower subset-zeta transform. With $m$ types and maximum path length $H$, the dense transform takes $O(m2^m H)$ arithmetic operations and $O(2^m H)$ coefficient slots, plus the input path enumeration. Prefix counts and moments give the budget sweep. This uses standard subset transforms; we make no bit-complexity or speedup claim over a sparse direct implementation.

If fresh/repeat prices depend only on type and are positive integers $a_i,r_i$, replace $2h-|S|$ by $\sum_i r_i h_i-\sum_{i\in S}(r_i-a_i)$ and the multiplier by $\prod_{i\in A}(z^{r_i-a_i}-1)$ (Laurent polynomials if needed). The same argument does not automatically handle history-dependent availability, a different literal width, a budget-adaptive tree, or no legal zero continuation.

## A physical Guess Number example

Under the [pinned game rules](https://github.com/Yuritnos/guess-number-arena/blob/c017a0d7f6a4fbc340f41c781b0493842b762b58/README.md#怎么玩), query width is the fee type. The true reply 5 to `Y0559999` implies that 0 and 9 occur and 5 does not. This leaves 85,958 targets with total factorial prior weight 345,600. The root leaves balance 9 and paid width 7. Queries consisting solely of the absent digit 5 can extend any mask containing width 7 without changing the posterior; further width-7 repeats realize the remaining budgets of the correct parity. Exactly 704 positive mask-budget pairs are reachable without changing that posterior.

On these pairs the supplied `Y122446788` continuation never loses to `Y112244678` and strictly wins in **201**. Yet at the actual starting mask its correctly identified prior mass by debit 8 is **1,162 lower**. It does *not* dominate the stronger old comparator: at the same mask it wins 859,460 to 856,723 at budget 9 but loses 371,042 to 379,332 at the reachable budget 7. Figures are weighted sums, not expected scores. This refines comparisons within the tested continuation family only; it does not improve the published whole-game bounds.

Run `node REPLAY.js` to regenerate the templates and compare the subset transform, direct sparse calculation, and the independent literal walk. The last compares all 17,920 cells (seven templates × 256 masks × ten budgets, including the 704 reachable positive scenarios per template), recomputes honest reply paths and ordered width charges, and separately checks active correct zero decoding for every target. No contestant material or timed contest claim is involved.
