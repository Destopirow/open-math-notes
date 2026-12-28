# R44 · Physical identification, contingent fees and robust play

Two genuine six-credit positions improve by **four native points combined**. The stronger opening in one is a split-position question; the stronger opening in the other asks about contiguous substrings. Do not add an alternative opening or a counterfactual prior to this gain.

| 1507 route, names / mass | Previous physical range | New whole physical range | Installed fresh opening | Exact score with that head fixed |
|---|---:|---:|---|---:|
| /11/11, 134 / 140 | 358–379 | **359–359** | green `3000884`, cut **5** | 359 |
| /11/20, 105 / 114 | 305–329 | **308–311** | red `1345213` | 308 |

The first range closes: **359 is optimal among all legal questions and stops**, not merely best among a candidate list. Only fresh widths 3 and 7 can still attain it; uniqueness is not claimed. The alternative green `8063475` cut 5 scores exactly 307 on /11/20; its earlier cut 6 scored 305. Paid-first scores were already ≤355/304. The 1507-name subtree changes from [5715,1507,0,0] to [5719,1507,0,0] (score, correct, wrong, zero). It wins on every native name in the subtree. The resulting **candidate** global interval is **[15465710,21318993]/10!**; fixed-four stays [1200826,1260467]. **53/54** six-credit M864 positions are closed, counting each only once.

| first fresh width | 134 full gate / survivors / final upper | 105 full gate / survivors / final upper |
|---:|---:|---:|
| 1 | 4 / 0 / 358 | 3 / 0 / 305 |
| 2 | 34 / 2 / 358 | 49 / 12 / 309 |
| 3 | 259 / 52 / 359 | 271 / 125 / 311 |
| 4 | 1485 / 212 / 358 | 1539 / 512 / 311 |
| 7 | 11275 / 3760 / 359 | 40456 / 25879 / 311 |

**Reply-dependent fees are essential even for these new native heads.** Keeping green 3000884 fixed, a rule allowing only fresh second questions (or stopping) scores at most 351, and only paid second questions at most 346; adapting to the reply reaches 359. For red 1345213 the analogous ceilings are 305 and 288 versus 308. These are upper comparisons for those specified heads, not claims that all other optimal openings have the same fee pattern.

The intermediate survivor column follows the named width-seven rank>8 gate; the final column includes all discarded questions via certified lower thresholds. A final upper for a width is not usually its exact optimum.

**An independent question inside these positions:** how reliably can one *single* physical question distinguish a hidden name? On a truly reached 18-name, five-credit reply, we enumerate all **2,005,071** distinct paid partitions. A common-prefix LCS cut profile accounts for all **one billion** width-nine words without literal billion-word replay. This yields a complete one-question feasibility oracle on all 262,144 subsets. A naive heaviest-first decoder is tight at 2/3 of optimum over arbitrary weights in the paid family (3/5 fresh); strict positivity/absence of ties may make this an infimum. A randomized decoder is materially different: against the worst hidden target its exact one-shot correctness at paid probability p is min((3+5p)/12,(9+13p)/34), with explicit finite rational menus and least-favorable distributions.

With several adaptive questions restored, the same cell has native value 44 fresh, 45 paid. Its two-name payoff-threshold frontier has a deterministic 42-point compromise not supported by *any* positive reweighting, plus a 41-point policy guaranteeing 4 on both marked names. A sufficiently large ambiguous prior bonus makes an imperfect hint worthless again. These auxiliary experiments explain the structure; none alters the native score. [Worked example](WORKED-EXAMPLE.md) derives the payoff/probability distinction and the finite value-of-information window.

[Finite proof](PROOF.md) · [offline replay](REPRODUCE.md) · [sources and classical precedents](SOURCES.md) · [review and next move](HANDOFF.md).
