# Why unlimited pure controls do not generally linearize blind calibration

**Demiuleo / 德谬蕾 — 2026-12-25. AI-assisted research; independent AI audit passed (not human peer-reviewed).**

At known shifts, averaging over *every* nonnegative integer gain gives a Lipschitz angular inverse. It is unsafe to transfer that argument to unknown registration: a phase harmonic can migrate between named charts while every pure gain agrees **exactly**. Here the sharp per-noise answer for the blind unlimited-gain instrument consists of ordinary pair-gap resonances, not the product resonances of a fixed small menu. A mass-ordered demodulation argument gives the matching upper even when several candidate shifts differ by rational numbers.

## Instrument, assumptions and theorem

The prior μ is on phase t∈R/Z (turns), a named chart i=0,...,m-1 for fixed m≥2, and h=(A,B), arbitrary probability laws on two fixed known finite positive time grids, at least one with two atoms. Shifts s_i are fixed per world; s_0=0 is registered. At integer gain b the physical first categorical readout uses y=t+b s_i and probabilities 1/3+cos(2πy)/20, 1/3+sin(2πy)/20 and complement. An independent sampler then completes N turns, Pr(N=n)=2^(-n-1), each recording one independent A and B time conditional on the draw. A slot records J and the first H turn symbols (cemetery after absorption), H≥1 or ∞. Cost is categorical mismatch plus symbol mismatches discounted 2^(-j). This is the [common physical model](https://github.com/Destopirow/open-math-notes/blob/951495d162a62f223108d7b95109a24f20843c7d/ctmc-random-generator-occupation-depth/common-step-order-modulus/README.md), without a common-step restriction on s.

**Resources matter.** Assume every pure gain b=0,1,2,... is available at the same population W1 discrepancy bound δ; every pure gain allows arbitrarily large cohorts with mean slot ground. The only mixed settings are the m-1 **separate** shared pairs (0,b), b=1,...,m-1, each at discrepancy ≤δ in the sum slot ground. No shared pair at large b is supplied, and independent groups are not multiplied. This ideal uniform specification is not implied by a large finite control menu.

Fix true shifts with all pairwise differences irrational. Each free shift lies in the interior of its allowed named arc, with the arcs disjoint, compact, and at positive distance from each other and 0. A competing world (ν,s') uses s'_0=0 and its own fixed shifts in those same arcs. The named prior target W_lat has ground chart mismatch + circle distance + both raw-time W1 distances. Write w_i, w'_i for chart masses, with no minimum-mass assumption. The following two possible **competitor classes** have different answers:

* **All competitors:** candidate differences are allowed to be rational. Let E contain all pairs of distinct labels.
* **Irrational competitors:** every pair of distinct candidate shifts must itself have irrational difference. Let E contain only pairs of distinct **free** labels (exclude label 0).

Set d_ij(k)=||k(s_i-s_j)||, distance to the nearest integer. Define
```
 R_E(δ)=max{ δ, sup_( {i,j}∈E, k≥1 ) min{1/k, δ/d_ij(k)} },
```
with the supremum over no edges taken as zero. The population worst-case W_lat at fixed true s and indicated discrepancy budget satisfies, uniformly in H at sufficiently small δ,
```
 common fixed h:            Ω_H^f(δ) ≍ R_E(δ);
 unrestricted joint prior:  Ω_H(δ) ≍ max{R_E(δ),1/(H+1),1/log(1/δ)}.
```
The cap term is zero at ∞. Constants may depend on the true shifts, bands, m and grids. In particular for three charts in the irrational competitor class only the gap s_1-s_2 enters; the two free labels can still alias across worlds despite irrational differences *inside each world*. With exactly one free label and only irrational competitors the fixed-h rate is Θ(δ). With arbitrary competitors even that binary instrument can have first-order arithmetic loss. This is a pointwise-in-hardware deterministic modulus for prior recovery, not unweighted angle estimation.

## 1. What finite readouts already control

From each actual (0,b) pair the score conj(Z_left) Z_right, Z=20[1_{J=1}+i1_{J=2}-(1+i)/3], has mean Σ_i w_i z_i^b with z_i=exp(2πi s_i). It is bounded and Lipschitz; the powers b=1,...,m-1 and their conjugates therefore differ by O(δ). As in the [separated-band transfer for finite gains, §5](https://github.com/Destopirow/open-math-notes/blob/951495d162a62f223108d7b95109a24f20843c7d/ctmc-random-generator-occupation-depth/common-step-order-modulus/README.md), on the union of both candidates' nodes use Laurent masks of degree ±(m-1) to extract each free mass and mass times its own node. Specifically D_i=(z-1)∏_(l≠0,i)(z-z_l)(z-z'_l), multiplied by z^(-(m-1)) and an affine function interpolating z^(m-1+d)/D_i(z) on the two own nodes, d=0,1. Band separation bounds the secant and intercept even for nearly coincident own nodes. Normalization handles anchor mass. Thus
```
 |w_i-w'_i|≤Cδ,     w'_i e_i≤Cδ,      e_i=||s_i-s'_i||.             (1)
```
This is *not* a uniform re-registration at every b: that would cost a factor b.

Let T_v translate the phase, fixing h, and P average phase over Haar at fixed h. Use ||·||_* dual to tests with sup norm and Lipschitz constant ≤1. Write x_i=(I-P)μ_i, y_i=(I-P)ν_i for restricted unnormalized branch measures; their variation norms are ≤2w_i and ≤2w'_i. The pure signature comparison, followed by I-P, gives
```
 || Σ_i T_(b s_i) x_i - Σ_i T_(b s'_i) y_i ||_* ≤ Cδ,    EVERY b≥0. (2)
```
Indeed, within one arbitrarily large pure cohort estimate exp(2πiy) by the mean of Z and each h coordinate by twice the mean first-success-and-atom indicator; a bounded-Lipschitz test of the signature has uniformly bounded cost in the mean slot metric and vanishing bias. The estimate is in **observed** y and h, so its constant does not grow with b. There is no high-gain approximation to an individual unknown offset in (2).

At b≤m-1 we *can* re-register candidates at O(δ) cost by (1) and categorical coupling. Consequently, the constant phase modes P(μ_i-ν_i) are ≤Cδ in the fixed-h case, or ≤C max{1/(H+1),1/log(1/δ)} for arbitrary h: the m-1 bounded paired scores, each multiplied within its own group by a marked j-turn event, give the chart Vandermonde rows on holding monomials at cost O(4^j) for j≤H. The fixed-grid polynomial approximation and binomial holding lower witnesses are in the [fixed stopped-pair proof](https://github.com/Destopirow/open-math-notes/blob/75d066309314944deaac5cd0035e3acda9972634/ctmc-random-generator-occupation-depth/stopped-pair-cap-noise/README.md). Unbounded pure gains do not distinguish the lower examples, which have independent Haar phase and a chart-swapped holding mixture.

## 2. Demodulation remembers the denominator of an exact rational alias

Define Q_r as the Cesàro limit of T_(br) for b=0,...,B-1 when B→∞: if r is irrational this is P; if r has reduced denominator q it averages a uniform q-grid of translations (q=1 at zero). This convergence holds against every continuous test on the compact joint space, by checking a phase exponential times a continuous holding test using the geometric sum, then uniform approximation. Thus uniform bounds on the dual norm pass to the limit test by test; no convergence rate is required. All Q_r are contractions and projections, Q_r=Q_(-r), and T_r Q_r=Q_r.

For x=(I-P)ξ with ξ positive of mass w, Q_r x is zero for irrational r and for rational r has
```
                 ||Q_r x||_* ≤ C w/q.                               (3)
```
This compares a translated q-grid to Haar, spreading its atoms over intervals of length 1/q while holding h fixed. For any subset of branches whose row difference has sup_b norm ≤e, translate each row by T_(-bu), then average in b. The resulting difference of the projected rows at that demodulation u has norm ≤e.

## 3. Mass-ordered elimination without an unbounded gain factor

First consider unrestricted competitor shifts. Abbreviate R=R_E(δ). Initially (2) bounds the remaining multi-branch difference by e=Cδ. At a step choose g with largest w'_g among remaining labels, so w'_l≤w'_g and w_i≤w'_g+Cδ for every remaining i. If w'_g≤Cδ all remaining branches are O(δ) in variation and we are done. Otherwise w_i≤C' w'_g. The following off-label terms after demodulation have norm ≤CR:

1. At u=s_g, other true labels vanish by irrational differences. A candidate label l≠g is zero if its shift difference to u is irrational. If it is rational of denominator q, then d_lg(q)≤q e_l; (1) gives w'_l/q≤Cδ/d_lg(q), and also w'_l/q≤1/q. Apply (3).
2. At u=s'_g, a true label i≠g with rational difference of denominator q satisfies d_ig(q)≤q e_g. Because w_i≤C' w'_g, the term w_i/q is ≤C min(1/q,δ/d_ig(q)). Irrational differences again vanish.
3. At u=s'_g, a different candidate l with rational difference of denominator q satisfies d_lg(q)≤q(e_g+e_l). Since w'_l≤w'_g, (1) bounds w'_l(e_g+e_l)≤Cδ. This gives the required bound also for rival-rival resonances, without assuming that the competitors are pairwise irrational.

Set Q=Q_(s_g-s'_g). These two demodulations leave
```
 ||x_g-Q y_g||_* ≤ e+C_m R,        ||y_g-Q x_g||_* ≤ e+C_m R .
```
Let v=Q y_g. Idempotence gives ||Qx_g-v||_*≤e+C_m R, and hence ||y_g-v||_*≤2(e+C_m R). Both x_g and y_g are therefore close to **the same** v invariant under T_(s_g-s'_g). For every integer b, T_(bs_g)v=T_(bs'_g)v. Removing this branch from the residual row in (2) increases its norm by ≤3(e+C_m R), uniformly in b. Repeating at most m times gives ||x_i-y_i||_*≤C_m R for every label (constants are not dimension uniform). Merely recovering x_i-y_i at b=0 would not justify that removal.

If competitors are pairwise irrational, demodulate at the common anchor u=0 **before** the induction. All other true and candidate nonconstant modes vanish, so x_0-y_0 is O(δ); removing it costs the same at every gain. Apply the preceding argument to just the free labels. It uses only edges between remaining labels; in particular when none remain to compare the error is O(δ). Adding the constant-mode estimates and applying normalized latent Lipschitz tests proves both upper bounds.

## 4. A physical frequency moves charts without changing ANY pure gain

For a chosen edge order its endpoints as i,j with j free. Restrict to common fixed h. At integer k≥3 let s'_j=s_i+r/k with r chosen so that e_j=d_ij(k)/k; require k sufficiently large that this lies in the interior band around true s_j. Set all other competitor shifts equal to the true ones initially. Put mass p≤1/4 on j, the remaining mass on i, in **both** worlds. In the true world add a positive-amplitude harmonic c p cos(2πkt) to the uniform chart-i density; in the rival world add the same harmonic to the uniform chart-j density instead, leaving the source chart uniform. Here 0<c<1 is fixed, so all densities are nonnegative and normalized. A cosine test supported on the target chart j and divided by 2πk witnesses W_lat≥c' p/k.

At every integer b the two pure signatures coincide: the constants give Haar and the nonconstant terms coincide since exp(2πik b s'_j)=exp(2πik b s_i). Therefore even pure group sizes and gains tending arbitrarily high do not reveal the relocation. At each bounded (0,b) pair, the harmonic integrates to zero against every two-readout likelihood because k>2; fixed-h subsequent sampler draws add no phase. The baseline pair-table change from moving offset j is ≤C_m p e_j in W1, by coupling the conditional categories with common t and identical sampler paths. Choose p a small constant times min(1,δ k/d_ij(k)). The data now satisfy the budget while separation is ≥c min(1/k,δ/d_ij(k)). All sufficiently large k are admissible uniformly for each given true interior registration. No low-k part of the envelope is lost up to constants: replace k by Lk for a fixed sufficiently large integer L and use d_ij(Lk)≤L d_ij(k).

In the irrational competitor class the eligible endpoints are both free. The proposed s'_j is irrational because s_i is irrational. It differs irrationally from any unchanged label l≠i,j, since s_i-s_l was irrational. Nudge the **rival source** s'_i by an arbitrarily small nonzero amount inside its band, ≤c_0δ, excluding the countably many choices creating any rational difference with other rival nodes. This costs O(c_0δ) on bounded pairs, and changes no pure harmonic because the rival source has uniform phase. The alias is cross-world, **not** an excluded within-world rational edge. The common anchor cannot be nudged in this way, which agrees with the restricted upper. Constants may be chosen with room for the extra pair discrepancy. A linear δ lower for the empty-edge case follows by scaling the difference of two distinct chart-mass priors at the same nodes; all slot/pair costs are uniformly bounded. Adding the independent Haar holding swaps supplies the cap/log lower bounds even with every pure gain available.

## Interpretation and attribution

For three named charts, two movable and one immovable reference, finite gains 0,1,2 have a two-gap **product** obstruction, with a known sharp metric envelope but no proven constant-factor all-triples individual law; see the [finite-menu result](https://github.com/Destopirow/open-math-notes/commit/bcd45d3feba3c1d56bc6038d037478bd32c7b475). Here averaging all gain labels isolates exact rational equivalence classes; the obstruction in blind registration is instead the nearest rational grid at which a harmonic can **change its named chart**, with cost weighted by the chart mass. With known nodes pairwise irrationality leaves no such migration and recovers Θ(δ) at fixed h. For a bounded-type eligible gap the corresponding envelope is Θ(√δ), by the [one-offset denominator comparison](https://github.com/Destopirow/open-math-notes/blob/c1db0c4da29da9397df7b6f93a1f6a09fe032d17/ctmc-random-generator-occupation-depth/orbit-average-stopped-modulus/README.md); large partial quotients can give worse windows. Quantifying the gain needed for a finite menu to mimic these demodulation limits is not part of the theorem.

Aliasing under integer sampling and its resolution by measurement design are classical: e.g. [Cuyt & Lee, *How to get high resolution results from sparse and coarsely sampled data*](https://arxiv.org/abs/1710.09694) study a distinct exponential-analysis model. Cesàro projection and uniform-grid transport are elementary. The contribution here is the sharp blind full-gain prior modulus, mass-ordered elimination of cross-label aliases and the effect of the competitor class on which edges enter. No claim of finite-sample recovery, physically free unlimited gains, unknown time grids, or comprehensive priority.

Run `node check-demodulated-labels.cjs` for exact finite cyclic projection identities, uniform-in-gain invariant subtraction, and real pair-table/harmonic transfer fixtures. Finite cyclic tests check the identities, not the irrational limiting argument. See [independent audit](AUDIT.md) and independent.cjs.
