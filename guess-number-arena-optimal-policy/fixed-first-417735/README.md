# A fixed-first offline optimum and two-point archive gain at node 417735

At actual archived history 417735 of Guess Number Arena, forcing the fresh first query **R65418** gives an exact offline optimum of **103 raw weighted points**, conditional mean \(103/30\). The original continuation is **101**. This certifies a legal two-point local gain and raises the composed whole-game offline lower bound to
\[
 \frac{15\,424\,442}{3\,628\,800}=4.250562720458554\ldots .
\]
The full optimum at node 417735 is not known. The previous whole-game upper bound \(22\,028\,819/3\,628\,800\) is unchanged. Nothing here measures the contest runtime or replaces a timed competition record.

## Game and actual state

Use the [pinned official judge](https://github.com/Yuritnos/guess-number-arena/blob/c017a0d7f6a4fbc340f41c781b0493842b762b58/contest/guess-judge/game.py). The target is an ordered set of distinct digits omitting its length digit. The raw weight of a target of length \(k\) is \((9-k)!\); total raw weight over the whole game is \(10!\). A query is any string of 1–9 ASCII digits, with repetitions allowed. G counts position matches in its two prescribed segments (one count at width 1), Y counts queried occurrences present in the target, L is LCS length, and R counts every matching forward contiguous query window of each width at least 2. Width \(m\) is charged 1 when first used, 2 thereafter. Balance is clamped at zero and explicit submission scores the current balance if correct, \(-1\) if wrong. In this offline model zero is always attainable if needed, for instance by spending down to zero, identifying the target via singleton Y and pairwise order L, then submitting correctly.

The four previous queries and the archived feedback were Y000344568 \((9)\), G80655437 cut 4 \((0,0)\), G3546085 cut 4 \((0,0)\), and G580365 cut 3 \((2,3)\). These successive paths leave \(378000,151640,56792,24\) possible targets. The balance is 6 and previously used widths are exactly 6–9 (judge mask \(\sum_{m=6}^9 2^m=960\)). The posterior in ascending bit order is:
\[
\begin{array}{llll}
1803654&2803654&4803651&4803652\\
4803659&9803654&180365247&180365427\\
180365724&180365742&280365147&280365417\\
280365714&280365741&480365127&480365217\\
480365712&480365721&780365124&780365142\\
780365214&780365241&780365412&780365421 .
\end{array}
\]
The first six have weight 2, the other eighteen weight 1, total 30.

## Legal 103-point continuation

Pay 1 for R65418, and on each resulting non-singleton follow the table. A branch that becomes a singleton is always submitted at once. Masks are sums of \(2^i\) over target indices starting at zero.

| R65418 feedback (widths 5,4,3,2) | Mask | Further legal queries if needed | Points |
|---|---:|---|---:|
| (0,0,1,3) | 129 | L2 | 12 |
| (0,0,0,1) | 2085916 | L712; at masks 33804, 851968, 1200128 ask L8147, R9124, L8214 respectively; at ensuing mask 135168 ask G2 | 45 |
| (0,0,0,2) | 2106176 | R4724; at ensuing mask 8704 ask G1 | 18 |
| (0,1,2,3) | 4196352 | G2 | 8 |
| (0,0,1,2) | 8388642 | Y21 | 20 |

The literal checker verifies the full response partition at each step, fees using the original history mask, and all 24 correct submissions. In particular all G queries in the witness have length one and no cut argument. The partition checker for the witness uses a textbook LCS matrix and, for R, maximal runs of successful adjacent pairs; for distinct-digit targets an entire window appears exactly when all its adjacent pairs appear. The independent upper census below instead counts literal windows without that reduction.

## Exact upper bound with R65418 fixed

For a nonempty posterior block \(B\), let \(W(B)\) be total weight and \(M(B)\) its largest individual weight. At continuation balance \(c\) the best immediate submission scores \((c+1)M(B)-W(B)\). For the upper bound, replace the *first repeated-width question on each path* by an immediate grant of the true target after charging 2; this gives \((c-2)_+W(B)\) for that branch and upper-bounds every possible actual continuation after that action. Leave all fresh-width questions and their exact response partitions unchanged.

The recursion takes the maximum of zero, immediate submission, that synthetic repeated-width option, and the sum over each actual fresh query's response branches with balance \(c-1\) and its width added to the used set. At zero balance the upper value is zero; for a singleton it is \(cW(B)\). This bounds every real strategy by induction on positive balance, and covers arbitrary future uses of all four modes, without a response-fanout hypothesis. The recursion operates on partitions because at a given action its response uniquely identifies its nonempty cell, fees and future eligibility depend only on width, and successors may use different policies on different cells. Equal partitions can be merged at the same width, not across different widths. At a child, intersect all cells with its new roster and discard empties. Constant fresh partitions are kept by the checker.

The checker enumerates every literal width-1 through width-5 word, including leading zeros and repetitions, all legal G cuts and all modes. The numbers of distinct full-posterior partitions, counted separately by width, are \(10,48,203,898,3676\). For the five actual R65418 response blocks, the exact relaxed upper values in table order are \(12,45,18,8,20\), matching the legal witness. The optional pruning in the recursion uses the pointwise upper for a nonsingleton,
\[
 \max\{0,(c-1)W(B),(c+1)M(B)-W(B)\},
\]
because any non-submission action first pays at least one. This remains valid even for the synthetic action. Only if the sum of such child bounds cannot improve the current relaxed score is an action pruned.

**Separate incomplete screening of other first queries.** At a nonsingleton after a first fresh query, balance is 5. Immediate submission or a repeated length scores at most \(3W\). A second fresh question has continuation upper \(3W\) plus its total singleton weight: at balance 4 a nonsingleton can get at most \(3\) per unit weight, a singleton \(4\). This uses the weights 1 or 2 in this roster, not a general weighted penalty identity. Maximizing separately over real possible second fresh choices at each first reply, the exact shallow census screens \(3654\) of all \(4835\) first partitions at cutoff 103; the remaining counts by first width are \((0,0,21,238,922)\), total \(1181\). These are unscreened by this criterion, not proven improvements and not a claim each of them is otherwise unresolved. The corresponding width maxima of this shallow upper are \((102,103,107,107,109)\). This paragraph is not needed for the fixed-first theorem or the achieved score. No tighter rival comparison or complete old-first family result is needed or claimed here.

## Composition and reproduction

The official contestant source is fixed at commit c017a0d7f6a4fbc340f41c781b0493842b762b58 and SHA-256 fd722769bd86239414cf1026b20a2ae0a39762a548e9c3f6cbb9db6043506c9c (5,519,686 bytes). The archive checker downloads and decodes only a bounded data literal, reconstructs the official posterior by replaying the four ancestral responses, and evaluates the inert original subtree to 101 with first R65421. It does not import, execute, or redistribute the contestant source. R's serialized feedback codes differ from tuple labels but are an injective encoding of its maximal matching run multiset and hence of the width counts.

The replacement acts on the immutable original byte interval **[417735,417930)**. The parser verifies this is disjoint from the [406 original published replacements](https://github.com/Destopirow/open-math-notes/tree/7b53721f37a131e203cb0f556bd33701feb72dc6/guess-number-arena-optimal-policy) and the [subsequently published replacement at 417932](https://github.com/Destopirow/open-math-notes/tree/c3e4416a562685ebbcb8807a334651ff16ae78a2/guess-number-arena-optimal-policy/exact-local-b6) on **[417932,418057)**. Byte subtrees are contiguous and nested or disjoint in the immutable archive, so none of the previous 407 policies changes a path reaching this subtree or runs inside it. The mathematical composite keeps original offsets as identities; it does not interpret shifted offsets of a reserialized tree. The gain is \(103-101=2\) on top of the published \(15\,424\,440\). A different improvement at the **same** 417735 node would be an alternative policy, never an additional gain.

- Run \(\texttt{node audit-b6-fixed-417735.js}\) to replay the legal witness and the fixed-first upper. Add \(\texttt{--census}\) to check the optional shallow enumeration.
- Run \(\texttt{python3 audit-b6-archive-417735.py}\) to verify the raw archive, prior patch inputs, both neighboring large certificates, and the composite count. It uses only Python's standard library and read-only downloads pinned by hashes, and takes the established public 406-package score as input rather than recomputing the entire original contest evaluation.

The feedback-tree/branch-and-bound and synthetic-continuation method are earlier tools, including the previous audited 417932 package. The result here is the concrete fixed-first certificate at a different actual history, and its disjoint legal score improvement. Developed with AI assistance and checked independently by a separate AI reviewer; no human peer review or timed replay is claimed.

See the [independent audit](AUDIT.md) for rule, replay, and scope checks.
