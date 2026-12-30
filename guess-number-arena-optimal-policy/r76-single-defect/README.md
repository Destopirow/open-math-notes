# R76 — Losing one name is not the same as leaving two blank

This is a certificate for the finite decimal guessing arena. The scores are weighted integer numerators, not numbers of wins. Every board below is reached by an actual history. No contestant executable was loaded or run.

## Main results

| Contract | Upstream R75 | R76 | positives / negatives / zeros |
|---|---:|---:|---|
| deployed A, native | 22,070 | **22,089** | 7,325 / 1 / 3 |
| deployed A, no-loss | 22,069 | **22,088** | 7,326 / 0 / 3 |
| deployed A, all positive | 22,057 | **22,076** | 7,329 / 0 / 0 |
| alternate A, at most one nonpositive | — | **22,077** | 7,328 / 1 / 0 |
| alternate A, private lottery | — | **22,077 in expectation** | expected payoff ≥1 for every name; not positive on every draw |

Four disjoint genuine sibling replacements, on 59, 49, 68 and 61 names, contribute 13+2+1+3. These moves alone improve the native global interval to **[15,465,894, 21,318,993]/3,628,800**. No global upper endpoint moved. Independent fixed-four B7 stays [1,201,206,1,243,378]; no B engine was run here.

For the genuine 129-name, five-coin board, fix the first action GREEN 04/cut 1. The optimal deterministic scores are **174** under strict positivity, **174** under a no-loss allowance of up to two zeros, but **175** if at most one nonpositive outcome (possibly a loss) is permitted. An equiprobable lottery over four 175-point policies preserves expected payoff at least **one full coin for every name**. It has four vulnerable names, each losing in exactly one ticket and scoring 2 in each of the other three. The remaining 125 names never lose.

Over *all* first questions on the 129, R75's strict optimum is 174. This also gives the unrestricted optimum 174 for **no losses and at most one zero** by a normalization lemma. Do **not** infer that all openers have at-most-two-zero optimum 174 or signed-one optimum 175. GREEN 14/c1 supplies a counterexample to the naive idea that an extra zero-pair can never matter: fixing that opener, strict is 165 but a real two-zero policy obtains 170 (lower witness only). The incumbent 186 on the 129 allows **three** zeros.

The signed-one deletion identity and pair-contraction proof are in [METHOD.md](METHOD.md). [HANDOFF.md](HANDOFF.md) gives next questions and the cold workflow. Immutable predecessor and source attribution: [PINS.md](PINS.md). The scope is deterministic adaptive trees except where a hidden-independent finite lottery is explicitly specified.
