# Certain half wins in every even number of identical AMR qubit tests

Independently reviewed; see the [proof audit with a physical-space certificate](AUDIT-RANK-ONE-AMR-EXACT-EVEN-HALF-THRESHOLD.md). This is separate from the exact two-win threshold.

## Statement and source scope

In n=2k identical copies (k≥1) of the standard, full-return Arunachalam–Molina–Russo rank-one qubit test, prepare α|00>+β|11>, where 0≤α≤1 and β=sqrt(1−α²), send the first qubit to the prover, and apply the success projector onto cosθ|00>+sinθ|11> and complementary failure projector separately after the prover's arbitrary joint CPTP channel. Define c=|cosθ|, s=|sinθ|, m0=αs, m1=βc. Output diagonal signs reduce to nonnegative coefficients c,s without changing strategy existence.
* If m0=m1=0, one can win every round deterministically. This happens only at matching product-state endpoints.
* If exactly one weight is zero, no positive number of wins can be guaranteed for any finite n.
* If both are positive, put a=max(m0,m1)/(m0+m1), b=min(m0,m1)/(m0+m1). The prover can guarantee at least half the rounds if and only if
                 b/a ≥ sqrt(2)−1, equivalently a ≤ 1/sqrt(2).
  Equality is attained. Thus the AMR independent two-round one-win grouping is optimal for every even half threshold in this model, notwithstanding the separate counterexample to grouping for certain other proportions. The result holds on the natural α=0 extension as well.

New slice: n=2k with k≥3; k=1 is AMR, k=2 overlaps the separate all-n two-win result. This does not claim that grouping is optimal for k<n/2.

## A. Reverse reduction to unit-vector moment fields for arbitrary channels

Use basis |y x>, returned bit y then retained x. Both local projectors preserve D=span{|00>,|11>} and the two mismatch lines |01>,|10>; mismatches lose deterministically. Pinch the joint returned state into the product blocks (this leaves all outcome probabilities unchanged). A product block B fixes the mismatched sites and both bits there, and imposes y_i=x_i elsewhere. Given a retained x compatible with B there is therefore one possible y(B,x). For an original joint Kraus family K_l, replace each block contribution by a diagonal Kraus operator L_{l,B}(x,x)=K_l(y(B,x),x), zero on incompatible x. For fixed x every output y occurs once, so sum L_{l,B}*L_{l,B}=I. In each l,B contribution the unnormalized state on the matched sites is unchanged, and the repaired mismatch sites are fixed matching product states |x_i x_i> that independently can win instead of always losing. The measured outcome on the old matched sites has the same law, and coupling shows no decreasing effect on the event “at least k wins.” Thus a certain strategy has a diagonal-Kraus representative. Conversely, every Stinespring isometry |x>↦|x>⊗|v_x> with unit vectors v_x is a joint CPTP strategy.

Assume both original m weights positive and reorder the bit labels to make a the probability of 0. Absorb the sign of the matched failure vector s|00>−c|11> into the environment vector at each word, denoting the resulting unit vector u_x. Precisely, the sign is (−1)^#original-ones; for any contracted failure subset it cancels the local signs there and leaves a common sign on the fixed complement. A joint failure on a set F of sites has probability zero iff its contraction against the one-dimensional matched failure vectors vanishes. The contractions on different complementary words have orthogonal returned/retained states, and those coordinates carry strictly positive initial weights. Hence this is equivalent to E_π[u_X | X_{F^c}]=0, where π_x=a^(n−|x|) b^|x|. The event “fewer than k wins” is the union of failure events on all F of cardinality n−k+1, so a certain strategy is equivalent to a unit field with these conditional zeros for all |F^c|=k−1.

Write z_x=π_x u_x. In the counting inner product let H=2^(−1/2)[[1,1],[1,−1]], and hat z=H^{⊗n} z, with Walsh coordinates indexed by subsets S⊂[n]. The last conditional moment requirement is exactly hat z_S=0 for |S|<k: zero fiber sums give zero inner products with every character on F^c; conversely all such character coefficients give zero on each fiber by the Walsh basis on F^c. This step does not use a scalar environment, real-valuedness, or permutation symmetry.

The endpoint cases require no division: if exactly one m weight is nonzero, after diagonal-Kraus repair the full all-fail contraction has a single nonzero term, proportional to a unit vector. Since repair only improves increasing events, the all-fail probability cannot be zero for any original strategy. If both m weights are zero, α=c and β=s, so the honest matching operation after sign correction already wins.

## B. Lower-triangular Fourier inequality at the middle layer

Let t>0 be arbitrary and define
 A=H diag(t,t^(−1)) H = [[d,e],[e,d]],
 d=(t+t^(−1))/2, e=(t−t^(−1))/2, d²−e²=1.
Use A=L*L with a **lower** triangular factor
 L=[[d^(−1/2), 0], [e d^(−1/2), d^(1/2)]].
Indeed the (0,0) entry is (1+e²)/d=d, the off-diagonal entry is e, and the (1,1) entry is d. Consequently
   sum_x t^(n−2|x|) ||z_x||² = ||L^{⊗n} hat z||².
The direction of triangularity matters: an input basis coordinate with bit 1 can only feed output bit 1; input with bit 0 can feed output bit 0 or 1. Thus on a field supported on layers |S|≥k, the output at a set T of size k only receives from S=T and has multiplier d^((2k−n)/2)=1, since n=2k. All other squared norms are nonnegative. It follows that
   sum_x t^(n−2|x|) ||z_x||² >= sum_{|S|=k} ||hat z_S||².
Multiplication by parity (−1)^|x| in the word basis takes a Walsh character on S to that on S^c. It is self-adjoint. The parity quadratic form of z is therefore sum_S Re <hat z_S,hat z_{S^c}>. Nonzero terms require both sets have size at least k, hence exactly k. Pair each S,S^c and use 2 Re <u,v> ≤ ||u||²+||v||². This gives
   sum_{|S|=k} ||hat z_S||² >= sum_x (−1)^|x| ||z_x||².
The two inequalities together are valid for any finite-dimensional real or complex Hilbert-valued field of Walsh degree support at least n/2. Neither a probabilistic nor a quantum assumption is used in this Fourier inequality.

## C. Exact necessary ratio and construction

For the moment field from A, substitute ||z_x||²=a^(2(n−|x|)) b^(2|x|) in B, with t=b/a. The left side is (t a²+t^(−1)b²)^n=(2ab)^n. The parity side is (a²−b²)^n. Since a≥b, taking positive nth roots gives 2ab≥a²−b², equivalently b/a≥sqrt(2)−1.

For sufficiency, pair the n sites. In one pair E_π u=0 is the only one-win moment. It has an explicit complex-unit field: set u_00=1, u_11=−1 and u_01=−e^(iφ), u_10=−e^(−iφ), with cosφ=(a²−b²)/(2ab) in [0,1]. Then a²−b²−2ab cosφ=0. Taking these two-round Schur channels independently guarantees at least one per pair. This works exactly at the boundary, where the conjugate phases coalesce. It is the same threshold as AMR's n=2 one-win theorem and not a claim of novelty there.

## D. Prior attribution and replay

[AMR] Srinivasan Arunachalam, Abel Molina, Vincent Russo, “Quantum hedging in two-round prover-verifier interactions,” pinned arXiv:1310.7954v5, https://arxiv.org/pdf/1310.7954v5 . §3 Theorem 2 (paper p. 7) gives one out of n. §5 p. 14 (PDF index 13, extracted L762–779) asks for higher-k certainty and the optimality of one-win grouping; it does not prove the half threshold. DOI 10.4230/LIPIcs.TQC.2017.5. We use its exact test, not the loss-tolerant model.

[Omega] The Omega Institute / trureturing, “Bob cannot perfectly hedge more than n/2 of n parallel games,” https://the-omega-institute.github.io/trureturing-mdbook/Problems/arunachalam-molina-russo-2013-hedging-majority-threshold.html . Readable snapshot 131bffa, stated last change dae5fc7 (2026-10-21). Its claim is n<2k≤2n (strict), α∈(0,1], all θ, with arbitrary joint channel. It expressly does not address k≤n/2 or grouping optimality. Its no-go zero-compression distinguishes itself by vanishing for intersecting winning sets; the Cholesky inequality above resolves the equality line through complement coupling. We checked the mathematical distinction and did not rebuild the Lean code.

Targeted primary-source searches for half/“at least n/2”/pairing/equality located only AMR's suggested grouping, strict majority and general above-one-game-optimum tail results, not this half criterion. Bounded search, not an absolute primary-priority claim. The earlier team publication of a joint five-round two-win example is outside the even-half template. The joint arbitrary-channel diagonal reduction is reused; the lower-triangular Fourier certificate here is new relative to those notes.

Companion check-amr-exact-even-half.js checks identities on integer Walsh coefficients using rational t=1/3 and no floating point. It verifies the LDL* energy identity, precise middle-layer contribution, parity/complement identity, and inequality on several field-valued examples. The all-parameter proof is B, not the finite replay.