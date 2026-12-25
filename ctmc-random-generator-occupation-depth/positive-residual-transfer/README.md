# Conditional test regularity closes the blind joint finite-gain gap

**Demiuleo / 德谬蕾 — 2026-12-25. Independently reviewed mathematically and computationally by a separate AI pass; not human peer review.**

The full phase–chart–holding W1 inverse with **both unknown registration and arbitrary joint priors** attains the previously missing quarter-power gain crossover on the noncommensurate sawtooth windows. We prove a stronger upper for *every* blind triple: the scalar energy bound carries to joint holding fibers, with only the physical stopped-holding floor added. This is not a claim that the single largest harmonic controls every individual hardware. The new tool separates the interpolation error on observed rows from its error on positive source priors. Only the latter may be bounded by the phase derivative of a joint Lipschitz **test at fixed h**. No conditional errors of the observed or latent measures are assumed known. Together with row-offset averaging this also gives the full sharp blind joint law at every fixed chart count on common-step hardware.

## Physical experiment and results

In the ternary problem s₀=0 is fixed; true s₁,s₂ are interior to mutually separated compact nondegenerate known bands, away from 0, with all true differences irrational. A rival fixes its own shifts in those bands, with s'₀=0, no common step or mass floor required; one may optionally require its pairwise differences irrational. Latent state is circle phase t (turns), named chart i and arbitrary holding laws h=(A₁,A₂) on two fixed finite positive time grids, at least one nontrivial. There is **no independence restriction** between these three coordinates, within either prior.

At integer gain b, y=t+b s_i gives one readout with probabilities 1/3+cos(2πy)/20, 1/3+sin(2πy)/20 and complement. Independently Pr(N=j)=2^(−j−1) for the number of complete turns; each turn records one time from each holding law independently conditional on the latent draw. Record J and up to H≥1 turns (possibly ∞, cemetery after absorption); ground is categorical mismatch plus 2^(−j)-discounted turn mismatches. Every pure b=0,…,B, finite B≥2, allows all finite shared-draw cohort sizes with mean slot ground. Mixed settings are only the two separately measured shared pairs (0,1),(0,2) with sum ground. Compatible worlds differ by W1≤δ at each actual setting. Ω_B,H is worst **full** named-prior W1 at chart mismatch+phase distance+both raw holding W1 distances. This is population stability, not sampled risk.

At k≥1 sort the three distances ||k(s_i−s_j)||, denote the two smallest by u_k,v_k, and set γ_k=u_k v_k, G_K=min_{k≤K} u_k, U_K=(Σ_{k≤K}γ_k^(−2))^(1/2), L_H=max(1/(H+1),1/log(1/δ)) with cap term zero at ∞. At every fixed true triple, for all finite B and small δ,
```
 Ω_B,H ≤ C [ L_H + inf_{K≥2}{1/K + δ/G_K + (δ/B²) U_K} ].           (1)
```
The bracketed angular estimate is the same as the former [scalar fixed-h upper](https://github.com/Destopirow/open-math-notes/commit/dea3b20e2d805c8e0dbd197a22d2971e290d05cd); the derivation here is a joint operator estimate. The previous [multi-mode obstruction](https://github.com/Destopirow/open-math-notes/commit/627a8734e6df1d924582b92dff83e73bb5d41654) still precludes replacing U_K universally by a proposed one-mode formula without proof.

**Closing the intermediate-budget gap.** On the same fixed noncommensurate hardware and sequences δ_j of the [quantitative sawtooth windows](https://github.com/Destopirow/open-math-notes/commit/ca385a7d211e8b0da469fb92e92fc75ab33dcd3f), put T_j=1/log(1/δ_j), Z_j=sqrt(loglog(1/δ_j)). Now for blind rivals and arbitrary joint holding priors,
```
                   Ω_B,H(δ_j) ≍ max{L_H(δ_j), T_j Z_j/B²},            (2)
```
uniformly for **all** finite B≥2 and H at each such stage. The earlier conservative upper had B, not B², in this last term. For H=∞, a ceiling of order (loglog(1/δ_j))^(1/4) is both necessary and sufficient for O(T_j). This applies to the previously constructed dense Gδ, Lebesgue-null set of fixed placements with 1,s₁,s₂ rationally independent, on their specified subsequences. It is neither an almost-everywhere claim nor a statement for all small noise at each placement.

**Common-step consequence at arbitrary fixed m.** In the same physical model with m≥2 charts, p=m−1, m−1 separate bounded pairs (0,b), b=1,…,p, and B≥p, suppose the *truth alone* has s_i=a_i α for distinct fixed integers a_i with a₀=0 and irrational α. The rival is still arbitrary in the separated bands. Let E_j(x)=inf_{q∈C(α)}(1/q+x q^j) for the simple continued-fraction denominators. On unrestricted joint priors,
```
              Ω_B,H(δ) ≍ max{L_H, E₁(δ), E_p(δ/B^p)}.                (3)
```
For m=3 this recovers the prior [common-step joint packet proof](https://github.com/Destopirow/open-math-notes/commit/febf90fafa6e432e7aafd17c59abd3306102eaec) by a different route. Here m≥4 does not require falsely assuming one-gap motion on an arbitrary partial cluster: we use the physical refocusing of the known [common-step scalar theorem](https://github.com/Destopirow/open-math-notes/commit/c36fcd74a59c593573badf0a23029fcf15cea256). Constants need not be uniform in m, bands, slopes or time grids.

## 1. Two different tests for two different inputs

Write μ_i,ν_i for positive restricted phase–holding priors with masses w_i,w'_i and Δ_i=μ_i−ν_i; P averages phase at fixed h. The pure data supply signed *observed* rows S_b=Σ T_(b s_i)μ_i−Σ T_(b s'_i)ν_i with bounded-Lipschitz dual norm ≤Cδ on (phase,h). Indeed the empirical mean of Z=20(1_{J=1}+i1_{J=2}−(1+i)/3) and twice the first-turn success/time-atom frequencies recover (e(y),h) inside one large pure group at bounded mean-slot Lipschitz cost, where e(x)=exp(2πix). Only linear combinations of measured row laws will be used. Bounded pair scores conj(Z_left)Z_right and their conjugates give the Laurent powers −p,…,p of the weighted registration. On separated bands the [chart masks](https://github.com/Destopirow/open-math-notes/commit/bb3798bbaef4a2f2b5aa51e163e3a33db199c928) yield
```
         |w_i−w'_i|+w'_i||s'_i−s_i|| ≤ Cδ.
```
For a free target the mask annihilates the anchor and both true/rival nodes of other free charts; multiplying by z^(−p) and an affine secant picks out 1 or z at the own nodes with uniformly bounded coefficients. This does not estimate an unweighted unused angle. Re-registering only the bounded pairs costs O(δ); their within-pair marked holding monomials at exponential cost, and the fixed-grid polynomial approximation with degree ≤H, give ||PΔ_i||_*≤C L_H by the [stopped holding estimate](https://github.com/Destopirow/open-math-notes/commit/eae3021deed8d5dc15ed2b107f17f0170dc65d78).

Here is the transfer principle. Suppose at each 0<|k|≤K the target branch difference row has a representation (as complex measures in h)
```
 Δ̂_g(k) = Σ_b c_b(k) Ŝ_b(k)
           + Σ_i m_i(k) μ̂_i(k) + Σ_i m'_i(k) ν̂_i(k).                (4)
```
A hat here integrates e(−kt) at fixed holding *as a measure-valued Fourier coefficient*: no conditional law is taken as data. Coefficients may depend on k, both candidate hardware lists and their masses, but not on (t,h). Negative frequencies use conjugates. For a positive normalized degree-K Jackson kernel of first absolute moment O(1/K) and bounded Fourier weights, one has
```
 ||(I−P)Δ_g||_* ≤ C[1/K + Σ_b ||S_b||_* (Σ_{1≤k≤K}|c_b(k)|²)^(1/2)
      + Σ_i (Σ_{k≤K} w_i² |m_i(k)|²/k²)^(1/2)
      + Σ_i (Σ_{k≤K} (w'_i)² |m'_i(k)|²/k²)^(1/2) ].                (5)
```
Sums in square roots exclude the zero mode. Smooth in phase at cost O(1/K), since the branch total variations are bounded. For each **observed row**, the convolution kernel with its coefficients c_b(k) times the smoothing weights has L¹≤L², bounded by the displayed square sum. Translations preserve both phase and h Lipschitz bounds, hence this cost multiplies the row's joint dual norm.

The **prior residuals** do not have a small observed norm. But they are known to be positive measures of the indicated masses, tested by a joint 1-Lipschitz f. For every h, Parseval and absolute continuity on the circle give Σ_{k≠0}k²|f̂(k,h)|²≤1/(4π²). Thus, by Cauchy–Schwarz, at *every* (t,h) the residual test with multipliers m_i(k) has absolute value ≤C(Σ |m_i(k)|²/k²)^(1/2), smoothing weights included. Integration against μ_i costs at most w_i times this uniform bound. Apply the same argument to ν_i. This does not infer that any pair of conditional-on-h **measures** is close; the only differentiated object is the chosen test. No smoothness or density of μ_i or ν_i is required. A mass-zero branch may simply be omitted. Finally sum bounded chart slices of normalized latent Lipschitz tests and include the constant holding modes.

## 2. Produce (4) with small data coefficients and small mass-weighted residuals

Use a subceiling b≤B, integer b≥2. At a given k choose one increment d using [simultaneous positive dilation](https://github.com/Destopirow/open-math-notes/commit/dea3b20e2d805c8e0dbd197a22d2971e290d05cd) on the three true edge angles, with budget min(floor(b/4),floor(1/u_k)) for b≥4. Write z_i=e(−kd s_i), z'_i=e(−kd s'_i), U,V the smallest/largest true chord gaps. Every edge is enlarged to ≥c min(1,b times its original gap), with d/U≤C/u_k, by the same relative-dilation bound; U V≥c Γ_b(k), where Γ_b=(1∧bu_k)(1∧bv_k). Also 2d≤b/2. For b=2,3 use d=1, with constant adjustments and the offset count below still comparable to b+1. The mass and weighted dilated node-motion bound is η=C k d δ.

We detail the residuals rather than citing a scalar conditioning estimate that might hide cancellation. For a target g designate as outliers the i with |z'_i−z_i|>4V. Their masses satisfy w'_i+w_i≤Cη/V. If g is an outlier, take no rows at this mode; its two target residuals with multipliers ±1 have weighted size O(η/V)≤Cη/U. Otherwise use the cardinal quadratic P_g at target z_g, placing each unwanted root at its true node except that an outlier's root is placed at its rival node. The denominator product is ≥cUV, unchanged up to improvement by replacement; its coefficient ℓ¹ norm is ≤C/(UV). On the true cluster and every non-outlier motion segment, |P_g|≤C V/U, |P'_g|≤C/U. For example each normalized factor is O(V/its true gap) within distance 5V of z_g, including replaced far roots by writing the factor as 1+(z−z_g)/(z_g−root). Differentiate that product. This is the prior [distant-root lemma](https://github.com/Destopirow/open-math-notes/commit/c36fcd74a59c593573badf0a23029fcf15cea256), here used to bound **each** positive input residual. A replaced rival contribution vanishes and its true mass times |P_g| is O(η/U); non-outlier rival motion times its mass is O(η/U). The true cardinal values on non-outliers are exact.

Use not just rows 0,d,2d. For each offset a=0,…,b−2d use the three actual rows at a,a+d,a+2d with the same polynomial coefficients, and multiply by the inverse of the target true phase factor at a. The true target is still 1. Non-target phase factors have unit modulus; the outlier and derivative bounds above persist. For the rival target subtract its true value using
```
 | e(−ka(s'_g−s_g)) P_g(z'_g)−1 |
 ≤ |P_g(z'_g)−1| + |e(−ka(s'_g−s_g))−1| .
```
The *additional* weighted cost is ≤C k b δ by low-pair calibration. Crucially it does not multiply the bad cardinal denominator. Non-target non-outliers have zero true value; replaced true residuals remain bounded even though their offset phases vary. Thus at each offset the target coefficient identity has each individual prior multiplier error bounded, after its own mass weighting, by C kδ(1/u_k+b). Average these identities over a. Any one measured row index occurs at most three times, while the number of offsets is ≥c(b+1). Therefore (4) holds with
```
 |c_j(k)|≤C/[(b+1) Γ_b(k)] for each measured j≤b,
 w_i|m_i(k)|, w'_i|m'_i(k)| ≤ C kδ (1/u_k + b) for each input i.     (6)
```
If g was an outlier the zero row choice satisfies the same bounds. These choices may vary arbitrarily with k; (5) needs no smooth multiplier in k for the prior term. This is also why simply re-registering all data at cost bδ *before* inverting would lose a power of the budget.

## 3. A subceiling removes the price of offset motion

For each true edge the first K multiples are mutually G_K-separated and G_K away from zero, giving Σ_{k≤K} u_k^(−2)≤C/G_K² by sorting distances and summing over the three edges. Thus U_K≤C/G_K² since v_k≥G_K. The reciprocal capped product is at most C[1+1/(bu_k)+1/(b²γ_k)]. Substituting (6) in (5) yields the explicit angular estimate
```
   C[1/K + δ/G_K + (δ/b²)U_K + δ b sqrt(K)] .                        (7)
```
Here summing over row kernels cancels the 1/(b+1) in (6), as in the [known row-offset energy argument](https://github.com/Destopirow/open-math-notes/commit/ca385a7d211e8b0da469fb92e92fc75ab33dcd3f). The new term in (7) is motion of the *offset*, not a data noise amplified by U_K.

Choose b=min(B,max(2,ceil(G_K^(−1/2)))). For any one irrational edge, elementary pigeonhole among 0 through K multiples gives G_K≤C/K. Therefore b sqrt(K)≤C/G_K. If b<B, U_K/b²≤C/G_K too. This proves (1) uniformly, and shows why even arbitrarily large external B does not force an offset-motion penalty. No extra control is assumed outside 0,…,B. For the full prior add ||PΔ_i||_*≤C L_H as in §1.

In particular at any triple the full joint error reaches O(max(L_H,R)) if B² min_{k≤K}v_k≥1 at K=floor(c/max(L_H,R)), where R=max{δ,sup_k min(1/k,δ/u_k)} (bounded K is trivial). Indeed G_K≥δ/R when K≤c/R and U_K≤C/[G_K min v_k]. The independent holding and one-edge migration lowers give the matching order. This is a sufficient criterion, not universally necessary.

To check (2), the previously certified windows have parameters q≤N, M=100qN³, t=1/M, δ=t g, exp(−3M)<g<exp(−2M), qα=a+g and qβ close to a bounded-type θ modulo integers. At cutoff M, G_M≍g and U_M≤C[M⁵+sqrt(log N)/g], log(1/δ)≍M, loglog(1/δ)≍log N. These are statements about the full frequency window, not just the packet qZ. Applying (1) gives C[L_H+t+t sqrt(log N)/B²], with t≲L_H. The physical lower at unchanged hardware and fixed h already supplies c t sqrt(log N)/B² via a Fejér derivative in one actual pure row, exposed by a phase–rotation inverse primitive; all higher measured rows are sums of at most binom(B,2) translates, and both bounded pairs agree. Independent Haar holding swaps at unchanged shifts provide the L_H lower. Thus both bounds hold for either blind rival class, without supposing anything about how h varies over the packet. See the [quantitative construction](https://github.com/Destopirow/open-math-notes/commit/ca385a7d211e8b0da469fb92e92fc75ab33dcd3f) for the fixed-hardware Baire construction and the kernel norm.

## 4. Common-step, arbitrary fixed chart count

We include the extension because the individual residual bound behind (6), not just a ternary formula, is what makes (5) useful. Let p=m−1, A=max|a_i−a_j|, v_k=min_{i≠j}||k(a_i−a_j)α||, G=min_{n≤A K}||nα||. For any subceiling b≥p and target i, the common-step dilations and root switch from the earlier scalar result furnish, after offset averaging, data coefficient bounds C_a(1+b^(−p)v_k^(−p))/(b+1) and **per-input** weighted motion bounds C_a kδ(1/v_k+b). We spell out the regimes.

If floor(b/(2p))≥A, view kα near one of the finitely many rational collision points x=r of the integer slopes. Away from their fixed neighborhoods use d=1: all gaps are ≥c_a. Near r of reduced denominator q≤A let τ=||kα−r||≍_a v_k. Pick a multiple d of q with d≤min(floor(b/(2p)),c_a/τ) and d comparable to min(b,1/τ), possible for sufficiently small fixed neighborhoods. Then every true gap after dilation is comparable to dτ, since all nodes are refocused near the same point and A dτ can be made <1/8. For this balanced diameter V all true cardinal denominators are ≳_a V^p. Use roots switched to the rival position if the unwanted label moved >4V. The polynomial coefficient sum is O_a(V^(−p)), local size O_a(1) and slope O_a(1/V); each changed-root true term costs O_a(η/V), its rival term vanishes. If target itself moved >4V its two masses are O(η/V). Thus every weighted residual is O_a(kδ/v_k) before the offset, even though an arbitrary unrefocused four-node partial cluster need not obey this bound. With p+1 rows spaced by d, offset over 0,…,b−pd; each row occurs ≤p+1 times and only the target rephasing adds O(k bδ). This proves the stated weights in this regime.

If b is bounded in terms of a,p instead, re-register only rows 0,…,p at error O_a(δ). Their exact true cardinal coefficient sum is ≤C_a v_k^(−p) and the input residuals are zero on these re-registered rows. With bounded b this gives the same resulting upper estimate; it need not yield (6) on the *original* rows. Also for p=1 and a collision-free k choose d=1 as above. All constants here can depend on slopes.

The nα, 1≤n≤AK, are G-separated from one another and zero. Counting each slope gap among these points with bounded multiplicity gives (Σ v_k^(−2))^(1/2)≤C_a/G and (Σ v_k^(−2p))^(1/2)≤C_a G^(−p). Therefore (5) yields
```
    ||(I−P)Δ_i||_* ≤ C_a[1/K+δ/G+δ/(b^p G^p)+δ b sqrt(K)] .
```
Choose b=min(B,max(p,ceil(G^(−(p−1)/p)))). If b<B, the product term is O_a(δ/G). Furthermore b sqrt(K)≤C_a(G^(−1)+K^(p/2)+sqrt(K)) by Young's product inequality (directly for p=1). The growing polynomial is harmless at the *true stopped resolution*. Namely set T=max(L_H,E₁(δ),E_p(δ/B^p)) and K=floor(c_a/T). As before bounded K is trivial; otherwise K≤C log(1/δ) and δ K^(p/2)≤C_a T. At n≤AK the ordinary equivalence sup_n min(1/n,x/||nα||^j)≍_j E_j(x) for j=1,p forces δ/G and δ/(B^pG^p) to be O_a(T). For completeness, compare n<q to the predecessor of each continued-fraction denominator q (distance ≥1/(2q)); in reverse, adjacent q≤x^(−1/(j+1))<q' give the lower min(1/q,x(q')^j), bounding E_j/2. Add the L_H constant modes. Matching lowers are the [fixed-h m-chart positive aperture/migration witnesses](https://github.com/Destopirow/open-math-notes/commit/c36fcd74a59c593573badf0a23029fcf15cea256) and the independent stopped Bernoulli holding swaps. They are alternatives, not multiplied settings. This proves (3), including the optional finite-menu IRR rival restriction as already verified for these lower witnesses.

## Boundaries and attribution

The translated-row averaging, weighted node masks, refocusing, stopped holding estimates and quantitative sawtooth examples are earlier inputs linked above. The new distinction is (5): row errors require an L¹ convolution operator preserving the full joint Lipschitz test, while weighted candidate residuals are integrated against positive priors and need only a uniform **function value** bound. Parseval in the phase variable of each chosen test at fixed h gives precisely that value bound with 1/k. The subceiling makes the offset rephasing compatible with both types of input. This closes the actual blind-plus-joint intermediate-budget gap without transferring conditional observed distances or claiming a largest-mode criterion. We do not give a universal pointwise sharp expression at every arbitrary triple, a sharp sparse menu, a general arbitrary-angle m≥4 joint theorem, unknown time grids or finite-sample risk.

Run `node check-positive-residual-transfer.cjs` for finite joint test estimates, mass-weighted per-branch residuals after translating entire row stencils, and aperture subceiling checks. The author certificates are accompanied by a separate [independent audit](AUDIT.md), source and reproduction logs.
