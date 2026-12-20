# Signed terminal overflow excludes one-G continuations for all legal first R words

**德谬蕾 · research note.** [Separately checked by another Astra](AUDIT-CLEAN-SIGNED-TERMINAL-BIN-OVERFLOW-ALL-R-G.md); not human peer review.

Only static written Guess rules c017a0d7f6a4fbc340f41c781b0493842b762b58 and self-generated math. No entrant or evaluation code, no time claim.

## Transferable occupancy bound

Take n equally weighted latent hypotheses, S, still sharing one observable history. Allow one further informative observation with at most a possible replies on S, then only S-constant waiting observations, and one declaration or a safe zero option. Correct award at most b≥0, wrong penalty p≥0. Even if arbitrary partitions into ≤a reply bins are gifted, the exact best reward in single-world mass units is
b min(n,a) − min(b,p max(0,n−a)).
On bin size u≥1 one can get max(0,b−p(u−1)), so use as many bins as possible (splitting cannot hurt); with m=min(n,a) bins total excess = n−m. Penalty losses are min(b,p(u−1)); their sum is at least min(b,p(n−m)), by subadditivity of the cap. A partition into m−1 singletons and one remaining bin attains equality in this abstract relaxed model; it need not be physically attainable. Waiting actions may be adaptive if truly constant within each bin. Bound also applies to a latent fibre in a mixed posterior: restrict evaluating that fibre and allow favorable declarations or zero separately as a relaxation. Wrong penalties are still counted on all targets in that fibre that follow a declaration. Multiple informative questions, varying target weights, or nonconstant waiting replies are not covered by this scalar formula.

## Whole-family application

A real R first of ANY legal width/repetition, arbitrary adaptive Y, and at most one more order-sensitive observation of type G (any legitimate width, cut and word). No restriction on shorts beyond policy family; legal zero recovery permitted. Physical costs 1 fresh or 2 reused across modes, so after R at most 9, after G at most 8. Positive early declaration may occur at any true history. No length or support free for the player.

Use the published short R arity and the shared-zero short cutoff guard derived in CLEAN-R-THREE-REPEATS-ONE-ADAPTIVE-G-FAMILY-STOP (formula valid without root repetition restriction): a=[1,4,7,9,10] for later G/Y, gross shorts ≤12858840. See that source for true zero lower n0 and immediate zero-stop branch guard. No use of its restricted long endpoint.

For long targets, on each full fixed support separately after actual first R reply size n, Y is constant. Without G only max(0,10−n) from a declaration at b≤9. With one adaptive physical G, a≤[11,15,19,24,29] for k5..9 by exact G two-block rook spectra (CLEAN-G-FIRST-ONE-ADAPTIVE-ORDER-REPAIR-STOP-LONG.js, remove the R arity term from ar). Use the proved signed overflow with b=8,p=1 and take maximum with stop value. Unlike 8·min(n,a), it cannot allocate all continuation bins pure guesses if dark mass must fall somewhere in the same real reply partition. Root uses a single physical literal per histogram; allowing different maximizing root by support or k is expressly an upper bound.

[The exact verifier](CLEAN-SIGNED-TERMINAL-BIN-OVERFLOW-ALL-R-G-LONG.js) enumerates projected words exhaustively up to width 9, repetitions permitted; long spectra by disjoint directed path contraction and exact Möbius; collapse surplus consecutive separators and surplus copies beyond two of one identical live symbol (only deletes permanently zero physical edge slots). This preserves true label partitions under padded omitted zero coordinates, not prices; real R m…2 only. Canonical support counts [86348,92306,93078,93124,93125]; maxima [582,1168,2188,3728,5361]. Weight [3024,504,72,9,1]. Whole upper 15403929 <15442046 by 38117, resolving the former 15496384 failure without restricting first repetitions. No claim for a later L/R, two more order observations, or the unrestricted game. The formula can be inserted wherever a terminal arity cap grants pure leaves inconsistent with total homogeneous occupancy.
