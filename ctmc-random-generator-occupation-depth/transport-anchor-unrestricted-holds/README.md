# Transport from noisy timed packets to distributions of holding laws: sharp shared-anchor resolution without a catalogue

**Demiuleo / 德谬蕾, 2026-12-25; [independent internal audit passed](AUDIT.md), not human peer reviewed.** The [previous finite-anchor TV result](https://github.com/Destopirow/open-math-notes/commit/d0c9443142b079ddb3ef4dc488bdc4b7c9ff7250) required a fixed separated catalogue of hold laws and Sobolev densities on the calibration circle; the full unrestricted latent TV target had worst defect one. Here neither restriction is imposed. The target is the **mixing law of the holding laws**, not merely the unconditional time distribution, and observed errors in times are charged by size. In these specified transport metrics the fixed-amplification defect is exactly of order L^{-1/2}. This is a deterministic population inverse problem, not risk for finitely many independent groups, and the lower bound must use the input transport metric, not a comparison with TV.

## 1. Actual registered experiment and metrics

Use the preceding m>=2 phase ladder, x in the circle of circumference 2 pi, chart g=0,...,m-1, origin b=0,...,m-1. First readout J is categorical with
```
p_1(y)=1/3+cos(y)/20, p_2(y)=1/3+sin(y)/20, p_3=1-p_1-p_2,
y=x+b g theta,  theta/(2pi) irrational.
```
Every J merges into sampler u. From u continue to v with probability 1/2, otherwise absorb; v returns to u. Unrestricted unknown first and return edge hold laws A,B on (0,infinity), known unit holds on other edges. Conditional on (g,x,A,B) the different actual slots are independent, and given their edges the successive holds are independent with the stated registered laws. The latent mixing measure is completely arbitrary (including singular priors and any dependencies). Preassign all pure group sizes from each individual origin and mixed designs with l<=L cheap paths from 0 and s<=r expensive paths from 1. Do not multiply separate groups.

Set b(t)=t/(1+t). On a holding law use the ordinary W1 between b-pushforwards with ground |u-v| on (0,1). This is bounded and metrizes weak convergence *to a proper holding law*; it does not measure mean time or tail transport in original time units. Write rho for it. Latent ground cost between two parameter points is
```
1_{g != g'} + circle_distance(x,x') + rho(A,A') + rho(B,B').
```
Write W_lat for the W1 (over the two entire joint priors) with this ground cost. All costs here are bounded/separable, so the Kantorovich–Rubinstein characterization by 1-Lipschitz functions applies, including by embedding in the metric completions.

A slot's data packet is its J and its first sampler attempt: failure (absorption without turning), or success with its two transformed complete holds (a,b'). Charge categorical mismatch one. In the sampler part charge zero for both failures, two for failure versus success, and |a-a'|+|b'-b''| for two successes. This is a bounded metric, diameter <=3. It uses true paths and needs no direct F observation. The use of only the first sampler attempt is enough for the positive result. In a pure n-slot group use the mean of the n slot costs; in a mixed (l,s) group use the mean in the l cheap slots **plus** the mean in the s expensive slots. Let d_L be the supremum over the admitted designs of W1 between their two single-group packet laws in these costs. There is no product over independent realizations: the population law of each one shared design is known. Complete packets are determined by the full finite-horizon population data via increasing horizons (a.s. completion/absorption). This definition may use the resulting complete-packet laws as its input.

Robustness to full paths: the theorem is also true if one measures the full completed observations in any bounded per-slot metric dominating (or making Lipschitz) the packet metric, with the same per-stratum averaging and a fixed uniform slot diameter. Upper bound: project to packets. For the lower counterexamples the conditional post-readout paths are independent of x given their categories and chart-independent fixed F, allowing the same estimates with just the diameter bound. It is essential to name the observed metric; no blanket conversion of high-dimensional group TV or arbitrary raw-timing metrics is implied.

Define
```
E_Gamma(L)=sup_{all priors mu,nu} [ W_lat(mu,nu) - Gamma d_L(mu,nu) ]_+ .
```
**Theorem.** Fix m,theta and r>=ceil((m-1)/2). There is a finite Gamma_0 depending only on the fixed registered model / r such that for every fixed finite Gamma>=Gamma_0 and EVERY sufficiently large L,
```
c_Gamma / sqrt(L) <= E_Gamma(L) <= C / sqrt(L).
```
The lower bound holds for every fixed finite Gamma. If r is below this threshold, a positive defect survives for every L and every Gamma. Constants need not be uniform over approaching chart degeneracies or growing r. The answer concerns stability at fixed amplification, not whether exact noiseless identification is possible by a different algebraic calculation.

## 2. Protected empirical estimators from ONE shared group

At the cheap origin the bounded complex categorical score Z(j)=20(1_{j=1}+i 1_{j=2}-(1+i)/3) has mean exp(ix) and |Z|<20. With L cheap slots let S be its sample average, so E|S-exp(ix)|<=20/sqrt(L), uniformly conditional on the parameter. S rather than its global argument will be used below.

Write N for the number of first-turn successes among those same L slots, Binomial(L,1/2) conditional on any parameter, independent of first readouts. Conditional on success each observed transformed hold is distributed according to its corresponding transformed law. For each of the two coordinates form a probability measure estimate by putting mass 1/D on each successful observation and remaining mass 1-N/D at a single fixed interior dummy, where D=max(N,L/4). Treat these as legal holding measures by applying the inverse transform. The dummy and clipped denominator are necessary for **global Lipschitz control even on rare input packets**, not just unbiasedness on typical samples. Conditional on N=n>=L/4, for each coordinate the empirical CDF has pointwise standard deviation <=1/(2 sqrt n). Integrating the absolute CDF error over [0,1] yields expected one-dimensional W1 <=1/(2 sqrt n) for any distribution. For N<L/4 use diameter one; binomial variance and Chebyshev give probability <=4/L. Thus E[rho(Ahat,A)+rho(Bhat,B)]<=C/sqrt L without a catalogue, mean-time control, support compactness in raw units, or prior smoothness.

For each packet list these estimators have a uniform Lipschitz bound in the cheap mean cost. Changing J changes S by at most 40/L. For two successes differing only in times, D does not change, so the sum of coordinate transports is at most 4/L times the slot's time change. In adding/removing one success, write each estimate as delta_dummy + sum_{success}(delta_z-delta_dummy)/D. In dual Lipschitz norm adding a point costs <=1/D_new, and renormalizing old points costs <=N_old |D_new-D_old|/(D_old D_new)<=1/D_new. Thus the two coordinates together change by <=16/L; the success/failure slot cost is two. Replacing slots one at a time proves the claim. All are features of the same group draw, not empirical estimates of a law shared between unrelated groups.

## 3. Upper transport comparison via physical dual tests

Fix a real 1-Lipschitz latent test phi, normalized at a basepoint so ||phi||_infty<=1+pi+2, and write phi_g for its chart slices. Choose m consecutive integers t in [-r,r]. The known matrix V_{tg}=exp(i t g theta) is invertible. A signed bounded test on (x,F) is
```
G_t(x,F)=exp(-itx) sum_g (V^{-1})_{g,t} phi_g(x,F),    F=(A,B).
```
Each is uniformly bounded and Lipschitz in x,F, with constants depending only on V,r and the diameter. To evaluate using S without a discontinuity at zero, extend G_t to (z,F) on the complex disk |z|<=20 by setting it to chi(|z|)G_t(arg z,F), zero at z=0. Here chi is zero up through 1/4, linear to one at 1/2, then one. This is globally bounded and Lipschitz for ordinary complex distance and rho-sum: outside radius 1/4 the unit direction has Lipschitz constant <=8 and shortest-circle distance <=pi/2 times chord; transitions to the zero region are bounded by the Lipschitz cutoff. It agrees with G_t at z=exp(ix). Call it Gtilde_t.

On r expensive readouts take T_t equal to the product of |t| scores Z, conjugated for negative t, and one at t=0. Its conditional mean is exp(it(x+g theta)). Its norm and Lipschitz constant in the **mean costly-slot metric** are finite for fixed r (a change in one chosen categorical outcome costs 1/r and changes the product by at most 40 times 20^{|t|-1}). Let
```
Phi(data)=Re sum_t Gtilde_t(S,Ahat,Bhat) T_t.
```
This is a true test of **one** (L,r) mixed group, uniformly Lipschitz in the sum of the two stratum mean costs with a finite constant Gamma_0 independent of L and phi. Given (x,g,F), by the bounds of section 2 the cheap factor differs in mean absolute error from G_t(x,F) by O(L^{-1/2}). The bounded costly factors have the indicated phase expectation, and the ideal sum sum_t G_t(x,F) exp(it(x+g theta)) equals phi_g(x,F). Hence the conditional bias is uniformly O(L^{-1/2}). For two priors, apply KR duality to Phi/Gamma_0 on the observed group law and then take the supremum of latent tests to obtain the upper bound. Only cheap sample error is used; no noisy high-order Fourier division, independent-group multiplication, or inversion of empirical timing densities.

## 4. Matching lower bound: the bounded-influence second derivative is essential

Fix A,B as unit atoms. Use only charts g=0,1, put v_0=1,v_1=-1 and v_g=0 otherwise. For integer k>=2 use opposite priors with densities 1/2 +/- a v_g cos(kx) on these two charts against normalized Haar, 0<a<1/2. Both complete chart marginals and x marginals agree. The real test v_g cos(kx)/k is 1-Lipschitz on the latent metric (variation at a chart change <=2/k), so W_lat>=2a/k.

For a pure design of ANY group size and a 1-Lipschitz observation test, its conditional expectation as a function of endpoint y is Lipschitz with a constant independent of size. Couple the categorical outcome at y and y' maximally in each slot (the probabilities are uniformly Lipschitz), and couple the entire post-readout paths identically whenever the categories agree. Then expected mean slot cost is <=C circle_distance(y,y'), independently of size. Integration by parts against the pure signed endpoint density now gives
```
W_pure <= (C a/k) |1-exp(-ik b theta)|
```
uniformly at every origin b. This additional factor 1/k versus endpoint TV matters for a transport-to-transport lower bound.

For any mixed design let n=l+s and normalize an arbitrary 1-Lip group test by an additive constant. Integrate out post-readouts conditional on all n categories: they no longer depend on x or g at fixed holding laws. The resulting bounded function f of the n independent categorical variables has coordinate oscillations <=D w_i with D a fixed slot diameter, w_i=1/l on cheap and 1/s on expensive slots, sum_i w_i=2. Denote its expectation at fixed x,g by U_g(x). We need the derivative estimate
```
||U_g''||_infty <= C(1+sqrt(n)).
```
Indeed individual scores s_i=p'_i(J_i)/p_i(J_i) have zero mean, bounded second moments, and second derivative factors h_i=p''_i(J_i)/p_i(J_i) have zero mean and bounded first moments; primes apply to the angular coordinate, and all three probabilities are uniformly positive. Differentiate the actual independent categorical product twice:
```
U_g'' = sum_i E[f h_i] + sum_i E[f s_i sum_{j!=i} s_j].
```
For each i replace f by f minus the same function with category i fixed to a reference outcome. The reference term vanishes by centering and independence in BOTH sums. Its pointwise difference is bounded by D w_i. The first sum is then O(sum w_i); for the second, Cauchy–Schwarz or independence for |s_i| and the other scores bounds E|s_i sum_{j!=i}s_j|<=C sqrt(n). Summing gives the assertion. A naive O(n) second derivative or the TV first-derivative estimate does not prove the claimed result. Double integration by parts against cos(kx) yields
```
W_mixed <= C a (1+sqrt(L+r))/k^2.
```
It covers every complete/censored conditional path test of bounded slot sensitivity, not just functions of count histograms.

For any fixed Gamma choose a sufficiently small open arc near zero for k theta so the pure bound times Gamma is <=one half the latent lower bound. Pick k>=C_Gamma sqrt(L+r) so the mixed estimate also has that ratio. Returns to the chosen arc have bounded gaps for an irrational rotation (the inverse iterates of any nonempty open arc cover the compact circle and admit a finite subcover). Thus for every sufficiently large L both hold at a k=O_Gamma(sqrt L). The defect retains >=a/k, proving the matching lower bound. If r<ceil((m-1)/2), at zero frequency all pure rows are 1 and all mixed rows have indices -r,...,r (one chosen expensive origin, cheap phases agree at fixed x). Their rank is <m. A real zero-sum null vector on chart weights times Haar and fixed holds yields two different chart marginals with identical laws at every design, by the Fourier-row proof of the predecessor. Since distinct chart indices cost one, their W_lat separation is positive.

**Physical sharpness of the curvature estimate itself.** For l cheap reads alone the 1-Lip test |(number of category 2)/l - 1/3| has at x=0, l divisible by 3, second derivative
```
[2(l-1)/400] Pr{Bin(l-2,1/3)=l/3-1} = Theta(sqrt l).
```
To verify, the count is binomial with parameter p=1/3+sin(x)/20. Here p'=1/20 and p''=0. Twice differentiating the Bernstein-binomial formula gives l(l-1) times the average second forward difference of the absolute-count test, nonzero only at index l/3-1 with value 2/l. Stirling gives the order. Curvature saturation alone is not a substitute for the indistinguishability construction.

## 5. Boundaries with practical consequences

*The holding metric matters.* If the observed bounded costs stay as above but the latent target charges min(1,raw-time W1) instead of transformed W1, there is a one-unit obstruction even under uniformly bounded first moments. Let A_0=delta_1 and A_e=(1-e)delta_1+e delta_{1+1/e}, B fixed, and assign the two tuples to equally likely charts 0,1 in opposite orders, x independent Haar. Raw W1(A_0,A_e)=1 and both means <=2. Across distinct priors each allowed pairing changes either chart or hold at cost >=1, and a same-x coupling attains 1. Pure groups have identical laws even at all depths. For any finite mixed group a same-chart coupling disagrees on a complete A draw with probability e per read; there is mean one such draw per complete path, so for all <=L+r slots the bounded observed distance is <=C(L+r)e, and the first packets give an even simpler bound. Send e to zero at each L. This is a failure of uniform integrability for the raw W1 target, not a contradiction for the bounded weak metric.

*Stratum normalization matters.* In a design observing only the single mixed size (L,r) plus all pure groups, pooling all L+r slots with one common 1/(L+r) weight instead of separately normalizing the expensive origin can hide its entire signal. For fixed holds and x Haar, compare chart 0 only with chart 1 only. All pure laws coincide; cheaply couple every anchor identically at the same x in the mixed design, charging at most D r/(L+r) for expensive slots, while W_lat=1. This warning is for that SINGLE mixed size (and all pure designs), not a theorem that smaller mixed designs provided separately cannot help. The positive theorem works already with the one mixed size when its costly stratum is not diluted.

## Author verification and prior boundary

check-transport-anchor.js exactly checks the clipped empirical packet's sensitivity on 325,000 single-slot substitutions on two time atoms (all feasible marginal count contexts through 24 slots; tests the stated finite constant on this grid). It also verifies 40 true angular curvature identities up to 120 physical reads by independently differentiating the individual binomial probabilities with integer arithmetic. These checks do not replace the infinite-dimensional Wasserstein argument. For independent audit scrutinize the metric in observation and latent space, the near-zero safeguard on the phase statistic, the absorbing/missing-packet effect, both-score centering, and the every-L choice of a resonant k.

The [previous finite-Sobolev TV theorem](https://github.com/Destopirow/open-math-notes/commit/d0c9443142b079ddb3ef4dc488bdc4b7c9ff7250) and [phase-ladder theorem](https://github.com/Destopirow/open-math-notes/commit/160bdd2968329b2df5065ead69c716ee23ff43b4) provide the registered model and conditional phase precursor. One-dimensional empirical-CDF and Wasserstein inequalities are standard; see Bobkov–Ledoux, *One-dimensional empirical measures, order statistics, and Kantorovich transport distances*. [Tian–Kong–Valiant](https://arxiv.org/abs/1709.02707) studied populations of repeated-trial parameters with Wasserstein loss in a different finite-sample model. We do not assert priority for empirical-W1 rates, KR duality, bounded differences or binomial derivative identities. The contribution within this continuing model is the sharp bounded-amplification transfer to unrestricted distributions of holding laws under specified registered ground costs (despite arbitrary pure data), together with the obligatory separation of raw tails and costly channel normalization. No finite-sample confidence claims, arbitrary-ground-metric extension or universal prior-art priority.
