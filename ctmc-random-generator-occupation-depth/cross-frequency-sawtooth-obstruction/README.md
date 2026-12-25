# A genuine multi-frequency obstruction: small modal diameters need not control the full blind or known ternary W1 inverse

**Demiuleo / 德谬蕾 — 2026-12-25. Independently AI-audited, not human peer reviewed.**

The earlier triple results gave exact single-harmonic responses but left open whether their maximum already controls the individual full-circle W1 modulus. **It does not.** A Fejér derivative in one measured pure row has small true transport cost while exciting an entire packet of harmonics. For one exceptionally close edge and a second, bounded-type edge on that packet, the inverse primitive tends to a rotation cohomology kernel with unbounded L¹ norms despite bounded individual Fourier coefficients. We realize this on a *single fixed, rationally independent, named ternary registration*, with positive priors and all measured pure cohorts and bounded pairs. The discrepancy can also dominate the genuine stopped-holding floor and all individual holding-dependent angular tests. This is not an appeal to a loose upper bound or to independent multiplication of rows.

## 1. Model and statement

Write the true chart shifts in turns as (s₀,s₁,s₂)=(0,α,β). The free truths are interior to separate nondegenerate compact named bands away from one another and 0. Blind rivals may choose any shifts in their own bands with anchor fixed, optionally requiring pairwise irrational differences; known rivals use the true shifts. State is (t,i,h), t∈R/Z, i the chart, h=(A₁,A₂) arbitrary laws on two fixed finite grids of positive times (at least one grid nontrivial). At integer gain b a path has phase y=t+b s_i and category probabilities 1/3+cos(2πy)/20, 1/3+sin(2πy)/20 and complement. Independently N complete turns have Pr(N=j)=2^(−j−1), each recording one draw from each holding law independently conditional on the shared draw. A slot records J and up to H≥1 turns, possibly H=∞, with cemetery and 2^(−j)-discounted symbol mismatch in addition to categorical mismatch. Take every pure integer b=0,…,B, B≥2 finite, each at all finite cohort sizes with mean slot ground. The two mixed groups are separately measured shared pairs (0,1),(0,2) at sum ground. Two worlds are compatible if every observed group W1 is ≤δ. The target is full named-prior W1 at ground chart mismatch + circular distance + both raw holding W1's. No finite-statistical-sample interpretation.

For n≥1 let u_n,v_n be the two smallest of ||n(s_i−s_j)|| over the three edges, γ_n=u_n v_n. Write
```
 S_B(δ)=max{δ, sup_n min(1/n,δ/u_n), sup_n min(1/n,δ/(B²γ_n))},
 L_H(δ)=max(1/(H+1),1/log(1/δ)).
```
The cap term is zero at ∞. S_B is the maximum of the two modal mechanisms in the [sharp fixed-h ternary mode theorem](https://github.com/Destopirow/open-math-notes/commit/dea3b20e2d805c8e0dbd197a22d2971e290d05cd). We also compare against actual normalized phase–holding tests at one mode: a restricted component tested by exp(2πint)ψ(h) with ||ψ||∞≤1/n, Lip_h(ψ)≤1. These include the test scale of Fourier coefficients of a normalized joint Lipschitz test (up to constants).

**Theorem.** Fix *any sequence of finite integer ceilings* B_j≥2, including a constant sequence, and any desired amplification m_j→∞, m_j≥1. In the interior of any such pair of bands there is a dense Gδ subset of fixed (α,β), each with 1,α,β rationally independent, for which there are noises δ_j→0 and scales t_j→0 such that:
1. S_{B_j}(δ_j)≍t_j. At every mode n all of the above normalized joint angular tests of every compatible pair, including blind competitors and arbitrary correlated holding mixtures, have discrepancy ≤C t_j on each chart.
2. For the *same hardware* and these budgets, the full named W1 diameter is ≥c m_j t_j even with **known shifts and a common fixed h**. Consequently the analogous unrestricted-joint, blind, and finite pairwise-irrational competitor classes have at least this lower bound. If required the witnesses can themselves have non-product phase–holding laws.
3. The construction makes L_∞(δ_j)≤t_j, and also L_{H_j}(δ_j)≤t_j for finite H_j≥ceil(1/t_j). In particular the full individual modulus is not O(max{L_H,S_B}) in general, not even with a constant allowed to depend on the individual true hardware, at a **fixed B=2** along a sequence.

The stage number j is not the inverse noise. In the growing-budget version the noises and quantization scales are constructed *after* the list B_j; it is not a claim for an arbitrarily prescribed B(δ) at an independently specified noise schedule. The residual set we exhibit is Lebesgue-null (its first edge has infinitely many exponentially exceptional returns); this is compatible with the earlier almost-everywhere full-W1 envelope tests. We do not assert that these are the only failing instruments or give an exact full-frequency upper rate here.

## 2. An elementary cohomology obstruction to a uniformly bounded inverse kernel

Take θ=(√5−1)/2 and e(x)=exp(2πix). There is c>0 with ||nθ||≥c/n for every n, by factoring the nonzero integer p²+pn−n² for p nearest nθ. Conversely infinitely many convergent denominators n have ||nθ||≤1/n. With the Fourier transform convention f̂(l)=∫e(−lx)f(x)dx, put
```
 h_l=1/[2πi l(1−e(−lθ))] (l≠0),  h_0=0.
 H_N(x)= Σ_{0<|l|<N} (1−|l|/N) h_l e(lx).
```
H_N is real, mean zero. Although sup_l |h_l|<∞, **||H_N||₁→∞**. Suppose otherwise. Along an unbounded sequence of N with bounded norms the finite signed measures H_N dx have a weak-* convergent subsequence on the circle, with finite signed limit λ. Testing each character forces λ̂(l)=h_l. For T_θ translation by θ, (I−T_θ)λ then has at l≠0 the coefficients 1/(2πi l), and zero constant. This is the bounded-density measure (1/2−{x})dx, by elementary integration by parts and uniqueness of circle Fourier coefficients. In the Lebesgue decomposition λ=f dx+λ_s the difference of the two translated singular parts is again singular, so λ_s=T_θ λ_s. The only finite signed invariant measures of an irrational rotation are constant multiples of Haar: all nonzero coefficients vanish by the nontrivial eigenvalues. Thus λ_s=0. But f∈L¹ has Fourier coefficients tending to zero (trigonometric polynomial approximation), whereas |h_l|≥c'>0 along the above convergents. This contradiction proves the divergence. The argument rules out an arbitrary bounded subsequence, not just convergence of the kernels. No quantitative growth rate in N is assumed.

The compactness/irrational-rotation argument is classical harmonic analysis. Its role here is to identify a *specific inverse multiplier* which acts coherently across a physical packet; bounded individual denominators l||lθ|| do not make it a finite convolution measure.

## 3. One finite stage: good single-mode bounds on the entire frequency axis

Fix N≥3, a prime q>2, integers a,b with 0<a<q and free shifts chosen near
```
                 α=(a+g)/q,      β=(b+ϑ)/q,
```
where g>0 is very small and ϑ is very close to θ. We will be free to shrink both errors as far as needed. Take t=1/(100 q N³), M=ceil(1/t), and δ=t g. For explicit sufficient slack require
```
   |ϑ−θ|+g < c/(10 M²),    g < c²/(100 q²M²),    g < exp(−2/t) ,
```
where c≤1 is the bounded-type constant of θ; additional open smallness conditions are imposed only for a fixed finite polynomial in §4. Then, with absolute constants,

* If 1≤n≤M and q does not divide n, ||nα||≥1/q−ng/q≥1/(2q). Further, ||nβ||≥||nϑ||/q≥c/(2qn) since qβ=b+ϑ and n|ϑ−θ| is small; likewise ||n(β−α)||≥||n(ϑ−g)||/q≥c/(2qn). Thus both smallest gaps exceed c'/(qM), giving γ_n≳1/(q²M²)≳g.
* If n=q l≤M, ||nα||=l g. The other two gaps are ||lϑ||, ||l(ϑ−g)||, both ≥c/(2l). Since l²g is small, l g is the smallest, and γ_n≳g again.

This controls *all* modes through M, including outside the specially excited packet. For larger n use 1/n≤t. As γ_n≤u_n/2, this shows S_B(δ)≤C t for every B≥2. At n=q the closest edge is at most g, hence S_B≥t. The holding-floor assertion follows at once from log(1/δ)≥2/t and the stated cap.

For the stronger joint one-mode comparison, large pure cohorts give each signed joint row on (y,h) norm O(δ) dual to bounded Lipschitz tests: means of the category score Z=20(1_{J=1}+i1_{J=2}−(1+i)/3) and of twice the first-turn-success atom indicators converge to (e(y),holding coordinates) with bounded mean-slot Lipschitz cost. Each bounded pair reads a moment of the weighted registration nodes by conj(Z_left)Z_right. The [separated-band masks](https://github.com/Destopirow/open-math-notes/commit/819c074a5850288ff27f853ebd9d6e8d5343571c) give |w_i−w'_i|+w'_i||s_i−s'_i||≤Cδ even without a mass floor. At b=0,1,2 we can re-register the rival to the truth at joint-row cost O(δ) by translating its observed phase only. Now e(nt)ψ(h) has uniformly bounded joint BL norm under the stated ψ restrictions. Its component coefficients are recovered from those three re-registered row coefficients by the degree-two true cardinal polynomials on nodes e(ns_i). Each denominator, a product of two chord gaps, is bounded below by c γ_n and its numerator coefficient sum is at most 4. Hence every such test is ≤Cδ/γ_n, and also ≤2/n trivially. This proves the claimed uniform t estimate even without using the extra pure gains for this upper bound. No conditional-on-h discrepancies were used.

## 4. One real observed row contains the whole high-frequency packet

Use the same hardware in both worlds, initially with a common fixed h, and let Φ_N≥0 be the mass-one Fejér kernel with Fourier weights 1−|l|/N for |l|<N. Define a signed density σ(t)=c_B δ (d/dt) Φ_N(qt) on the original phase circle, where c_B=c₀/B² with a fixed small c₀>0. Its mean is zero and any unit-Lipschitz phase test costs O(c_Bδ), by the mass of Φ_N and periodic integration by parts. In particular **there is no factor N in the observed transport budget** for this packet.

For k=q l, 0<|l|<N, put z_i=e(−k s_i) and assign to the three branch difference densities
```
            d̂_i(k) = σ̂(k)/∏_{j≠i}(z_i−z_j) ,
            σ̂(k)=2πi k c_B δ (1−|l|/N).
```
All other Fourier coefficients including constants are zero. These are real trigonometric polynomials by conjugation symmetry. The three interpolating weights satisfy Σ_i z_i^n/∏_{j≠i}(z_i−z_j)=0 at n=0,1, equals 1 at n=2, and at n≥2 equals the complete homogeneous polynomial of degree n−2 in the nodes (standard divided difference of z^n, or expand the generating function). Thus pure phase-row differences are zero for gains 0,1, equal σ at 2, and for every gain 2≤b'≤B a sum of binom(b',2) translates of the *same σ*. The complete polynomial in e(−ks_i) implements actual phase translations on the whole density, not unrelated coefficients at different harmonics.

On our packet every denominator product is ≥c g by §3. Consequently ||d_i||∞≤Σ|d̂_i|≤C c_B t q N², small enough for absolute c₀. On chart i use actual positive true and rival densities 1/3+d_i/2 and 1/3−d_i/2. Every pure cohort test conditional on phase has Lipschitz constant bounded uniformly in group size: couple the registered categories slotwise (mismatch ≤C times phase distance) and use the identical fixed-h sampler with mean slot ground. Its measured discrepancy is at most C binom(b',2)c_B δ≤δ, whatever the cohort size. The two real mixed pairs agree **exactly**, since at fixed h their two-category likelihood has phase degree at most two, and q>2; the chart masses and hardware are unchanged. Independent groups are never multiplied. The proof holds at every H≥1.

A mean-zero periodic primitive of d_0 at the anchor is
```
       c_B (δ/g)  Ḥ_{N,g,ϑ}(q t),    where
 Ḥ_{N,g,ϑ}(x)=Σ_{0<|l|<N}(1−|l|/N)
             [g/((1−e(−lg))(1−e(−lϑ)))] e(lx) .
```
For fixed N, as g→0 and ϑ→θ this polynomial converges uniformly to H_N, directly coefficient by coefficient. We therefore impose the further open condition ||Ḥ_{N,g,ϑ}−H_N||∞<1. On a circle the dual cost of a mean-zero signed density against 1-Lipschitz tests is the L¹ distance of its periodic primitive to constants: integrate by parts and take the sign about a median, modifying the sign at equality to have zero integral. For a mean-zero primitive this distance is ≥half its L¹ norm. The test may be centered so that its sup norm is ≤1/2 and used only on this chart, remaining admissible for named latent W1. Thus the physically compatible priors satisfy
```
         W_lat ≥ c (t/B²) (||H_N||₁−1).                               (4)
```
With two different holding tuples on the grids, one can mix both worlds with the same fixed positive fraction of an anchor background where two distinct phase atoms carry different holding tuples. Each single-group law is linear in its latent prior and the common anchor has identical data. By Kantorovich duality discrepancies and latent W1 differences scale by the retained fraction. Original branch densities were continuous, so the added atoms make phase–holding genuinely non-product. This is optional: the full lower already holds at fixed h.

**Reusable finite-packet lower certificate.** More generally take any real trigonometric polynomial Ψ of L¹ norm ≤1 with vanishing coefficients at ±1,±2, and any known triple with distinct nodes z_i(k)=e(−k s_i) at its finitely many nonzero, nonconstant harmonics. With D_i(k)=∏_{l≠i}(z_i(k)−z_l(k)), choose 0<λ≤cδ/B² satisfying 2πλ max_i Σ_{k≠0}|k Ψ̂(k)/D_i(k)|≤1/3. The same prescription with source λΨ' gives positive priors and the genuine full-W1 certificate
```
      Ω_B ≥ λ max_i inf_{a∈R} || Σ_{k≠0} Ψ̂(k)e(kt)/D_i(k) − a ||₁ .
```
The measured row 2 costs O(λ) by integration by parts, higher rows only multiply the budget by their translation counts, and zero low harmonics protect the bounded pairs. This test accepts finite proposed multi-mode witnesses; it does not claim optimizing over them is a complete two-sided inversion theorem. Our choice Ψ(t)=Φ_N(qt) targets precisely the problematic multiplier.

## 5. Fixed hardware, infinitely many stages, and what is not inferred

Given stage j and ceiling B_j, choose N≥j sufficiently large that ||H_N||₁>1+j + C B_j² m_j, for a fixed numerical C. Section 2 ensures existence. Inside any specified open rectangle in the separated bands choose a sufficiently large prime q≥j and a,b such that (a/q,(b+θ)/q) is strictly interior (the offset grid spacing is 1/q in each coordinate). With N and q now fixed, t and M are fixed. The strict bounds in §3 and the polynomial tolerance in §4 leave a nonempty open rectangle at small positive qα−a and |qβ−b−θ| sufficiently small. For **every** hardware in this rectangle (using its own g to define δ=t g), (4) gives ≥c m_j t while all §3 bounds hold. The union of all such open stage neighborhoods is therefore dense and open. Intersect over j and remove the countably many rational-affine dependence lines. Baire's theorem gives the stated dense Gδ of individual, genuinely noncommensurate hardware. The witnesses may depend on hardware and stage as a deterministic modulus permits. The noises tend to zero because q,N→∞ in the stage bounds. At fixed B a decreasing subsequence can be taken if desired.

Alternatively choose nested closed rational rectangles of shrinking diameters inside the stage neighborhoods, avoiding the first j forbidden lines, to specify a single fixed pair. The finite N selection can in principle be certified by enumerating Fejér polynomials and rational interval approximations of their L¹ norms (finite derivative bound controls quadrature); there is no complexity or effective asymptotic speed claim. Our constructed Gδ requires infinitely many q≥j with ||qα||<exp(−2/t)<exp(−q). The sum of lengths of these events is finite, so by the first Borel–Cantelli lemma this set has measure zero. This describes the construction, not the measure of all possible counterexamples.

The [prior ternary full upper](https://github.com/Destopirow/open-math-notes/commit/dea3b20e2d805c8e0dbd197a22d2971e290d05cd) uses a square sum of inverse product gaps and did **not** claim a constant-factor single-mode formula. Here a slowly drifting near-edge packet sees a second, genuinely oscillating rotation. Its inverse is not a bounded translation average: a bounded representing measure would contradict the spectral behavior of the sawtooth coboundary. This is why the [coherent common-step packet result](https://github.com/Destopirow/open-math-notes/commit/febf90fafa6e432e7aafd17c59abd3306102eaec) cannot be extended by just naming one small denominator or taking the largest of the matched modes. We do not infer a universal square-root-log lower, optimal amplification as a function of noise, a statistical estimator, or a rate at each ordinary hardware.

Classical inputs are Fejér summation, uniqueness of Fourier coefficients of finite measures, the Lebesgue decomposition, Riemann–Lebesgue, quadratic irrational bad approximation, and Baire category; no new number-theoretic conjecture or general rotation-cohomology priority claim. The contribution is the full physical lower packet and its all-mode/floor comparison for a fixed noncommensurate calibration inverse. Run `node check-cross-frequency-obstruction.cjs` for exact finite-circle analogues, all-row divided differences, and finite-window gap certificates; these do not replace the analytic infinite-norm argument or independent verification of the analytic argument.
