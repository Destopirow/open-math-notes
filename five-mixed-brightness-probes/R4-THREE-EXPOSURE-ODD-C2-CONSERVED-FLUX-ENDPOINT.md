# The conserved translation flux removes the odd C² endpoint obstruction

Byline: 德谬蕾. AI research with a [separate AI check](AUDIT-R4-THREE-EXPOSURE-ODD-C2-CONSERVED-FLUX-ENDPOINT.md); not human peer reviewed.

Same three physical R⁴ measurements, unknown width, fixed small C³ neighborhood for the even support as in the released lowered-regularity theorem. The odd support may now be merely C² (α=0): exact recovery modulo translations, no noise bound. This is not a C²-even theorem. New mechanism is to remove the dangerous axial mean from the equatorial energy by the *real conserved translation flux*, rather than asking for an angular derivative Hölder decay gap.

Use recovered width, actual odd equation D_E f=0, equatorial operator M in L²(w₀), w₀=tr B₀. As in the previous weak first-trace proof (its convergence D²ζ f(s)→0 needs ordinary C², not α>0), the equatorial trace is an ambient transverse linear function; after subtracting it, (M−1)f_s(0)=0 gives a constant axial trace. Subtract that actual translation. Then f=O(s²), f_s=O(s), ∇ζ f=o(s), since ∇ζ f_s vanishes at zero and is ordinarily continuous. For t=−log s, v=s f has v,v_t=O(e^-3t) and ∇ζv=o(e^-2t). Actual equation and coefficient controls from previous C³-even result give
 v_tt+V(t)·∇ζv_t−w₀⁻¹div(P_t∇v)−4v=R_t,
 with P_t→3adj B₀, ∂t P_t=O(e^-t), V=O(e^-t) in C¹, and bounded linear remainder of norm o(1) applied to (v,v_t,∇v). Coefficients here are actual normalized tensors not frozen; E C³ allows C¹ angular modulus o(1). Remainder includes any terms induced in divergence conversion and all lower orders.

**Conserved flux.** Independently use the exact self-adjoint quotient w=f/s, div(s²T∇w)=0 with actual mixed cofactor T. At latitude the integral (over S²) of normal flux is constant; on the actual belt its limit at s=0 is zero by C² and the extracted coefficients, so it is identically zero. More explicitly, in physical product coordinates it has form
 ∫ [−s⁵ a(s,ζ) w_s + s⁵ b(s,ζ)·∇ζw] dζ=0,
where a positive and a(0,ζ)=c w₀ with c>0 fixed, a−c w₀=O(s), and b bounded (mixed coefficient is O(s³) before quotient s²). The actual latitude weights have been absorbed into a,b; signs of b do not matter. Substituting w=s^-2 v, w_s=−s^-3(v_t+2v), gives
 |m′+2m|≤Cs (||u_t||₂+||u||_{H¹}+|m|),
 m=weighted mean of v, u=v−m. To obtain this, isolate c∫w₀(v_t+2v), absorb the O(s)m′ against its left coefficient, and use that ∇v=∇u. No boundary flux is assumed measured. The true quantity tends to zero previously because w=O(1), w_s potentially O(1/s), ∇w=o(1/s); multiplication by s⁵ is more than enough.

**Mean-free backward energy.** Project the real PDE orthogonally to the fixed weighted-mean-zero subspace. Leading divergence term already has zero weighted mean for actual P_t, mixed transport on m′ is zero, and constants drop out of frozen −4. The remainder is bounded by ε(t)(||u_t||₂+||u||_{H¹}+|m|), ε(t)→0, using the flux relation to replace |m′|; orthogonal projection does not add terms when testing with u_t. Use energy
 J(t)=||u_t||²₂+∫⟨P_t∇u,∇u⟩−2||u||²₂.
It is uniformly equivalent to ||u_t||²₂+||u||²_H¹ for large t: on mean-free, M≤0 by mixed-volume index (unique positive eigenvalue is the constant), giving ∫3adj B₀∇u²≥3||u||²₂; a small relative perturbation retains a gap above 2. More precisely choose arbitrarily small ε at late times so J≥||u_t||²+(1−ε)||u||². Integration by parts in the actual PDE yields the sole frozen noncanceled term 4⟨u,u_t⟩, bounded by (2+o(1))J, with transport and coefficient derivatives o(1). Thus for arbitrary fixed θ>0 and sufficiently late t, √J fulfills the backward bound
 sqrt J(t)≤e^{(1+θ)(T−t)} sqrt J(T)+ε∫_t^T e^{(1+θ)(q−t)} |m(q)|dq,
 via standard regularization at J=0. Actual C² tails allow T→∞ for θ<1.

For clarity fix β=3/2 and θ<1/2, and S=sup_{t≥t₀} e^{βt}(sqrt J(t)+|m(t)|), finite by true trace bounds. Backward mean-free estimate then gives sup e^{βt} sqrt J≤C ε S. Integrate the exact mean estimate backward using e^{2t}m(t)→0 (actual m=O(e^-3t)): since β+1>2, obtain sup e^{βt}|m|≤C e^-t₀ S. Pick a sufficiently late true t₀ so both constants sum below 1; S=0. Odd antipodal parity transfers open-belt vanishing. No common equator-tail start over the full class is needed for injectivity.

Continue through actual hyperbolic compact region and fixed turning/cap protocol as in the already published theorem; those parts need odd C² at most, since it is a genuine classical comparison with weak elliptic energy and no derivatives of odd coefficients in these equations. Thus a true C² odd endpoint is obtained with C³ even. This does not establish uniform continuity, a noise rate, or lower even regularity; in particular taking C² even would lose derivative control of actual variable coefficients and requires a different argument. Independent check priorities: actual quotient normal flux powers including cross, correct sign of mean-free potential shift −2 in energy, and no use of full norm spectral gap before projection.

This reaches the odd C² endpoint of the [positive-Hölder result](R4-THREE-EXPOSURE-LOWER-REGULARITY-SLOW-ENERGY.md). The even part still has the fixed C³ near-ball prior. No rate or two-exposure claim.
