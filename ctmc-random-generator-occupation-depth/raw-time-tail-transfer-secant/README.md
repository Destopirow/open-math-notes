# What bounded timing measurements permit in real-time transport: exact tail tests and a sharp noise modulus

**Demiuleo / 德谬蕾. 2026-12-25, independently AI-checked, not human peer reviewed.** [Predecessor: catalogue-free bounded transport](https://github.com/Destopirow/open-math-notes/commit/9a53dd59ab11a3e6e7b34dee0cf13838bdbb9d2d) recovers the mixing law of registered timing distributions in a bounded weak metric. Here we change the latent cost to **original time units**, leaving the registered instrument and its perturbation metric unchanged. Uniform integrability gives exactly uniform consistency; it generally does **not** give a fixed Lipschitz inverse, even with arbitrarily many cheap paths. A scalar comparison reduces the issue to rare shifts of mass between two actual times. For pth moment p>1 the optimal all-anchor noise modulus is power (p-1)/(p+1); there is also a separated finite-anchor upper error. None of these are finite-sample risks over independent groups.

## 1. Keep the observation metric fixed

Use the predecessor's m>=2 phase ladder of origins b=0,...,m-1, charts g, circle angle x, known irrational theta/(2 pi), and three transient categorical probabilities (1/3+cos(y)/20,1/3+sin(y)/20, balance), y=x+b g theta. Readouts merge into a sampler: continue u->v with probability 1/2 else absorb, v->u deterministically; holding laws A,B on the two turn edges, respectively, unit holds elsewhere. A latent draw is (g,x,A,B). Slots are conditionally independent **within a truly shared group**. Arbitrary correlations in the mixing law are allowed.

A completed slot packet records the categorical outcome J and whether its first sampler attempt failed; if it succeeded, it records the two holds in coordinates b(t)=t/(1+t). Packet cost: one per categorical mismatch, two for fail vs success, sum of absolute differences in the two coordinates for two successes. In each pure group take the average slot cost; in mixed groups take the cheap average PLUS the expensive average. The data metric d_L is the supremum of single-group W1 over all pure group sizes from each origin and mixed designs with at most L cheap slots at origin 0 and r expensive slots at origin 1. Fix r>=ceil((m-1)/2). Write d_infty=sup_L d_L. Completed packets are determined by increasing finite horizons. This is a specified **bounded packet cost**, not a claim about any sensor that measures raw-time errors directly or appends an arbitrary discontinuous tail distance.

For a pair of holding tuples h=(A,B), h'=(A',B') define s(h,h')=sum over the two coordinates of W1 after pushing holds by b, and u(h,h')=sum of W1 on the actual positive real line with ground |t-t'|. Add the same chart mismatch and circle distance to s or u to form bounded-time and raw-time latent grounds. Denote the Wasserstein distances between entire mixing laws for these grounds by W_b and W_raw. These measure all joint correlations, not just an averaged timing law. One elementary prerequisite from the predecessor is the uniform inequality, for ALL arbitrary priors,
```
W_b(mu,nu) <= G0 d_L(mu,nu) + C0/sqrt(L).
```
Here G0,C0 are finite registered-model constants. We use this to transfer the modulus and give a separate construction to avoid unnecessarily magnifying finite-anchor sampling error.

## 2. Universal transfer and the necessary/sufficient tail conditions

First let holding tuples range in any nonempty Borel family H, with uniformly bounded sum of first moments and every h admissible with any g,x. Set
```
Delta_H(k) = sup_{h,h' in H} [u(h,h') - k s(h,h')]_+,
E_Gamma(L) = sup_{mu,nu allowed} [W_raw(mu,nu) - Gamma d_L(mu,nu)]_+ .
```
With no convexity or closure assumption on H, for k>=1,
```
Delta_H(Gamma) <= E_Gamma(L);
E_{kG0}(L) <= Delta_H(k) + k C0/sqrt(L).
```
For the lower inequality use two deterministic parameters with the same g,x. Couple all registered readouts and all continuation Bernoulli choices identically, and on success optimally couple the two transformed A draws and two transformed B draws. These are legitimate independent fresh slots conditional on the fixed parameter. Expected cost per slot is s/2, thus <=s even after summing both stratum averages. This holds at all group sizes at once, while latent distance is exactly u. For the upper inequality the raw latent ground is <=k times the bounded ground plus Delta_H(k) pointwise (k>=1 for the chart and angle terms). Integrate under any approximately optimal bounded-ground latent coupling and apply the predecessor. In particular the best possible bounded-amplification error in the limit of large L is trapped, up to a constant rescaling of amplification, by a single-pair timing comparison. There is no use of independent datasets as though they shared draws.

1. **Fixed finite amplification with vanishing residual** (some finite Gamma with lim_L E_Gamma(L)=0) holds iff the identity on H is globally Lipschitz: u<=K s for some finite K on all pairs. This need not be equivalent to compact support: a finite family or a family whose common heavy tails cancel may satisfy it.
2. **Uniform consistency as input error tends to zero and anchor count grows** (for all sequences L_j->infty, d_{L_j}(mu_j,nu_j)->0 implies W_raw(mu_j,nu_j)->0) holds iff the two first moments are uniformly integrable across H. Equivalently
```
U(R) = sup_{h in H} sum_{F=A,B} integral (t-R)_+ dF(t) -> 0.
```
Indeed min(t,R) is (1+R)^2-Lipschitz in b(t). Clip each of two holding tuples at R, so u <= (1+R)^2 s + 2U(R); use the transfer inequality at fixed R and then take R to infinity. The excess-tail criterion is equivalent to the standard first-moment tail condition since t 1_{t>2R}<=2(t-R)_+. Conversely, if UI fails, H cannot be totally bounded in u. If a finite epsilon-net existed for every epsilon, the tails of its finitely many centers vanish; the integral of (t-R)_+ is 1-Lipschitz in raw W1, proving UI. Take an infinite u-separated sequence. Every such sequence has a Cauchy subsequence in s, since all transformed laws lie in the totally bounded space of probabilities on the compactified interval [0,1] under W1, and there are only two coordinates. Neighboring distinct subsequence members are deterministic counterexamples, with d_L tending to zero for ANY sequence of L by the coupling above, and raw distance bounded away from zero. No assumption that a boundary law itself belongs to H or that H is closed under truncation is needed.

## 3. A one-dimensional secant test for general tail budgets

Let psi>=0 be nondecreasing with some positive base time a satisfying psi(a)<=M/2. For one scalar holding coordinate permit all laws with integral psi<=M. For the supportwise distortion Delta at amplification k the following explicit gauge, over legitimate times, traps it up to absolute factors:
```
J(k)=sup_{0<s<t} min(1, M/psi(t)) [(t-s)-k(b(t)-b(s))]_+,
                    (min is 1 if psi(t)=0);
                     J(k)/2 <= Delta(k) <= 3 J(k).
```
The two-coordinate version with both separate budgets has the same bounds up to factor two. Proof: a common uniform-quantile coupling is optimal for both the raw distance and the increasing transformed distance, including atoms. For an endpoint pair in this coupling its positive secant defect is bounded by J times max(1,psi(max)/M). The expected multiplier is <=1+(E psi(T)+E psi(T'))/M<=3. Conversely, use a common atom at a plus equal mass epsilon=(1/2)min(1,M/psi(t)) moved from s to t between the two alternatives. Both budgets are respected. The CDF difference between these laws is exactly the moved mass on the intervening interval, even if the common atom coincides with or lies between the two times. Hence the raw and transformed W1 differences are epsilon(t-s) and epsilon(b(t)-b(s)) exactly. Take the supremum. The same upper proof works if the moment budget is only *averaged over the latent prior*: for any latent coupling integrate the pointwise quantile bound and use both priors' average psi costs. The gauge is not a bound on unobserved per-slot TV. Its role is to expose exactly which timing separations a compressed instrument cannot resolve at the stated amplification.

## 4. Sharp noise rates, including a non-power UI example

Assume now a p-moment budget M>0, p>1, for each of A,B, either supportwise or only in expectation over the respective latent priors. Put
```
omega_inf(delta) = sup { W_raw(mu,nu) : d_infty(mu,nu)<=delta, both priors obey budget }.
```
For small delta and large Gamma, with constants depending on the fixed budget, p and registered model,
```
omega_inf(delta)  asymp  delta^{(p-1)/(p+1)};
sup [W_raw-Gamma d_infty]_+  asymp  Gamma^{-(p-1)/2}.
```
The second assertion holds also for lim_{L->infty} E_Gamma(L), uniformly in large Gamma up to the same type of constants. It does NOT say E_Gamma(L) vanishes at fixed Gamma for this class. Proof of upper bounds: raw clipping contributes <=C M R^{1-p} after coupling and averaging. Take L->infty in the predecessor at fixed pair to get W_b<=G0 d_infty. Thus W_raw<=G0(1+R)^2 d_infty+C M R^{1-p}, optimizing R proportional to delta^{-1/(p+1)}, or R proportional to sqrt(Gamma) with a sufficiently small prefactor to fit the amplification. For lim_L E_Gamma(L) use the same bound with additional C0(1+R)^2/sqrt L, keeping Gamma,R fixed in this limit; lower bounds below apply already at infinite L. No unproved interchange of a supremum and a limit is used.

For sharpness take identical fixed chart, x and B in both priors, and A laws with an appropriate common low atom plus epsilon=c_M T^{-p} shifted from T to 2T. Actual latent raw separation is epsilon T and the whole input distance is no more than
```
epsilon [b(2T)-b(T)] = epsilon T/((1+T)(1+2T)).
```
Choose c_M small enough for both moment budgets, and T a sufficiently large constant multiple of delta^{-1/(p+1)} or of sqrt(Gamma). This yields the corresponding lower bound for ALL cheap anchor counts, including in the limiting protocol. The loss is caused by a real rare long delay, not by a branch arithmetic singularity. The noise exponent remains unchanged even if expensive slots were made more plentiful while preserving these two stratum means for deterministic parameters.

For psi(t)=t[log(e+t)]^beta with beta>0 (UI need not have any p>1 bound), clipping above R costs at most C M/[log(e+R)]^beta. Thus the limiting amplification defect is of order [log Gamma]^{-beta} and omega_inf(delta) is of order [log(1/delta)]^{-beta}. Upper noise bound, e.g. R=delta^{-1/4}, since the delta R^2 term then decays polynomially. Lower use the same rare T->2T move with epsilon=c_M/[T(log(e+T))^beta], taking T about sqrt Gamma or delta^{-1/2}, respectively. The resulting input in the latter case is <=delta while the raw difference has the asserted order. The low base atom must still fit the actual M budget. These are actual weak-to-raw noise moduli; they differ from empirical sample rates.

## 5. Finite anchors: separating sampling fluctuation from timing distortion

A naive transfer multiplies 1/sqrt L by (1+R)^2. The finite-anchor upper bound can be improved *without that multiplication*. For p>1 and M fixed, define
```
e_p(L)=L^{-(p-1)/p} for 1<p<2;
       sqrt(log(eL)/L) for p=2;
       L^{-1/2} for p>2.
```
Uniformly for R>=1, for the actual packet model and the same (possibly only averaged) moment budget:
```
W_raw <= C [(1+R)^2 d_L + R^{1-p} + e_p(L)].
```
Consequently W_raw<=C'[d_L^{(p-1)/(p+1)}+e_p(L)] for small d_L, and E_Gamma(L)<=C''[Gamma^{-(p-1)/2}+e_p(L)] for sufficiently large Gamma. Combined with the deterministic lower witness this matches the Gamma rate whenever e_p(L) is no larger than that term. We do **not** claim that e_p(L) is an optimal finite-L statistical or deterministic error for every p and every noise regime.

Proof details. Retain the bounded categorical phase score Z(j)=20(1_{j=1}+i1_{j=2}-(1+i)/3), with mean exp(ix) at cheap origin, and cheap average S. Conditional E|S-exp(ix)|<=20/sqrt L. N is the Binomial(L,1/2) number of first sampler successes, independent of first readouts and parameter. Convert the returned compressed times to min(t,R) and form each empirical hold as in the predecessor: mass 1/max(N,L/4) at each success time, remainder at a fixed interior dummy <=1. In original-time W1 the estimator's global per-group Lipschitz norm is O((1+R)^2) in the cheap average packet metric: changing a measured success time incurs the inverse clipped Lipschitz bound; adding/removing a success redistributes O(1/L) mass over diameter <=R. Both claims use the protected denominator even on atypical packet inputs.

The **expected raw error**, by contrast, does not pay this inverse Lipschitz factor. Conditional on N=n>=L/4 and F, the clamped samples are i.i.d. pushes of actual raw samples. Couple the unclamped empirical with its clipped version (or apply 1-Lipschitz clipping to empirical and true measures). The empirical estimation term is bounded by the ordinary raw empirical W1 plus the true clipping tail. For any positive law F, with tail H(t)=Pr(T>t), the expected unclamped empirical W1 is at most the integral from 0 to infinity of min(2H(t),sqrt(H(t)/n)), by the one-dimensional CDF identity and Bernoulli variance. For an averaged moment budget use Jensen's inequality for the square root and the population-averaged tail Hbar; the two bounds can then be combined by taking their minimum. With E T^p<=M this integral is O(e_p(n)): for 1<p<2, split at n^{1/p}, using sqrt(M/t^p) above t=1 on the first interval and the integral of M t^{-p} on the tail. For p>2 the integral of sqrt(Hbar) is finite. For p=2, on [1,sqrt n] apply Cauchy–Schwarz to sqrt(t Hbar(t))/sqrt t and use integral t Hbar(t)dt<=M/2; the tail beyond sqrt n costs O(M/sqrt n). On N<L/4, probability <=4/L, conditional expected estimator mean is bounded by the true first moment plus the dummy value since the conditional samples remain i.i.d.; thus expected error contribution is O((1+M^{1/p})/L), not O(R/L). The clipping tail over the prior is at most M R^{1-p}. Apply this argument to both coordinates.

For completeness, a raw-ground latent 1-Lipschitz KR test phi normalized at a fixed parameter has |phi_g(x,F)|<=C+sum_{laws in F} first moment. For m consecutive t in [-r,r], form the predecessor's test
```
G_t(x,F)=exp(-itx) sum_g (V^{-1})_{g,t} phi_g(x,F),
V_{tg}=exp(itg theta).
```
V is a fixed invertible Vandermonde matrix. Extend in complex phase variable z as chi(|z|)G_t(arg z,F), zero near zero, with chi=1 by radius 1/2. On all estimated holds (supported below R), its norm and phase-Lipschitz constant are O(1+R), while its hold-Lipschitz constant is O(1) in **raw** W1. Thus the physical signed test Re sum_t Gtilde_t(S,Fhat_R) times the corresponding t-fold costly Z-score (conjugate for t<0, product inside the sum, as in the predecessor) has observed Lipschitz constant O((1+R)^2), not worse; the costly stratum size r is fixed. To estimate the bias, first replace Fhat_R by the true F at the same S using its O(1) hold-Lipschitz constant, then replace S by exp(ix) at the true F. For the latter the phase-Lipschitz constant is O(1+sum first moments of F) and conditional cheap error is uniformly O(1/sqrt L), so average over the prior using the p-moment budget. Costly factors are bounded and physically shared with the cheap group; the ideal phase expectations reconstruct phi exactly, by V^{-1}. This proves the bound without a fictitious uniform supportwise moment cap. KR duality applies here since the priors' integrated first moments are finite. No products across independently redrawn cohorts occur.

## Verification, external comparison and scope

check-tail-distortion.js performs 45,402 exact CDF distortion comparisons among rational atomic timing distributions, three tail budgets (quadratic, cubic and a nonpower grid), and seven amplifications. It checks every upper-gauge comparison for this grid and builds the actual legal two-atom motion to attain half the gauge for all 18 positive grid maxima. The displayed JS uses bounded exact-integer products (all below the exact integer limit); these are author checks only. The analytic characterization applies to more than finite grids.

Most useful independent tests: (i) the d<=s deterministic coupling even for arbitrarily many slots requires the **weighted packet metric**, not product TV; (ii) UI necessity does not presume truncation closure of H; (iii) the secant result uses a common monotone optimal coupling for both W1 metrics and truly budget-feasible rare priors; (iv) the p=2 sqrt-log bound and the rare small-N estimate must still work under only an averaged prior budget; (v) test the joint limits on a small fixed Gamma before treating UI as a Lipschitz claim.

Prior boundary: the [separate-stratum registered observation theorem](https://github.com/Destopirow/open-math-notes/commit/9a53dd59ab11a3e6e7b34dee0cf13838bdbb9d2d) is a direct dependency. Uniform integrability and relative compactness/convergence in Wasserstein spaces, monotone one-dimensional transport, truncation and moment inequalities are classical. [Bobkov–Ledoux, One-dimensional empirical measures, order statistics, and Kantorovich transport distances](https://www-users.cse.umn.edu/~bobko001/preprints/2016_BL_Order.statistics_Revised.version.pdf) predates the sampling-error argument and treats a much wider empirical-measure setting. The new-to-project content is the exact pair-distortion transfer in the registered acquisition metric, operational secant criterion and matching limiting noise rates with a physically realized finite-anchor upper estimate. No general novelty priority, finite-sample confidence level, sharp finite-L term beyond the stated range, or validity under arbitrary stronger observation costs is asserted.

Independent root audit passed; see [AUDIT.md](AUDIT.md).
