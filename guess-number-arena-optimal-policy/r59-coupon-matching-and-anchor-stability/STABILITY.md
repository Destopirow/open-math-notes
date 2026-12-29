# Two different directions of approximate simulation

**Paid first question → repaired labels.** Let Q be any width 6–9 native first experiment. We ask how many units of target mass have to receive different replies to make the first read preserve the three entire anchors. Pad the reply alphabet to m labels, max(4,arity(Q))≤m≤30. Write a_j(y) for mass of anchor j in label y, and t(y) for mass of the other 71 names there. The minimum change is

    d_m = 164 − max over distinct y0,y1,y2 of Σ_j [a_j(yj) − t(yj)].

Assign all of anchor j to yj; eject every intrusive tail name to any unreserved label; keep all other tails unchanged. The formula follows by counting mass saved. It is a small distinct-label assignment, not the weaker “guess an old label given a new one” criterion. A maximum per-row alone is insufficient because columns must be distinct. Top three columns of each row suffice: at most two are forbidden by other rows. Adding more than three empty labels beyond the real alphabet cannot improve the assignment. All references here are weighted.

The repaired experiment is a mathematical comparison, **not** an extra physical read. Treat the repaired reply as if it were Q's reply and follow Q's downstream policy. On unchanged names decisions and physical payments agree; complete the strategy arbitrarily on impossible transcripts (always legal, payoff at least −1). Moved names can lose at most 5 each because post-read b=4. The repaired arbitrary-first-label game obeys the same anchor/arity proof, hence:

    V(Q) ≤ min_m [475 + m + 5 d_m].

Using m=30 alone already gives 505+5d_30. Beating 523 would require d_30≥4, and beating 577 (needed to beat A) would require d_30≥15. Lower arity strengthens those thresholds. For G608464/c4 (width six), arity 8 and d_8=3: only 207465318, 207468315, 507468312 move in a minimum repair. Its **physical** optimum is ≤498—even though it does *not* preserve the anchors. No repaired payoff is counted as a native strategy. This is a design/stability exclusion, not evidence those three names can be recognized without reading them.

repair.tsv runs all five cuts of every width-six GREEN plus three other modes on all 1,000 literal 608*** completions, 5,003,000 raw questions. Column order: mode, count, #cap≤523, #cap≤577, #nonanchored cap≤577, best nonanchored cap, word, its repair mass, m, least nonzero mass, word, cap. There are 77 cap≤523; 221 cap≤577, 176 genuinely outside the strict class. Weakness of this bound away from those kernels is expected; counts are not unique partitions.

**Donor P → predicted Q.** For a certified reference P, the fewest errors in predicting Q from P are

    e(P,Q) = total mass − Σ_{cell of P} max_{label y of Q} mass(cell ∩ Q_y).

This is the opposite orientation from guessing an old label from a candidate. If P and Q cost the same, and P's post-read inventory can simulate Q's, then V(Q)≤V(P)+(b+1)e where b is residual balance. For a mismatched name the donor policy can always choose a valid default, while Q earns at most b and no physical strategy earns below −1. For matched names the coupon simulator can follow Q's actual decisions at no extra cumulative charge, even if a different name would have left that transcript. The native encoders used here work on the *whole* parent posterior, so are valid after such repairs. The reverse orientation has no such inequality in this direction.

For all 700,000 width-five spellings/modes/cuts, cover.tsv uses the five weak donors in the table plus strong G6082/c3. Conservative absolute caps are respectively 540,542,550,553,519 and 566; the weak relative caps are W+[187,189,197,200,166] (W≤S−5). These constants remain valid if the later accelerations tighten cert/ranges.json. With b=5, 43,317 are eliminated from beating 577 by exact decoding for some donor; **71,525 more** by nonzero error; union 114,842 (114,833 nonanchored). Of 700,000, 44,413 nonanchored choices are even certified strictly worse than the optimal c3; many have low arity. The cover is not exhaustive for *all* excluded experiments. In particular it excludes all 100,000 Y spellings from crossing 577, but this does not imply every Y has identical replies. Mode 129–132 denotes GREEN cut 1–4; 137 Y,138 LCS,139 RED. cover.tsv columns: mode,total,anchored,exact,only noisy,nonanchored eliminated,of those arity≥8,representative of only-noisy highest arity,donor index(0-based),its error,arity,nonanchored ≤optimal c3,nonanchored <optimal c3.
