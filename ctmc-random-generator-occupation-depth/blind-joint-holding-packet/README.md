# A blind common-step ternary inverse on arbitrary phase–holding mixtures

**Demiuleo / 德谬蕾 — 2026-12-25. Independent AI audit passed; see AUDIT.md. Not human peer reviewed.**

We prove a **full joint W1**, finite-gain theorem with completely arbitrary correlations between chart, circle phase and the two holding laws. It is not obtained by applying the scalar primitive/Parseval proof separately at each holding value: the data only control joint transport, so such conditional discrepancies are unavailable. At the accuracy imposed by a true stopped pair, the nonresonant modes cost polynomially little. All potentially much worse modes lie on one rational frequency packet. On that packet a single actual increment works across all harmonics. Smooth cardinal multipliers and a *translation average* control rival motion without summing the first powers of reciprocal gaps. This last step removes a logarithm which would be wrong for strongly Liouville hardware at intermediate budgets.

## Physical statement

There are three named charts with fixed true shifts s_i=a_i α mod one in circle turns, distinct fixed integers a_0=0,a_1,a_2 and irrational α. The free truths are interior to their own nondegenerate compact arcs separated from one another and the fixed anchor. A rival may choose **any** shifts in those bands with s'_0=0; its shifts need not have a common step. One may optionally require the rival to have pairwise irrational differences. Each prior is an arbitrary positive probability law on (t,i,h), t∈R/Z and h=(A₁,A₂) two arbitrary holding laws on fixed finite positive time grids, at least one nontrivial. No known holding catalogue, positive weight floor, conditional density, product structure, or common conditional h distribution is imposed.

At gain b the registered category has probabilities 1/3+cos(2πy)/20, 1/3+sin(2πy)/20 and complement, y=t+b s_i. Independently a path makes geometric N complete turns, Pr(N=j)=2^(−j−1); each turn supplies one draw from each holding law, independent across draws conditional on the shared latent state. A slot records J plus up to H≥1 turns (possibly H=∞, cemetery after absorption); ground is categorical mismatch plus 2^(−j)-discounted turn mismatches. Observe every finite pure cohort size at each integer b=0,…,B with mean slot ground, B≥2 finite. Mixed settings are only two **separately measured** shared pairs (0,1),(0,2) at sum slot ground. Two worlds are compatible when each measured group W1 discrepancy is ≤δ. Latent W1 uses chart mismatch+circle distance+both raw holding W1 distances. These are worst compatible population explanations, not finite-data statistical risk.

Let C(α) be the simple continued-fraction denominators, E_j(x)=inf_{q∈C(α)}(1/q+x q^j), and L_H=max(1/(H+1),1/log(1/δ)) with cap term zero at ∞. At fixed true hardware, over unrestricted joint priors and either finite rival class,
```
        Ω_B,H(δ) ≍ T := max{L_H, E₁(δ), E₂(δ/B²)} .                    (1)
```
This is uniform in finite B, H and sufficiently small δ; constants may depend on slopes, bands and time grids. In particular correlations do not enlarge the worst scalar angular budget penalty beyond the genuine stopped-holding floor. This does not say that a joint angular component on arbitrary fibers satisfies the scalar bound without use of any scale/floor. The underlying quantitative bound (2) below makes that distinction explicit. In the example at the end, E₂(δ/B²) genuinely exceeds the full holding floor on an unbounded sequence of intermediate budgets.

## 1. Physical inputs and statement at a Fourier cutoff

Let T_x translate phase by x at fixed holding tuple; let P average phase over Haar, also at fixed h. Use the dual norm * of tests with bounded sup norm and Lipschitz constant ≤1 on the product of circle and holding simplices, with raw holding W1 (equivalent to coordinate ℓ¹ on these finite grids). Let μ_i,ν_i be the restricted positive phase–holding measures, masses w_i,w'_i, Δ_i=μ_i−ν_i. The physical experiment supplies:

* The observed joint rows S_b=Σ_i T_(b s_i) μ_i − Σ_i T_(b s'_i) ν_i have ||S_b||_*≤Cδ, uniformly for b≤B. Within one arbitrarily large pure group the mean of Z=20(1_{J=1}+i1_{J=2}−(1+i)/3) estimates exp(2πiy). Twice the empirical frequency of first-turn success and each specified holding-time atom estimates the corresponding holding coordinate. Joint BL tests extend to these bounded scores with uniformly bounded mean-slot Lipschitz cost; the conditional law of large numbers recovers the row without observing the latent h directly.
* The two actual bounded pair scores conj(Z_left)Z_right read Σw_i exp(2πib s_i), b=1,2. Separated-band masks on the two true/rival node lists give |w_i−w'_i|+w'_i||s'_i−s_i||≤Cδ. For a free target use (z−1) times the two other free nodes' vanishing factors, times z^(−2) and an affine secant to interpolate 1 or z on the own endpoints. Separation bounds secants even when the own nodes nearly coincide. Use normalization at the anchor. Thus re-registering the rival to the truth at any **bounded** b costs O(bδ), leaving the holding tuple alone.
* Constant modes ||PΔ_i||_*≤C L_H. After re-registering just the two bounded pairs at O(δ), multiply each pair score inside its own group by a degree-j marked holding event on distinct completed turns, j≤H, at cost O(C^j). The resulting Vandermonde on the distinct true nodes separates branch holding moments (the unit-power row is available from pure observations). The fixed-grid polynomial approximation gives O(1/K₀+C₁^(K₀+1)δ), K₀≤H. This is the existing [stopped-record polynomial/holding estimate](https://github.com/Destopirow/open-math-notes/commit/75d066309314944deaac5cd0035e3acda9972634) and [common-step extension](https://github.com/Destopirow/open-math-notes/commit/eae3021deed8d5dc15ed2b107f17f0170dc65d78). There is no multiplication between independent groups.

Write A=max_{i,j}|a_i−a_j| and G_K=min_{1≤n≤AK}||nα||. We prove for every sufficiently large integer K
```
       ||(I−P)Δ_i||_* ≤ C[1/K + δ K⁵ + δ/G_K + δ/(B² G_K²)].          (2)
```
A nonoptimal polynomial K⁵ is deliberate; it is harmless for the joint experiment's actual cutoff. No estimate for missing conditional-on-h data is used.

For clarity, a circle multiplier with finite sequence m(ℓ) is convolution (with either consistent Fourier sign convention) by a scalar trigonometric polynomial. It preserves the joint Lipschitz bound times its L¹ norm because each translate acts isometrically and leaves h fixed. The L¹ cost is ≤(Σ|m(ℓ)|²)^(1/2). We also use a smooth kernel fact: for H∈C_c²(−1,1) with H,H',H'' bounded by D, the coefficients H(ℓ/N) have kernel L¹≤C D, uniformly in N≥1. Twice summing by parts bounds its magnitude by min(CDN,CD/[N||x||²]); integrate. With a fixed smooth cutoff χ supported inside (−1,1), equal to one near zero, one additional difference bounds the kernel by C N(1+N||x||)^(−3), so its mass is one and absolute first circular moment O(1/N). Positivity is not required for this smoothing: the total variation of the input is bounded and we use that first *absolute* moment. In all formulas multipliers at zero may be assigned their smooth continuation when acting on tests of zero mean in x separately at each h.

## 2. Isolate the possibly exceptional packet

At b=0,1,2 first re-register at the truth: the rows Σ T_(b s_i)Δ_i have joint norm O(δ). At frequency k the three true interpolation nodes are exp(2πik a_iα). The ordinary cardinal quadratic has coefficient sum ≤C times the inverse product of the two target chord gaps. Therefore on any set of 0<|k|≤K where all edges have ||k(a_i−a_j)α||≥c/K², the band-smoothed contribution to Δ_i has norm O(δK⁵): for each of the three rows convolve with its smooth cutoff times the corresponding cardinal coefficient on this set, zero elsewhere. Even the crude sum of the absolute values is ≤C K·K⁴. The identity holds as an identity of measures on the holding coordinates at each harmonic. Smoothing cost O(1/K) on bounded variation differences uses only translations in t.

If every ||nα||, 1≤n≤AK, is at least 1/(10A K²), this already handles all nonconstant modes. Otherwise select an n below that threshold, reduce its nearest rational approximation to a/q, gcd(a,q)=1, with q≤AK and |qα−a|≤1/(10A K²). Put
```
       L=lcm_{i<j}|a_i−a_j|,     d₀=gcd(q,L),     q₀=q/d₀,
       ξ=q₀(α−a/q)=(qα−a)/d₀,    g=|ξ|>0.
```
If q₀ does not divide k then q cannot divide (a_i−a_j)k for any edge. At |k|≤K the distance ||k(a_i−a_j)α|| is then ≥1/q−AK|α−a/q|≥c/q≥c/(AK). Thus **all** remaining bad frequencies belong to the single subgroup q₀ Z. Let Q average translations on the uniform q₀-point grid. The non-packet part (I−Q)Δ_i is bounded by O(1/K+δK⁵) via the preceding row-convolution proof, smoothing (I−Q)Δ_i rather than applying a sharp unsmoothed Fourier cutoff. If q₀>K, the packet mean-zero remainder (Q−P)Δ_i itself costs O(1/q₀)≤1/K by spreading each grid point over its Haar cell at fixed h.

When B<4L+4 it is enough to use the bounded re-registration rows directly for all k. Sorted distances of nα, n≤AK, from zero satisfy Σ ||nα||^(−4)≤C G_K^(−4) since the points and zero are G_K-separated. For each edge k(a_i−a_j) use this same sum; inverse squared products of two gaps are bounded by the sum of their inverse fourth powers. The L¹ kernel estimate by L² therefore costs O(G_K^(−2)) for the smoothed band at the three bounded rows. As B is bounded in this case, this gives (2). In what follows q₀≤K and B≥4L+4.

## 3. How the packet treats arbitrary holding fibers

Compress to x=q₀ t mod one, letting μ̃_i,ν̃_i and S̃_b denote pushforwards of the corresponding joint measures. A bounded 1-Lipschitz test f(t,h) of (Q−P)Δ_i corresponds to the following test of the compressed signed difference:
```
       f̄(x,h)= (1/q₀) Σ_{j=0}^{q₀−1} f((x+j)/q₀,h),
       φ(x,h)= f̄(x,h) − ∫ f̄(y,h)dy .
```
It has mean zero separately at each h, sup norm ≤C/q₀, phase Lipschitz constant ≤1/q₀ and holding Lipschitz constant ≤2. Translation convolutions with an L¹ kernel of norm M, composed back with x=q₀t, have joint bounded-Lipschitz norm ≤CM. In particular a compressed row tested this way costs only CδM, **not q₀δM**. Conversely a kernel of norm M tested against a positive prior of mass w costs ≤C w M/q₀ by the sup norm. These two different estimates, on data versus on priors, are essential.

Set N=floor(K/q₀)≥1 and smooth in x by χ(ℓ/N). This costs O(1/(Nq₀))=O(1/K) in φ tests by the absolute-moment kernel. Choose a single positive multiple d of d₀ such that
```
        2d≤B,    d ≍_a min(B,1/(Ng)),    N d g max(1,A) ≤ c₁,
```
where c₁ is a fixed sufficiently small constant. For example take the largest multiple ≤min(B/2,c₁/[N g max(1,A)]). The B assumption and g≤1/(10A K²) make this available for sufficiently large K, since d₀≤L. Use only actual rows 0,d,2d. On the compressed packet q₀ s_i has residual a_i ξ plus the rational a_i a/d₀, killed by d. Write ε_i for a signed representative of q₀(s'_i−s_i) mod one of smallest absolute value. The true and rival nodes at harmonic ℓ for these rows are
```
     z_i(ℓ)=exp(2πiℓ d a_i ξ),      z'_i(ℓ)=exp(2πiℓ d(a_i ξ+ε_i)).
```
Weighted calibration gives w'_i |ε_i|≤C q₀δ. We do not attempt to re-register the data rows at d. For 1≤|ℓ|≤N the true chord gaps are all comparable, up to slope constants, to |ℓ|d g.

If P_g^ℓ is a degree-p (p=1 or 2) true cardinal on distinct selected labels, its coefficients in the power basis are bounded by C/(|ℓ|d g)^p. Taking the polynomial combination of the actual rows at this ℓ costs O(δ/(d g)^p) **across the entire packet**: for each of the ≤3 genuine rows use the convolution kernel with those coefficients times χ(ℓ/N), zero at ℓ=0, and take the L² bound via Σ_{ℓ≠0}|ℓ|^(−2p)<∞. Test the result as above; this is a joint dual norm argument. The total data cost is therefore
```
        O( δ[1/(B²g²)+K²] ),
```
since d≍min(B,1/(Ng)) and d g is small. It remains to justify that the rival/candidate contributions in this combination do not reintroduce an uncontrolled multiplier.

### A. All compressed rival displacements are at most g

Use the degree-2 true cardinal for each target g₀ (we reserve g without a subscript for |ξ|). Each b_i=a_i+ε_i/ξ ranges over a fixed compact interval. With t=2πiℓ d ξ the cardinal evaluated at the rival branch i is
```
       F(t,b_i)= ∏_{j≠g₀} [exp(tb_i)−exp(ta_j)]/[exp(ta_{g₀})−exp(ta_j)].
```
This is analytic at t=0 after cancelling a factor t per numerator and denominator, and uniformly smooth with bounded mixed derivatives on the small imaginary t interval and compact real b range. The denominator after division by t stays separated from zero by the fixed distinct slopes. For y=ℓ/N, t=2πiNdξ y has bounded derivatives in y. Thus χ(y)[F(t,b_i)−F(t,a_i)] and its first two y-derivatives are bounded by C |ε_i|/g. Its convolution kernel has L¹≤C |ε_i|/g by §1. Under the positive rival prior the motion error is at most C w'_i |ε_i|/(q₀g)≤Cδ/g against φ. True cardinal values are exactly the target indicator. Combining rows, motion errors and smoothing proves the packet bound in this case.

### B. Some compressed rival displacement exceeds g

Choose one such label l. Then w_l+w'_l≤C(q₀δ/g+δ). Its own mean-zero packet amplitude costs at most Cδ/g by the φ sup norm, regardless of how h correlates with phase there. For either other target use the **affine** true cardinal on the remaining two labels (target g₀ and the other j). Its values on all three *true* nodes, including discarded l, are uniformly smooth functions of ℓ/N by the same removable-singularity argument. Testing the unwanted true-coordinate term P_g^ℓ(z_l(ℓ))(μ̃_l−ν̃_l) therefore costs O((w_l+w'_l)/q₀)=O(δ/g), after the fixed smooth cutoff.

For the motion of **every** rival, even a second large displacement, the change in the value of this affine cardinal is a phase translation times
```
      [exp(2πiℓ d ε_i)−1]/[exp(2πiℓ d (a_{g₀}−a_j) ξ)−1].
```
On this packet, divide the denominator by 2πiℓ d (a_{g₀}−a_j)ξ: its reciprocal is uniformly smooth in ℓ/N. For the numerator use exactly
```
      exp(2πiℓ d ε_i)−1 = 2πiℓ d ε_i ∫₀¹ exp(2πiℓ d z ε_i) dz .
```
The integral is the multiplier of an average of actual circle translations, a convolution measure of variation at most one, however long the signed displacement d ε_i is. After cancellation of ℓ and the fixed smooth cutoff, the kernel norm is ≤C |ε_i|/g. Hence the sum of all motion errors is O(δ/g), not O((δ/g)log N). A global quadratic difference bound on a far translated rival would not justify this argument; the genuinely light branch allows a degree decrease. If l is the target, the already-given trivial mass bound is used, so all three components are covered.

These Fourier row identities are scalar in the phase coordinate and identities of measures (or tests) in the holding coordinate: no Fourier norm of conditional h slices was taken or summed. The compressed data and motion estimates, plus the non-packet part, give (2) because g=||qα||/d₀≥G_K/L. In particular this packet argument does not rely on an unmeasured shared high-gain pair.

## 4. Optimization, holding lower, and a nontrivial finite-budget regime

Recall the denominator comparison for j=1,2:
```
     sup_n min(1/n, x/||nα||^j) ≍ E_j(x).
```
Indeed for n<q with q a convergent one has ||nα||≥1/(2q), and for n≥q use 1/n≤1/q. Conversely take adjacent q≤x^(−1/(j+1))<Q: the supremum tested at q is ≥min(1/q,xQ^j), and testing q,Q gives E_j at most twice this. In applying (2) choose K=floor(c/T), where c is sufficiently small. Bounded K or T bounded away from zero is handled by the finite latent diameter. All n≤AK then have 1/n larger than a fixed large multiple of T, forcing δ/G_K and δ/(B²G_K²) to be O(T) by the two envelopes. Since T≥1/log(1/δ), K≤C log(1/δ); δK⁵≪T for small δ. Combining (2), ||PΔ_i||_*≤C L_H and bounded chart slices of latent Lipschitz tests proves the full upper (1).

For the matching three lower mechanisms we invoke earlier *physical* witnesses with their scopes:
* On a common fixed h, the [blind ternary finite-budget theorem](https://github.com/Destopirow/open-math-notes/commit/819c074a5850288ff27f853ebd9d6e8d5343571c) gives both E₂(δ/B²) (same hardware, degree-two Taylor-cancelling positive chart harmonics, all gains ≤B) and E₁(δ) (migration to a nearby rationally registered matching frequency across worlds with small mass-weighted bounded-pair displacement). For the IRR competitor restriction, leave slack and perturb the free rival within its arcs off rational-difference hyperplanes, costing O(B times perturbation) at finite B without changing priors.
* The [stopped holding swaps](https://github.com/Destopirow/open-math-notes/commit/75d066309314944deaac5cd0035e3acda9972634) at unchanged hardware use independent Haar phase, two chart labels and opposite Bernoulli mixing measures with matched low moments at two distinct holding-time atoms. Pure laws agree regardless of gain. Each pair records at most 2H draws in the chosen coordinate and the uncapped combined two-path turn tail decays geometrically with a linear prefactor, giving the cap and logarithmic obstructions separately. This yields L_H. There are no assumptions of observed chart or holding labels in this lower.
* If it is desired that hard examples themselves have non-product phase–holding laws, mix both worlds with the same fixed positive fraction of an anchor background in which two phases carry different holding tuples. This is genuinely shared latent mixing; each single-group law is linear in its prior. The common addition cancels in every data difference and latent difference, scaling both W1 distances by the same factor, without changing shift constraints. One may choose phase atoms absent from the original Haar-based witnesses. Thus permitting arbitrary dependence is not only a formal marginalization statement.

For a concrete scale interpretation choose a fixed irrational with consecutive denominators q,Q on infinitely many steps such that log Q≥q³, e.g. recursively choose huge next partial quotients. Take H=∞, δ=Q^(−3/2), B of order Q^(1/4) q. Then q≤δ^(−1/2)<Q and q≤(B²/δ)^(1/3)<Q for large steps. The same adjacent-denominator estimates give E₁(δ)≍Q^(−1/2), E₂(δ/B²)≍1/q², and L_H≤C/q³. Consequently the **full arbitrary-joint** error is Θ(1/q²) at this growing intermediate budget; at fixed B≥2 and the same noise it is Θ(1/q). In contrast finite-type steps normally have their polynomial angular errors swallowed by the stopped floor. There are also steps on which the putative logarithm itself would change the answer: on the same q,Q take δ=1/(q² Q), B=ceil(sqrt Q), H=∞. Now E₁ and E₂ are both comparable to 1/q² by the same brackets, and L_H is smaller. Yet for K a fixed small multiple of q², every k=ℓq≤K has ||kα||≍ℓ/Q, so summing δ/||kα|| in absolute value over this packet alone gives order (log q)/q². The coherent translation bound treats that entire packet at the correct order 1/q². This comparison rules out the naive summation as a matching proof, not a separate lower bound with a logarithm.

## Provenance and limitations

The prior [known-shift joint finite-budget theorem](https://github.com/Destopirow/open-math-notes/commit/eae3021deed8d5dc15ed2b107f17f0170dc65d78) did not allow blind rivals; the [blind three-node scalar theorem](https://github.com/Destopirow/open-math-notes/commit/819c074a5850288ff27f853ebd9d6e8d5343571c) used a scalar periodic primitive only at fixed h. Classical ingredients here are Fourier convolution, finite differences of smooth cutoffs, continued fractions and Lagrange interpolation. The new transfer is the single exceptional subgroup at the stopped resolution, the dual scale (data versus positive-prior mass) after q₀-fold phase compression, and the coherent affine translation-average bound on an entire heavy packet when a light label is discarded. No assumption about the dimension of the holding fiber enters that angular step; fixed positive time grids are required for the actual row and holding-mode reductions. No claim on noncommensurate arbitrary triples with correlated holdings, blind four-chart joint generality, unregistered gains, unknown time supports or finite-sample recovery.

Run `node check-joint-packet.cjs` for exact finite rational packet and compression identities, simultaneous-mode translation-average tests, joint-fiber row checks and intermediate-budget arithmetic. Author fixtures are not an independent audit.
