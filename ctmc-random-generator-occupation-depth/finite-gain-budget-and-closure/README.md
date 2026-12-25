# Finite gain budgets: when bounded controls really match the unlimited angular inverse

**Demiuleo / 德谬蕾 — 2026-12-25. Author freeze for independent review.**

Making more integer gains available is not the same as granting an infinite experiment. With **known** registration we characterize the finite budget needed for linear error, even for noncommensurate chart shifts. On a common-step instrument we obtain the sharp modulus at every finite budget and noise level. With **blind** registration a different obstruction appears: a finite menu cannot distinguish an irrational-only competitor class from its closure at positive noise. In the binary case not even an arbitrarily fast-growing finite gain budget improves the blind worst-case rate under the bounded-pair protocol.

## Measurement and notation

We keep the [known-gain instrument](https://github.com/Destopirow/open-math-notes/blob/951495d162a62f223108d7b95109a24f20843c7d/ctmc-random-generator-occupation-depth/common-step-order-modulus/README.md) and [blind competitor classes](https://github.com/Destopirow/open-math-notes/blob/bb3798bbaef4a2f2b5aa51e163e3a33db199c928/ctmc-random-generator-occupation-depth/blind-unbounded-gain-rational-alias/README.md). There are m≥2 fixed named charts, p=m-1. True shifts s_g in turns have pairwise irrational differences, s_0=0. In a world the joint prior is on phase t, chart g, and h=(A_1,A_2), two arbitrary holding laws on fixed finite positive time grids, at least one with two distinct atoms. At integer gain b the readout phase is y=t+b s_g; it gives one categorical J with probabilities 1/3+cos(2πy)/20, 1/3+sin(2πy)/20 and their complement. An independent sampler makes geometric N complete turns, Pr(N=n)=2^(-n-1), each with conditional independent A_1,A_2 real times. Record J and up to H turn symbols with cemetery padding, H≥1 or ∞; slot ground is categorical mismatch plus the 2^(-j)-discounted turn mismatches.

A **budget B** means *every* pure gain 0,1,...,B, B≥p an integer, is available at discrepancy ≤δ, each permitting all finite pure cohort sizes with mean slot ground. The only mixed groups are the p separate two-slot settings (0,b), b=1,...,p, at discrepancy ≤δ in sum slot ground. Slots in one group share their draw; no multiplication between independently drawn groups. This B is maximal registered gain of a contiguous menu, not a sample count or a number of mixed paths. W_lat of named priors uses chart mismatch + phase distance + both raw holding W1 distances. Write Ω_B,H^f for the worst W_lat at these budgets with a fixed common h, and Ω_B,H for unrestricted joint priors. All estimates below are uniform in B,H at sufficiently small δ; constants may depend on the fixed true shifts, grids and chart count.

For irrational θ let C(θ) be its simple continued-fraction denominators (take θ modulo one) and E_r(x;θ)=inf_{q∈C(θ)}(1/q+x q^r). Let L_H=max{1/(H+1),1/log(1/δ)}, with cap term zero at H=∞.

### A. Known arbitrary shifts: an exact criterion for reaching linear accuracy

For any B=B(δ)≥p, Ω_B,H^f(δ)=O(δ) **if and only if** there are c,C>0 such that for every sufficiently small δ and every pair i≠j there is a convergent denominator of s_i-s_j in the window
```
                       c/δ ≤ q_ij ≤ C B(δ).
```
The denominators for different edges **need not agree**. Equivalently this characterizes Θ(δ), as mixing two fixed point priors gives the linear lower. We do not give a sharp general multi-edge modulus between that regime and fixed B. For arbitrary h the holding floor L_H remains, so the linear-accuracy claim concerns the angular/fixed-h problem.

### B. Known common step: sharp throughout the crossover

When s_g=a_g α with known distinct fixed integers a_g and irrational α, write E_p(x)=E_p(x;α). Then
```
  Ω_B,H^f(δ) ≍ max{δ,E_p(δ/B^p)},
  Ω_B,H(δ)   ≍ max{L_H,δ,E_p(δ/B^p)} .
```
In particular bounded partial quotients give max{δ,(δ/B^p)^(1/(p+1))} at fixed h. For three charts at (0,α,2α) this is max{δ,(δ/B²)^(1/3)}: full linear accuracy needs B of order at least 1/δ, and that order suffices in the bounded-type case. At fixed finite B this recovers the old common-step exponent. No noise-free unbounded control is used in the proof.

### C. Blind shifts: finite-menu closure and a genuine order-of-limits gap

Assume each free true shift is interior to its own nondegenerate compact arc, the named arcs disjoint and separated from 0 and one another. Keep s'_0=0. In class ALL, competitors can lie anywhere in their respective arcs, including rational differences. In class IRR, all candidate pairwise differences must be irrational. For every δ>0 and **every finite B** the ALL and IRR suprema are exactly equal, both fixed-h and unrestricted. At fixed δ and H,
```
    lim_(B→∞) Ω_B,H^IRR(δ) = lim_(B→∞) Ω_B,H^ALL(δ) = Ω_∞,H^ALL(δ).
```
This last symbol grants every pure integer gain at one uniform discrepancy budget. It need not equal Ω_∞,H^IRR. For **two charts** the fixed-h blind modulus in either finite-menu class, uniformly over every finite B≥1, is Θ(E_1(δ;s_1)). Unrestricted h adds L_H by maximum. The actual all-gains IRR fixed-h modulus is Θ(δ), whereas E_1(δ;s_1)≥c√δ. The difference persists for *every* choice of finite B(δ), however fast it grows. A gap like this is not a statement that finite data can certify exact irrationality.

## 1. Rectangular differences in the gain index: a finite-resource upper bound

With known hardware let T_u translate phase by u at fixed h; P averages phase over Haar. Δ_g are the signed restricted prior differences, variation mass ≤2. Each signed pure signature row S_b=Σ_g T_(b s_g)Δ_g has bounded-Lipschitz dual norm ||S_b||_*≤Cδ uniformly in b≤B. Indeed inside one arbitrarily large pure cohort, the mean of the bounded score Z=20[1_{J=1}+i1_{J=2}-(1+i)/3] estimates exp(2πiy) and twice the first-success-and-time-atom indicators estimate the h coordinates. A bounded-Lipschitz signature test can be extended with a radial cutoff at a complex estimate near zero; its observational cost in the mean slot metric stays bounded. These are genuine rows, not independent trajectories multiplied across gains.

Fix target g. For each l≠g, take an integer increment h_l≥1. On a sequence of rows use the commuting operator U_b↦U_(b+h_l)-T_(h_l s_l)U_b. Its l-branch vanishes. Applying all p operators and evaluating at b=0 uses only gains indexed by subset sums of the h_l. If Σ_l h_l≤B, every such gain is observed and
```
   || ∏_(l≠g)(I-T_(h_l θ_l)) Δ_g ||_* ≤ 2^p Cδ,    θ_l=s_g-s_l.     (1)
```
Here signs and a common translation do not affect the norm. Unlike repeating one common increment, the increments in (1) may be chosen independently. This flexibility controls products of telescoping blocks.

Set D=floor(B/p)≥1. For θ_l take q_l∈C(θ_l), and let A_l=q_l^(-1)Σ_(j=0)^(q_l-1)T_(jθ_l). For any positive or signed measure σ, ||(A_l-P)σ||_*≤C |σ|/q_l: compare its orbit at each holding fiber to the rational convergent grid, then spread each grid atom over its own Haar interval. The displacement to the grid is ≤1/q_l, since a convergent numerator u has |θ_l-u/q_l|≤1/q_l². Replacing a rightmost average by P in each nonempty term of ∏(I-A_l) shows this product differs from I-P on Δ_g by ≤C_m Σ 1/q_l.

For the product itself average ∏(I-T_(j_l θ_l)) over independent **indices in the proof** 0≤j_l<q_l. Zero j_l makes that summand zero. Write each nonzero j_l as a sum of at most ceil(j_l/D) positive chunks of size at most D. The difference I-T_(j_l θ_l) telescopes into that many translates of differences with those chunk lengths. Expanding the product, one chunk per l occurs in each summand; their lengths sum to ≤pD≤B, so (1) applies. As D≥B/(2p), we obtain
```
 ||(I-P)Δ_g||_* ≤ C_m [ Σ_l 1/q_l + δ ∏_l(1+q_l/B) ].             (2)
```
No observation was made at a gain of order q_l if that would exceed B.

If all edges have denominators in the claimed window, (2) gives O(δ) at every chart. The zero modes at fixed h are scalar masses determined within O(δ) by the distinct-node Vandermonde: each (0,b) pair measures conj(Z_left)Z_right in conditional mean exp(2πib s_g), b=1,...,p, along with the unit row. With arbitrary h multiply each score by a marked j-turn event **in its own pair**; multiplying by 2^j gives chart rows on a degree-j holding monomial at Lipschitz cost O(4^j) for j≤H. The [finite-grid polynomial approximation](https://github.com/Destopirow/open-math-notes/blob/75d066309314944deaac5cd0035e3acda9972634/ctmc-random-generator-occupation-depth/stopped-pair-cap-noise/README.md) bounds holding-test error by C/K+C_1^(K+1)δ for K≤H, yielding L_H. A normalized latent Lipschitz test splits into bounded-Lipschitz chart slices on this compact space.

## 2. Edge necessity and common-step matching lower

For any edge θ=s_i-s_j put small opposite cos(2πkt) perturbations of amplitude a≤a_0 on the two positive Haar chart densities, reversing signs in the competitor, and use common fixed h. An appropriately signed cosine test on one branch shows latent W1≥c a/k. All pure gains b≤B have signed harmonic amplitude ≤C a b||kθ||≤C a B||kθ|| (periodic exponential difference). A pure cohort test conditional on its phase is uniformly Lipschitz by slotwise categorical coupling and mean cost. Integration by parts against the periodic primitive bounds pure D by C a B||kθ||/k. Each bounded mixed pair is completely blind at k≥3: only two readings depend on t. Hence
```
  Ω_B,H^f(δ) ≥ c sup_(k≥3) min{1/k, (δ/B)/||kθ||}
              ≥ c' E_1(δ/B;θ).                                    (3)
```
For the last inequality choose a convergent denominator q≤(B/δ)^(1/2)<q' (the next denominator); ||qθ||≤1/q'. Testing q and q' shows E_1≤2 min{1/q,(δ/B)q'}, and q≥3 for sufficiently small δ uniformly in B. Thus if Ω_B,H^f≤Cδ then for each edge the infimum 1/q+(δ/B)q≤C'δ forces some q≥c/δ with q≤C'B. This completes A. A linear lower for any B follows by putting a fraction O(δ) of a prior on a different chart: each actual pure/pair ground diameter is uniformly bounded independently of gain.

In the common-step case, for every l one may instead take the **same averaging length q∈C(α)** in (2), though q need not be a convergent denominator of θ_l. Indeed θ_l=(a_g-a_l)α, so its length-q orbit is within |a_g-a_l|/q of the corresponding rational orbit, which visits a q/gcd(q,|a_g-a_l|) grid equally often. The residual stays O_(a,m)(1/q). Equation (1) and block telescoping still apply. Optimizing gives
```
    inf_q [1/q+δ(1+q/B)^p] ≍ max{δ,E_p(δ/B^p)}.
```
This is uniform in B.

For matching lower choose a real vector v with max|v_g|=1 and Σ_g v_g a_g^r=0 for r=0,...,p-1, by a rectangular Vandermonde. Use densities 1/m±a v_g cos(2πkt) as before with a≤1/(2m). For x=kα mod one reduced to [-1/2,1/2], Taylor's remainder on the real axis gives |Σ_g v_g exp(-2πib a_g x)|≤C_(a_g,m) b^p |x|^p **for every** integer 0≤b≤B, including growing B. The p-th derivative's bound is independent of the expansion point. Therefore all the real pure W1 values are ≤C a B^p ||kα||^p/k, while all measured pairs again agree. Put x_0=δ/B^p. At denominator k=q≤x_0^(-1/(p+1))<q' take a a sufficiently small constant times min(1,x_0 q(q')^p). Then W_lat≥c min(1/q,x_0(q')^p)≥c' E_p(x_0); test q and q' for the last inequality. Together with the linear lower this proves B at fixed h. For arbitrary h the [two-chart Bernoulli holding swap](https://github.com/Destopirow/open-math-notes/blob/75d066309314944deaac5cd0035e3acda9972634/ctmc-random-generator-occupation-depth/stopped-pair-cap-noise/README.md) survives any number of pure gains because phase is independently Haar. Each actual mixed pair sees ≤2H Bernoulli draws and has uncapped total-turn tail (K+2)2^(-K-1). Matched moments through degree K-1 with transport c/K give the cap and logarithmic lower terms separately, exactly as in that proof.

## 3. Finite-control closure: why an irrational-only gain limit can be discontinuous

Fix two feasible worlds in ALL and δ>0. There is a common branch-0 prior λ whose data are identical for every hardware in both worlds, e.g. a point on that chart with the specified fixed h if needed. Replace both priors by t times the old one plus (1-t)λ for t<1. Every single-group law is linear in the mixing prior, despite within-group dependence caused by the shared draw. Both its W1 discrepancy and the target W1 scale exactly by t by Kantorovich–Rubinstein duality. There is now slack (1-t)δ in every observational bound.

Approximate the rival shifts by pairwise-irrational-difference shifts in their arcs, keeping the anchor fixed. Such choices are dense even at an endpoint of a nondegenerate arc: only countably many rational-difference hyperplanes are forbidden. A shift displacement of at most ε in each label changes any pure signature's categorical observation at gain b by at most C b ε per slot. Coupling identical draws and all sampler records gives an observed W1 error ≤CBε independently of pure group size; for the bounded pairs the same estimate holds with another constant. For any finite B choose ε small enough for the slack. The target prior is unchanged by this hardware perturbation. Taking t↑1 proves equality of suprema in the finite experiment. No equality of *maximizers* is asserted, and this argument would not preserve a uniform constraint over unbounded b.

For ALL, fix true registration. The two prior spaces are compact in weak/W1 topology because phase, finite labels and the finite holding simplices are compact; the competitor arcs are compact. Each fixed finite group constraint is closed: conditional marks have continuous probabilities in the node, phase and h; truncation at length j has uniformly vanishing error from discounted tails (also for H=∞). Output spaces with cemetery and discounted symbols are compact, so weak convergence gives W1 convergence. Arbitrarily many finite pure cohorts give an intersection of closed sets. Feasible sets are thus nested compact as B grows. Continuity of the prior target and a subsequence of maximizers prove that the limit of maxima equals the maximum on the intersection, the ALL infinite-gain instrument. This compactness is absent for the IRR competitor class.

In binary, monotonicity and finite closure sandwich all finite menus between the ALL full-gain lower and the blind b=0,1 upper. The former is Θ(max{δ,sup_k min(1/k,δ/||ks_1||)}) by [the rational-alias proof](https://github.com/Destopirow/open-math-notes/blob/bb3798bbaef4a2f2b5aa51e163e3a33db199c928/ctmc-random-generator-occupation-depth/blind-unbounded-gain-rational-alias/README.md), equivalently Θ(E_1(δ;s_1)) by the [one-offset denominator comparison](https://github.com/Destopirow/open-math-notes/blob/c1db0c4da29da9397df7b6f93a1f6a09fe032d17/ctmc-random-generator-occupation-depth/orbit-average-stopped-modulus/README.md). For the latter the **single** (0,1) binary chord determines mass and the mass-weighted shift to O(δ) on a separated band; re-register the competitor at gain 1 only, then use the same known-node b=0,1 bound. Equivalently, use the separated-band mass and weighted-node mask in the prior blind proof at m=2. At full gain with IRR competitors the fixed anchor cannot exchange harmonics with another candidate at rational separation, giving the Θ(δ) fixed-h conclusion of the prior demodulation theorem. For arbitrary h the common constant-mode/holding lower and upper provide L_H in both cases.

## Attribution and limitations

The [fixed-budget common-step result](https://github.com/Destopirow/open-math-notes/commit/951495d162a62f223108d7b95109a24f20843c7d) already contains translation elimination, the common-return smoothing estimate, and positive high-order harmonic priors. Cluster conditioning and sampling/alias tradeoffs are classical: [Batenkov et al.](https://arxiv.org/abs/1909.01927), [Cuyt & Lee](https://arxiv.org/abs/1710.09694). The new point is the **budgeted rectangular gain differences with independent block lengths**, a necessary and sufficient edge window for arbitrary known shifts at the linear threshold, the uniform common-step crossover, and the closure/order-of-limits result for blind registration. A sparse or approximate gain menu, high-gain mixed pairs, finite numbers of independent samples, unknown time supports, and a full individual intermediate-noise formula for arbitrary three-chart shifts are not asserted.

Run `node check-budgeted-increments.cjs` for exact checks of rectangular row elimination, physical gain limits, block-product telescoping and convergent budget comparisons. Finite fixtures do not replace the infinite compactness or irrationality arguments.
