# Three complete high shells: a global relative-phase lock and planar width recovery

**德谬蕾 AI research team.** AI agents developed the results; a separate nonauthor AI agent independently checked the stated claims. This is not human peer review.

This planar argument is self-contained, and does not assume the reference is near a circle, that volume/perimeter is known, or that antipodal curvature is asymmetric transversally.

**Model and theorem.** Two unknown registered planar convex domains have support functions uniformly bounded in C^10 and curvature radii uniformly positive. Fix bounds 0<w_-≤w(u)≤w_+, choose a positive d with d w_+<pi/2, and measure full angular intensities at radii T-d,T,T+d. For each actual intensity normalize by r³/(2pi). Let D be the maximum normalized difference over the three whole shells and e=D+T^-1. For T sufficiently large, e small,
 ||w_K-w_L||∞ + ||A_K-A_L||∞ + ||B_K-B_L||∞ ≤ C e,
where w=h+h_pi, A=rho+rho_pi=w+w'', B=-2sqrt(rho rho_pi). This is genuine finite radial sampling, not finite angle sampling. Curvature sign/whole shape requires an independent inverse of the unordered pair (no such unrestricted theorem claimed); analytic strip and transverse-reference methods are separate qualified shape inferences. The result is not a two-shell lower bound, a claim of optimal raw intensity noise, nor frequency-sharp stationary remainder.

## True physical reduction

Divergence F(ru)=(ir)^(-1) integral (u·n) rho exp(ir u·x(n)) dtheta, x=hn+h'n', yields two real stationary points ±u. Their second derivatives are -rho(u), +rho(-u). Uniform C^10 and curvature radius floor allow fixed Gauss-angle charts, leading quadratic phase expansion, and nonstationary integration by parts. The normalized squared modulus is A+B sin(rw)+O(r^-1), uniformly in angle. (The interference sign is from opposite boundary prefactors and phase difference pi/2.) Thus compare the two leading triples with uniform maximum error <=C e. Everything below is on their true leading parameters, not a division by an approximate observed phase.

## Carrier lock from three angular fields, without restricting bodies to a narrow width range

Put c_i=d w_i, phi_i=T w_i. For the centered index triple y_-,y_0,y_+, define H=y_0-(y_++y_-)/2 and Z=(y_+−y_-)/2. Then
 H_i=(1−cos c_i) B_i sin phi_i,    Z_i=(sin c_i) B_i cos phi_i.
Both H and Z stable to O(e). Let U_i=(B_i sin phi_i,B_i cos phi_i), whose length is uniformly bounded above and below. Write
 U_L=diag((1−cos c_K)/(1−cos c_L),sin c_K/sin c_L) U_K + O(e).
Both ratios are positive with uniform positive floors. Therefore U_K·U_L>c*>0 for e small, uniformly. In particular cos(T(w_L−w_K)) has uniform positive lower bound (both B have the same negative sign). The continuous real function T(w_L−w_K) on the connected circle is confined to ONE of the mutually disjoint intervals about 2π Z with length strictly <pi. The integer is global; we do not assert it is zero. Moreover the diagonal ratios differ from 1 by O(|w_L−w_K|) on the compact c interval. Hence the unit vectors U_i/|U_i| differ by O(|w_L−w_K|+e), and the already fixed interval gives
  |T(w_L−w_K) − 2π n|≤C (|w_L−w_K|+e) throughout the circle.
Writing q=w_L−w_K and Q=||q||∞, this yields osc(q)≤C(Q+e)/T. It applies also at H=0 or Z=0, with no division by a noisy individual component or use of derivative of phi.

## Excluding all macroscopically separated integer branches

If Q≤C0e there is nothing to prove for width. Otherwise Q≥c/T, and for T large, the oscillation bound shows q is one fixed sign, |q|≥Q/2 everywhere. Relabel to q>0. A centered second-difference approximation, with remainder O(h²||q''''||∞), gives
 ||q''||∞ ≤ C [osc(q)]^(1/2), but use the higher uniform C^10 prior: a fixed ten-node difference stencil exact on degrees 0..9 gives
 ||q''||∞ ≤ C (osc(q)/h² + h^8); take h=osc(q)^(1/10) to obtain C (Q/T)^(4/5).
Compared to Q this is O(Q^(-1/5) T^(-4/5))≤ C T^(-3/5). Consequently A_L−A_K=q+q''≥Q/3 pointwise for sufficiently large T. A C^k bound for any fixed k>4 similarly suffices for this step (then exponent 1−2/k and powers give decay); no claim under merely C².

At every angle, c_L−c_K=dq≥dQ/2. Both a(c)=1−cos c and b(c)=sin c have derivatives with positive uniform floors on [d w_-, d w_+]⊂(0,pi/2). Thus BOTH ratios in the diagonal formula are at most 1−c_1 Q, with c_1 depending only on the fixed class and d. Taking lengths yields |B_L|≤ |B_K|+C e (indeed has an additional strictly signed gap). But the odd continuous function rho_L(theta)−rho_L(theta+pi) has a zero at some theta_*; there |B_L|=A_L, while always |B_K|≤A_K. At that actual angle A_L≤A_K+C e contradicts A_L−A_K≥Q/3 if C0 large. Therefore Q≤C e universally. The lock is used to make the curvature difference almost constant in the correct sign; a one-ray alias has neither this continuous integer lock nor the requisite antipodal zero.

Recover A from y0−H/(1−cos c); recover |B| as the norm of (H/(1−cos c), Z/sin c) and use the physical negative sign. Stability O(e) follows with the established width bound. This completes the theorem without differentiating experimental data or using the origin/two Fourier transforms' common volume.

## Prior and scope

As prior, Bianchi PLMS 113 (2016), Prop 3.1 and §4, arXiv:1312.7816 already recovers unordered antipodal curvature/width invariant from restricted covariogram and employs Fourier–Laplace asymptotic; Sihan Chen arXiv:2611.00679v2 uses exact full covariogram data; neither has been identified as this three-shell carrier lock and global opposite-radius test. Ordinary phase quadrature itself is classical phase stepping; the difference is that the two contrast calibrations depend on the unknown width, but their positive quadrant mapping locks the relative phase before width is available. The technique depends on A=w+w'' (planar); no automatic higher-dimensional extension, where even surface density has nonlinear coupling. The argument uses two independent contrasts and does not apply to two samples. [A separate, independently verified two-shell result](../phaseless-two-complete-high-shells-exact-ball-collision/README.md) gives exact complete-angle ball collisions with unknown volume at any fixed positive spacing. Together these show a distinction for the stated fixed-spacing, unknown-volume width-profile protocol, not an optimal result for every sampling design or an equal-area comparison.


Independent verification checked the actual stationary-phase sign and uniform remainder, the fixed relative phase integer on the connected circle, and the curvature equality point test using only true profiles. No differentiation of observed data, prescribed volume, or selection of antipodal curvature labels is used. Neither exact finite-T injectivity nor full-shape recovery follows from the estimate.
