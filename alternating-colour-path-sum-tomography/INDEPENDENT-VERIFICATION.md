# Independent internal verification — 2026-12-23

Pass (analytical and finite independent check; not human peer review). On a completed alternating cycle the k possible Hamilton rotations include ℓ consecutive window terms. Difference of successive observed sums gives the contrast at distance ℓ. A kernel therefore identifies slots at distance gcd(k,ℓ). For gcd=1 all coefficients on the cycle are equal, and an actual zero sum forces zero; any admissible window extends to such a cycle.

Necessity: if ℓ is even, balanced start-sign gives zero; if ℓ=g odd divides k and exceeds 1, weight two distinct same-colour names ±1 and sum on positions separated by g in each window. Across the ℓ consecutive starts these stripes partition k positions exactly (m−1 is a multiple of g). Since g odd divides r, only r/g marked slots per class are used in any stripe, so one marked symbol can be placed without the other. For remaining odd ℓ, g odd and ℓ≥3g. m is even. A same-start edit uses at most m/2+1 names in a class; a fresh tail of g needs at most (g+1)/2 of either class. The inequality r=m/2+(ℓ−1)/2≥m/2+1+(g+1)/2 ensures the joint fresh tail. Each actual partial alternating cycle completes: the remaining slots have exactly the unused colour counts. Repeated synchronized shifts remove the one edited name, and each individual colour's injection substitution graph is connected with a spare (use it for swaps). Odd g joins the two phase constants. Thus zero sums force zero. For p phases, the claimed sufficient condition m+g≤k−p leaves one spare per class after a common tail, and gcd(p,ℓ)=1 joins phases; only the stated failure gates, not an iff, are verified.

Independent finite check: directly enumerated alternating permutations with labelled classes, constructed the true 0/1 window incidence matrices, eliminated modulo 1009. Rank over this field is a lower bound on rational rank; explicit kernel constructions certify the failure cases without relying on modular ranks. The following data agree with the criterion for every m and k=2,4,6:

[
  {
    "k": 2,
    "m": 1,
    "cols": 2,
    "rank": 1,
    "inject": false,
    "pred": false
  },
  {
    "k": 2,
    "m": 2,
    "cols": 2,
    "rank": 2,
    "inject": true,
    "pred": true
  },
  {
    "k": 4,
    "m": 1,
    "cols": 4,
    "rank": 1,
    "inject": false,
    "pred": false
  },
  {
    "k": 4,
    "m": 2,
    "cols": 8,
    "rank": 8,
    "inject": true,
    "pred": true
  },
  {
    "k": 4,
    "m": 3,
    "cols": 8,
    "rank": 6,
    "inject": false,
    "pred": false
  },
  {
    "k": 4,
    "m": 4,
    "cols": 8,
    "rank": 8,
    "inject": true,
    "pred": true
  },
  {
    "k": 6,
    "m": 1,
    "cols": 6,
    "rank": 1,
    "inject": false,
    "pred": false
  },
  {
    "k": 6,
    "m": 2,
    "cols": 18,
    "rank": 18,
    "inject": true,
    "pred": true
  },
  {
    "k": 6,
    "m": 3,
    "cols": 36,
    "rank": 35,
    "inject": false,
    "pred": false
  },
  {
    "k": 6,
    "m": 4,
    "cols": 72,
    "rank": 48,
    "inject": false,
    "pred": false
  },
  {
    "k": 6,
    "m": 5,
    "cols": 72,
    "rank": 60,
    "inject": false,
    "pred": false
  },
  {
    "k": 6,
    "m": 6,
    "cols": 72,
    "rank": 72,
    "inject": true,
    "pred": true
  }
]

Prior context: the team's cyclic-path-sum-tomography proof is the related unrestricted case; the alternating-colour constraints are new to this note, not an assertion of literature priority. Classical word incidence and subword-order matrices are broader antecedents, but the contiguous, restricted path setting is the precise scope. Potential transfer to fixed phase schedules, periodic resource routing and colour-constrained tensor observations; exact p>2 threshold and noise optimality remain open. No actual guessing score, individual-probe optimality, or free online access is inferred.
