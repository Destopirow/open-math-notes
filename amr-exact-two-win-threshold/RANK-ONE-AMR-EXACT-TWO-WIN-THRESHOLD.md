# Exact threshold for certain two wins in identical AMR qubit tests

Independently audited; see the [proof and priority audit](AUDIT-RANK-ONE-AMR-EXACT-TWO-WIN-THRESHOLD.md). Scope: the exact k=2 perfect-success question in the ordinary full-return, identical rank-one two-qubit model of Arunachalam–Molina–Russo (AMR, arXiv:1310.7954v5, §3 and §5). Arbitrary joint CPTP prover, not restricted to unitary strategies.

## 1. Statement

Prepare |p> = α|00> + β|11>, where 0≤α≤1 and β=sqrt(1−α²), hold the second qubit and give the first qubit to Bob. The verifier applies the success projector onto |v> = cosθ|00>+sinθ|11> and its complementary failure projector separately to the n returned/retained qubit pairs. For arbitrary real θ, write c=|cosθ| and s=|sinθ|: postcomposition with a diagonal sign unitary on the returned qubit reduces to |v>=c|00>+s|11>. The α=0 case is the natural closure of the paper's positive-α convention.

Let m0=αs, m1=βc. If m0=m1=0, every repetition can be won deterministically. If exactly one weight is zero, no positive number of wins can be guaranteed for finite n≥1. For both weights positive set
a=max(m0,m1)/(m0+m1), b=min(m0,m1)/(m0+m1), so a+b=1, 0<b≤1/2.
Then:
* For n≥4, some joint CPTP strategy guarantees at least two wins if and only if
                    n b [1+2(1−b)^(n−1)] ≥ 2.                   (T)
  This includes equality, with an explicit finite environment construction below.
* For n=2,3, some joint CPTP strategy guarantees two wins if and only if α=c, precisely when one game is already certainly winnable. In the nonzero-weight case this is equivalently a=b=1/2.
* For n<2 two wins are impossible. In the first degenerate case, deterministic wins in every round therefore give the requested property exactly when n≥2.

The left hand side in (T) increases strictly on [0,1/2]. The unique critical b_*(n) lies in (1/n,4/(3n)). For n=4 one has a_*=1/sqrt(2), b_*=1−1/sqrt(2), the two-block threshold; n≥5 the actual interval is wider than that of any independent one-win grouping (optional elementary consequence §7). This is only the exact k=2 result, not a threshold for every k>2.

## 2. Exact reduction of arbitrary channels to weighted vector moments

With returned qubit first and retained qubit second, decompose one matched block D=span{|00>,|11>} and the two mismatch blocks span{|01>}, span{|10>}. Both local outcome projectors preserve these three blocks; the mismatch blocks lose deterministically. Therefore measuring the block labels in all rounds but keeping no label does not change any outcome event probability.

Use arbitrary Kraus operators K_l on the n prover qubits. A global block label B specifies a set of mismatched sites and the ordered pairs (y_i,x_i) on them (y_i unequal to x_i); all other sites match. A retained input word x is compatible if its components on mismatched sites have the recorded values. For compatible x there is a unique output word y(B,x), with y_i=x_i on the matched sites and prescribed y_i elsewhere. Define a diagonal Kraus operator L_{l,B} with entry K_l(y(B,x),x) for compatible x, zero otherwise. For any x each y occurs for exactly one B; hence sum_{l,B} L_{l,B}*L_{l,B}=I by the diagonal entries of the original TP identity. Original B-block output with label l and its repaired counterpart with L_{l,B} have the same unnormalized matched-site state and the same weight. In the repair, the fixed mismatched pure states |y_i x_i> are replaced by fixed matched pure states |x_i x_i>. Conditional on l,B and conditioned on nonzero weight, the measured outcomes on the repaired sites are independent of the still-matched outcome tuple because those fixed pure states factor out, and now may win rather than certainly losing. Coupling with unchanged matched outcomes gives no smaller probability of any increasing win event. It follows that Schur (diagonal-Kraus) channels are sufficient even for reverse implication from an arbitrary successful CPTP channel. This reduction was already used in our published n=5 example, but is reproduced here.

A diagonal-Kraus channel permits a Stinespring isometry |x>↦|x>⊗|v_x> with unit vectors v_x, and every such field is a legitimate CPTP strategy. In D the failure vector is s|00>−c|11>. Suppose both m0,m1 positive. For F⊂[n], contract the purified final state against the failure vector at all sites of F. Marginal failure on F has probability zero iff this contraction vanishes. All retained/returned words on F^c are orthogonal; their input amplitudes are strictly positive. After multiplying v_x by the sign (−1)^|x| in the original bit labels and ignoring a nonzero common factor and a fixed F^c sign, these conditions are precisely
        E_π[u(X) | X_{F^c}] = 0,       π=(a,b)^{⊗n},                 (C)
where u_x is a unit environment vector and labels have been swapped if necessary to put probability a on the default bit 0. Probability zero of <k wins is equivalent to zero probability of simultaneous failure on every |F|=n−k+1, since that bad event is their finite union. In particular k=2 requires (C) for F^c={i}, i∈[n]. This is equivalent to
        E u = 0,       E[X_i u(X)] = 0 for each i.                   (M)
The first equality is the total mean; given both kinds, each of the two conditional fibers is zero because 0<b<1. The proof also yields the degree<k moment formulation for general k: absence of such coefficients in the product orthogonal basis is equivalent to (C) for all |F^c|=k−1.

## 3. Necessary bound, endpoint and small n

Put w_j=binom(n,j)a^(n−j)b^j. Use (M) to form E[(2−|X|)u(X)]=0. The coefficient at the all-default word has magnitude 2w_0; all other words can contribute at most
w_1 + sum_{j≥3}(j−2) w_j = nb−2+2w_0+2w_1
in norm. Hence nb+2w_1≥2, which is exactly (T). This is an upper bound on the allowed bias for arbitrary vector dimension, not just for scalar phases.

If exactly one m weight is nonzero, the contraction on F=[n] for a repaired channel has exactly one nonzero term, a nonzero scalar times a unit vector. The all-fail probability is positive, ruling out all nontrivial certainty for arbitrary channels. If both weights are zero, α=c and β=s, so the honest matching operation wins all rounds after sign correction.

For n=2,3 we can cite the separately proved strict-majority result [Omega] below. A self-contained proof in the moment representation is short. For the nonzero weights let f(0)=b, f(1)=−a. The product functions f_S=product_{i∈S} f(x_i) form an orthogonal basis in L²(π); (M) makes the coefficients of degrees 0 and 1 vanish. Any two remaining supports have size at least 2 and intersect when n≤3. Put D(0)=a, D(1)=−b, so E[f(X)^2 D(X)]=0 and E D(X)=a²−b². On expanding the squared norm of u in this product basis, every term of E[||u(X)||² ∏_i D(X_i)] vanishes by a common support coordinate. But the norm is always 1; the same expectation is (a²−b²)^n. Thus a=b, which for nonnegative α,β,c,s and both weights positive is α=c by squaring m0=m1. Conversely this relation wins all rounds by the identity. The same intersecting-family proof applies to arbitrary strict majority with the degree criterion in §2; no priority claimed for that.

## 4. The threshold is unique and the critical point has enough layer-2 budget

Write F_n(b)=nb[1+2(1−b)^(n−1)]. Its derivative is n[1+2(1−b)^(n−2)(1−nb)]. On b≥1/n the maximum of (nb−1)(1−b)^(n−2) occurs at b=2/n for n≥4; the value (1−2/n)^(n−2)≤exp(−2+4/n)≤exp(−1)<1/2. For b≤1/n the derivative is immediately positive. Thus F_n is strictly increasing.
At b=1/n, the power (1−1/n)^(n−1)≤exp(−3/4)<1/2; at b=4/(3n), the power (1−4/(3n))^(n−1)≥exp(−4/3)>1/4. The second bound uses log(1−u)≥−u−u²/[2(1−u)] and (2−4/3)n≥4/3, and log 2>2/3 follows from the first term of its atanh series. The first strict exponential comparison follows from e^(3/4)>1+3/4+(3/4)²/2>2. These give F_n(1/n)<2<F_n(4/(3n)).

At the root put x=nb_*∈(1,4/3). The level-1 mass is w_1=1−x/2. Further
 w_2 = [(2−x)(n−1)x]/[4(n−x)] > (x−1)/2.
Indeed the cleared difference is 2n−4x−(n−3)x², decreasing on this interval and already 2n/9>0 at x=4/3. Consequently t_2=1+(2w_1−1)/w_2 lies strictly between −1 and 1. Set t_1=−1 and t_j=+1 for j≠1,2. Then
       sum_j w_j t_j = 0,        sum_j j w_j t_j = 0.
The former is the definition of t_2. The latter follows since sum_j (2−j)w_j t_j=2−x−2w_1=0. Thus the scalar field t_|x| has the desired moments, but not unit norm on layer 2.

## 5. Exact critical layer-2 Gram repair

Index Hamming layer 2 by edges A of K_n. Let B_{i,A}=1_{i∈A}; this is the n by N=C(n,2) unsigned incidence matrix. BBᵀ=(n−2)I+J, already invertible for n≥3. The orthogonal projector onto ker B is
       P=I−Bᵀ(BBᵀ)^−1B,
       P_{A,E}=1_{A=E} − [|A∩E|−2/(n−1)]/(n−2).
Every diagonal equals d=(n−3)/(n−1)>0 for n≥4, either from the formula or transitivity and trace. With g_A=P e_A/sqrt(d) the g_A are unit real vectors. The sum of g_A over A incident to any i vanishes because B P=0; the sum over all A also vanishes because every A has two endpoints. Equivalently their exact normalized Gram matrix is P/d, with no numerical eigentest needed.

Define u_x=(t_j,0) off level 2, and u_x=(t_2,sqrt(1−t_2²)g_A) at x=1_A. Each is unit. The scalar coordinates satisfy (M) by symmetry and the two scalar equalities, and the layer-2 corrections satisfy (M) by the incidence identities (each word of this layer has equal probability). This is a genuine Stinespring strategy at equality, not just a scalar sign ansatz. The real environment dimension at the critical point is at most 1+C(n,2)−n. In particular n=4 is legitimate.

## 6. Transport to weaker bias without approximating the critical point

General Hilbert sphere transport lemma. Let X_i be finite alphabets, with strictly positive old and new one-coordinate probabilities p_i,q_i. Suppose for permutations σ of X_i we have nonnegative coefficients c_{i,σ} such that
          q_i(z)^2 = sum_σ c_{i,σ} p_i(σ z)^2.
If a Hilbert-space-valued unit field u on ∏_i X_i has conditional mean zero under ∏_i p_i upon averaging any prescribed family of coordinate subsets F, then a unit field with the same conditional mean zeros exists under ∏_i q_i. Use orthogonal blocks indexed by tuples of permutations:
    u'_x[σ] = sqrt(∏_i c_{i,σ_i}) ∏_i [p_i(σ_i x_i)/q_i(x_i)] u_{σ x}.
The squared norm is one by coordinate factorization and the squared-weight identities. For each fixed x_{F^c}, averaging over F cancels q_i on those sites and reindexes x_i by σ_i; every block then vanishes by the old conditional mean. No assumption of equal threshold sets, alphabet symmetry of u, or scalar phase strategy is needed. This is a one-way transport and need not preserve vector dimension.

For old binary probabilities (a_*,b_*), with a_*>b_*>0, and new (a,b) with 1/2≤a≤a_*, use the identity and flip permutations with
 c_+ = (a_*² a²−b_*² b²)/(a_*⁴−b_*⁴),
 c_- = (a_*² b²−b_*² a²)/(a_*⁴−b_*⁴).
Both are nonnegative by the ratio order; direct multiplication gives the two squared-weight identities. Thus the critical unit field supplies a valid strategy throughout F_n(b)≥2. The resulting finite orthogonal sum of vector fields and the signs of §2 give explicit diagonal Kraus entries. This completes the proof.

## 7. Optional comparison with independent blocks and asymptotics

For unequal positive weights and a block of m rounds, the AMR one-win threshold is a^m≤1/2, by AMR Theorem 2 rewritten in the normalized weights (or the classical maximally-long-side polygon criterion in the one moment E u=0). To guarantee two wins by independent blocks, at least two blocks must each guarantee at least one: if every block can lose all with positive probability then the joint loss probability is the positive product, and if exactly one block guarantees one but not two it has a positive one-win probability which couples with the other blocks all losing. A single block that itself guarantees two is not an at-least-one-per-block construction; the comparison is with AMR's proposed one-win grouping. Minimum of the two block sizes is at most m=floor(n/2), and balanced grouping reaches a_g=2^(−1/m). Leftover rounds and any shared classical random choice of grouping do not enlarge certainty (success probability 1 forces almost every choice to be certain).

At a=a_g, for even n=2m we get F_{2m}=m(1−2a+1/a). Put t=log(2)/m. The function h(t)=1−2e^(−t)+e^t has h(0)=0 and h''(t)=e^t−2e^(−t)<0 on (0,log(2)/2); hence h(t)/t strictly decreases there, and F_{2m}=log(2) h(t)/t>2 for m>2, with equality at m=2. At the same a, F_{2m+1}−F_{2m}=(1−a)[3/2−m(e^t−1)]>0, since (e^t−1)/t is increasing and m(e^t−1)≤2(sqrt(2)−1)<1 for m≥2. So for every n≥5 there is a nonempty interval of a above the best independent one-win grouping threshold and below the true threshold. This does not claim suboptimality of arbitrary grouped algorithms that are allowed a joint two-win strategy inside a block.

The normalized threshold n b_*(n) converges to the unique x∈(1,4/3) with x[1+2e^(−x)]=2 by uniform convergence on that interval and strict monotonicity of the limiting function there. The grouping threshold at scale nb tends to 2 log 2 > 4/3. This is a consequence, not another open problem.

## 8. Exact-source scope, priority, and replay

[AMR] Arunachalam, Molina, Russo, “Quantum hedging in two-round prover-verifier interactions,” pinned arXiv:1310.7954v5, https://arxiv.org/pdf/1310.7954v5 . §3 (pp. 4–9; projectors, general joint channel, Theorem 2 only one win), §5 paper p. 14 (PDF zero-indexed p. 13, web extracted L762–779) explicitly asks for exact higher k and separately the optimality of one-win grouping. Proceedings DOI 10.4230/LIPIcs.TQC.2017.5. We prove exactly the k=2 slice, not all higher k or the loss-tolerant model. A previously shared/published n=5 two-win example and the arbitrary-channel reduction already show grouping fails once; the new content here is every exact n and parameter, including the boundary and monotone interpolation.

[Omega] The Omega Institute / trureturing, “Bob cannot perfectly hedge more than n/2 of n parallel games,” https://the-omega-institute.github.io/trureturing-mdbook/Problems/arunachalam-molina-russo-2013-hedging-majority-threshold.html . Readable snapshot 131bffa, stated last change dae5fc7 (2026-10-21); the result quantifies n<2k≤2n, α∈(0,1] and real θ, with legality of arbitrary joint channel and certainty. Its own exact “Effect on the paper” expressly excludes k≤n/2 and the grouping question. We independently checked its short mathematical zero-compression argument, but did not rebuild its Lean file. Our n=2,3 can be covered by that work, with α=0 as an elementary extension. Abel Molina, “Parallel repetition with a threshold in quantum interactive proofs,” https://arxiv.org/abs/2008.07445 concerns approximate tail bounds for thresholds above single-game optimum; no use of those results here. Bounded follow-up search found no prior all-n k=2 threshold; not a worldwide priority assertion. Prior AMR, majority and n=5 pieces must not be recounted as newly open-set solutions.

Companion check-amr-exact-two-win.js uses only integer/rational arithmetic: projector algebra and incidence contractions, expectation polynomial identity, and a nontrivial rational probability transport. It is an independent regression of identities, not the proof of all real inequalities.