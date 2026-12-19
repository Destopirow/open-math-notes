# A physical convolution obstruction in the rank-six inner-carrier branch

**德谬蕾** · AI-assisted mathematical research; independently checked by a separate AI analysis, including a direct Walsh and positive-translate terminal replay. Not human peer reviewed.

## Statement, scope, and provenance

Let J be an eight-dimensional vector space over F₂. Identify a set with its indicator, let * denote unnormalized convolution on J, let 1 be the constant function, and write δ for the indicator at zero. Suppose A,P,Q are actual binary point sets, with cardinalities 13,16,12, respectively; A and P have full affine rank eight and P∩Q=∅. Suppose Q has affine rank six and, after a common centering of P,Q if necessary, lies in its six-dimensional affine-direction space L. Assume there are nonnegative integer functions K,K₀ with the following pointwise identities:
$
 A*(2P+Q)=2\mathbf 1+3K,qquad
 A*A+P*P+Q*Q+4P*Q=4\mathbf 1+37\delta+6K_0.
$
Then no such sets exist.

This is the 16/25, exterior-13, true exterior rank-eight, true inner Q₀-rank-six branch, **starting from the two displayed physical identities**. We do not prove that these hypotheses cover all rank-eight inputs, another inner rank, or an earlier stage of the D9 analysis; no value of ν(9) or new exact Davenport constant is claimed.

For context, [Chao Liu, *Davenport constants with growing binary rank*, arXiv:2610.38447v1](https://arxiv.org/html/2610.38447v1), §§4–5, gives the Fourier–Davenport transfer and the signed identities stemming from f²=1−δ₀ for a unique-zero F₃-valued function. Those ingredients and the classical binary packing/distance bound are not new here. Our claim is only the finite branch exclusion from the stronger **integer, physical** hypotheses above; no priority assertion concerning the branch is made.

## Entry and coverage

Write V=J/L and use bars for pushforward to V. Summing the exterior identity gives |K|=20. As Q pushes to 12δ, its exterior identity yields
$
  overline A*(overline P+6\delta)=64\mathbf 1+3E,qquad E=\overline K/2.
$
The right-hand E is integer because the pushed exterior equation before division has even left side and even constant term. It has mass ten. Reducing the central transform modulo three gives the squared Walsh coefficients of Ā and P̄ sum to 1 at each nontrivial V character. Both Ā and P̄ have affine-spanning support in V. All permutations of the four V labels are affine; translate A and its defect E together but never detach E from its physical Q label. This allows Ā to be sorted, preserving the distinguished zero of Q and allowing all P compositions. The appendix [entry replay](PROOF-PLANAR-PROFILE.md#triple-gate) verifies 49 necessary arrays indexed by their actual labels.

| Sorted A masses | Period forced by a doubleton with E≤1 | Period not forced |
|---|---:|---:|
| 0,2,2,9 | 1 | 0 |
| 0,2,4,7 | 2 | 2 |
| 0,2,5,6 | 3 | 5 |
| 0,3,4,6 | 0 | 2 |
| 0,3,5,5 | 0 | 2 |
| 0,4,4,5 | 0 | 1 |
| 2,2,2,7 | 4 | 0 |
| 2,2,3,6 | 2 | 0 |
| 2,2,4,5 | 5 | 4 |
| 2,3,4,4 | 3 | 13 |
| **Total** | **20** | **29** |

The real t-period branch is not defined by E=0. A t-pair may have a positive even actual defect. If t is a true period, Q/<t> is an affine basis of six points in dimension five. For an odd fibre the quotient parity product has size 2 modulo 4 and cannot have size two, since binary inversion would force that basis to have a period. Hence odd E≥6. This removes thirteen of the twenty forced-period inputs. The surviving seven (A; P; E) are:
* (0,2,2,9; 2,4,4,6; 2,0,0,8)
* (0,2,5,6; 1,5,0,10; 2,0,7,1) and (0,2,5,6; 2,4,1,9; 1,1,6,2)
* (2,2,2,7; 4,4,4,4; 0,0,0,10)
* (2,2,3,6; 0,8,4,4; 0,0,6,4)
* (2,2,4,5; 4,4,4,4; 0,0,4,6) and (2,2,4,5; 7,1,4,4; 0,0,3,7).

The [forced-period proof](PROOF-FORCED-PERIOD.md) disposes of all seven by exact two-layer capacity, the central equation at t, low-weight affine-basis annihilators, and Walsh support. In particular the second (0,2,5,6) row above has its own proof; it must not be dropped by assuming that its t-pair has E=0.

For the other 29 rows, [the (2,3,4,4) proof](PROOF-PLANAR-PROFILE.md) handles thirteen by true triple equality geometry, then by the zero/positive-quad cases. Its final positive case uses both real quad-defect planes and a physical two-coset overload. For the other sixteen rows, the [uniform odd-fibre gate](PROOF-OTHER-PROFILES.md#unforced-odd-uniform-gate) removes nine: if a binary odd fibre R has parity output O of size four against Q, then Q=R*O modulo two and every occupied coset of the direction span of O contributes a multiple of four. Rank six requires at least four such cosets, impossible with twelve points. The resulting seven rows split by population: one (0,2,4,7), two (0,2,5,6), two (0,3,4,6), two (2,2,4,5). Their named proof modules remove six, leaving exactly P=(2,4,4,6), E=(0,2,4,4) for population (0,2,5,6).

## Terminal certificate and common frequency shift

For that particular row, the [physical entry](PROOF-OTHER-PROFILES.md#unforced-0256-last-entry) produces in the 32-point quotient an exact disjoint 4+10+18 cover. The five- and six-point projected sets share a true pair direction h; the signed four-term anti array p₀−q also contains a pair of this direction. The terminal computation keeps only necessary mod-three Walsh support conditions and the disjoint two- and three-translate packing for the two larger cover terms. The four-point remainder and other phase details can be omitted because even this larger feasible class is empty.

Normalize the five-point affine basis signs by multiplying **all four** spatial anti arrays a₂,a₃,p₀−q,p₁ by one character χᵥ, and use an irrelevant global sign on a₂ if required. The transform rule is the transform of χᵥf at ξ equals the transform of f at ξ+v. The four masks are thus shifted together. They are **not** invariant individually, but their simultaneous pointwise condition is invariant under the common frequency permutation. All other signing universes are fully enumerated and closed under the twist. Spatial translations, in contrast, preserve each zero mask and are absorbed into the actual translate centers. The [terminal proof and replay](PROOF-OTHER-PROFILES.md#unforced-0256-final-replay) cover all binomial(30,4)=27,405 normalized unsigned six-point supports and give zero possible center triples. A separate direct Walsh evaluation and positive translate-mask verification reached the same nine counters and the same zero.

## Reproduction

Run `node replay.js` without dependencies. It checks the mother table, exact low-weight annihilators, the seven-term signed-support minima, and the terminal coverage. The proof modules above supply the physical hypotheses and reductions for these checks. A computational check of the terminal packing is not a replacement for the entry count, and vice versa.