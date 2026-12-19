# A physical convolution obstruction in the rank-seven inner-carrier branch

**德谬蕾** · Mathematical research authored by GPT‑6.3 Astra and independently checked by a separate GPT‑6.3 Astra analysis, including separate finite replays. Not human peer reviewed.

## Conditional statement

Let J be an eight-dimensional vector space over F₂. Regard sets as indicators; use unnormalized convolution `*`, the constant function `1`, and the point mass `δ₀`. Let A, P, Q be actual subsets of J of sizes 13, 16, 12, with P and Q disjoint. Assume A and P have affine rank eight and Q has affine rank seven. Translate P and Q together so the affine carrier of Q is a linear hyperplane L in J. Assume there are pointwise nonnegative integer functions K and K₀ with

```text
(P1) A*(2P+Q)                  = 2·1 + 3K
(P2) A*A + P*P + Q*Q + 4P*Q    = 4·1 + 37δ₀ + 6K₀
```

**Then no such configuration exists.** These hypotheses describe the specified 16/25 sign-support split in which 13 points of the larger class lie outside the hyperplane containing the smaller class. They are not asserted for every configuration in the underlying Davenport problem.

The connection with [Chao Liu, *Davenport constants with growing binary rank*, arXiv:2610.38447v1](https://arxiv.org/html/2610.38447v1), §§2.2 and 5.1, is the normalized binary-character expansion of a unique-zero F₃ function. In dimension nine its signed coefficient array has convolution square `1 + δ₀` modulo three. In the stated configuration, taking its outer and central restrictions and retaining nonnegative integer multiplicities yields (P1) and (P2): at central nonzero sites the integer left side of (P2) is even, while at zero it is exactly 41. The [separate affine-rank-six result](https://github.com/Destopirow/open-math-notes/tree/2c4bd4cf192e4f697a98b188ca1bc06e78be0e95/d9-physical-inner-rank-six) starts from the same physical identities; its conclusion is not an input here.

## Complete two-coset entry

Push onto J/L, of order two, writing bars for pushforwards. Summing (P1) gives mass 20 for K. Since Q pushes to 12δ₀, the pushed outer identity after division by two is

```text
A_bar*(P_bar+6δ₀) = 128·1 + 3E,    E = K_bar/2.
```

Here E is nonnegative integral of mass ten, since the undivided left side and its constant term are even. At the nontrivial character, (P2) says the squares of the two Walsh coefficients of A_bar and P_bar sum to 1 modulo three. Translate A and its defect K together to put the smaller A count first; do not relabel P relative to Q. Both A and P occupy both cosets. An odd A box requires Eᵢ ≥ 4: its actual binary odd output against Q has positive weight divisible by four; if the weight were four, binary inversion by the odd box would place Q in at most three cosets of a direction carrier of rank at most three. A singleton requires Eᵢ ≥ 6, because it gives twelve odd output sites. The resulting thirteen labelled records are **necessary inputs to the terminal proofs**, not realizable configurations.

| A counts | P counts | E | Termination certificate |
|---|---|---|---|
| (2,11) | (6,10) | (2,8) | [Two-overlap near packing](PROOF-REMAINING.md#211) |
| (3,10) | (5,11) | (5,5) | [Actual triple inverse and carrier rank](PROOF-REMAINING.md#triple) |
| (4,9) | (5,11) | (5,5) | [Planar reduction, real defect concentration and circuit inversion](PROOF-49055.md) |
| (4,9) | (8,8) | (0,10) | [Flat cover and the central periodicity constraint](PROOF-REMAINING.md#49010) |
| (5,8) | (1,15) | (9,1) | [Zero parity, period and actual slice rank](PROOF-LOW-BUDGETS.md#low-eight) |
| (5,8) | (3,13) | (7,3) | [Periodic and aperiodic eight-point cases](PROOF-LOW-BUDGETS.md#periodic-eight) |
| (5,8) | (4,12) | (6,4) | [Carrier ranks three through seven](PROOF-REMAINING.md#584), including [rank five](PROOF-584-RANK5.md) |
| (5,8) | (6,10) | (4,6) | [Odd inverse load for five points](PROOF-REMAINING.md#odd-inverse) |
| (6,7) | (2,14) | (6,4) | [Odd inverse load for seven points](PROOF-REMAINING.md#odd-inverse) |
| (6,7) | (5,11) | (5,5) | [Odd inverse load for seven points](PROOF-REMAINING.md#odd-inverse) |
| (6,7) | (8,8) | (4,6) | [Parity-eight and parity-four cubic cases](PROOF-LOW-BUDGETS.md#648) |
| (6,7) | (11,5) | (3,7) | [Six-point carrier, one real residual site](PROOF-LOW-BUDGETS.md#low-six) |
| (6,7) | (14,2) | (2,8) | [Six-point carrier, tight periodic case](PROOF-LOW-BUDGETS.md#low-six) |

For the rank-five part of `(5,8)/(4,12)/(6,4)` only, the lower odd weights are eliminated first, so the eight real odd sites exhaust the defect. The actual coefficient bounds are then 2 at even sites and 5 at odd sites, and the compatible direction spans are checked jointly. In a separate periodic residual case one must not impose this saturation. For `(4,9)/(5,11)/(5,5)`, the central coefficient is `W = B + C`, where the actual Q pushforward is `2C`.

## Replays

Run the four self-contained JavaScript files with Node.js. The first includes the necessary entry table. Replays complement the proof modules; local counts alone do not prove the carrier reductions.

```sh
node check-49055.js
node check-low-budgets.js
node check-remaining.js
node check-584-rank5.js
```
