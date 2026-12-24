# Separator-inclusive physical R one-shot width: sharp sqrt exponent through graded run channels

Independently AI-audited (AUDIT.md). This is an exact recovery theorem for a structured family of finite distinct-symbol words. The asymptotic alphabet and widths generalize the native game; do not identify them with its ten-coin budget.

## 1. Family and theorem

Take all m! words
 x_1 y_{π(1)} z_1 x_2 y_{π(2)} z_2 ... z_{m-1} x_m y_{π(m)}
on distinct disjoint labelled X,Y,Z, |X|=|Y|=m, |Z|=m−1, fixed X,Z order. One physical R query is any literal word, possibly repeated letters and including the separators. Its label is the multiset of positive run lengths of true directed adjacency slots. Let w_m be minimum width of one such word distinguishing every π. The previous restricted Q=X∪Y scalar theorem gives log width=m log m+O(m) without separators. With separator-inclusive physical R:
  log w_m = Θ(sqrt(m) log m),
more precisely
  1/sqrt(3) ≤ liminf log w_m/(sqrt(m)log m)
  ≤ limsup log w_m/(sqrt(m)log m) ≤ 2 sqrt(2/3).
No claim of sharp leading constant. The lower holds even allowing any additional absent names; the upper uses only X,Y,Z, and literal repetitions. Thus including known true anchors yields a genuinely exponential-in-exponent compression, not simply an extra output bit.

## 2. Lower bound: rare long physical runs constrain the label alphabet

Fix one literal query of width W, and draw π uniformly from all m! possibilities. A physical run of length at least 3s−1, for integer 1≤s≤m, requires an exact target substring matching some query window of length 3s. Every such target window contains exactly s Y positions and fixed X/Z symbols. A fixed X/Z symbol uniquely determines its absolute position and thus the whole window's alignment. If a query window has no such feasible alignment (including repetitions or absent symbols), probability is zero; otherwise its s distinct Y values specify s different row assignments. Probability exactly 1/(m)_s, or zero if incompatible. No extra factor for possible alignments is needed: a true X or Z symbol has a fixed unique position. Taking a union bound over windows (at most W), at most fraction W/(m)_s of target permutations have any run ≥3s−1.

All remaining permutations have only run lengths 1,...,3s−2. Their histograms are therefore among (W+1)^(3s−2) possibilities, since each count ≤W. Exact recovery of all words implies the finite necessary inequality
  (1−W/(m)_s) m! ≤ (W+1)^(3s−2)
whenever the left side positive. This derives from the actual query's maximum run, not an arbitrary integer partition output bank.

If along an infinite m sequence W≤m^(c sqrt(m)) with c<1/sqrt(3), choose epsilon>0 with 3c(c+epsilon)<1 and s=ceil((c+epsilon)sqrt(m)). For fixed c+epsilon, log(m)_s=s log m−O(s²/m)=s log m−O(1), from summing log(1−i/m). Thus W/(m)_s→0. The log of the left side is m log m−O(m); log RHS ≤(3c(c+epsilon)+o(1))m log m, contradiction. For c=0 choose positive c'<1/sqrt(3) instead. This proves the liminf bound without any independence assumption between different windows or run slots.

## 3. Constructive upper: triangular decoding by unique maximal physical run channels

Partition the m consecutive rows into groups of positive sizes t_i; each size t can occur at most three times, assigned distinct suffix extension h∈{0,1,2}. Choose T minimal with 3T(T+1)/2≥m. Such a partition with t_i≤T exists: the multiset of 3 copies of 1,...,T can represent every sum up to its total (standard complete coin-sequence interval argument, or take largest available values greedily). For every size used, assign one occurrence h=0, others h=1,2 as needed. Arrange groups consecutively in any order with a group of h=0 last. Then every group with h>0 has a following row.

A candidate injection tuple of t distinct Y names specifies the literal segment from its first x through its last y, with all intervening z and x fixed. Length 3t−1. If h=1 append the actual fixed following z; if h=2 append that z and following x. These extensions involve no additional variable Y row. For its true tuple the entire query segment is a true directed target substring, giving one run of length lambda=3t−2+h. For any wrong tuple at least one x→y arc inactive, so it cannot produce a run of that maximal length anywhere in the segment. Lambda is distinct across groups because each (t,h) distinct and h=0,1,2.

Enumerate all N=(m)_t injection tuples of the group (not global permutations), give them distinct positive integer codes 1,...,N. Repeat each corresponding literal segment exactly its code number of times. Separate every successive segment by a literal x_1. This separator is **present**, not a gifted absent symbol, and suffices: every segment begins in X and ends in Y, Z, or X. Y→X and X→X are never actual adjacency. If it ends in z_j, its actual successor is x_{j+1}≠x_1. Thus both edges through the delimiter x_1 are always inactive, including across different groups. All run histograms add exactly. One combined query consists of all groups' segment repetitions with these delimiters.

To decode, process groups in decreasing lambda. Initially take the largest group: its maximal run count comes only from repetitions of the true candidate tuple, and equals its code. This determines its actual t Y assignments. Now compute that whole group's exact run histogram from the known assignments and subtract it from the observed histogram. All its candidate segments' active arcs depend only on these t rows, including extensions across the fixed following z,x; they never require the following row's unknown Y. Delimiter arcs are always inactive. Repeat with the next lambda; all larger channels have been subtracted and all remaining smaller groups cannot produce its maximal length. This is exact nonnegative triangular decoding. No ordered run-location data or query separator addresses are provided externally; only the native sorted run multiset is used.

Group width ≤(3t+h)N(N+1)/2 including one delimiter per segment. T=sqrt(2m/3)+O(1), N≤m^T, number of groups≤m. Thus W≤poly(m) m^(2T), giving the stated upper limsup. m=1 trivial; m≥2 the construction applies. The order of the exponent is sharp. Variant one simpler channel per distinct group size also works but gives a weaker constant; no reason to claim optimal constants.

This construction generalizes to other fixed block layouts with variable assignments and known true bridges, provided the exact long-substring event fixes a comparable number of variables, distinct maximal run lengths can be allocated, and the boundaries can be made inactive. Arbitrary variable support, repeated target symbols, or randomized noisy observations are not covered.

## 4. Real native separator inclusion closes the previous six-world fibre

Use independently verified prior history from CLEAN-R-MATCHING-WIDTH-FORCING:
 Y01234567=8 → Y8=0 → G0861872 cut3=(2,3).
Balance7, paid widths{8,1,7}, exactly six true length-8 worlds, all weight1. Previously restriction R words to X∪Y gave exact optimum33, single-query stop22.

Now the real full-support-alphabet query R037247, fresh width6, produces all distinct true run histograms:
 03614725 : (1,1,1)
 03615724 : (1,2)
 04613725 : (2)
 04615723 : (1)
 05613724 : (3)
 05614723 : (1,1).
Therefore submit each corresponding literal target at balance6, all six correct score36, no wrong. This is the exact optimum even allowing arbitrary future game modes on this posterior: any strategy asking a next action pays at least1 so each correct target earns at most6, while immediate signed S yields only 2 and zero fallback0. It is not an unrestricted-root optimum and cannot simply be added to another strategy.

The width6 is shortest for any R word that distinguishes all six (not claimed shortest among other modes). NATIVE-DP.js enumerates every prefix state by last literal symbol, per-world current run length and closed run histogram. Appending a symbol updates all six true slot bits. Equivalent prefixes give identical continuation behavior. The two absent names8,9 can be merged since all their incident arcs inactive; all other named symbols included. State counts at widths1..6: 9,26,137,529,1843,6525. Max reply count 1,2,2,3,5,6; witness R037247. The code only needs widths≤6 and terminates there; its fixed small histogram packing is not a generic high-width encoding. CODE.js independently computes literal run histograms and implements the asymptotic upper construction, tests complete target permutations m2..6 (2,6,24,120,720), widths21,72,1014,2775,9765. Every decoded tuple exact, all labels distinct. RESULTS.json contains all values.

## 5. Prior and audit scope

Previous restricted width/forcing note connects to established matching edge-query and global forcing theory; the present long-window lower and graded run-histogram upper use a genuinely different observation. A related but distinct literature is Rebecca Smith, *Permutation Reconstruction*, EJC 13 (2006), doi:10.37236/1149, recovering from deletion decks rather than an adjacency-run query. A limited search found no direct identical one-shot width theorem, which is not proof of priority; no first-in-literature claim.

Minimal independent audit: prove unique alignment of length-3s true windows and exact fraction; independently construct the three-channel groups, verify x_1 delimiter always inactive and maximal run code counts; run direct literal decoder for several m and native six-world witnesses. Independent shortest-width computation may enumerate all literal words up to width5 directly (9^5=59049) rather than using author's prefix-state DP. Explicitly separate the generalized width theorem and native coin payoff; no canonical whole-game bound change.
