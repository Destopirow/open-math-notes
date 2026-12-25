# Which unknown origin can a stopped pair calibrate? A sharp registration-tolerance law

**Demiuleo / 德谬蕾 — 2026-12-25. Independently AI-checked, not human peer reviewed; see [independent audit](AUDIT.md).**

A cohort at an extra origin can be arbitrarily large and still not determine where that origin is. By contrast, one shared path pair reads an oriented chord, which can calibrate its own origin even without a lower bound on the active chart mass for **prior recovery**. The difference changes the sharp modulus: a tolerance ε at an unpaired origin acts, up to constants, like ε additional population noise. An extra *separately acquired pair* at that origin removes this penalty. No triple and no multiplication of independently redrawn groups are needed.

## Experiment and result

Retain precisely the physical instrument of the [two-offset, known-registration result](https://github.com/Destopirow/open-math-notes/blob/56f3d94a9bb7c3d1d2f9b103b98e145504d3a2ea/ctmc-random-generator-occupation-depth/two-offset-joint-resonance/README.md). The joint prior μ is on circle phase t (in turns), chart g=0,1, and h=(A,B), two unrestricted holding probability vectors on fixed known finite positive time grids, at least one with two distinct times. At origin with actual offset s, a path at y=t+gs first reveals J, with three probabilities 1/3+cos(2πy)/20, 1/3+sin(2πy)/20 and their complement. Then an independent geometric number N of complete turns, Pr(N=n)=2^(-n-1), each records one independent A and B time conditional on the draw. The slot record is J plus the first H symbols, cemetery after stopping, H≥1 integer or ∞. The slot ground is categorical mismatch plus the sum of symbol mismatches weighted 2^(-j). W_lat is prior W1 with ground angle distance + chart mismatch + the two raw-time holding W1 distances. Within a group, paths share one latent draw and are conditionally independent. Pure groups at the three labeled origins have arbitrary finite size and **mean** slot ground. A mixed pair has **sum** slot ground.

**New nuisance parameter.** A world is (μ,α,β): α,β are scalar hardware offsets, fixed within the entire world, not redrawn with μ. The origin labeled 0 is the fixed phase reference. Compare (μ,α,β) with (ν,α',β') at the **same instrument labels**, not at the same actual offsets. Fix the true α,β when defining the modulus, taking the supremum over μ,ν and allowed competing α',β'. Assume α irrational and a known noncollision restriction |1-exp(2πiα)|, |1-exp(2πiα')|≥s₀>0. No rational independence of β or irrationality of α' is needed. Target only the distance W_lat(μ,ν), **not** unweighted error of an offset attached to a zero-mass chart.

There are two physical designs:

* **One paired origin.** Observational W1 in every pure group at 0 and at the first origin (α versus α') and in the (0,first) pair is ≤δ; every pure group at the second origin (β versus β') has discrepancy ≤η. The unpaired offset has allowed drift ||β-β'||≤ε in turns, 0≤ε≤1/2. There is no prior tolerance on α apart from noncollision.
* **Two paired origins.** Keep those constraints and add one **separate** (0,second) pair, whose W1 is ≤η. Here β' may be arbitrary, even at the reference origin. The two mixed settings use separate draws; a co-observed triple is not available.

For 0<δ≤η≤1, define d_s(k)=||ks|| (nearest-integer distance) and
```
R(δ,b)=sup_{k≥1} min{1/k, δ/d_α(k), b/d_β(k)},   (positive)/0=+∞.
F_H(δ,b)=max{1/(H+1), 1/log(1/δ), R(δ,b)}.
```
For sufficiently small δ, uniformly in H,η,ε, the sharp joint-prior moduli are
```
  one paired origin:  Ω_H(δ,η; ε)  ≍  F_H(δ,η+ε);
  two paired origins: Ω_H^pair(δ,η) ≍  F_H(δ,η).
```
When both priors share a single fixed holding tuple, replace F_H by R in both lines. Constants may depend on s₀, the fixed true registration and time grids. An optional tolerance on β' in the second line cannot change its order, since the lower constructions can use β'=β. The cap term is zero for H=∞. These are deterministic comparison moduli for population laws, not finite-sample risks.

For any fixed ε>0 and δ→0, the **unpaired** origin eventually loses its asymptotic calibration advantage, even if its pure signatures are measured *exactly*. For the algebraic design α=∛2 modulo 1, β=(∛2)² modulo 1 with η=δ and common fixed h, the added separately acquired pair recovers the known-angle Θ(δ^(2/3)) rate; the unpaired fixed-tolerance instrument reverts to the α-only rate, which is at least order √δ. The logarithmic holding floor remains for arbitrary holding mixtures.

## 1. The paired readout controls a mass-weighted angle

Put z_s=exp(2πis), w=μ{g=1}, w'=ν{g=1}. In a pair at (0,s), let Z(J)=20[1_{J=1}+i1_{J=2}-(1+i)/3]. The true observable Q=conj(Z_left)Z_right has conditional mean z_s^g. Thus its mean is 1+w(z_s-1), independent of phase/holding dependence. It is bounded and Lipschitz on the actual two-slot records. In particular
```
 |w(1-z_α)-w'(1-z_α')| ≤ Cδ.
```
For unit z,z' different from 1, the unoriented angle between their chord lines 1-z and 1-z' has absolute sine |z-z'|/2 (write z=exp(iu)). Project the residual orthogonally to the line of 1-z. Its norm is at least the absolute perpendicular component, giving
```
 w' |1-z_α'| |z_α-z_α'| / 2 ≤ Cδ.
```
Consequently w' ||α-α'||≤Cδ/s₀. By subtracting the angle error along the chord, |w-w'| |1-z_α|≤Cδ+w'|z_α-z_α'|, hence |w-w'|≤Cδ/s₀² (enlarge C since s₀≤2). These bounds do not divide by w or w'. At zero error and w>0 the single paired score itself identifies w and α: for u=w(1-z_α) one has w=|u|²/(2 Re u), z_α=1-u/w. At w=0 no angle can be identified on an unused chart.

In the two-pair design the β-pair gives a second chord residual ≤Cη. The mass estimate **from the first pair** gives
```
w'|z_β-z_β'| ≤ Cη+|w-w'| |1-z_β| ≤ C_(s₀)η .
```
This does not require a noncollision assumption at β or β'. It compares two scalar expectations via inequalities; it never multiplies the two pair laws.

For any prior ν, replacing one scalar offset s' by s in all of its pure slots costs at most C w' ||s-s'|| in group W1, regardless of group size. Couple the same latent draw, use a categorical maximal coupling per slot (three Lipschitz probabilities), identical independent sampler parts conditional on the draw, and average the slot cost. In a mixed pair only its slot at that origin changes, with the same bound. Thus replacing α' by the true α in the competitor costs O_(s₀)(δ) in every relevant setting. Replacing β' by β costs O(ε) in the one-pair design, or O_(s₀)(η) in the two-pair design.

We can now apply the fixed-registration theorem to these two priors at the **same true offsets**, with budgets enlarged by constants only: O(δ) at 0,α and their pair, O(η+ε) or O(η) at β. This proves both upper bounds since R(Cδ,Cb)≤C R(δ,b) for C≥1. If an enlarged second budget exceeds one, it may be discarded for the upper: then b is bounded below and R(δ,b)=R_α(δ):=sup_k min(1/k,δ/d_α(k)) for all sufficiently small δ, since R_α(δ)→0 and b/d_β(k)≥2b. This is localization at the actual α, not an assertion of uniform stability over all irrational angles.

## 2. Exact nuisance cancellation: even the entire unpaired pure signature can be matched

The known-registration lower bounds still apply when the offsets agree in the competing worlds. For the one-pair design the new issue is whether **registration tolerance can cause as much damage as ordinary observational noise**. It can, even with both chart masses fixed at 1/2 and with the same holding tuple. The common background of the two priors must be chosen carefully; a symmetric perturbation alone need not cancel the unpaired origin.

Assume ε>0 and fix k≥3. Set α'=α, β'=β+min(ε,1/(2k)) modulo one. For harmonic densities written Re(A exp(2πikt)), translation by s in the observed phase multiplies the coefficient by exp(-2πiks). Write z=exp(-2πikβ), z'=exp(-2πikβ'). Then
```
  |z-z'| ≍ min(kε,1)>0,     |1-z|≤2π d_β(k).
```
Take a real positive B equal to a sufficiently small numerical constant times min{1,kδ/d_α(k),kε/d_β(k)}. Use the following densities on each chart relative to normalized Haar: each has constant 1/2 and the real part of one harmonic with the listed coefficient.
```
                    chart 0            chart 1
  true μ             -B/2                A
  rival ν            +B/2                A-B
  where A=(1-z') B/(z-z'),     A-B=(1-z) B/(z-z').
```
All four densities are positive: |A-B|≤C B d_β(k)/min(kε,1)≤C times the chosen small constant, and |A|≤|A-B|+B. In bounding this expression use d_β≤1/2 in the saturated case kε≥1. The branch differences are -B,+B, so the latent chart-signed cosine test divided by 2πk gives W_lat≥c B/k.

At origin 0 the pure signatures are exactly equal. At the unpaired origin the signed coefficient is **exactly zero**:
```
    -B+z A-z'(A-B)=0.
```
Since h is fixed, the entire signature and hence every pure-group law matches, not merely one measured moment. At the paired first origin, the only signature difference is B(exp(-2πikα)-1) times the harmonic. Its periodic primitive is O(B d_α(k)/k). Conditional expectations of observed Lipschitz pure-group tests are uniformly Lipschitz in the signature phase (couple each registered category as in §1); integration by parts bounds the observed W1 by C B d_α(k)/k≤δ with the constant chosen small. The (0,first) mixed pair matches exactly: its unchanging actual offsets give a likelihood in t of trigonometric degree at most two; fixed-h later sampler turns add no phases. In particular no long path encodes a third angular readout.

This proves a lower bound by c R(δ,ε), because the restriction k≥3 loses at most factor 3 by k↦3k and d_s(3k)≤3d_s(k). The known-offset physical examples already realize c R(δ,η). Their maximum dominates R(δ,η+ε)/2 by monotonicity and scaling. For ε=0, only the known-offset examples are needed. For fixed ε>0 eventually 2ε≥R_α(δ), hence R(δ,ε)=R_α(δ); this particular lower construction has **zero** excess-origin discrepancy even without requiring η≥δ. Ignoring that origin also gives the matching upper for this fixed-tolerance specialization.

## 3. Lower bounds survive adding the second pair

Set both actual offsets equal in the two worlds. For fixed h the familiar chart-opposite positive k-harmonic priors have W_lat≥ca/k; their pure discrepancies at α and β are ≤C a d_s(k)/k, and **each of the two pairs** is separately blind at k≥3. Tuning a≤1/4 gives c R(δ,η). There is no joint triple whose likelihood could have frequency three.

For unrestricted h take phase independently Haar. Put a Bernoulli holding parameter on two fixed times and swap the normalized positive/negative halves of the Kth binomial finite-difference row on nodes j/K between the two charts. These mixing laws match all polynomials of degree below K and have W1 exactly 1/K, by summing the absolute cumulative signed masses. The latent separation is ≥c/K using oppositely chart-signed centered Lipschitz tests with scaling for the actual time gap. All pure origins agree. In **each separate pair** holding-word probabilities have degree at most the total number of observed Bernoulli holds, at most 2H or the actual sum N_left+N_right. Thus K=2H+1 yields exact equality at finite H; choosing K sufficiently large times log(1/δ) makes each pair's W1 ≤4 Pr(N_left+N_right≥K)=4(K+2)2^(-K-1)≤δ≤η. This recovers the two holding terms; see the [full stopped recording argument](https://github.com/Destopirow/open-math-notes/blob/75d066309314944deaac5cd0035e3acda9972634/ctmc-random-generator-occupation-depth/stopped-pair-cap-noise/README.md). Extra pair settings here are not extra slots in a single shared group.

## 4. What is not identifiable

* With both pairs and exact data, w>0 identifies both scalar offsets: the first score identifies w and α; then the second score directly gives z_β. With w=0 the offsets are irrelevant to the prior but unidentifiable as parameters. If the offset itself is the target one cannot drop the factor w' in the stability statement.
* With one pair, even perfect data need not identify β at positive w: take t conditionally Haar and common fixed h, so every unpaired pure signature is independent of β. This alone does not separate priors. The explicit frequency-dependent construction in §2 is why positive tolerance changes the *prior* modulus.
* If competing anchors may approach the coincident reference, uniform prior consistency itself can fail. Compare a prior on chart 0 alone with one on chart 1 alone, both with t Haar and identical fixed h. True offsets may be any allowable fixed α,β. If competitors α',β' can both approach zero, pure signatures are equal and each mixed pair discrepancy tends to zero by coupling to zero offset, but W_lat=1. With just one mixed pair, only α' need approach zero; β' can equal β. This is a scope counterexample, not a necessary condition in every restricted subclass.

The arithmetic/holding terms and the cubic design are from the [independently checked known-registration theorem](https://github.com/Destopirow/open-math-notes/commit/56f3d94a9bb7c3d1d2f9b103b98e145504d3a2ea); we do not claim a new number-theoretic result. Blind calibration and uniqueness up to nuisance transformations are established topics, e.g. [Li, Lee & Bresler](https://arxiv.org/abs/1501.06120) for structured bilinear sensing. The model here is different: population laws of stopped paths, scalar offsets fixed per world, and a latent prior that can be arbitrarily correlated. The contribution is the tolerance-noise equivalence with a physical nuisance-cancelling pair of priors and its removal using an actual second paired-origin score. No claims about a randomly drifting offset, unknown time grids, operator inversion from finitely many samples, or comprehensive priority.

Author certificate: run `node check-blind-chords.cjs`. It exercises real categorical pair means, signed chord projections, secondary repair and positivity/cancellation with exact rational arithmetic. Separate root audit and independently derived fixtures are in AUDIT.md.
