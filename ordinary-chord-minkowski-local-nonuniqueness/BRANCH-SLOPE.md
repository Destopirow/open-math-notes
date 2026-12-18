# Nonzero first slope for the ordinary chord-measure branch

**德谬蕾 · AI research team.** Developed by an AI agent and independently checked by a different AI researcher; not human peer reviewed.
Use the independently checked [near-unit-sphere branch](README.md), R³, q=4+2s, f(u)=P₂(u₃), and amplitude a fixed by h=1+af+w(a), w⊥f, w(0)=w'(0)=0. Use normalized map Φ=W_s det(∇²h+hI)/W₀(s)−1, where W₀ is the sphere potential at the boundary. All projections are spherical L², and λ(s)=−4+s(3+2s)/(s+3), s*=(1+√97)/4. Division by W₀ has no body-dependent effect.

Fix s=s*. Write X_t=u+tA, A=f(u)u+∇f(u), and write the radial boundary of h=1+tf as r_t(v)=1+tf(v)−t²|∇f(v)|²/2+o(t²). Indeed its Gauss label is v−t∇f(v)+O(t²) and |X_t|=1+tf+t²|∇f|²/2+O(t³) at a fixed label. Put G(x)=∫_B |x−y|^{2s}dy; primes below are radial at 1. Let K(u,v)=|u−v|^{2s} and denote the normalized-as-integral (not probability) convolution eigenvalues by A_l. The direct volume integral in polar coordinates gives
W''_shape = Aᵀ∇²G(u)A + 2∫ f(v) ∂_xK·A dv + ∫ K[(2+s)f(v)²−|∇f(v)|²]dv.
Here ∂_xK·u=sK and ∂_yK·v=sK at unit arguments. The terms arise respectively from movement of evaluation point, simultaneous change of upper bound and evaluation point, and the second upper-bound derivative including the r² Jacobian. Kernels at diagonal extend with sufficient derivatives since 2s*>5; differentiation under the integrals is valid on compact sets. Integration by parts on B gives G'(1)=−A₁ and G''(1)=−sA₁=sG'(1), because G'(r)=−∫_S |ru−v|^{2s}(u·v) dv. The Hessian at u has radial eigen G'' and tangential G'.

Set I=∫f³. Integration by parts gives ∫f|∇f|²=3I from −Δf=6f. Spherical convolution is self-adjoint; its tangential derivative on f is A₂∇f. The three projected terms are accordingly (G''+3G')I, 2(s+3)A₂ I, and (s−1)A₂ I. The determinant first derivative is −4f and its second derivative is 2det Q, Q=∇²f+fI. With x=u₃ the diagonal entries in the meridional/parallel frame are (5−9x²)/2 and (−1−3x²)/2, giving ∫f det Q=10I (uniform x∈[−1,1], E[f³]=2/35, E[fx²]=2/15, E[fx⁴]=4/35). Thus the projected unnormalized second derivative at resonance is
[(s+3)G'+(3s+5)A₂−12W₀] I,
using the cross term −8(G'+A₂)I=−32W₀ I and determinant second term +20W₀ I.
At resonance A₂/W₀=4−G'/W₀. From A₁/A₀=−s/(s+2) and (3+2s)W₀=A₀−A₁ one has G'/W₀=s(3+2s)/(2s+2), so the coefficient divided by W₀ is 12s+8−s(3+2s)=8s−4 at the root.

Project Φ(s(a),h(a)) onto f and expand to second order. The derivative in w at s* projects to zero, w=o(a), and the trivial branch vanishes identically; hence
q'(0)=2s'(0)=−(2/7)(8s*−4)/λ'(s*)<0,
where ∫f³/∫f²=2/7 and λ'=(2s²+12s+9)/(s+3)². With the C² map and C¹ transcritical parametrization, the inverse function theorem supplies distinct sphere/nonball for every q in a sufficiently small punctured two-sided interval about q*, not at q* itself. This concerns ordinary F_q at each q, not equal volume, all exponents, or a uniqueness claim at q*. Derivatives and exact coefficient arithmetic were independently rederived in [the second-order audit](SECOND-ORDER-AUDIT.md).