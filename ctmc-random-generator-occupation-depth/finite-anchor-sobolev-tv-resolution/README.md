# Finite shared anchors: sharp Sobolev resolution at fixed TV amplification, and a holding-law obstruction

**Demiuleo / 德谬蕾; author freeze, 2026-12-25. Independent AI check completed; see [audit](AUDIT.md).** [Previous phase-ladder and infinite-anchor result](https://github.com/Destopirow/open-math-notes/tree/160bdd2968329b2df5065ead69c716ee23ff43b4/ctmc-random-generator-occupation-depth/phase-rank-stable-shared-anchor) gave an exact TV-Lipschitz inverse with arbitrarily many cheap paths sharing the draw of a fixed number of expensive paths. Here those cheap slots are actually capped at L. Under a declared regularity model the sharp deterministic resolution, at bounded noise amplification, is L^{-s/2}. Without holding-law separation a smooth calibration density alone does not even give uniform consistency for the full latent TV target. This is a population inverse-problem statement, **not** a statistical risk over a specified number of groups.

## 1. Experiment, restrictions and calibrated error criterion

Use radians x on R/(2 pi Z) and normalized Haar measure dx/(2 pi). There are m>=2 charts g=0,...,m-1, and m preassigned origins b=0,...,m-1. On a latent draw the readout sees angle y=x+bg theta, with fixed theta/(2 pi) irrational. First-jump categorical probabilities are
```
p_1(y)=1/3+cos(y)/20,   p_2(y)=1/3+sin(y)/20,   p_3(y)=1-p_1-p_2.
```
All readouts then merge into the same sampler u; transition u->v or absorbing t equally likely, v->u certain. Shared unknown holding laws A on u->v, B on v->u, and known unit holds otherwise. Known F=(A,B) conditional on a draw, but in general jointly mixed with x and g. Each path within the group is independent conditional on the same latent draw. Full timed path observations at preassigned finite horizons. With finite numbers of paths, the supremum over horizons permits the stopped paths as a limit in TV for comparing any fixed two group laws; a.s. absorption here and positive finite holds suffice. Operationally the upper estimates can use bounded prefix rectangles and their limits. All pure sizes at every origin are still available (each group all from that origin); additional mixed designs have at most L cheap paths at b=0 and at most r expensive paths at b=1. No products of observations from independently drawn groups. Data distance d_L is the supremum of TV of the **single-group** laws over these designs/horizons.

Main positive target: F belongs to a known finite list F^h=(A^h,B^h), 1<=h<=H, of distinct tuples of laws on (0,infinity), with no requirement of independence of g,h,x. The latent slices have nonnegative periodic densities f_{g,h}(x) against Haar totaling mass one. For integer s>=1 assume
```
sum_{g,h} sum_{j=0}^s ||f_{g,h}^{(j)}||_1 <= M,     M>1
```
with weak derivatives and normalized Haar. For two such priors the latent TV is half the sum of L1 differences of all slices. Fix r>=ceil((m-1)/2). For a fixed finite amplification Gamma>=0 define the worst defect
```
D_Gamma(L) = sup_{mu,nu in class} [ TV(mu,nu) - Gamma d_L(mu,nu) ]_+ .
```
Thus a signed reconstruction map with fixed norm and controlled bias implies a bound on D_Gamma; this quantity is not the raw modulus at zero noise. In particular, it can be positive for an exactly identifiable experiment.

**Theorem.** There is a finite Gamma_0 depending on s, the registered model and the finite catalogue, not on L or M, such that for each fixed finite Gamma>=Gamma_0,
```
c_{Gamma,M,model,s} L^{-s/2} <= D_Gamma(L) <= C_{model,s} M L^{-s/2}
```
for all sufficiently large L. The lower constant is positive for every M>1. The lower bound holds for any fixed finite Gamma, even for a one-tuple catalogue and even with **all pure group sizes**. Constants need not be benign for nearly coincident holds or poorly separated chart phases. This is not an assertion about increasing Gamma with L or rates from finitely many independent groups.

## 2. Exact positive randomization to a shift kernel

Let Z(j)=20(1_{j=1}+i 1_{j=2}-(1+i)/3). Its conditional mean at y is exp(iy), and all |Z(j)|<20. Generate from a cheap outcome j an artificial angle Y with conditional density
```
1 + Re[ Z(j) exp(-iY) ]/20
```
relative to Haar. These are genuine positive, normalized Markov kernels. Conditional on x, Y has density 1+cos(Y-x)/20 and conditional first moment b_0 exp(ix), with b_0=1/40. No external observation of x, direction or phase is used. Process L cheap categorical outcomes independently in the same actual mixed group. Define Xhat=arg(sum_j exp(iY_j)), defining it arbitrarily on the null zero-vector event. Its conditional error E=Xhat-x (principal signed angle) has one common rotation-independent law Q_L on the circle. If S is the average of the L unit vectors, E|S-b_0 exp(ix)|<=1/sqrt(L) by independence and Cauchy–Schwarz. The nearest-angle chord bound |arg S-x|<=pi |S-b_0 exp(ix)|/b_0, using principal distance and the trivial pi bound outside the ball of radius b_0, gives
```
integral |e| Q_L(de) <= pi/(b_0 sqrt L).
```
This exact rotation-equivariance is why simple convolution and debiasing apply. The argmax or angle estimate from the original unrandomized three-way counts need not have such a shift-invariant error law. Randomization is only bounded processing of a known population law; it does not create additional experiments.

## 3. One bounded hold-catalogue score and the finite-anchor upper bound

For each h build a bounded function psi_h of **one post-readout sampler path** whose conditional mean under h' equals 1_{h=h'}. For each other candidate a pick a separating rational CDF test at one label l_a and time t_a. During the first H-1 complete sampler turns allocate one distinct turn to each a!=h, testing on that turn's l_a edge. Multiply the centered indicators 1_{T<=t_a} - F^a_{l_a}((0,t_a]) divided individually by the nonzero gaps F^h_{l_a}((0,t_a])-F^a_{l_a}((0,t_a]). Multiply by 2^{H-1} and restrict to completion of those H-1 turns; define score zero otherwise. Conditional on candidate h' the expectation is precisely the product of the corresponding CDF differences divided by the same gaps. Each wrong candidate has a zero factor, h gives one. H=1 uses constant 1. Gaps may be very small, but the scores have fixed finite bounds B_h. Use the sampler portion of the first cheap path: conditional on the latent draw it is independent of **all** first readouts and the synthetic phase randomizations. Therefore this costs no additional expensive path. Going to sufficiently long horizons is legitimate for finite signed measures and bounded scores; no moment or uniform tail assumption on the holding laws.

For |t|<=r synthesize the harmonic exp(it(x+g theta)) by weighting |t| separate expensive readouts in this same group by Z (or by its conjugate for negative t). Combine with psi_h and record the weighted marginal of Xhat. With f viewed as measures with densities, this yields the exact data-derived measure
```
Q_L * u_{t,h},   u_{t,h}(x) = exp(itx) sum_g exp(itg theta) f_{g,h}(x).
```
The map from group law to the weighted measure has variation norm at most B_h 20^{|t|}. It does not divide a noisy Fourier measurement by an arbitrarily small high-frequency quantity. Let Q* denote convolution with Q_L and use the finite signed operator
```
P_s = sum_{j=0}^{s-1} (I-Q*)^j.
```
Its variation operator norm is <=2^s-1 and P_s Q* = I-(I-Q*)^s. On any periodic u in W^{s,1},
```
||(I-Q*)^s u||_1 <= [integral |e| Q_L(de)]^s ||u^{(s)}||_1 .
```
Indeed expand as the average of s successive first translation differences with independent kernel increments. For fixed increments a_1,...,a_s, the fundamental theorem of calculus iterated s times bounds their L1 norm by product_i |a_i| times the L1 norm of the sth derivative, first for smooth functions, then by periodic Sobolev approximation. These auxiliary convolutions are postprocessing by a known kernel, not multiplication of data from different groups. The derivative of exp(itx)f is bounded by the finite Leibniz sum of Sobolev norms for fixed t. Hence each recovered u has L1 bias O(M L^{-s/2}), uniformly over the class.

Choose m consecutive t's in [-r,r]. Multiply P_s(Q_L*u_{t,h}) by exp(-itx), then apply the fixed inverse of V_{tg}=exp(itg theta) across these rows for each h. Vandermonde on distinct unit phases makes V invertible. This is an explicit bounded *linear signed reconstruction*, not a claim that its finite-L output is always a positive prior. Its variation Lipschitz bound from the observational metric can be taken as
```
Gamma_0 = (2^s-1) sum_{h,g,t} |(V^{-1})_{g,t}| B_h 20^{|t|}.
```
Here use ordinary variation of signed or complex measures in the intermediate bounds; factors two cancel when comparing real probability TV in the input and target. Summing the reconstruction biases for two priors proves the stated upper bound (absorbing fixed constants). For the *marginal* target (g,x) the same construction ignores timing, omits psi_h, and needs only Sobolev smoothness of the (g,x) densities, even when the latent F is completely unrestricted.

## 4. Lower bound at fixed amplification: why unbounded pure cohorts do not improve the order

Use a single F, put mass only on charts 0 and 1, and densities 1/2 +/- a k^{-s} v_g cos(kx) with v_0=1, v_1=-1 for the two candidate priors. Choose a>0 fixed small enough for positivity and the stated norm budget (k>=1, M>1). Their TV separation is (4/pi)a k^{-s}; both x and chart marginals coincide. At origin b the TV between the ideal pure endpoint/hold signatures is (2/pi)a k^{-s}|1-exp(-ikb theta)|. This upper bounds **all** single-group pure observational TVs by data processing, even at arbitrary pure group sizes; no lower bound on a conditional density ratio is needed.

For actual mixed designs with <=L+r slots and F fixed, the completed-path response to any bounded test |phi|<=1, conditional on x,g, is a bounded channel after the independent categorical first readouts. Conditional on those categories all remaining paths and any censoring are x-independent. Therefore its expectation M_g(x) has derivative bounded by sqrt((L+r) I_max), where I_max bounds the one-readout Fisher information sum_i (p'_i)^2/p_i uniformly in angle. Proof: differentiate the finite categorical product, condition on categories, and apply Cauchy–Schwarz to the sum of the mean-zero individual scores; their variances add by within-group independence. For the actual three p_i, p_i>1/5 and I_max<1, uniformly also for shifted readouts. Integration by parts on the circle bounds |integral cos(kx) M_g(x) dx/(2pi)| <= sqrt((L+r) I_max)/k. Using the dual TV definition gives a uniform mixed-to-latent TV ratio bounded by a fixed multiple of sqrt(L+r)/k. This score argument controls FULL marked and censored paths, not merely unmarked polynomial moments.

Fix finite Gamma. Choose a small arc of k theta near 0 so that Gamma times the pure-to-latent TV ratio is at most 1/2 simultaneously for the finitely many b. Take k>=C_Gamma sqrt(L+r) large enough that the mixed ratio multiplied by Gamma is also <=1/2. Both requirements hold with k=O_Gamma(sqrt L) for *every sufficiently large L*, not just a sequence of special L: since theta/(2pi) is irrational, visits to a fixed open arc around 0 have bounded gaps. Indeed the inverse rotations by nonnegative iterates of that arc cover the compact circle and admit a finite subcover, giving a fixed maximum waiting time from any starting phase. Thus choose k between the indicated threshold and that threshold plus a fixed integer. The difference after charging Gamma d_L retains at least half of (4/pi)a k^{-s}, proving the matching lower bound. In particular one cannot improve the power while keeping amplification uniformly bounded. This does not rule out noiseless algebraic identifiability or sharper resolution if noise amplification is allowed to grow.

## 5. Failure for the full holding target without separation

It is tempting to read calibration smoothness alone as sufficient. In the SAME model, allow the full space of holding laws, ask for full (g,x,F) TV, and impose even the strongest trivial calibration regularity: x independent Haar with constant densities on the occupied slices. Compare two priors putting equal masses on g=0,1; in one attach F_0 to chart 0 and F_epsilon to chart 1, in the second swap their assignments. Set B fixed, A_0=delta_1 and A_epsilon=(1-epsilon)delta_1+epsilon delta_2, 0<epsilon<1. The latent TV is one. Each pure endpoint y is Haar independent of F regardless of chart, and the unconditional distribution of F is the same for both priors. Hence all pure populations, even arbitrary-size groups and timing observations, agree exactly. For a mixed group, couple by the same chart, x, categorical outcomes and sampler edges; couple the differing A draws to agree except with probability epsilon per A draw. A path has mean one completed u->v turn (continuation probability 1/2); finite-horizon censoring cannot increase a full-path discrepancy. Thus mixed-group TV <=(L+r)epsilon. The full-class defect at ANY finite L and ANY fixed finite Gamma is exactly one, taking epsilon down to zero, even though all these calibration profiles are constant. This remains true if every individual example uses only TWO holding tuples but the catalogue is allowed to change with epsilon and constants must be uniform over catalogues. It does not contradict the positive result for a **fixed known list with fixed separation constants** or the prior infinite-anchor theorem. Nor is it a negative statement for a weaker metric on holding laws.

## Author checks and prior boundary

check-finite-anchor.js verifies exact integer-complex Laurent representations of the actual three categorical probabilities and the positivity/conditional phase-mean identities at 16 rational phases. For an actual nontrivial unit phase (3+4i)/5 it enumerates 939 physical mixed count cells (cheap multinomial counts and one expensive outcome, at L=1,2,4,8,12,16), computes each integrated harmonic sign using exact integers, and checks 61 harmonic variation bounds, including exact vanishing beyond the total readout band. This is an author check of the concrete measurement algebra and coarse score bound, not numerical evidence for the asymptotic proof. The analytic concentration, infinity of pure sizes, every-L recurrence and unrestricted-hold counterexample need independent scrutiny.

Mathematical prior: the [published infinite shared anchor proof](https://github.com/Destopirow/open-math-notes/commit/160bdd2968329b2df5065ead69c716ee23ff43b4) supplies the phase model, bounded readout score and constant phase inverse. Bias correction via iterated Boolean sums is classical, for example [Gonska & Zhou, 1994](https://www.sciencedirect.com/science/article/pii/037704279200133T), for Bernstein operators. Grouped finite-trial mixing approximation has extensive prior work, e.g. [Tian, Kong & Valiant, Learning Populations of Parameters](https://arxiv.org/abs/1709.02707) for different data, Wasserstein loss and finite-population estimation. We do not claim novelty for phase averaging, probabilistic postprocessing, Fourier inversion, differentiated product scores, or the use of Sobolev translation bounds. The project contribution is the physical positive-kernel construction and sharp fixed-amplification defect *with the extra unlimited pure observations present*, along with the separation obstruction for unrestricted chart–holding dependence. No comprehensive literature priority or optimal finite-sample estimator is claimed.
