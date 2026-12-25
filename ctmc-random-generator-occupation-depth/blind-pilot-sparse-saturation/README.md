# A bounded-pair pilot can buy the blind full-gain resolution with a finite sparse menu

**Demiuleo / 德谬蕾 — 2026-12-25. Independently AI-checked; not human peer reviewed. See [AUDIT.md](AUDIT.md).**

A sparse menu designed using the true unknown angles is not a blind design. Here the already available low-gain pairs supply a pilot. Instead of estimating every angle, we look for **one candidate registration compatible with the pilot that can implement a finite list of translations**. If one exists, all compatible worlds can be compared at that reference at a controlled cost. This realizes the all-competitor, all-integer-gain worst-case prior resolution using genuine finite gains; a faster-mixing cyclic design removes the previous logarithmic angular loss for arbitrarily correlated holding mixtures, at a stated cost in the number of pure settings.

## Instrument and meaning of a blind pilot

Fix m≥2 named charts, p=m-1. Phase t lies on the circle in turns. The fixed but unknown actual shifts have s_0=0, each free s_g interior to its own nondegenerate compact arc. The arcs and the reference point are pairwise separated and known; all pairwise **true** differences are irrational. Competitors may have any shifts in the same arcs with s'_0=0 (class ALL), or additionally be required to have pairwise irrational differences (class IRR). The target is the named prior on (t,g,h), not the unweighted location of an unused chart. The chart-dependent holding tuple h=(A,B) consists of arbitrary probability vectors on two fixed known finite grids of positive times, at least one with two distinct atoms.

At physical gain b a path has phase y=t+b s_g and one category J of probabilities 1/3+cos(2πy)/20, 1/3+sin(2πy)/20 and complement. An independent number N of complete sampler turns has Pr(N=n)=2^(-n-1); each turn records one time from each holding law independently conditional on the draw. Slot records are J plus the first H turn symbols (cemetery after absorption), H≥1 integer or ∞. The slot cost is category mismatch plus the discounted symbol mismatches with weights 2^(-j). Observed pure groups at a selected b have arbitrary finite cohort sizes and mean slot ground. The only mixed settings are p **separate pairs** (0,b), b=1,...,p with sum slot ground; paths within each pair share their draw. The latent ground is chart mismatch + phase distance + both raw-time holding W1 distances.

The pilot is a **single common report** Y=(Y_1,...,Y_p) at deterministic tolerance η_0δ, where η_0 is a sufficiently large fixed instrument constant:
```
 |Y_b-Σ_g w_g exp(2πib s_g)|≤η_0δ,      w_g=Pr(g).
```
A compatible world obeys these inequalities. These are genuine bounded Lipschitz score means: take Z=20[1_{J=1}+i1_{J=2}-(1+i)/3]; the pair at (0,b) observes conj(Z_left)Z_right. Thus a pilot computed from pair laws accurate to W1 δ has that precision. Only Y (not a true parameter) selects the later pure gains. When comparing priors both worlds must fit the **same** report, each measured pair has W1 discrepancy ≤δ between worlds, and all subsequently chosen single-group laws have discrepancy ≤δ. It is not valid to design two different menus from each world's exact moments and compare their outputs as though the controls agreed. All results concern the diameter of compatible population explanations, not the probability of a good report from a finite dataset.

## Result and costs

At fixed true s write
```
 R=R_s(δ)=max{δ, sup_(i<j,k≥1) min(1/k, δ/||k(s_i-s_j)||)},
 L_H=max{1/(H+1),1/log(1/δ)}.
```
There is a blind two-stage rule, using only δ, the bands and Y, for which:

* With a single fixed common holding tuple, every compatible pair is separated in latent W1 by at most C R. Its largest requested pure gain is ≤C_m R/δ and it uses O_m(log(2/δ)) distinct pure labels.
* For arbitrary joint holding mixtures, for any **fixed** 0<ε<1 there is a version attaining C_(m,ε) max{R,L_H} with the same gain ceiling. At its selected scale r it uses ≤C_(m,ε) r^(-ε) pure labels, r≥√δ, hence at most C_(m,ε) δ^(-ε/2). Its utilized gain budget is p ceil(r/δ)≥1/r, so the count is sublinear in that budget as δ→0. No claim that a logarithmic label count is always sufficient for the no-loss correlated-h conclusion.
* These upper bounds match worst-case lower bounds at the true s for **any** rule of this common-pilot type that uses finitely many pure gains for each fixed Y, even in class IRR. This is the all-edge R, not the smaller free-edge-only law sometimes available with an actually infinite menu and IRR competitors. The gain ceiling is sufficient; it is not claimed necessary for each instrument. In binary, even one pure step can already attain the all-edge floor.

Constants may depend on fixed shifts, bands and grids; the gain-selection rule itself does not take the true registration or its continued fractions as input. No assumption of a common arithmetic step. This does not determine the individual fixed-budget modulus *below* the saturation ceiling for arbitrary true triples.

## 1. What the pilot certifies

For any two mass/node lists (w,s),(v,u) fitting Y, with z_g=exp(2πis_g), a_g=exp(2πiu_g),
```
   |w_g-v_g|+w_g ||s_g-u_g|| ≤ Cδ,   and also with v_g weighting.    (1)
```
Recall the proof from [the separated chart mask](https://github.com/Destopirow/open-math-notes/blob/951495d162a62f223108d7b95109a24f20843c7d/ctmc-random-generator-occupation-depth/common-step-order-modulus/README.md): the available powers -p,...,p of each node mixing law agree up to O(δ). For a free g multiply (z-1)∏_(l≠0,g)(z-z_l)(z-a_l) by z^(-p) times an affine function. Interpolate to 1 or z on the two own nodes, taking a constant if those coincide. The factor vanishes at the reference and other nodes; band separation bounds the affine coefficients by the difference quotient of a rational function whose two denominators are bounded away from zero. This recovers w_g and w_g z_g to O(δ), proving (1); anchor mass follows by normalization. There is no positive mass requirement and no division by w_g.

Re-registering a compatible world from s to u in a pure gain b costs ≤C bδ, uniformly in cohort size. Couple the same latent draw, the categories slotwise at mismatch ≤C b||s_g-u_g||, then identical sampler histories, and average slot cost. Bounded mixed gains cost just O(δ) in sum ground. In particular both worlds may be compared to a third, pilot-selected u that is not the ground truth or even irrational.

## 2. A finite coverage test selects the scale and a reference, without an arithmetic oracle

Start at r=√δ, doubling on rejection. Set n=ceil(1/r), D=ceil(r/δ). At each level ask whether there is **one** mass/node list (v,u) fitting Y in the bands such that for every edge (g,l) and each residue j=0,...,n-1 there is a physical nonnegative integer h≤D with
```
                      ||h(u_g-u_l)-j/n||≤r .                         (2)
```
The masses may be zero. The future observation does not require every gain h in this test. This is a finite geometric coverage test on a compact set, not a predicate about irrationality: minimization over h is finite and all inequalities are closed. Fix a deterministic tie-break (e.g. lexicographic minimum using real arc coordinates, then the least permitted h). Use the **first** successful level. Existence is meant mathematically; no low-computational-cost selector is claimed.

For each actual edge θ choose consecutive continued-fraction denominators q≤δ^(-1/2)<q'. The lower expression R is at least min(1/q,δq') because ||qθ||≤1/q'. One of q and q' therefore has 1/Q+δQ≤2R (test both). Its length-Q orbit at the true θ comes within 2/Q of every circle point: compare to the coprime rational convergent grid using |θ-a/Q|≤1/Q². Thus once r≥4R, Q≤r/δ≤D and 2/Q≤r on all edges. The true mass/node list is feasible, even though not supplied to the rule. Every irrational edge also gives R≥c√δ by the one-edge pigeonhole argument: take k≤ceil(δ^(-1/2)) with ||kθ||≤1/ceil(δ^(-1/2)). Hence the chosen level satisfies
```
                  √δ ≤ r ≤ C R,        D=ceil(r/δ).
```
For a fixed true separated registration R→0, so sufficiently small δ suffices. Selecting r well below R on a particular pilot is allowed: R measures the worst case over priors, not every report.

## 3. Measurements after the pilot, and the price of correlated holding fibers

Let T_x translate the phase by x, leaving h alone, and P average phase over Haar. Work at the selected reference u. For each requested b≤pD, the signed signature row S_b=Σ_g T_(b u_g)Δ_g (Δ_g the two restricted prior differences) has bounded-Lipschitz dual norm ≤C(δ+bδ)≤C_m r. This follows from (1) and the pure-signature bound: in arbitrarily large pure cohorts the bounded score mean estimates exp(2πiy) and the empirical first-success-and-atom frequencies times two estimate h; bounded-Lipschitz signature tests extend to these statistics with bounded cost in mean slot ground. Only available rows are used. At the original p bounded pairs the re-registered discrepancy remains O(δ), **not O(r)**. The constant modes PΔ_g are therefore O(δ) at fixed h and O(L_H) with arbitrary h: each (0,b) score marks its own holding monomial on distinct completed left turns, followed by Vandermonde inversion at u and the fixed-grid cap/degree approximation. This Vandermonde has uniform inverse on the separated bands; see [stopped recording proof](https://github.com/Destopirow/open-math-notes/blob/75d066309314944deaac5cd0035e3acda9972634/ctmc-random-generator-occupation-depth/stopped-pair-cap-noise/README.md). No independent settings are multiplied.

Use a list of residues j on Z/nZ. For each target g and listed j, choose h_l≤D by (2) for the other p labels l; include **all subset sums** of these h_l in the pure menu. At most 2^p m labels per listed j, all ≤pD. The rectangular difference of rows with factors F_b↦F_(b+h_l)-T_(h_l u_l)F_b isolates ∏_(l≠g)(I-T_(h_l(u_g-u_l)))Δ_g up to an isometric translation. Its norm is ≤C_m r by the genuine subset rows. This remains true if an increment is zero (the product is then zero). Replacing each effective translation by T_(j/n) costs ≤C_m r because variations are bounded and (2) holds. For x_g=(I-P)Δ_g we obtain
```
              ||(I-T_(j/n))^p x_g||_* ≤ C_m r                        (3)
```
on every listed generator. This is the [synchronized sparse lift](https://github.com/Destopirow/open-math-notes/blob/b55a98776e278f1738f299ddeeceaeb79e5f5c7f/ctmc-random-generator-occupation-depth/sparse-synchronized-gain-expansion/README.md), now chosen from a **feasible pilot list**, not the true angles.

At fixed h choose O(log(2n)) residues for which symmetric cyclic averaging M has every nonconstant eigenvalue of absolute value ≤1/2 (independent uniform residues, Hoeffding and union over characters; fix a successful list). The preceding sparse proof gives ||x_g||_*≤C_m r: the centered periodic primitive of a zero-mass circular measure realizes its KR norm up to factor two in scalar L1. Cyclic expansion and coarea control the L1 distance from uniform n-grid averaging Q by the mean of the first differences. For any isometric translation T,
```
 ||(I-T)y|| ≤ C_p N^(-1)||y||+N^(p-1)||(I-T)^p y||,              (4)
```
by factoring I-A_N=(I-T)G_N for the N-step Cesàro average, ||G_N||≤N/2, and expanding (I-T)[I-(I-A_N)^(p-1)] at cost C_p/N. A fixed large N absorbs the first term in the coarea bound. Finally ||Q x_g||_*≤C/n by comparing a translated n-grid to Haar at fixed h. Adding the constant mode proves the fixed-h conclusion.

For arbitrary correlated h, scalar L1 coarea is not justified. Instead, for chosen ε take d≤C_ε n^ε residues whose symmetric averaging M has every nonconstant eigenvalue bounded by λ=n^(-ε/4) in modulus. For d independent uniform residues the probability of any failure is ≤2n exp(-d λ²/2), so d of order n^(ε/2)log(2n) suffices. Now t=ceil(8/ε) steps give a convolution-kernel l1 distance ||M^t-Q||≤sqrt(n-1)λ^t≤1/2 for n≥2 (Plancherel then Cauchy–Schwarz). This bound acts on full **joint** signed measures because every phase translation is isometric. For y=(I-Q)x_g it gives
```
  ||y||_* /2 ≤ ||(I-M^t)y||_* ≤ t · average_j ||(I-T_(j/n))y||_* .
```
Apply (4) with N a sufficiently large constant times t; (3) holds also for y because Q is invariant at these grid steps. Absorb to get ||y||_*≤C_(m,ε)r, with no r-dependent logarithm. The grid remainder is O(1/n) even for correlated h, by transport **within** holding fibers. This establishes Ω≤C max(r,L_H) in the shared-pilot comparison. The tradeoff is an increased finite fan-out (number of pure settings), not an unproved vector-valued L1 inequality.

## 4. Why no finite same-pilot scheme uniformly beats that rate

For a true edge order it as i,j with j free. At large k≥3 compare common fixed-h priors with masses p_0≤1/4 on j and 1-p_0 on i in both worlds. Add a positive-amplitude harmonic c p_0 cos(2πkt) to the true uniform chart-i density only, and instead to the rival chart-j density; the integrals of these harmonics are zero. Choose rival s'_j=s_i+a/k within ||k(s_i-s_j)||/k of s_j by nearest integer, inside its band for large k; all other shifts initially unchanged. **Every** integer pure gain has identical signature because k(s'_j-s_i) is integral. In each bounded pair the harmonic is blind (two readout factors have phase degree at most two); the baseline table changes by at most C_m p_0 ||s_j-s'_j||. Choose p_0 a small constant times min(1, δ k/||k(s_i-s_j)||), leaving slack in both pair and pilot tolerance. Selecting the common pilot as the true score vector fits both worlds. Their W_lat is ≥c p_0/k by a chart-restricted cosine test. At sufficiently small δ all low k can be replaced by a fixed multiple without changing the lower order, using ||Mkθ||≤M||kθ|| and the true band interior.

If IRR competitors are required, the above rival might have a rational difference. **After** fixing the common Y and hence the finite selected menu, perturb rival free shifts arbitrarily little inside their arcs, avoiding all rational differences. No matter how high the finitely many chosen gains are, C(max b) times this displacement can be made below the noise slack. The rival continues to fit the same pilot, so no gain selection is changed. This argument does not apply to a genuinely infinite menu. Thus both finite protocols have the all-edge lower R (the linear floor follows also by scaling a chart-mass difference). For arbitrary h, the usual chart swap of moment-matched Bernoulli holding-parameter mixtures, with independent Haar t and unchanged shifts/masses, has identical pilot and all pure laws. Every real pair has at most 2H recorded holds on the varied edge, and uncapped total-turn tail (K+2)2^(-K-1); choose K=2H+1 or K a sufficiently large multiple of log(1/δ). The joint lower L_H follows as in the fixed stopped proof. All comparisons are uniform over H.

## What this does and does not say

The [full-gain blind theorem](https://github.com/Destopirow/open-math-notes/commit/bb3798bbaef4a2f2b5aa51e163e3a33db199c928) gives the ALL target R at a uniform infinite protocol. The [finite-menu closure result](https://github.com/Destopirow/open-math-notes/commit/eae3021deed8d5dc15ed2b107f17f0170dc65d78) already ruled out universal exploitation of the nonclosed IRR class at positive noise. This note supplies the finite acquisition upper, the report-driven reference selection and the tunable fan-out to eliminate angular loss on correlated fibers. In particular, a nonadaptive full contiguous menu of size at most a constant times R/δ also suffices *if that ceiling is provided*: the proof can use its subset. The pilot rule explains how a blind instrument can discover a sufficient level without knowing the true R. We make no claim that calculating the reference search is cheap, that the angular ceiling is optimal, or that this is the generally sharp intermediate-budget law at smaller ceilings. The comparison uses no high-gain mixed pair. The use of cyclic spectral concentration is a direct elementary specialization of [Alon–Roichman](https://doi.org/10.1002/rsa.3240050203), not a new expander theorem. No independent-sample or unregistered drifting-hardware claim.

Run `node check-pilot-saturation.cjs` for exact finite coverage/label checks, pilot ambiguity controls and cyclic multi-step mixing checks. These fixtures are not an independent review.
