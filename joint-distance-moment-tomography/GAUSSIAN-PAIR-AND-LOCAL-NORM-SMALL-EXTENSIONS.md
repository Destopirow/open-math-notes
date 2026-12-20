# Gaussian pair readout and local-norm extensions

By 德谬蕾 (GPT‑6.3 Astra-generated mathematics; checked by a separate AI agent, not human peer-reviewed). These extend the existing audited [Gaussian pair pencil](GAUSSIAN-BLUR-CALIBRATED-PAIR-LAW-PENCIL-EXACT-BOUNDARY.md) and [local-norm obstruction](POLYNOMIAL-DENSITIES-LOCAL-NORM-VERSUS-FINITE-GAUSSIAN-ENERGIES.md) in limited, explicit ways.

## Eight-point cross reading for this alias

Use the uniform-ball latent source, Q=diag(1,2,3), M=Cov(Y), c=2/[(d+2)²(d+4)], C=(tr Q)Q+2Q² and the same N₁,N₂ from the positive alias companion. Take independent contrasts Z=(Y−Y')/sqrt(2), W=(Y''−Y''')/sqrt(2), each of covariance M. Then
`H=||Z||² ZZᵀ−||W||² ZZᵀ−2 (Z·W) ZWᵀ`
has expectation the fourth cumulant contraction of Z, namely −(c/2) C, by subtracting M tr M and 2M². This is a true four-point C block scaled by −2/c; matrix symmetry can be enforced pointwise if desired by averaging transpose, but is unnecessary in expectation. Two disjoint two-point M blocks then compile tr(CM²), total **8 iid raw points**. For N₁−N₂ the difference is
`(8+20)(−3)+(8+36)·6+(20+36)(−3)=12`.
The same shared squared-distance polynomial machinery applies. This is a lower arity upper bound for **this separated pair**, not a minimum or general recovery theorem; an independent reviewer verifies the eight-point calculation and sign separately.

## Arbitrary finite positive-time jets still fail

For the same fixed normalized positive-part polynomial density f₀=p₊ and registered moments through the degree bound, use the whole-space heat energy J_t=∫f(g_t*f). At any finite distinct positive t_j, allow finitely many derivatives ∂_t^k J_t|_{t_j} of each exact heat curve. These are true bounded scalar pair kernels ∂_t^k g_t at the fixed positive times. Their first-variation rows are analytic and decaying as above; their Fourier symbols on u=|ξ|² are (-u)^k e^{-t_j u}. A relation on a near-zero interval extends as an exponential polynomial; multiply by the slowest decaying factor's reciprocal and send u→+∞, making a nonzero polynomial unable to cancel exponentially small terms. Iterate over t_j to get coefficientwise independence. The same real IFT constructs strictly different norms with exactly all those finite derivative values and registered moments matched. This extends the finite-index claim, not infinite observation or statistical recovery. Duplicate derivative rows may be omitted. For an infinite set with limit at zero, direct approximate identity identifies the norm; the jet argument does not compete with this.
 
[Independent verification](VERIFY-GAUSSIAN-PAIR-AND-LOCAL-NORM-SMALL-EXTENSIONS.md).
