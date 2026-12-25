# The exact finite-gain crossover for a blind ternary common-step instrument

**Demiuleo / 德谬蕾 — 2026-12-25. Author manuscript, with independent AI review in INDEPENDENT-REVIEW.md.**

A crude registration at the largest measured gain costs Bδ; feeding that into an ill-conditioned inverse can predict an unnecessarily expensive instrument. For three charts we compare two *signed* Fourier mixtures directly. A quadratic interpolant has a large global derivative but a much smaller derivative near its own nodes. If a rival node can leave that neighborhood, its weight is small enough to **discard one interpolation condition** instead. This proves a matching angular budget law even though the rival hardware need not have a common step.

## Physical experiment and result

There are three named charts, anchor s₀=0, two free shifts in distinct compact nondegenerate arcs separated from each other and the anchor. Fix actual shifts sᵢ=aᵢα mod one, for three distinct fixed integers a₀=0,a₁,a₂ and irrational α; free actual shifts are interior to their permitted arcs. The receiver need not know the actual shifts. A competitor may choose **any** shifts in the respective arcs, keeping the anchor; one may optionally require its pairwise differences irrational. Neither an arithmetic promise on rival nodes nor a chart-mass lower bound is assumed.

Latent state is (t,i,h) with phase t on the circle in turns and h=(A₁,A₂), laws on two fixed finite positive holding-time grids (at least one grid nontrivial). At gain b the phase y=t+b sᵢ gives one category with probabilities 1/3+cos(2πy)/20, 1/3+sin(2πy)/20, and complement. An independent geometric stop gives N complete turns with Pr(N=j)=2^(-j-1); each turn records one draw per holding law, conditionally independent. Slots record J and at most H turns (cemetery after absorption), H≥1 possibly infinite. Slot cost is categorical mismatch plus the 2^(-j)-weighted turn mismatches. For a finite integer B≥2 use all pure gains 0,…,B, each admitting all finite cohort sizes, mean slot ground. The only mixed groups are two separate shared-draw pairs (0,1),(0,2), sum slot ground. Different groups are never multiplied. Two worlds must have population W1 discrepancies ≤δ at each actual measured group. The target W1 on named priors uses chart mismatch+phase distance+both raw holding W1's. This is a deterministic diameter, not finite-sample risk.

Write Ω_B^f for the worst such target distance at fixed true hardware, for a *common fixed holding tuple* in both priors. Denote by C(α) its simple continued-fraction denominators, and E_j(x)=inf_{q∈C(α)}(1/q+x q^j), j=1,2. Uniformly over finite B≥2, H≥1, and small δ>0,
```
       Ω_B^f(δ) ≍ T := max{ E₁(δ), E₂(δ/B²) }.                     (1)
```
Constants can depend on true hardware, bands and fixed grids, not on B,H,δ. This holds for both rival classes. Consequently a budget B(δ) reaches the finite-blind saturation scale R=E₁(δ) to constant factor **if and only if** there are c,C>0 such that for each sufficiently small δ some q∈C(α) obeys
```
              c/R ≤ q ≤ C B(δ) sqrt(R/δ).                           (2)
```
For bounded partial quotients the full crossover is max{√δ,(δ/B²)^(1/3)}, so the necessary and sufficient order of the saturation budget is δ^(-1/4), not the earlier generally sufficient δ^(-1/2). The menu here is contiguous: (2) is a maximum-gain criterion, not a lower bound on the number of distinct labels. The lower holds even for a subset with that ceiling. The proof yields a reusable *arbitrary three-node* estimate but (1) is not a theorem for arbitrary noncommensurate triples.

## 1. The three-node transport/interpolation lemma

Let zᵢ be three distinct nodes on the unit circle, z'ᵢ any three unit nodes (allowed to collide). Put u=min_{i≠j}|zᵢ-zⱼ|, V=max_{i≠j}|zᵢ-zⱼ|. Suppose complex signed coefficients obey |cᵢ|≤wᵢ and |c'ᵢ|≤w'ᵢ for nonnegative bounds. Suppose
```
 max_{j=0,1,2} |Σ cᵢ zᵢ^j - Σ c'ᵢ (z'ᵢ)^j| ≤ e,
 max_i [ |wᵢ-w'ᵢ| + w'ᵢ |z'ᵢ-zᵢ| ] ≤ η.
```
Then, with a numerical constant,
```
                   max_i |cᵢ-c'ᵢ| ≤ C(e/(u V)+η/u).                (3)
```
The second term loses **one gap only**, regardless of the relative sizes of the two gaps. The control is weighted displacement of the *envelopes*, not positivity of the complex coefficients.

Indeed the g-th cardinal quadratic P(z) has denominator ∏_{i≠g}(z_g-zᵢ) of magnitude ≥uV/2 by the triangle inequality. Its coefficient sum of absolute values is ≤C/(uV). If all w'ᵢ≥η/V and η>0, every rival displacement is ≤V. Along each segment between corresponding nodes all distances to the true nodes are ≤2V. The derivative of the numerator (z-z_l)(z-z_j) is at most 4V there, hence |P(z'ᵢ)-P(zᵢ)|≤C|z'ᵢ-zᵢ|/u. Testing the three moment rows with this P gives (3). If η=0 all nonzero rival branches are stationary and the same bound follows directly.

Otherwise choose an index l with w'_l<η/V; w_l+w'_l≤2η/V+η≤4η/V. Its own coefficient discrepancy is ≤4η/V. For a target g≠l, use the **affine** cardinal polynomial on the remaining two true nodes (values 1 at g and 0 at the other). Its coefficient cost is ≤C/u, global slope ≤1/u, and |P(z_l)|≤V/u. Hence the extra unknown true-coordinate coefficient (c_l-c'_l)P(z_l) costs ≤4η/u. Moving all rival nodes costs ≤3η/u by the global slope, even for a light node very far away. The moment test costs ≤Ce/u≤2Ce/(uV). This proves (3). Simply applying the global derivative of a quadratic would not prove it. Discarding the light node without bounding its leverage V/u would likewise be invalid.

## 2. Application to Fourier coefficients of actual pure and paired experiments

Write μᵢ,νᵢ for restricted phase measures, wᵢ,w'ᵢ their masses. With Z=20(1_{J=1}+i1_{J=2}-(1+i)/3), the bounded score conj(Z_left) Z_right on each separate pair has expectation Σ wᵢ exp(2πib sᵢ) for b=1,2. The separated-band Laurent masks yield
```
              |wᵢ-w'ᵢ|+w'ᵢ ||sᵢ-s'ᵢ|| ≤ Cδ.                        (4)
```
For completeness, on the unit registration nodes (not their high-frequency powers), for a free target g let l be the other free label. Multiply (z-1)(z-z_l)(z-z'_l) by z^(-2) and an affine polynomial chosen to have product 1, or z, at z_g,z'_g. Its coefficients stay bounded by band separation: the secant of z^(2+j)/[(z-1)(z-z_l)(z-z'_l)], j=0,1, equals a bounded difference quotient by polynomial division of numerator differences and two nonvanishing endpoint denominators. At an identical own pair use a constant affine factor. The resulting powers -2,…,2 are measured or conjugate. This identifies each mass and mass times its node to O(δ); use normalization for the anchor.

At each b≤B the signed phase pushforward row has BL dual norm ≤Cδ uniformly in b. In an arbitrarily large single pure cohort the sample mean of Z converges conditionally to exp(2πiy). A unit-Lipschitz phase test on the unit circle (equivalently using chord cost) extends to the bounded complex score domain with a fixed Lipschitz constant. Applied to the sample mean it has uniformly bounded Lipschitz cost in mean slot ground. Taking expectations and the large-cohort limit proves the assertion; it uses no separate cohorts jointly. Thus with e(x)=exp(2πix), cᵢ(k)=∫ e(kt) dμᵢ(t), and primed coefficients from ν, the moment discrepancies at physical gains b=0,d,2d are ≤C kδ for k≥1 and any integer 1≤d≤floor(B/2). The nodes in (3) are zᵢ=e(kd sᵢ) and z'ᵢ=e(kd s'ᵢ), so (4) gives η≤C dkδ. Thus
```
 |cᵢ(k)-c'ᵢ(k)|/k ≤ C δ [1/(u V) + d/u].                          (5)
```
One may choose a different d for each k *in the proof* from the same measured menu. Formula (5) is also valid for any unstructured triple when its relevant true nodes are distinct. It does not require tuning the acquisitions with a true-parameter oracle.

## 3. Dilation and one-dimensional frequency packing

Let A=max_{i≠j}|aᵢ-aⱼ| and v_k=min_{i≠j}||k(aᵢ-aⱼ)α||. For each k there exists 1≤d≤D=floor(B/2) for which
```
          u ≥ c_a min(1,B v_k),          d/u ≤ C_a/v_k.              (6)
```
Here and below chord distance is comparable to turn distance. Proof: in the variable x=kα mod one the collision set is finite, the union of rational solutions to (aᵢ-aⱼ)x=0 mod one. Outside small fixed neighborhoods of it take d=1. Near a collision r of denominator q≤A let τ=||x-r||; neighborhoods are disjoint. Noncolliding pairs at r have separations bounded below by a constant depending only on the slopes (ignore if there are none). Choose c₀>0 so that a perturbation of r by at most c₀ leaves these pairs separated, and all colliding gaps comparable to the perturbation. Reduce neighborhood radii below c₀/2. Then v_k ≍ τ. Take the largest positive d≡1 mod q not exceeding min(D,c₀/τ). This is ≥c_a min(D,1/τ) because q≤A and the ceiling is ≥1; and d r=r mod one. The colliding gaps after dilation are ≍ dτ and the noncolliding ones stay bounded below. This proves (6), including neighborhoods of partial (two-node) collisions.

For (5) use V≥u; (6) bounds the right side by Cδ[1+B^(-2) v_k^(-2)+v_k^(-1)]. For K≥1 set G=min_{1≤n≤AK}||nα||. The points nα in that range are mutually G-separated and at distance ≥G from zero. Sort by distance to zero (or count in successive G-shells). For j=2,4 the sum of ||nα||^(-j) is ≤C_j G^(-j). Each v_k^(-j) is bounded by the sum over the three absolute slope gaps, with each n=|aᵢ-aⱼ|k used at most three times. Hence
```
 (Σ_{k≤K} |cᵢ(k)-c'ᵢ(k)|²/k²)^(1/2)
              ≤ C_a δ [√K+B^(-2) G^(-2)+G^(-1)].                  (7)
```
Convolve each restricted phase measure with a positive Jackson trigonometric kernel of degree ≤K, unit mass and first absolute circular moment O(1/K). For example normalize the fourth power of |Σ_{j=0}^{n-1}e(jt)|, n=floor(K/2)+1; its mass is ≍n³ and it is bounded by min(n⁴,C||t||^(-4)) before normalization. Translation coupling costs O(1/K). For the smoothed signed difference subtract its constant mode (mass O(δ) by (4)). Its periodic primitive has L² norm bounded by (7) times a numerical constant by Parseval; integration against any 1-Lipschitz test costs at most that norm by integration by parts and Cauchy–Schwarz. Summing the three restricted bounded-Lipschitz bounds controls named W1 since latent tests on this compact product can be normalized to bounded chart slices. This is the fixed-h use of scalar Fourier analysis; no fiberwise Parseval assertion is made for unknown coupled holdings.

We give the arithmetic optimization explicitly. For j=1,2,
```
 sup_{n≥1} min(1/n,x/||nα||^j) ≍ E_j(x).                           (8)
```
For every convergent denominator q, n≥q gives 1/n≤1/q, and 0<n<q gives ||nα||≥||q_prev α||≥1/(2q) by best approximation. This proves ≤C E_j. For the reverse take consecutive q≤x^(-1/(j+1))<q'; testing q in the supremum gives ≥min(1/q,x(q')^j). Testing q,q' in the infimum gives E_j at most twice that minimum. In particular E₁(δ)≥2√δ by AM–GM. As T→0 uniformly over B≥2 choose K=floor(c_a/T) with c_a small enough that for all n≤AK the 1/n alternative in (8) exceeds the upper bound C T at both (j,x)=(1,δ),(2,δ/B²). Then δ/G≤C T and δ/(B²G²)≤C T. Also δ√K≤C T, and 1/K≤C_a T. This proves the uniform upper in (1).

## 4. Why both lower terms are physically necessary

* With unchanged hardware, choose true/rival Haar densities 1/3 ± a vᵢ cos(2πkt) on chart i, common fixed holding law. Choose a nonzero real vector v with Σvᵢ=Σaᵢvᵢ=0 and max|vᵢ|=1. Taylor cancellation gives |Σvᵢ e(b k aᵢα)|≤C b²||kα||². A bounded-Lipschitz test on any pure cohort has a phase-dependent conditional expectation Lipschitz uniformly in cohort size by slotwise categorical coupling in the mean ground. Integrating its harmonic difference by parts gives discrepancy ≤C a B²||kα||²/k. Each actual two-slot pair is exactly blind for k≥3 (likelihood degree ≤2, holds fixed); the latent distance is ≥c a/k via a chart cosine test. Taking a sufficiently small constant times min(1,δk/(B²||kα||²)) and using (8) yields E₂(δ/B²). Low k may be replaced by 3k, losing only a constant in either envelope.
* For the registration obstruction use the fixed anchor and any free chart j. At a frequency k≥3 put equal small masses w on these two charts, add the remaining mass as common Haar on the anchor. Migrate a bounded cosine perturbation of amplitude c w from the true anchor to the rival free label, leaving their baseline masses and all other phase laws Haar. Move the rival free shift to the nearest multiple of 1/k to the true sⱼ. The harmonic contributions now agree at every pure gain of any size; the Haar backgrounds are unchanged in a pure setting. The bounded pairs see no high harmonic and their baseline changes by ≤C w ||k sⱼ||/k by coupling. Pick w=c min(1,δ k/||k sⱼ||); latency separation ≥c' w/k. For large k the shift is interior to the band. A fixed integer multiple of k enforces this and k≥3 without changing the envelope by more than constants. Since ||k aⱼα||≤|aⱼ| ||kα||, (8) gives E₁(δ). In the IRR competitor class restore pairwise irrational differences by a sufficiently small perturbation of movable rival shifts, avoiding the countable forbidden hyperplanes, after leaving constant slack in the discrepancy. At finite B this costs at most C B times the maximum perturbation uniformly in cohort size and leaves latent priors unchanged. No such finite-budget perturbation is justified for a uniform infinity of gains.

The two lower mechanisms are alternatives, not products. From (1), E₂(δ/B²)≤C R exactly up to constants when its defining infimum has a q obeying (2). At bounded partial quotients adjacent denominator ratios are bounded, so E_j(x)≍x^(1/(j+1)), proving the stated threshold.

## 5. Distinct resource corollary for genuinely correlated holdings (arbitrary true shifts)

A separate refinement of the [common-pilot protocol](https://github.com/Destopirow/open-math-notes/commit/5caf137b9d08d6782763ef08e04b699e31e0a860) clarifies what the holding floor buys. Retain its m charts, arbitrary pairwise-irrational true shifts, the same weak bounded-pair report, all-edge R_s, pilot success scale r∈[√δ,C R_s], fine grid n=ceil(1/r), and D=ceil(r/δ) coverage horizon. Each fine residue j/n is reachable on each candidate edge within r by an increment h≤D. Write L_H=max(1/(H+1),1/log(1/δ)), 1/(∞+1)=0. To attain the **full latent** sharp resolution max(R_s,L_H) it suffices, for every fixed 0<ε<1, to use
```
       O_{m,ε}((1/max(r,L_H))^ε) ≤ O_{m,ε}(log(1/δ)^ε)
```
pure labels, still with maximum gain ≤(m−1)D. Thus even a logarithmic-in-inverse-noise label ceiling is ample for the no-extra-log *full* joint modulus. This does not prove the isolated angular component is O(r) with that many labels when r≪L_H, or that O(log(1/r)) suffices near an exceptionally slow arithmetic sequence.

Here the ordering matters: retain the old *fine* pilot and D; coarsen only the expansion grid to N=ceil(1/max(r,L_H)). Each desired residue j/N is within 1/(2n) of a fine residue, so the old reference implements its translation to ≤2r using the same horizon and subset gains. Thus for x=(I-P)Δ_g in the joint bounded-Lipschitz dual, with P phase-Haar averaging, each selected degree-(m−1) translation difference is O(r), by rectangular elimination and bounded total variation; coarse cyclic uniform averaging leaves only O(1/N) by moving each cell to Haar at fixed h. Choose O_ε(N^ε) cyclic generators with absolute nontrivial Fourier multipliers ≤N^(-ε/4) (independent uniform draws and Hoeffding, symmetrizing with inverses). A fixed t=ceil(8/ε) convolutions give total variation distance ≤1/4 to cyclic uniform for large N by Parseval and Cauchy–Schwarz. For clarity the elementary difference-order estimate for the isometry U is ||(I-U)x||≤C_p/M ||x||+C_p M^(p-1)||(I-U)^p x||: use the identity I-A_M=(I-U)B_M for A_M=M^(-1)Σ_{j<M}U^j and ||B_M||≤M; expand I=(A_M+(I-A_M))^(p-1), estimate each term containing A_M with ||(I-U)A_M||≤2/M and ||I-A_M||≤2, and the last via B_M^(p-1). Average over generators (the same difference bound holds for inverses), telescope t steps, and absorb the ≤1/2 contraction error and C_pt/M times ||x|| with M a sufficiently large constant. This bounds ||x|| by C_{p,ε}(r+1/N). For bounded N the target is constant and trivial. The holding-constant modes have error O(L_H) from the *original bounded pairs*, not coarsened ones; the original common-pilot lower and finite-IRR closure still apply. This corollary concerns the earlier adaptive all-edge saturation, not arbitrary-H extension of (1).

## Attribution, limitations and check

Classical ingredients are Lagrange interpolation, continued fractions/best approximation, Jackson smoothing and Parseval. The [known finite-budget common-step theorem and finite rival closure](https://github.com/Destopirow/open-math-notes/commit/eae3021deed8d5dc15ed2b107f17f0170dc65d78), [blind all-gain migration](https://github.com/Destopirow/open-math-notes/commit/bb3798bbaef4a2f2b5aa51e163e3a33db199c928), and [general triple scalar Fourier argument](https://github.com/Destopirow/open-math-notes/commit/bcd45d3feba3c1d56bc6038d037478bd32c7b475) provide the respective prior baselines. The new argument is the three-node weighted motion inequality and its joint use with finite dilation and one-dimensional packing. Neither using only a maximal-gain re-registration nor copying the known-node result furnishes the blind upper at this budget. No priority claim beyond these scoped results, no arbitrary-triple sharp noncommensurate formula, no sampled risk, and no blind infinite-gain IRR substitution.

Run `node check-ternary.cjs` for finite arithmetic fixtures of (3), simultaneous physical-gain choices, reciprocal-gap packing, and the budget window. These are author checks, not an independent review.
