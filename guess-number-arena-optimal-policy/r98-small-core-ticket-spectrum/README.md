# R98 — A small-core spectrum for finite minimax guessing libraries

This study concerns the R96/97 finite 375-name guessing game. A ticket is a complete physical decision tree; the cap bounds the **whole-ticket weighted diagnostic cost**, not a trajectory reward or a mean across randomized tickets. At the start a ticket is drawn from a fixed lottery. The fairness floor is the minimum of the resulting win probabilities over all 375 names. No claim about the unrelated desktop game, native signed reward, fixed-four, caps above 620, or unconditioned mean cost is made.

| Per-ticket cap | At most 12 tickets | At most 13 | At most 14 | Unrestricted physical optimum |
|---|---:|---:|---:|---:|
|611–614|**26/29 exact**|**44/49 exact**|≤80/89; 14-ticket attainment open|80/89|
|615–616|**9/10 exact**|**9/10 exact**|**9/10 exact**|255/283|
|617–618|**9/10 exact**|**9/10 exact**|**9/10 exact**|82/91|
|619–620|**9/10 exact**|≤28/31|≤28/31|75/83|

At 611–614, minimum support is **12** on (17/19,26/29] and **13** on (26/29,44/49]. At either right endpoint the weights of any lottery under the matching support limit are unique up to permutation: (3×8,2,1,1,1)/29 and (5×8,3,2,2,1,1)/49. Thus each gives the exact Shannon entropy within that limit; this is **not** an unconstrained entropy optimum. A hypothetical 14-ticket attainment of 80/89 needs (9×8,5,4,3,2,2,1)/89. At the other three unrestricted optima at least 15 tickets are necessary.

Two new literal banks supply the positive 12- and 13-ticket claims; 19 named policy roots, 547 DAG nodes, and 7,125 full per-name trajectories are checked in each of two different ways. All 330 names outside the hard set win. A theorem classifying the *abstract* possible vertex packing totals gives the global competing-library upper bounds; no menu exhaustion is used as an upper. A second structure theorem decomposes the entire falling high/low Pareto face into an equal-weight-pair component and a perfect-high component **at the minimum of support or entropy**. See METHOD.md for hypotheses, the general decomposition with arbitrary weights, both proofs and remaining unknowns.

Start with REPRODUCE.md. AI-assisted and independently AI-audited, not human peer-reviewed; no priority claim.
