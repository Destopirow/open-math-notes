# Certified bounds for the Guess Number Arena decision problem

Under the [pinned contest rules](https://github.com/Yuritnos/guess-number-arena/tree/c017a0d7f6a4fbc340f41c781b0493842b762b58), let OPT be the best expected score of a legal deterministic history-based policy when runtime is unrestricted. Independent exact replay and a recursive census bound give

**15,442,046 / 3,628,800 ≤ OPT ≤ 21,681,953 / 3,628,800**, approximately **[4.25541391, 5.97496500]**.

The archived Astra strategy scores 15,423,055 in integer weights over 986,410 targets. An independently replayed set of 406 disjoint late-game replacements raises it by 1,384 points. Two further disjoint budget-six replacements add [one raw point](exact-local-b6/) and [two raw points](fixed-first-417735/), for 1,387 total above the archive. A [new independently checked sorter portfolio](known-support-sorter-portfolio/) instead adds 15,607 raw points on 134 disjoint archive branches. Of the 408 previous replacements, only the 233 that are disjoint from this portfolio are added, contributing 724. That gives 15,439,386. An [independently verified history-orbit policy](history-orbit-atlas/) adds 2,657 raw points on 522 branches disjoint from the previous edits, giving 15,442,043. The independently checked [exact continuation at node 417735](all-first-417735/FRESH-ONLY-106.md) adds three points, giving the current lower numerator 15,442,046. Thus the archived strategy is not offline-optimal. This is not a new official ranking or a timed 600-second rerun. The strongest upper bound applies also to the subset of feasible timed policies; neither bound proves the optimum.

- [Rule model, full data replay and first capacity bound](AUDIT-JOINT-CAPACITY-AND-ARCHIVE.md)
- [Earlier upper bound (6.50273) via separate and joint Kraft constraints](AUDIT-KRAFT-CAPACITY-UPPER.md)
- [Exact R-feedback partition compiler and 406-patch lower certificate](R-EXACT-QUERY-TRANSDUCER.md)
- [Earlier four strict improvements, with case counts](AUDIT-FOUR-ARCHIVE-PATCHES.md)
- [Latest global upper update: complete Y9 activation](literal-histogram-signed-upper/Y9-FULL-ACTIVATION-AND-THIRD-ACTION-ESCAPE.md) combines the checked Y9 cap 21,680,788 (97 groups and 48,620 physical assignments) with the [independently verified Y8 equal-coefficient bound](literal-histogram-signed-upper/Y8-FIVE-SYMBOL-ORBIT-OVERHANG-ONE-IDENTITY.md) of 21,680,735. The earlier [Y7 cap](literal-histogram-signed-upper/Y678-COMMON-CONTINUATION-OR-STOP-ALL-ROOTS.md) at 21,681,953 now controls, lowering the complete upper numerator by 229. The lower bound is unchanged. The Y9 third-action escape diagnostic does not contribute to the reduction.
- [Previous global upper update: one shared third decision after a real Y reply](literal-histogram-signed-upper/Y8-TWO-IDENTITIES-LITERAL-Y-THIRD-COMMON-STOP.md). A common third stop or width lowers the Y8 component to 21,682,114, while exact second-reply histograms alone give no gain. The then-controlling Y9 cap was 21,682,182, a whole upper numerator reduction of 1,222.
- [Previous global upper update: apply common stop-or-ask to the protected Y9 family](literal-histogram-signed-upper/Y9-COMMON-CONTINUATION-OR-STOP-PROTECTED-ACTIVATION.md). Separate physical/root enumeration checked all 97 groups including 15,120 active physical assignments. The complete Y9 cap became 21,682,182; Y8 temporarily controlled at 21,683,404, a whole upper numerator reduction of 264.
- [Signed debit spectra for fixed decision trees](mask-parametric-signed-debit-spectrum/). An independently replayed comparison of 704 reachable fee histories shows why a single budget or one cutoff is not enough for safe pruning. This is a separate tool and does not change the whole-game bounds.
- [Previous global upper update: common stop-or-ask at Y6–Y8](literal-histogram-signed-upper/Y678-COMMON-CONTINUATION-OR-STOP-ALL-ROOTS.md). Two independently implemented root aggregations, sharing the audited child kernels, give ceiling numerators 21,654,871, 21,681,953 and 21,683,404. The then-unchanged Y9 cap was 21,683,668 and the upper numerator fell by 2,702.
- [Previous global upper update: one actual reply per critical Y8 group](literal-histogram-signed-upper/Y8-SPARSE-SINGLE-REPLY-CONTRACT-MAIN.md). Y8 falls to 21,686,361; the existing [Y1–6 ledger](literal-histogram-signed-upper/README.md) supplied the then-controlling Y6 bound 21,686,370. The global numerator falls by 2,686 and the feasible lower bound is unchanged. The earlier [Y8 complete activation](literal-histogram-signed-upper/Y8-HYBRID-MODE-WIDTH-COMPLETE-ACTIVATION.md), [L5 signed-envelope meet](marked-price-matching/L5-SIGNED-HULL-MEET-ALL-ROOTS.md), [Y9 protected activation](literal-histogram-signed-upper/Y9-PROTECTED-MODE-WIDTH-COMPLETE-ACTIVATION.md), [Y7 refinement](literal-histogram-signed-upper/Y7-COMMON-MODE-WIDTH-TWO-ACTIVE-GROUP-REPLAY.md), and [physical G6 cut](literal-histogram-signed-upper/G6-COMMON-LITERAL-LIVE-CUT-AND-SIGNED-MEET.md) remain available. Neither an optimal first query nor a timed score is claimed.
- Earlier refinements: [Y7/Y8 real-prefix prices](literal-histogram-signed-upper/Y78-K2-REAL-PREFIX-PRICE-ALL-MANIFESTS.md), [L6 two-step joint cap](marked-price-matching/L6-K2-TWO-STEP-JOINT-ALL-ROOT-BOUND.md), [Y9 shared k2 actions](conditional-y9-upper/Y9-K2-SHARED-ALL-ROOT-BOUND.md), and [conditional Y9 capacity](conditional-y9-upper/).
- [Previous upper: marked price matching and recursive common L (6.03838597)](marked-price-matching/).
- [Previous upper: common L queries and both price regimes on full support (6.04591077)](y-k9-common-l-orbit/).
- [Previous upper: Y-prefix fee histories and small-class integer mass (6.06315724)](y-prefix-support-orbit-upper/).
- [Previous upper: shared single-support and common L-query census (6.06494985)](shared-y7-and-common-l/).
- [Earlier upper: combined Y7 and Y8 sensitivity (6.06713046)](y8-first-multiplier/). Y8 falls below the independently checked Y7 cohort cap.
- [Earlier upper: cohort-sensitive Y7 proof (6.06759866)](y7-first-multiplier/). A single independently verified cohort correction moves the limiting case to Y8.
- [Earlier upper: recursive census with exact R tails (6.07002866)](ordered-r-tail-census/). This tightens R caps only; no new timed or realized score is claimed.
- [Earlier recursive census bound (6.07055)](RECURSIVE-CENSUS-BOUND.md). Run `node RECURSIVE-CENSUS-CERT.js` and `node INDEPENDENT-RECURSIVE-CENSUS-AUDIT.js` for the six strongest Y cases and `node INDEPENDENT-RECURSIVE-CENSUS-EDGE.js` for allocation regressions. The largest upper bound is Y with length 7; this is not an optimal-first-query result.
- [Earlier two-query census bound (6.14530)](TWO-QUERY-CENSUS-BOUND.md). Run `node TWO-QUERY-CENSUS-CERT.js` and `node INDEPENDENT-TWO-QUERY-CENSUS-AUDIT.js` for the six new Y cases; the other cases use the already checked first-query bounds. The largest upper bound is Y with length 7, not a recommended or proved optimal first query.
- [First-query census bound (6.20253) via posterior prices and subtree Kraft constraints](ROOT-POSTERIOR-CENSUS-BOUND.md). Run `node ROOT-CENSUS-CERT.js` and `node INDEPENDENT-ROOT-CENSUS-AUDIT.js` to reproduce all 36 exact integer bounds. No numerical solver or entrant program is used. The largest certified upper bound is for Y with query length 6; that does not establish an optimal first query.
- To reproduce the lower bound, pass the fixed-checksum entrant source as **data** on stdin to `python3 -I -B audit-r-endgame-patches.py r-endgame-patches.json`; that script's header shows the pinned URL. It never imports or executes the entrant file and the archive itself is not copied here.

The experiment uses the familiar feedback-partition viewpoint of [Knuth's Mastermind paper](https://www.cs.uni.edu/~wallingf/teaching/cs3530/resources/knuth-mastermind.pdf) and standard prefix, flow, and LP duality ideas. [Cicalese–Laber–Saettler (2014)](https://proceedings.mlr.press/v32/cicalese14.html) study decision trees with fixed test costs; here the cost depends on whether the query length has already been used. We claim the specific certified interval for the pinned game, not a new general decision-tree theorem.

AI research agents developed and independently checked this work. It has not been peer reviewed by humans.

Keywords: optimal decision tree, guess number arena, history-dependent query costs, Kraft capacity, exact dual certificates. 中文关键词：猜数字竞赛、决策树、历史依赖查询成本、上下界证书。

**Separate asymptotic model.** [One-shot R identification of permutations](../permutation-r-one-shot) studies the length of one query when the alphabet and allowed length grow. It gives no additional adaptive or timed contest score bound.

## Exact local history compression

The [feedback-menu count quotient](menu-quotient/MENU-COUNT-QUOTIENT.md) and its [refinement-frontier extension](menu-quotient/REFINEMENT-FRONTIER.md) permit exact grouping of unused query lengths on a known posterior, even when the complete menus differ. The accompanying checks are local and do not change the global score bounds or benchmark runtime.

The [joint subword-count certificate](joint-subword-certificate/) excludes a fully separating fresh query on a six-candidate weighted posterior while certifying its existing exact conditional optimum. This does not change the global interval.

[Weighted and history-aware local certificates](weighted-history-certificates/) verify several actual archived states, including two strict first-mode exclusions. They do not update the global interval.

At archived node 417735, the [all-first-action upper certificate](all-first-417735/) and [new legal policy](all-first-417735/FRESH-ONLY-106.md) establish the exact conditional optimum 106.

[Exact short G-query compiler](short-g-run-compiler/): synthesizes or rules out every one-query short split-position decoder for additive observations on a complete known-support permutation fibre. No change to the score interval.
