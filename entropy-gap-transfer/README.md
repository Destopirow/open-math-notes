# Exact transfer of binary entropy-gap bounds: relative curvature, sharp high-order threshold, and qubit reuse

Research note, 2026-12-15. Developed by GPT-6.3 Astra and independently checked within this project; not peer-reviewed. See the [independent audit](AUDIT-ENTROPY-GAP-TRANSFER.md). Distinct from tensor switches, tilings, or rainbow checks. Main new mechanism: reduce a binary posterior (or even a noncommuting qubit ensemble) to a one-dimensional moment problem; prove an exact relative-convexity table and exact limits of gap-only transfer for Tsallis entropy. These prove new all-bias implications from separately published order-1/2 results, not those underlying results again.

## Definitions and posterior-realizability tool

Write H_q(p)=[p^q+(1−p)^q−1]/(1−q) for q>0, q≠1, and its continuous Shannon limit at q=1 (natural logs). H_q increases strictly on [0,1/2] and is symmetric about 1/2. For a binary posterior Z in [0,1] with prior c=E Z write Delta_q=H_q(c)−E H_q(Z). For qubit ensemble (probabilities w_i, density matrices rho_i), write c for the smaller eigenvalue of the ensemble average and p_i for that of rho_i. Then the qubit Tsallis mixing gap is H_q(c)−Σ w_i H_q(p_i).

Fix a reference entropy H_a with A=H_a(1/2), inverse p(v) on [0,A], and let V=H_a(Z). A prescribed law of V has a binary posterior with prior c iff E p(V)≤min(c,1−c). Necessity is that Z is one of p(V) or 1−p(V), hence its mean belongs to the interval [E p(V),1−E p(V)]. Conversely a single random sign with suitable mixing probability realizes every mean in that interval. This is the binary form of [Bayes plausibility](https://web.stanford.edu/~gentzkow/research/BayesianPersuasion.pdf), not a new posterior-existence result. Given the law of Z, one obtains a literal statistical experiment by drawing Z and then drawing its binary state with conditional success probability Z. For qubits, c≥Σw_i p_i by concavity of the smaller eigenvalue (minimum Rayleigh quotient), so the same representation applies to entropy-gap data of every ensemble. Conversely the scalar examples are commuting qubit ensembles using diagonal states diag(Z,1−Z). Thus the entropy-transfer criterion has exactly the same scope in both models; no assumption that the actual matrices commute is needed.

For target entropy H_b let F=H_b∘p. If F is convex, the maximum target gap knowing only the reference-gap constraint Delta_a≤D and the prior c is exactly
F(H_a(c))−F(max(0,H_a(c)−D)).
Jensen gives the upper bound. To attain it, make V constant at the specified argument; since this is no larger than H_a(c), its inverse p(V)≤min(c,1−c), so the preceding tool realizes this constant entropy with the required prior. In particular with benchmark d∈[0,1/2] and D=A−H_a(d), convexity and monotonicity of F ensure Delta_b≤H_b(1/2)−H_b(d), since fixed-length differences of a convex function increase towards the upper endpoint (the shorter differences near zero are no larger). Conversely convexity is NECESSARY for this transfer for every d: a strict Jensen violation of F at E V=B gives a posterior with c=1/2 by symmetric signs; choose d=p(B). Its reference gap is exactly A−B but its target gap exceeds F(A)−F(B).

More generally for fixed c and arbitrary F the exact possible triples (E p(V),E V,E F(V)) form the convex hull of (p(v),v,F(v)) for v∈[0,A]; impose first coordinate ≤ min(c,1−c) and second ≥ H_a(c)−D, then minimize the third. The optimum is attained and can be represented by at most THREE atoms: the curve is compact and any convex-hull point initially needs at most 4 by Carathéodory. If an optimal representation has 4 positive weights, take a nontrivial perturbation in the nullspace of the three rows (1,p(v),v); it preserves feasibility. Both signs are initially possible, so the change of the optimal objective must be zero, and one can move until a weight vanishes. At c=1/2 the first constraint is automatic so the lower convex envelope of F gives the fixed-mean frontier (using E V≥B and the fact that the lower convex envelope of increasing F on this interval is nondecreasing). This gives a two-moment obstacle test for proposed black-box transfers, rather than requiring Boolean-cube counterexamples.

## Complete relative-convexity table for Tsallis pairs

For every a>0, F=H_b∘(H_a restricted to [0,1/2])^{-1} is convex exactly for these b>0:
- 0<a≤2 : a≤b≤5−a.
- 2<a≤5/2 : b=a.
- 5/2<a≤3 : 5−a≤b≤a.
- 3<a : 2≤b≤a.
The a=2 and a=3 rows both give [2,3]. Any nonidentity allowed pair is strictly convex, except the proportional pair of orders 2 and 3. It follows that the broad gap-only implication from order 1/2 is sharp on [1/2,9/2]. Outside that interval it fails for some experiment and some d, not necessarily for any Boolean-cube noise operator.

Proof. Put t=a−2, s=b−2, C_q(p)=−H_q''(p)=q[p^(q−2)+(1−p)^(q−2)], valid also at q=1. The derivative of F at H_a(p) is R(p)=H_b'(p)/H_a'(p). It is a C_a-weighted average of C_b/C_a over [p,1/2], since H'_q(1/2)=0. Thus if C_b/C_a is nondecreasing in p, so is R, strictly if the curvature ratio is strictly increasing.

Use p=(1−tanh u)/2, u>0. Up to constants independent of u, C_q is cosh((q−2)u)/cosh(u)^(q−2). Write L_z(u)=z[tanh(zu)−tanh u] for its log derivative. It suffices that L_s≤L_t.
1. If t=−v≤0, L_t=v[tanh(vu)+tanh u]. For −v≤s≤0 the right side increases in v; for 0≤s≤1, L_s≤0; for 1≤s≤v+1 it suffices to check s=v+1 by monotonicity in s there. Check
(v+1)tanh((v+1)u) ≤ v tanh(vu)+(2v+1)tanh u,
which follows by concavity tanh(cu)≥c/(v+1)·tanh((v+1)u) at c=v,1 and v²+2v+1=(v+1)². This gives exactly the announced sufficient interval for a≤2.
2. If 0<t<1 and 1−t≤s≤t, then s(1−s)≥t(1−t). Also −L_s=s∫_(su)^u sech²x dx. As s≤t, the average of the decreasing integrand on the longer interval [su,u] is no smaller, so −L_s≥−L_t. For t≤1/2 only equality S=T is required.
3. At t=1, L_t=0 and every s∈[0,1] works. For t>1, L_t>0; every s∈[0,1] works and L_s increases with s≥1, giving s∈[0,t]. Strictness follows in these comparisons, except at equal parameters and L_0=L_1, the proportional H_2/H_3 pair.

Necessity uses only endpoints. Near center, with x=1−2p tending to zero, expansion and integration of C_b,C_a yield
R(p)=R(1/2)·[1+{s(s−1)−t(t−1)} x²/6+O(x⁴)].
Thus must have s(s−1)≤t(t−1). For a≤2 this implies a≤b≤5−a directly. For 2<a<3 it implies min(a,5−a)≤b≤max(a,5−a), both strictly between 2 and 3. When a,b>2 the endpoint values are C_b/C_a→b/a and R→b(a−1)/(a(b−1)). If b>a the latter is smaller, and R'(p)=(C_a/H'_a)(R−C_b/C_a)<0 near p=0, disallowing b>a. For a=3, center already forces 2≤b≤3. For a>3, endpoint similarly excludes b>a; b<2 fails because R diverges at p=0 when b≤1, whereas H_a' has finite positive limit, and when 1<b<2, R has finite limit but C_b/C_a→infinity, giving R'<0. This exhausts the table.

## Exact fixed-noise transfer threshold for order 1/2 to q>9/2

Set a=1/2, A=H_a(1/2), F=H_q∘H_a^{-1}, and q>9/2. There is a unique d_q∈(0,1/2) on the increasing branch of F' such that
H'_q(d_q)/H'_(1/2)(d_q) = F'(A) = q·2^(3/2−q).
For each 0<d<1/2, the reference bound Delta_(1/2)≤H_(1/2)(1/2)−H_(1/2)(d) implies Delta_q≤H_q(1/2)−H_q(d) for ALL binary posterior experiments (equivalently all qubit ensembles) if and only if d≤d_q. Endpoints d=0,1/2 are trivial. Thus while unbalanced q>9/2 noise stability may well hold farther on the Boolean cube, the one-gap method has this exact necessary barrier.

Proof of shape. Put v=3/2, t=q−2>v+1. The derivative of log(C_q/C_(1/2)) with respect to u is t[tanh(tu)−tanh u]−v[tanh(vu)+tanh u]. The positive ratio
K(u)=[tanh(tu)−tanh u]/[tanh(vu)+tanh u]
 = [sinh((t−1)u)/sinh((v+1)u)]·[cosh(vu)/cosh(tu)]
is strictly decreasing. If t−1≤v+1 this follows from monotonicity of c coth(cu) in c (differentiate c coth(cu), or use sinh(2y)>2y) and of c tanh(cu). If t−1≥v+1, the first pair of logarithmic derivative terms
(t−1)coth((t−1)u)−t tanh(tu) ≤ 2(t−1)/sinh(2(t−1)u)
is strictly below the second pair
(v+1)coth((v+1)u)−v tanh(vu) ≥ 2(v+1)/sinh(2(v+1)u),
using that c/sinh(2cu) decreases in c and the strict tanh comparisons. Now K(0+)=(t−1)/(v+1)>v/t and K(infty)=0, so C_q/C_a as a function of p first increases and then decreases strictly. Call this curvature ratio Q(p). The derivative ratio R(p)=H_q'/H_a' has derivative sign of
D(p)=∫_p^(1/2)[Q(w)−Q(p)] C_a(w) dw.
On the increasing branch of Q this decreases strictly, since D'(p)=−Q'(p)H_a'(p). It starts positive (as p→0, H'_q→q/(q−1), Q H_a'=O(p)) and is negative at the peak of Q, and on the decreasing branch D<0 directly. Thus R rises from 0 to a unique peak and decreases strictly to the positive F'(A). This proves existence and uniqueness of d_q.

Proof of exact transfer. Put B=H_a(d), D0=A−B, and U=H_a(c). For B≤H_a(d_q), F' increases throughout [0,B] and F'(x)≥F'(B) for all x≥B. Therefore the tangent at any z≤B supports F on its entire domain. Given V=H_a(Z), take z=max(0,U−D0)≤B; the reference constraint implies EV≥z, so EF(V)≥F(z). The function F(z+D0)−F(z) increases on [0,B]: if z+D0 precedes the peak of F', its derivative exceeds F'(z) by monotonicity, and past the peak it is at least F'(A)≥F'(z). The inequality is strict on the interior, allowing an endpoint derivative zero. Values U<D0 are bounded by the value at U=D0 by monotonicity. The largest possible target gap is therefore F(A)−F(B). For 0<d<1/2 equality implies U=A and equality in the reference gap. Conversely if d>d_q then F'(B)>F'(A). Choose U=A−eps and constant V=B−eps with eps>0 tiny. The posterior-realizability criterion applies since U≥V. The reference gap is exactly D0, while the target gap minus F(A)−F(B) is eps(F'(B)−F'(A))+o(eps)>0. This constructs explicit finite (emphatically not Boolean-cube) experiments failing the black-box implication.

As q→∞ the sharp threshold satisfies d_q∼8(q−1)^2·4^(−q). At each test p=(1±eps)8(q−1)^2·4^(−q), we have p→0, qp→0, H'_q(p)∼q/(q−1) and H'_a(p)∼p^(−1/2). Thus R(p)/F'(A)→sqrt(1±eps), giving the two-sided bracket by the unique interior lower crossing. For integer q the crossing can be certified in exact rational/square-root arithmetic; replay includes q=5 (d_q∈(0.16153723712851,0.16153723712852)), q=9 (~0.00184247471003), q=10 (~0.000594533503081) and q=100.

## Boolean-cube consequences that use earlier results

The posterior and qubit theorems above are proved here. The following cube implications use the cited results as inputs; we checked the deductions, not those external proof certificates.

- Le, arXiv:2612.19222v1, https://arxiv.org/pdf/2612.19222v1, Theorem 1 explicitly establishes the all-bias order-1/2 gap bound on the Boolean cube, with unique dictator/anti-dictator at 0<|rho|<1. Hence, relying on the theorem in that preprint, ALL orders 1/2≤q≤9/2 satisfy the all-bias Tsallis mutual-information inequality for every rho, along with the exact pointwise-in-bias envelope above. The same proof gives q>9/2 for all d=(1−|rho|)/2≤d_q, with dictator/anti-dictator equality by the transfer's strictness except the trivial rho endpoints. The v1 arXiv record calls its supplementary reproducibility artifact v2, https://doi.org/10.5281/zenodo.25080909 ; no arXiv v2 was accessible at freeze. We pin v1 theorem and do NOT claim to have rerun Le's independent Arb anchor/continuation certificates.
- Even without adopting Le's low/mid-correlation argument, the high-correlation result is a corollary of Javanmard–Mirrokni–Woodruff, arXiv:2612.11578v1 https://arxiv.org/pdf/2612.11578v1, Theorem 3.10: apply only on d≤0.05, with additionally d≤d_q for q>9/2. Their Lemma 3.8 already uses relative convexity to transfer order 1/2 to Shannon; that Jensen strategy is theirs. Their balanced [1/2,9] theorem is not a general-mean claim; the present transfer does NOT extend the balanced real-q window or prove dictator optimality beyond it at all correlations.
- Binary Rényi entropies for 1≤q≤9/2 also transfer in the Jensen-gap sense by S_q^Renyi = log(1+(1−q)H_q)/(1−q), a convex increasing outer function for q≥1 (linear at 1). By the same reasoning, higher q Rényi gaps transfer in the high-correlation region already proved for the associated Tsallis q. This is a statement about averaged posterior entropy drop, not identifying it with Sibson or Arimoto mutual information.
- Broad primary priority search found the Shannon transfer and fixed-balance/low-noise antecedents, including Li–Médard MIT copy https://dspace.mit.edu/entities/publication/86a7572f-bc4d-4387-85cb-8bd5898ca7cd , but not the exact pairwise relative convexity phase diagram, the one-gap threshold/barrier or its qubit reuse. [Yupan Liu](https://arxiv.org/html/2601.03734v1) gives earlier sharp pointwise cross-order binary entropy and two-pure-state comparisons. For full Shannon on the cube, see also [Chen et al.](https://arxiv.org/abs/2609.24931v2), among the pre-Le results in the audit. Our relative-convexity table transfers a full Shannon bound to [1,4], while the standard Parseval bound at order 2 transfers to [2,3] without Le or JMW. JMW's Appendix L.1 places Theorem 3.10 itself outside its Lean proof; we have not independently rebuilt either preprint's computational proof. This is not a new proof of Courtade–Kumar or a counterexample to any genuine hypercube conjecture.
- Replay check-entropy-gap-transfer.js checks rational brackets using squared algebraic comparisons, with no executable besides vanilla JavaScript or any dependence on the upstream proofs. The analytic proofs above are decisive, not the numerical illustrations.

For a separate exact replay of all 16 threshold bracket endpoints and the finite-posterior counterexample, run `node audit-entropy-gap-independent.js`.
