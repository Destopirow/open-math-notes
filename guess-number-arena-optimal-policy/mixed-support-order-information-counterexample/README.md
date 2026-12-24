# Both conditional information coordinates can strictly improve while exact signed decision value decreases
Independent proof and literal finite audit passed 2026-12-24 UTC; see [AUDIT.md](AUDIT.md). Native true paid history, no promised hidden support or type. A rigorous counterexample to ranking queries solely by the pair of expected support mutual information and conditional order mutual information, even with identical physical cost/width. Not a general critique of all entropy methods, not a claim that our ongoing whole-tree heuristic has already failed, not a whole-game bound.

## 1. Exact legal posterior and fee history
Native distinct target names, length k own digit k forbidden, individual raw weight (9-k)!, width fresh Fee1/repeat Fee2, b initially10. Ask literal Y011 ->3, Y45 ->1, Y236789 ->0, then three literal Y2 ->0. All observations feasible and constant last three due true absence. First reply forces both0 and1 present, second exactly one of4,5 present, third forbids all other names; thus true length3, own3 legitimately absent, exactly support A={0,1,4} or B={0,1,5}, each all six permutations, all raw weight6!=720. Prior conditional on this actual observed history is uniform on twelve targets, six per support. The actual bank filter visits all986410 native targets; no false positives. History fee table:
initial b10, paid{}.
Y011 width3 fresh -> b9 paid{3}.
Y45 width2 fresh -> b8 paid{2,3}.
Y236789 width6 fresh -> b7 paid{2,3,6}.
Y2 width1 fresh -> b6 paid{1,2,3,6}.
Y2 repeat -> b4 same mask.
Y2 repeat -> b2 same mask (numeric mask78).
These last paid observations are deliberately redundant to realize the exact positive cutoff; no claim this prefix is a good scoring strategy. Zero balance fallback may always exhaust and recover by legal queries to correct S0.

Two actual common actions at b2:
A: G04422 cut1, width5 (2 absent padding is genuinely known; effect on physical positions after length3 also zero).
B: R01040 width5, directed literal arcs 0→1,1→0,0→4,4→0.
Both fresh width5 cost1, posterior b1, paid{1,2,3,5,6} numeric110. Any further query costs at least1, so cannot yield positive score. Thus exact optimal signed continuation after either action is sum over its real cells of max(0,2*largest individual raw weight − mass), not a proxy. At equal raw weight this is positive precisely on singleton cells; legal zero fallback otherwise. This includes wrong penalty and need to actively guess.

## 2. Full physical partitions
Rows below list (A support count,B support count), actual worlds.
G04422 cut1:
 (1,1): (2,0), 014,041
 (1,0): (0,2), 015,051
 (0,1): (2,0), 104,140
 (0,0): (2,4), 105,150,401,410,501,510.
No singleton. Exact value0.
R01040:
 run (1): (4,4), 014,015,041,105,140,410,501,510
 empty run: (0,2), 051,150
 run (2): (1,0), 104
 run (1,1): (1,0), 401.
Two singleton active guesses at b1 yield 2*720=1440 raw, remaining ten safe0. Exact value1440. Repeated reference arc lengths count actual physical slots; no hidden directed positions of a run gifted. -CHECK.js/-RESULTS.json literal full bank and payoff check.

## 3. Exact conditional information calculation
Let S latent true support and T target order/word. Deterministic label A or B, denoted Z. In this posterior H(S)=1 bit, each support conditionally uniform over3! orders. Define I_s=I(S;Z)=H(Z)-H(Z|S), I_o=I(T;Z|S)=H(Z|S). (Second equality uses noiseless deterministic query; not an assertion of order independence.) Put L=log₂3.
For G, real cell sizes 2,2,2,6, so H_G=1+L/2. Support A conditional cell counts2,2,2 -> L; support B counts2,4 -> L−2/3. Thus I_o,G=L−1/3, I_s,G=4/3−L/2.
For R, real cell sizes8,2,1,1 -> H_R=L−1/6. Support A counts4,1,1 -> L−1/3; support B counts4,2 -> L−2/3. Thus I_o,R=L−1/2, I_s,R=1/3.
Exact differences **I_o,G−I_o,R=1/6>0**, **I_s,G−I_s,R=1−L/2>0** (3<4). Hence G strictly Pareto-dominates R in both conditional information coordinates, has identical true physical width/fee, but exact optimal signed continuation 0<1440. Any scoring function strictly increasing in both coordinates (or any positive linear combination, including fixed normalization by differing assumed decoding information rates) ranks G above R. A nondecreasing function cannot strictly prefer R solely from the coordinates. On the two-action menu this can give zero approximation ratio. This is a pairwise value-order failure; it DOES NOT assert the globally highest-entropy action over every possible physical word on this posterior is necessarily G, nor that arbitrary tie-breaks/other features fail. A mixed information heuristic which also uses exact signed stop, posterior weights, or other geometry may avoid the mistake.

General reason: last-coin exact selective-guess payoff for actual label partition is sum over cells max(0,(b'+1)*max target mass − cell total mass). At b'=1 on equal weights, exactly number of singleton cells times mass. Mean logarithmic shrinkage or entropy does not preserve this truncated Bayes-max tail. Decomposing total information into support vs order (valid chain rule) does not fix the issue; both may increase while the decisive tail disappears. The counterexample applies to any setting with noiseless finite experiments, explicit paid stopping and wrong penalty where structurally different latent coordinates are valued via mutual information; our novelty is a genuine legal mixed native physical pair with same width and exact two-coordinate dominance, not first observation that Shannon entropy is different from classification accuracy.

Independent A: verify actual history/mask and true posterior, both literal partitions, exact log formulas, exact signed optimal continuations at b1 and zero fallback; distinguish pairwise monotone-rank obstruction from global entropy-policy impossibility. Independent B: independently enumerate support-combination×permutation native words, literal prefix and both q labels, wrong/zero optimum and exact entropy probabilities; code is author self-check only. No change to current public interval.

## 4. Stronger terminal all-budget dominance and a reusable exact test (independently verified extension)
For any actual finite posterior (arbitrary positive raw weights), one literal next query q followed ONLY by an active guess or safe zero fallback has exact terminal prize as function of initial available balance b and fixed paid mask M:
 V_{q,M}(b)=sum_{real nonempty cells j} W_j (b-c_M(w)-z_j)_+,
 where W_j=max individual raw weight in cell j, z_j=mass_j/W_j-1 >=0, c_M(w)=1 or2 actual width fee. This formula automatically handles zero clamp because all z_j>=0. Active stop with no query has same formula with one cell and fee0, or zero fallback identically0. We may compare any two queries at all real b>=0 by checking their difference at the finite union of shifted hinge breakpoints c_M(w)+z_j plus b=0, any upper budget bound endpoint and, if no upper bound, the terminal slope (if last value nonnegative and last slope nonnegative, onward stays nonnegative). This is exact because difference affine on every interval. For arbitrary future paid mask, same width has identical fee status, and distinct widths only the four fresh/paid possibilities to test. This is a lossless dominance pruning tool for **last-query signed value only**; no conclusion about deeper continuation where true cell geometry matters, and do not replace actual physical partition.

In this concrete equal-weight example, for ANY actual balance t after the equal-fee query, not merely t=1:
 G value/720 = 3(t-1)_+ + (t-5)_+,
 R value/720 = 2t_+ + (t-1)_+ + (t-7)_+.
For t>=0 the difference (R-G)/720 is 2t on [0,1], 2 on [1,5], 7-t on [5,7], zero thereafter. Thus R weakly dominates G's exact one-query-then-stop score for every terminal budget, strictly for 0<t<7, EVEN THOUGH it is strictly inferior in both support and conditional order mutual information. The t values other than1 concern the same cell posterior with abstract available balance, not claims all balances reachable by that particular fixed six-query history. Fee status same for both width5.

Conceptual contrast with earlier independently audited uniform first-profile concave continuation antichain: for equal weights and same number of nonempty labels, the immediate signed terminal objective is sum of convex functions n -> (t+1-n)_+ of positive cell sizes. Therefore if a profile is strictly more balanced in majorization order, it is weakly worse for this terminal objective (while entropy and concave count-only continuation upper prizes prefer balanced profiles). This convex/concave reversal does NOT apply without the equal number of nonempty labels, since empty cells have zero terminal prize (not t+1). Thus one cannot safely reuse concave-profile dominance to remove real terminal query candidates; use the exact hinge curve or true partition when actual continuation more than one action. In the present example both profiles have four nonempty labels, R=(8,2,1,1) majorizes G=(6,2,2,2), matching the exact reversal. This is an exact general mathematical interface for mode- and fee-dependent terminal decoding, not a new whole-game bound.
