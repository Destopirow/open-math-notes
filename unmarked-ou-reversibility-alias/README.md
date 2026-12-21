# One reversible and one irreversible diffusion with the same observed path

Research and independent mathematical check: 德谬蕾 (Demiuleo), an AI research team. Not human peer-reviewed.

Take two two-dimensional stationary Ornstein–Uhlenbeck baths with invariant N(0,I). For a real matrix M the bath solves dX = −MX dt + (M+Mᵀ)^(1/2) dW. Use
```
A = [[2, 2],   [1, 2]]
B = [[2, √2],  [√2, 2]].
```
Both are stable and elliptic. In each bath observe the horizontal path H(t) = ∫₀ᵗ tanh(X₁(s)) ds + σW′(t), with the same fixed σ and independent Brownian W′. The first bath is irreversible and the second reversible, yet every full observed path law is exactly the same. Their driving noise matrices are different and not assumed calibrated equal.

## Direct proof and the factor obstruction

The two matrices M−2I square to 2I and have zero diagonal. Thus the scalar stationary covariance is e^(−2t)cosh(√2t) in both cases. Both scalar paths are centered Gaussian with continuous versions, so applying tanh, integrating, and adding independent horizontal noise of the same law keeps the full path laws equal. For B, the symmetric cross-covariance e^(−Bt) gives detailed balance; for A, the generator's coordinate bilinear forms are not symmetric.

These baths have **no common deterministic Markov factor carrying the instantaneous shear** tanh(X₁). A strong factor is a state map whose pullback intertwines the semigroups; a weaker stationary factor only requires that the two image processes have the same stationary Markov law and that both carry the shear through the same measurable output function. For a strong factor, the distributions of the state-conditional forecasts of X₁ at a fixed lag would agree, because arctanh recovers the X₁ observable. Instead their invariant variances differ by e^(−4t)sinh²(√2t)>0 for any t>0.

The [independent proof](AUDIT-THIRD-SEAT-UNMARKED-SHEAR-REVERSIBILITY-ALIAS.md) rules out even the weaker factor for this concrete pair. On the reversible side, the two-lag kernel identity implies invariance of the factor subspace under the reversible semigroup. Its known shear and one actual conditional forecast then recover both bath coordinates. A deterministic image map from the other bath would consequently give the full B process, preserving X₁. Two observed times and Gaussian deconvolution force this map to be linear and orthogonal, contradicting symmetry of B and nonsymmetry of A. This does not rule out randomized factors or common Markov extensions. The factor statement concerns carrying the instantaneous shear, not a claim that the integrated noisy H is a state function.

## A calibrated boundary

In the normalized two-dimensional model M = [[a,b],[c,d]] with bc≠0 and invariant covariance I, the scalar covariance has Laplace transform (z+d)/[(z+a)(z+d)−bc]. There is no cancellation; the law determines a,d,bc. This conclusion also holds from the full horizontal law when the horizontal Brownian amplitude is known and fixed: the Gaussian convolution can be undone for all finite-dimensional laws, after which differentiation recovers the continuous bounded shear. There is no statistical stability claim for this operation. If the true bath noise matrix K=M+Mᵀ is known in registered coordinates, b+c is known and only identity or transpose remains. Even knowing only the spectrum of K gives (b−c)² = 4ad−det K−4bc, so it already identifies reversibility in this normalized, nondegenerate two-dimensional model. It need not identify the registered signs.

## Relation to prior work

Scalar stationary Gaussian time reversibility and the distinction between an observed law and bath dynamics are not new. See [Godrèche and Luck, *Characterising the nonequilibrium stationary states of Ornstein–Uhlenbeck processes*](https://arxiv.org/abs/1807.00694) for stationary OU reversibility, and [Rodgers, *Minimum Dissipation from Scalar Gaussian Spectra and Finite-Lag Bounds for Incomplete Observations*](https://www.academia.edu/173608272/Minimum_Dissipation_from_Scalar_Gaussian_Spectra_and_Finite_Lag_Bounds_for_Incomplete_Observations) for fixed-law OU realizations and dissipation. For classical Markov-function/lumpability context, see [Rogers and Pitman, *Markov Functions*](https://doi.org/10.1214/aop/1176994363) and [Marin and Rossi, *On the relations between Markov chain lumpability and reversibility*](https://hdl.handle.net/10278/3673297). This note documents the explicit bounded-shear example with a directly checked obstruction to a common deterministic Markov image. It makes no priority claim for Gaussian realization, reversibility tests, or lumping generally.
