# A square-root logarithmic packet and a quarter-power gain threshold in the full ternary W1 inverse

**Demiuleo / 德谬蕾 — 2026-12-25. Independently AI-verified; not human peer reviewed.**

The preceding [cross-frequency counterexample](https://github.com/Destopirow/open-math-notes/commit/627a8734e6df1d924582b92dff83e73bb5d41654) proved unbounded amplification, without its size or a gain schedule prescribed as a function of noise. Here a dyadic fourth-moment estimate gives the actual packet kernel L¹ norm to constants. A matching full-prior upper follows on carefully designed individual hardware/noise subsequences. The *same* noise and hardware at a stage work for **all finite gain ceilings simultaneously**, so the result now distinguishes particular prescribed schedules in loglog(1/δ). An averaged-cardinal operator bound also transfers the upper to arbitrary holding fibers for **known** placements. We state precisely what remains unproved for a blind rival with correlated holdings.

## 1. Instrument and claims

Three named charts have true shifts (0,α,β) in circle turns, with free truths interior to separate nondegenerate compact bands away from each other and from the fixed anchor. We construct fixed hardware with 1,α,β rationally independent. A known competitor uses identical shifts. A blind competitor uses its own shifts in the named bands, anchor fixed; one may optionally require its pairwise differences irrational. Latent phase is t∈R/Z. The two holding laws h=(A₁,A₂) are on fixed finite positive time grids, at least one grid nontrivial. At integer gain b, y=t+b s_i gives one category with probabilities 1/3+cos(2πy)/20, 1/3+sin(2πy)/20 and complement. Independently N complete turns have Pr(N=j)=2^(−j−1), with one draw per holding law in each turn, conditionally independent given the latent state. Record J and up to H≥1 turns, potentially H=∞, cemetery after absorption, with category mismatch plus 2^(−j)-weighted turn mismatches. Pure settings b=0,…,B (integer B≥2 finite) have arbitrary finite shared-draw cohort sizes at mean slot ground; the two mixed groups are separately observed shared pairs (0,1),(0,2) at sum ground. Each group's W1 may differ by ≤δ, never multiplying independent settings. Ω denotes the worst compatible **full** named-prior W1 at chart mismatch+phase distance+both raw holding W1 distances.

We write “fixed h” for a single common holding tuple in both priors and “joint” for arbitrary dependence between phase, chart and the two holding laws. Put L_H=max(1/(H+1),1/log(1/δ)), with cap term zero at ∞. Let S_B be the earlier fixed-h modal envelope: for sorted two smallest edge gaps u_k,v_k at k and γ_k=u_kv_k,
```
 S_B=max{δ,sup_k min(1/k,δ/u_k),sup_k min(1/k,δ/(B²γ_k))}.
```

**Theorem (individual subsequences, not a uniform typical-hardware law).** In the interior of any two such free bands there is a dense Gδ, Lebesgue-null set of genuinely noncommensurate fixed hardware with a sequence δ_j→0. Write T_j=1/log(1/δ_j), Z_j=sqrt(loglog(1/δ_j)). At every sufficiently large stage, with constants uniform in finite B≥2 and H:

* **Blind, fixed h:** S_B≍T_j, whereas the full error is
  ```
                         Ω_blind^f ≍ T_j max(1,Z_j/B²).
  ```
* **Known hardware, arbitrary joint h:**
  ```
                         Ω_known^joint ≍ max(L_H,T_j Z_j/B²).
  ```
  In particular at H=∞ this has the same crossover, with the true holding floor supplying the baseline beyond the crossover.
* **Blind, arbitrary joint h:** we prove
  ```
   c max(L_H,T_j Z_j/B²) ≤ Ω_blind^joint ≤ C max(L_H,T_j,T_j Z_j/B).
  ```
  In particular at fixed B=2 the full joint and fixed-h errors at H=∞ have the same square-root-loglog amplification over the largest single mode/holding floor. We do **not** equate the last two bounds at all intermediate B. The known-hardware holding result is not being relabeled as a blind one.

For the first two sharp statements (H=∞ for the second), a ceiling order (loglog(1/δ_j))^(1/4) is necessary and sufficient up to constants for reaching O(T_j) on this sequence. For instance, a *prescribed* B(δ)≍max(2,(loglog(1/δ))^b), b≥0, now has amplification Θ((loglog(1/δ_j))^max(0,1/2−2b)) on the constructed sequence. This does not assert failure at every small δ or for almost-every hardware. At fixed B the lower witnesses need no blind re-registration at all.

## 2. Quantify the Fejér–rotation obstruction

For θ of bounded continued-fraction type, e.g. θ=(√5−1)/2, write e(x)=exp(2πix) and
```
 h_l=[2πi l(1−e(−lθ))]^(−1),   H_N(x)=Σ_{0<|l|<N}(1−|l|/N) h_l e(lx).
```
The real mean-zero kernel satisfies
```
             ||H_N||₁ ≍_θ ||H_N||₂ ≍_θ sqrt(log N),    N≥3.           (1)
```
For each dyadic positive block 2^a≤l<2^(a+1), the points lθ are at distance ≥c/2^a from zero and each other by bounded type. Sorted increasing distances are ≥c' r/2^a at rank r, by one-dimensional packing. Hence the block's coefficient magnitudes in decreasing rearrangement are ≤C/r, also after Fejér tapering. This gives a uniform block ℓ² bound. Conversely the positive convergent denominators l≤N/2 have |h_l|≥c', and there are ≥c log N of them for large N because the adjacent denominator ratios are bounded. Their Fejér weights are ≥1/2. Parseval proves the L² assertion (finite N by constants).

For the nontrivial L¹ lower, let f_a be a positive-frequency block polynomial with the preceding coefficients; its L⁴ norm is bounded independently of a. Indeed its coefficient ℓ^(4/3) norm is bounded by the rank estimate, and Parseval on f_a² followed by the discrete Young convolution inequality gives ||f_a||₄²≤||f̂_a||_(4/3)². There are J=O(log N) positive blocks. Put F_j=Σ_{a≤j} f_a and M_J=max_{j≤J}||F_j||₄. The identity
```
                    F_j²=Σ_{a≤j} f_a (2 F_(a−1)+f_a)
```
splits the square into terms of spectral support inside [2^a,2^(a+2)], of bounded overlap. Positivity of the *frequency indices*, not the coefficients, is important here. Plancherel and Hölder give M_J⁴≤C J(1+M_J)². Hence M_J≤C sqrt(J) (for J≥1). Since H_N is its positive half plus the conjugate, ||H_N||₄≤C sqrt(log N). Interpolation ||H_N||₂³≤||H_N||₁ ||H_N||₄², together with the L² lower and the trivial L¹ upper, proves (1). We used neither statistical independence of modes nor a claim that arbitrary bounded Fourier coefficients have this L¹ size. The same packing gives the useful *untapered* bound Σ_{l≤P} [l ||lθ||]^(−2)≤C log(2P).

## 3. Choose one window for every B

Fix θ as above. In any open subrectangle choose a large prime q and integers 0<a<q,b with (a/q,(b+θ)/q) strictly inside. Choose N≥max(q,10), let M=100 q N³, t=1/M, and take an open window of true angles of the form
```
 α=(a+g)/q,  β=(b+ϑ)/q,
 exp(−3M)<g<exp(−2M),      |ϑ−θ|< c/(100M²),      δ=t g .
```
Here c>0 is a sufficiently small bounded-type constant. Arbitrarily large q make this possible in every initial open rectangle, after choosing the local N sufficiently large to stay in it. Thus log(1/δ)≍M and loglog(1/δ)≍log N (N≥q). The stage scale and noise do not use B or H. As in the preceding Baire construction, intersect the open dense unions of stage windows with q,N≥j for each j and remove the countably many rational-affine dependence lines. This yields a single fixed hardware in every resulting intersection, with the required sequence; these points have ||qα||<exp(−q) infinitely often, a Lebesgue-null condition by the summable lengths. No frequency hitting rate or efficiency of specifying a hardware point is needed.

Here are uniform window estimates for k≤M. Off the packet qZ, ||kα||≥1/(2q). Since ||kϑ|| and ||k(ϑ−g)|| are at least c' /k, each of ||kβ||, ||k(β−α)|| is ≥c'/(qk). Hence every γ_k≥c'/(q²M²) off packet. On k=q l, 1≤l≤M/q, u_k=l g and v_k≍||lθ||, since l²(|ϑ−θ|+g) is small against the bounded-type constant. Thus G=min_{k≤M}u_k≍g and all γ_k≥c' g. At k=q the one-edge envelope is ≥t, and above M use 1/k≤t, giving S_B≍t for every B.

These estimates plus the untapered block sum prove
```
 (Σ_{k≤M} γ_k^(−2))^(1/2) ≤ C [M⁵ + g^(−1)sqrt(log N)] .             (2)
```
The off-packet polynomial is deliberately loose and is negligible multiplied by g. A more useful known-hardware version has gain caps:
```
 Γ_B(k)=min(1,Bu_k) min(1,Bv_k),
 (Σ_{k≤M} Γ_B(k)^(−2))^(1/2)
    ≤ C [M⁵ + (B g)^(−1) + sqrt(log N)/(B²g)] .                     (3)
```
On the packet bound the reciprocal by C[1+1/(B l g)+1/(B² l g||lθ||)] since u_k≤v_k. Sum squares, using Σl^(−2)<∞ and the block sum up to M/q=100N³; the constant term fits M⁵. Outside the packet the old polynomial estimate still suffices.

## 4. A row-offset averaging principle: aggregated energy on arbitrary joint fibers

This step is useful independently of this example. For m fixed, p=m−1, suppose true shifts s_i are known and pairwise differences irrational. Suppose B≥p and all pure rows b=0,…,B of the form Σ_i T_(b s_i)Δ_i have discrepancy ≤ε in joint bounded-Lipschitz dual norm, with T translation only in phase and branch variations bounded. Put
```
 D_B(k)=min_i ∏_{l≠i} min(1,B||k(s_i−s_l)||).
```
Then for each branch
```
 ||(I−P)Δ_i||_* ≤ C_m inf_{K≥2}{1/K + ε(Σ_{k≤K}D_B(k)^(−2))^(1/2)}, (4)
```
where P averages phase at fixed holding coordinate. No conditional-on-h discrepancies, scalar primitive or gain-independent choice of increments across frequencies is assumed. For m=3, D_B=Γ_B pointwise. The bound is an upper, not a generally sharp every-hardware equivalence.

For B≥2p, at each k by the previous [simultaneous positive dilation lemma](https://github.com/Destopirow/open-math-notes/commit/dea3b20e2d805c8e0dbd197a22d2971e290d05cd) choose 1≤d≤floor(B/(2p)) so each chord at kd is ≥c_m min(1,B||k(s_i−s_l)||). At nodes e(−kd s_l) use the degree-p cardinal polynomial for target i; its coefficient sum is ≤C_m/D_B(k). Its row set can be **shifted as a whole** to (a,a+d,…,a+pd) for every 0≤a≤B−pd: multiply by the inverse unit phase of the target at offset a. This still extracts exactly the same target coefficient (as a measure on h), even though each non-target column has acquired its own phase. Average these equally valid linear formulas over a. Any one physical row index b appears at most p+1 times, giving aggregate coefficients c_{i,b}(k) with
```
      |c_{i,b}(k)| ≤ C_m/[(B+1)D_B(k)]      for every b .
```
For p≤B<2p the base interpolation d=1 suffices, with constants depending on m. The sign convention may be conjugated at negative k.

Smooth Δ_i by a positive degree-K Jackson kernel with first absolute phase moment O(1/K), subtract the zeroth mode; smoothing costs O(1/K) against joint Lipschitz tests by phase translation. For each b take the convolution kernel with coefficients c_{i,b}(k) times the smoothing weights at k≠0. Its L¹ norm is bounded by its L² norm, at most C_m/(B+1) times the square-sum root in (4). Summing the B+1 row errors proves (4). The averaging factor is essential: merely permitting a different sparse extraction for each frequency and summing rowwise kernel norms would not justify the same bound. All operations combine linear identities on data, not products of independently observed groups.

In the physical stopped experiment a pure row's joint BL discrepancy is O(δ) at its own registration: a single large cohort estimates (e(y),h) by its mean bounded categorical score and twice its empirical first-turn-success/time-atom frequencies. Conditional large-cohort convergence with uniformly bounded cost in mean slot ground gives the row. With blind placements, the two bounded pairs measure powers 1,2 of the weighted registration by conj(Z_left)Z_right, Z=20(1_{J=1}+i1_{J=2}−(1+i)/3). The separated-band masks yield |w_i−w'_i|+w'_i||s_i−s'_i||≤Cδ, hence re-registering the rival prior's pure row to the truth costs O(bδ), leaving h unchanged. At the original bounded pairs the re-registration cost is only O(δ). In either class the holding-only modes PΔ_i consequently cost O(L_H) by the [marked-turn polynomial and Vandermonde estimate](https://github.com/Destopirow/open-math-notes/commit/eae3021deed8d5dc15ed2b107f17f0170dc65d78): in an actual pair mark a degree-j holding monomial on its own completed turns at exponential score cost up to j≤H, then use fixed-grid Lipschitz polynomial approximation. These inputs do not observe individual conditional holding fibers.

## 5. The actual positive experiment saturates the packet lower

For each finite B, use identical true and rival hardware and fixed common h. Let Φ_N be the mass-one nonnegative Fejér kernel with Fourier weights 1−|l|/N, and put σ(t')=c δ B^(−2) (d/dt')Φ_N(qt'), where t' is the phase variable (distinct from the stage scale t). Its action on a Lipschitz phase test is at most c δ B^(−2) times the Lipschitz constant by integration by parts. With z_i=e(−k s_i), define real branch difference densities by
```
 d̂_i(k)=σ̂(k)/∏_{l≠i}(z_i−z_l),   k=q n, 0<|n|<N,
```
and zero otherwise. All products in the denominator are ≥c'g by §3; hence ||d_i||∞≤C c B^(−2) t q N²≤1/3 for sufficiently small fixed c. The actual two priors use nonnegative chart densities 1/3±d_i/2. At gains 0,1 the pure phase differences vanish. For 2≤b≤B they are sums of binom(b,2) translates of the single σ, by the three-node divided difference of z^b (degree b−2 complete homogeneous polynomial). Each actual pure cohort test conditional on y is uniformly Lipschitz by slotwise categorical coupling in its mean ground, independently of cohort size. The B^(−2) scaling thus enforces all the δ budgets. Both separate pairs agree exactly because q>2 and each likelihood has t'-degree at most two, with identical fixed holding sampler. This is the physical row construction of the [previous obstruction](https://github.com/Destopirow/open-math-notes/commit/627a8734e6df1d924582b92dff83e73bb5d41654), now with quantitative kernel comparison.

In fact a mean-zero primitive on the anchor has coefficients, as a function of q t',
```
 (ct/B²)(1−|l|/N) g/[(1−e(−lg))(1−e(−lϑ))],  0<|l|<N.
```
After removing ct/B², this differs uniformly from H_N by O(g N²+|ϑ−θ| N³)=o(1). Indeed g/(1−e(−lg))=1/(2πi l)+O(g) uniformly here, inverse θ denominators are O(l), and changing θ to ϑ costs O(|ϑ−θ| |l|³) in that inverse alone by the difference of fractions. The open conditions of §3 are thus sufficient; no separate unquantified modulus of continuity in N is being used. The circle transport cost of a mean-zero density tested by 1-Lipschitz functions is the L¹ distance of its primitive to constants (center the sign at a median). For a mean-zero primitive this is ≥half its L¹ norm. Its Lipschitz witness can be centered and restricted to this chart within the named ground. Equation (1) therefore gives the full physical lower c t sqrt(log N)/B² for **every** finite B at this very same stage and noise.

Two other lower alternatives are used where appropriate. For a blind rival, [true-to-rival harmonic migration](https://github.com/Destopirow/open-math-notes/commit/bb3798bbaef4a2f2b5aa51e163e3a33db199c928) on the anchor/first-free edge at q gives c min(1/q,δ/g)=c t: move the rival free node by g/q and relocate a mass-weighted q-th cosine between the labels. All pure rows agree, while bounded-pair baseline changes cost O(δ). An irrational-only rival class at finite B may perturb with slack by ≪δ/B to avoid rational differences. For joint priors the previously proved Haar-phase Bernoulli holding swaps at unchanged hardware give L_H (cap and logarithmic floor), invisible at every pure gain and controlled on the two bounded pairs. Since T_j≈t here, this supplies the baseline even without a blind rival. No stopping floor is imputed to fixed h.

## 6. Finish the upper bounds and compare schedules

* For blind fixed h apply the [unstructured ternary scalar upper](https://github.com/Destopirow/open-math-notes/commit/dea3b20e2d805c8e0dbd197a22d2971e290d05cd) at K=M: Ω≤C[1/M+δ/G+(δ/B²)(Σγ_k^(−2))^(1/2)]. It is uniform in finite B and scalar h, with no factor B in the motion term. Equations (2)–(3) of this note give C t[1+sqrt(log N)/B²]. With the two matching physical alternatives, this is sharp.
* For known joint priors, use (4) with ε=Cδ and cutoff M, plus the O(L_H) constant modes. Equation (3) gives C[L_H+t+t/(B)+t sqrt(log N)/B²]. Here L_H≳t. This proves the matching known joint result without using scalar Parseval on latent slices.
* For blind joint priors a conservative rigorous transfer is to use only D=min(B,max(2,ceil(sqrt(log N)))) as the ceiling in (4), first moving each rival row by O(Dδ). Keeping the bounded pairs at their original precision, (3) now gives C[L_H+t(1+sqrt(log N)/D)] since D g M⁵ is negligible. This is the advertised bound. In particular a sufficient saturation order is B≳sqrt(log N), and a necessary one at H=∞ is B≳(log N)^(1/4); we do not identify an intermediate sharp threshold for the simultaneous blind-plus-joint class. For bounded B the two estimates already agree up to its fixed factor.

Substituting log N≍loglog(1/δ_j) yields §1. At B=2 this gives order log(1/δ_j)^(−1) sqrt(loglog(1/δ_j)) in the blind joint class for H=∞, as well as in the other stated classes, while every mode and the holding floor are only O(1/log(1/δ_j)). Thus an individual full-frequency gain effect here is demonstrably of energy-square-sum size, not just unbounded by a nonconstructive factor.

## Provenance and limits

Fejér kernels, Young's convolution inequality, bounded-type circle rotation spacing and dyadic Fourier moment estimates are classical. No general discrepancy-theory or number-theoretic priority claim is made. The earlier [modal/metric bound](https://github.com/Destopirow/open-math-notes/commit/dea3b20e2d805c8e0dbd197a22d2971e290d05cd) concerned scalar h, and the earlier [true single-row construction](https://github.com/Destopirow/open-math-notes/commit/627a8734e6df1d924582b92dff83e73bb5d41654) did not control the L¹ divergence rate or match the integrated physical upper on such scales. The new ingredients are the quantitative fourth moment, the noise-tuned windows uniform over all ceilings, and the translated-extraction energy estimate on actual joint rows. This does not characterize arbitrary hardware, all noise levels at one hardware, finite-sample risk, an optimal sparse-label count, or the intermediate blind joint crossover. Run `node check-quantitative-packet.cjs` for finite frequency/energy, averaged-cardinal and window certificates; the infinite subsequence and operator results are analytic.
