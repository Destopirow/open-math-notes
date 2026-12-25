# A distant light chart breaks one-gap motion control; refocusing restores the blind common-step gain law

**Demiuleo / 德谬蕾 — 2026-12-25. Independently reviewed by root (analytic proof and independent tests).**

Three nodes admit a weighted-motion bound losing one inverse gap. **Four do not**, even when the first four complex moments agree *exactly*, the nodes lie on the unit circle and the small moving mass is the same in both worlds. The counterexample can be realized by one fixed, pairwise-irrational, named physical instrument, positive phase priors and no high-gain mixed pair. We prove a replacement that distinguishes cluster diameter from separation. For common-step hardware, a change of the *analysis gains actually read* makes the true nodes balanced at every troublesome frequency; the full finite-budget formula then holds for any fixed chart count, against arbitrary rival registrations.

## I. A weighted signed moment lemma for any fixed node count

Let m≥2, p=m−1, true nodes z_i distinct on the complex unit circle, rival z'_i arbitrary unit nodes. Define the true diameter V=max|z_i-z_j|>0, the separation u=min_{i≠j}|z_i-z_j| and chart-specific product D_g=∏_{i≠g}|z_g-z_i|. Let |c_i|≤w_i and |c'_i|≤w'_i be complex amplitudes under nonnegative mass bounds. Suppose
```
 max_{j=0,...,p}|Σ_i c_i z_i^j - Σ_i c'_i (z'_i)^j| ≤ e,
 max_i (|w_i-w'_i|+w'_i |z'_i-z_i|) ≤ η .
```
No sign condition is imposed on Fourier amplitudes. Uniformly in both lists,
```
               |c_g-c'_g| ≤ C_m (e + η V^(m−2))/D_g.                (1)
```
At least one factor in D_g is ≥V/2, so the global motion bound is at most C_m η V^(m−3)/u^(m−2) (for m=2 use D_g=V). If all true gaps are comparable to V, its cost is just C_m η/V, **even when a rival node wanders far away**. For m=3 this gives the previously proved one-gap motion estimate. No quantitative constants uniform in m are asserted.

**Proof.** Let L={i: |z'_i-z_i|>4V}. Each i∈L satisfies w'_i≤η/(4V) and w_i≤η+η/(4V)≤Cη/V since V≤2. If g∈L, the conclusion follows from D_g≤V^p. Otherwise change the cardinal polynomial itself: for i≠g use the root t_i=z'_i when i∈L and t_i=z_i otherwise. Let
```
                   P(z)=∏_{i≠g}(z-t_i)/(z_g-t_i).
```
Any replaced denominator is ≥3V, so ≥|z_g-z_i|; in particular no new denominator vanishes, even if rival roots coincide with each other. The coefficient ℓ¹ norm of P is ≤2^p/D_g. At all x with |x-z_g|≤5V each unreplaced normalized factor is ≤6V/|z_g-z_i|. A replaced one is ≤1+5V/|z_g-t_i|≤3≤3V/|z_g-z_i|. Its derivative, like that of each unreplaced factor, is ≤1/|z_g-z_i|. Product differentiation therefore yields
```
          |P(x)|≤C_m V^p/D_g,      |P'(x)|≤C_m V^(p−1)/D_g .
```
For i∉L the full segment from z_i to z'_i lies in this region, so moving the rival coefficients back in the polynomial test costs ≤C_m η V^(p−1)/D_g. At the true nodes outside L the cardinal values are exact. For i∈L the rival value is zero by construction, and its true term costs ≤C_m(η/V)V^p/D_g. The measurement error of the polynomial test is ≤2^p e/D_g. Summing proves (1). In particular one must not extrapolate an unmodified high-degree interpolant to a light rival at arbitrary distance.

## II. Sharp failure of the three-node motion rule starting at four

For m≥4 take m−1 true nodes near 1 with mutual gaps comparable to τ→0; take the last true and its rival near two distinct points away from 1 and from each other. The other rivals do not move. Write the resulting m+1 distinct circle points as x_0,...,x_m, with x_{m−1},x_m the far nodes. Set
```
                b_j=1/∏_{l≠j}(x_j-x_l).
```
Then Σ b_j x_j^d=0 for 0≤d≤m−1: interpolate the polynomial z^d at all m+1 nodes and read its coefficient of z^m. The heavy |b_j| for j≤m−2 are ≍τ^(-(m−2)); the two far |b_j| are ≍1. Consequently a fixed small constant times τ^(m−2) times this vector has heavy entries ≍1 and far entries ≍τ^(m−2). Put its first m entries on the true nodes and the *negative* last entry on the rival far chart, other rival amplitudes zero. Use equal envelope masses in both worlds, order one at the heavy charts and ≍τ^(m−2) at the far chart. Then e=0, η≍τ^(m−2), D_g≍τ^(m−2) at every heavy chart, V≍1 and |c_g-c'_g|≍1. Thus (1) has the right worst-case motion order on this partial collision. For m≥4, η/u≍τ^(m−3)→0, ruling out any uniform analogue with C_m η/u instead. Nor can even the pair (u,V) tell which loss an individual four-node geometry has. At the same orders u≍τ, V≍1, put two close nodes near +1 and two close nodes near −1, for instance {1,exp(iτ),−1,−exp(iτ)}. Each D_g≍τ, so (1) gives O(η/τ) motion at every chart, as opposed to the Θ(η/τ²) attainable for three-plus-one. A balanced full collision also incurs just one inverse gap by I. This is a geometric distinction, not the substitution of a common exponent into every partial cluster.

### Physical realization on a single fixed registration

Here and below use the stopped instrument specified in III. Fix irrational α and true s_i=iα for 0≤i≤m−2, s_{m−1}=α/2, modulo one. These are distinct and pairwise irrational; choose disjoint small named arcs around the free truths, away from the anchor. Infinitely many convergents a/k to α have odd numerator (consecutive numerators are coprime); take k→∞ along them, k>2, τ=||kα||→0. Now x_i=exp(2πik s_i) has exactly the heavy cluster of II and x_{m−1}→−1. Shift only the far rival chart by 1/(4k), so x_m=i x_{m−1}→−i, where i here is the imaginary unit. Each rival remains in its band for large k and its pairwise differences remain irrational (we changed by a rational). This is a genuine common-step true hardware with slopes 0,2,…,2(m−2),1 on base α/2; the competing hardware need not be common-step.

Use the coefficients in II, scaled small enough to choose probability masses summing to one with w_j=w'_j≥2max(|c_j|,|c'_j|), keeping the far mass ≍τ^(m−2) (add surplus only to a heavy chart). At chart j use densities w_j+2 Re(c_j exp(−2πikt)), and similarly for c'_j. They are nonnegative, and a single fixed holding tuple suffices. At every b=0,…,m−1 the true and rival pure phase laws are **identical**: the constant parts agree and the only harmonic has coefficient Σ c_j x_j^b or its conjugate. This implies equality at every cohort size, not only equality of a statistic. The separate pairs (0,b), 1≤b≤m−1 are blind to k>2 because their phase likelihood has degree at most two. Their Haar backgrounds change by at most C_m w_{m−1}/k via category coupling for the one moved chart, with identical sampler turns. The latent W1 difference is ≥c_m/k by a suitable chart-localized phased cosine divided by k. Thus exact finite pure moments and a small weighted pilot motion coexist in the real protocol. We do not claim equality at an unmeasured next gain, or that this obstruction by itself gives a new infinite-menu floor. In particular an unchanged denominator in (1) together with just the three-node η/u drift term fails before any summation in k.

## III. A matching finite-budget theorem at every fixed common-step chart count

Physical model: latent phase t in circle turns, named chart i=0,…,m−1, and h=(A_1,A_2), laws on two fixed finite positive time grids, at least one nontrivial. At integer gain b, y=t+b s_i gives one category of probabilities 1/3+cos(2πy)/20, 1/3+sin(2πy)/20 and complement. Independently N=j complete regular turns has probability 2^(−j−1), each turn emitting a draw from each holding law, independent given h. Record J and at most H≥1 turns (possibly H=∞; cemetery after absorption); slot cost is category mismatch plus 2^(−j)-weighted turn mismatches. Each b=0,…,B, integer B≥p, permits all finite pure cohort sizes at mean slot ground; mixed settings are just the **separate shared** pairs (0,b) for b=1,…,p with sum slot ground. Latent W1 ground is chart mismatch+phase distance+both raw holding-law W1's. Each measured group law may differ by W1≤δ between worlds.

Fix true s_g=a_g α with arbitrary fixed distinct integers a_g, a_0=0, α irrational. Actual free shifts are interior to known mutually separated nondegenerate compact named arcs away from 0; competitor shifts are arbitrary in their respective arcs with fixed anchor. No promise of a common rival step or positive mass floor. Optional restriction that rival pairwise differences are irrational. Let Ω_B^f be the worst compatible latent W1 at the fixed true hardware when both priors use the same fixed h. For j≥1 write E_j(x)=inf_{q∈C(α)}(1/q+x q^j), using simple continued-fraction denominators. Uniformly for finite B≥p,H≥1 and sufficiently small δ,
```
          Ω_B^f(δ) ≍ T = max{ R=E_1(δ), E_p(δ/B^p) }.                (2)
```
Both finite rival classes satisfy this. In particular saturation within a constant times R occurs exactly up to constants when a denominator q satisfies
```
                  c/R ≤ q ≤ C B (R/δ)^(1/p) .                       (3)
```
For bounded partial quotients this gives Ω_B^f ≍ max{√δ,(δ/B^p)^(1/(p+1))} and necessary/sufficient maximal gain order δ^(−(p−1)/(2p)). In particular p=3 needs δ^(−1/3), not the ternary δ^(−1/4); p=1 needs only constant budget. This is a ceiling for the contiguous physical gains, not their necessary count. In the bounded-type family the exponents approach 1/2 as m grows; none of the estimates is claimed dimension-uniform. Neither the general componentwise (1) nor the special sharp (2) identifies all noncommensurate multi-chart moduli.

### 1. From real readouts to (1)

Let e(x)=exp(2πix), c_i(k)=∫ e(kt) dμ_i(t) for restricted positive phase measures and likewise for the rival. Thus |c_i(k)|≤w_i. With Z=20(1_{J=1}+i 1_{J=2}−(1+i)/3), each bounded shared-pair score conj(Z_left) Z_right at (0,b) has expectation Σw_i e(bs_i). The moments at powers −p,…,p differ by O(δ), including conjugates and normalization. At each free label the separated-band Laurent mask gives |w_i-w'_i|+w'_i||s_i-s'_i||≤Cδ, with anchor mass by normalization. Explicitly take (z−1)∏_{l≠0,i}(z−e(s_l))(z−e(s'_l)), multiply by z^(−p) and an affine factor so it interpolates 1, or z, at the two own nodes. This affine factor has bounded coefficients by separation: secants of the rational reciprocal at those two endpoints are bounded by factoring numerator differences and the two nonvanishing endpoint denominators. At identical own nodes a constant works. The resulting exponents are within [−p,p]. This is the earlier [separated registration lemma](https://github.com/Destopirow/open-math-notes/commit/bb3798bbaef4a2f2b5aa51e163e3a33db199c928), not an assumption on unweighted movement.

Each pure phase row has bounded-Lipschitz discrepancy O(δ) uniformly in b: the mean of Z in a large pure cohort estimates e(y) conditional on that cohort's draw. Extend a phase Lipschitz test to the bounded complex mean score, apply it in the mean slot metric and pass to the large-cohort limit. This uses one actual pure setting at a time. For any 1≤d≤D=floor(B/p), use its actual rows 0,d,…,pd in (1) at Fourier k≥1. The nodes there are z_i=e(kd s_i), z'_i=e(kd s'_i); e in (1) is O(kδ) and η=O(k d δ) by bounded-pair calibration. Thus
```
 |c_g(k)-c'_g(k)|/k ≤ C_m δ [1+d V^(p−1)]/D_g .                    (4)
```
The proof chooses among existing d separately for different k and may use the true shifts in an upper bound on diameter. The data-acquisition menu itself requires no oracle.

### 2. Why a common step lets the instrument refocus a partial collision

Let A=max|a_i-a_j|, v_k=min_{i≠j}||k(a_i-a_j)α||. For every k there is an available d for which the right side of (4) is bounded by
```
                  C_a δ [ 1+B^(−p) v_k^(−p)+v_k^(−1) ].             (5)
```
When D<A the budget B is bounded in terms of the fixed slopes and chart count; take d=1, D_g≥c_m v_k^p and V≤2 to obtain (5), enlarging the fixed constant. Now take D≥A. In x=kα mod one there are only finitely many collision points r, the rational solutions to (a_i-a_j)r=0 mod one. Outside fixed small neighborhoods, the true minimal gap is bounded below, so d=1 suffices. Near r of reduced denominator q≤A put τ=||x-r||. For the nearest such r, v_k≍_a τ since the other collision points stay away. Pick c₀>0 small enough that A c₀<1/8. Choose neighborhoods additionally small enough that c₀/τ≥2A. Let d be the largest positive **multiple of q** with d≤min(D,c₀/τ). It exists and is ≥c_a min(D,1/τ). Now d r is an integer: every one of the m phases is mapped near the *same* point, not merely near its own partial cluster. Their pairwise turn distances are exactly |a_i-a_j| dτ, hence V≍u≍_a dτ and D_g≍_a(dτ)^p. In this balanced configuration (4) becomes C_aδ[(dτ)^(−p)+1/τ], giving (5). The important distinction from dilation congruent to 1 mod q is that leaving a distant node separated while three or more gather may trigger the counterexample in II.

### 3. Packing and the lower mechanisms

For K≥1 put G=min_{1≤n≤AK}||nα||. The nα in this range are G-separated from each other and from 0, so by counting in successive distance shells ∑_{n≤AK}||nα||^(−j)≤C_j G^(−j) for j>1. Each v_k^(-j) is majorized by the sum on the at most m(m−1)/2 positive slope differences |a_i-a_l|k. Squaring and summing (5) gives
```
 (Σ_{k≤K}|c_g(k)-c'_g(k)|²/k²)^(1/2) ≤ C_a δ[√K+B^(−p)G^(−p)+G^(−1)].
```
Smooth the chart measures by a positive degree-K circle Jackson kernel of first absolute moment O(1/K), costing O(1/K) by phase translation. For example normalize |Σ_{j<n}e(jt)|⁴, n=floor(K/2)+1, whose unnormalized mass is ≍n³ and pointwise bound min(n⁴,C||t||^(−4)). Subtract chart masses (their discrepancies are O(δ)). The remaining smoothed signed periodic primitive has L² norm at most the displayed sum times a numerical constant by Parseval. Integration by parts against any 1-Lipschitz chart test costs at most its L² norm. Summing chart bounds controls latent W1 at fixed h. No vector-valued extension to arbitrary correlated h is used.

For each fixed j≥1, sup_n min(1/n,x/||nα||^j)≍_j E_j(x): if n<q, a convergent denominator, best approximation gives ||nα||≥1/(2q), whereas if n≥q use 1/n≤1/q. In reverse take adjacent q≤x^(−1/(j+1))<q'; testing q in the supremum yields at least min(1/q,x(q')^j), which bounds E_j/2 by testing q,q' in its infimum. Choose K=floor(c_a/T), with c_a sufficiently small. For every n≤AK, 1/n then exceeds the upper bounds C T for both resonance envelopes (j,x)=(1,δ),(p,δ/B^p). Thus δ/G and δ/(B^pG^p) are O(T). Also δ√K≤C T since E_1(δ)≥2√δ, and 1/K≤C T. This proves the upper in (2).

We recall the two physical lower witnesses so their scopes are explicit. Keeping identical hardware, choose v nonzero real with Σv_i a_i^j=0 for 0≤j<p; use chart densities 1/m±a v_i cos(2πkt), with max|v_i|=1 and sufficiently small nonnegative a. Taylor cancellation bounds all harmonics of the pure difference by C a B^p ||kα||^p. Integration by parts against the uniformly Lipschitz conditional pure cohort response (slotwise coupling with mean slot cost) gains 1/k. At k>2 all bounded pairs agree by degree, and a chart cosine test gives latent distance ≥c a/k. Optimize a≤c min(1,δ k/(B^p||kα||^p)) and use the denominator comparison: this is the published [known-budget common-step lower](https://github.com/Destopirow/open-math-notes/commit/eae3021deed8d5dc15ed2b107f17f0170dc65d78). For the blind R obstruction migrate a high-frequency cosine of amplitude c w from the true anchor to an equal-mass rival free chart j with baseline Haar on both, registering the latter at the nearest multiple of 1/k to s_j. Every pure row then agrees exactly. Bounded-pair baseline cost ≤C w ||k s_j||/k, latent distance ≥c w/k. Take w=c min(1,δk/||ks_j||) and use ||k a_j α||≤|a_j| ||kα|| to get R. A fixed integer multiple of k enforces k>2 and band interior without altering either envelope beyond fixed factors. Leave constant slack and perturb rival nodes in the bands to avoid rational-difference hyperplanes if necessary: at finite B, extra physical cost ≤CB times the perturbation, uniformly in cohort size. This is the earlier [rational migration and finite closure](https://github.com/Destopirow/open-math-notes/commit/bb3798bbaef4a2f2b5aa51e163e3a33db199c928). The lower alternatives do not multiply. The denominator criterion (3) follows by bounding each term of E_p separately, and for bounded partial quotients E_j(x)≍x^(1/(j+1)).

## Scope and provenance

Lagrange cardinal polynomials and their divided-difference null vector are classical; so are continued-fraction separation, Jackson smoothing and Parseval. [The three-node crossover](https://github.com/Destopirow/open-math-notes/commit/819c074a5850288ff27f853ebd9d6e8d5343571c) already proves m=3 and its one-gap lemma. Here the new ingredient replaces distant rival roots in the polynomial, gives a sharp failure of that three-node drift law at four or more nodes, realizes it in the stopped experiment, and uses rational-multiple dilation rather than partial-cluster preservation to obtain the common-step upper at every fixed m. A general noncommensurate partial collision need not be refocusable this way. Nothing here identifies unweighted zero-mass angles, sample complexity or the full finite-budget sharp rate for arbitrary correlated holding mixtures.

Run `node check-refocused-nodes.cjs`; fixtures check integer disk-node inequalities, exact complex unit-circle divided-difference cancellation and separated/focused gains. These are author checks, not the independent audit.
