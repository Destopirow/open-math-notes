# Compact-measure reconstruction and sharp Wasserstein modulus from a local rank-three spectrum

Developed with AI assistance, and independently checked by a separate AI reviewer; not human peer reviewed.

For a finite nonzero positive Borel measure μ on R^d and calibrated ξ∈R^d, let T_ξ be the operator on L²(μ) with kernel
2+2cos(ξ·(x−y)).
The observation is the decreasing list of its nonzero eigenvalues, padded by zeros to length 3. No eigenvectors or labels for spatial sites are measured.

**Exact theorem.** The spectra at every ξ in any neighborhood of 0 determine a compactly supported μ up to translation and central reflection. The same theorem holds within the class with some finite exponential moment (which need not be uniform across the class).

**Sharp modulus.** Fix d≥1 and R>0. For probabilities μ,ν supported on [0,1]^d, put
e_R(μ,ν)=sup_{|ξ|≤R} max_{1≤i≤3}|λ_i(T_ξ^μ)−λ_i(T_ξ^ν)|
and let d_orb be the infimum of Euclidean W₁(μ,(b+η·)_#ν) over b∈R^d and the single global sign η∈{−1,1}. Then
sup_{e_R(μ,ν)≤ε} d_orb(μ,ν) ≍_{d,R} log log(1/ε)/log(1/ε)      (ε↓0).
There is no bound on the number of atoms, and the examples in the lower bound have increasing sizes. Rotations other than central reflection are not quotiented out. No claim is made about experimental samples, computational complexity or dimension-uniform constants.

## 1. Recovering invariants from three eigenvalues

Write F(z)=∫exp(i z·x)dμ(x), M=F(0), and set
A(z)=F(z)F(−z),  B(z)=F(z)^2F(−2z),
S(z)=(B(z)+B(−z))/2,  I(z)=(B(z)−B(−z))/(2i).
For real frequencies A=|F|² and S=Re B. For compact support these are holomorphic on C^d; for an exponential moment they are holomorphic on a neighborhood of the real space of positive tube width (possibly smaller for the factor 2).

The kernel factors as V V*, with columns e^{−iξ·x}, √2, e^{iξ·x}. The three eigenvalues are those of its 3×3 Gram matrix V*V, including zeros. Writing out the Gram gives
tr T = 4M,
tr T² = 6M²+8A(ξ)+2A(2ξ),
e₃(T) = 2M³−4MA(ξ)−2MA(2ξ)+4S(ξ),                             (1)
where e₃ is the product of the three padded values. In particular equality of spectra gives equal mass. Any difference D=A_μ−A_ν then has 8D(z)+2D(2z)=0 near zero: the holomorphic equality follows from its real-neighborhood equality. For a Taylor coefficient of total degree j the multiplier is 8+2^{j+1}, hence D=0, and (1) then gives S equality.

Now S²+I²=B(z)B(−z)=A(z)^2A(2z). The equality of A and S therefore gives
(I_μ−I_ν)(I_μ+I_ν)=0
as an analytic identity. On a connected polydisc at least one factor is identically zero. Thus a *single* reflection of ν if necessary makes B_μ=B_ν near zero. F and B are nonzero near zero since M>0; logarithms of F/M and B/M³ can be chosen to vanish at zero. Their exact identity is
log(B(z)/M³)=2log(F(z)/M)+log(F(−2z)/M).                         (2)
For total degree j, the multiplier is 2+(−2)^j, zero only at j=1. The degree-one logarithmic coefficients are i times the barycenter of μ/M. Thus the centered characteristic functions of μ/M and the selected reflected or unreflected ν/M agree locally and then on the real space by analytic continuation; Fourier uniqueness proves the exact theorem. Translation preserves x−y, and central reflection preserves cosine, so the ambiguities also preserve the observation.

One direct finite-sample corollary: if both positive measures have at most s atoms on Z^d, choose ξ₀ for which v↦e^{iξ₀·v} is injective on Z^d (coordinates 2π√p_j with distinct primes work). The samples at nξ₀, 0≤n<2+4s²+4s³, suffice. For either of the last two invariants in (1) each trigonometric polynomial has at most 1+2s²+2s³ exponential terms on the lattice, by expansion; hence the difference for two candidates has at most the quoted sample count. Consecutive samples give a nonsingular Vandermonde on its actual distinct characters. Therefore the whole polynomials, not just their values along the progression, agree. This is a sample-count corollary, not an algorithm or a numerical conditioning statement.

## 2. Uniform analytic estimates near the origin

The following two elementary estimates are used with bounds and radii fixed in advance.

**Interval to disk, then cube to polydisc.** Suppose h is holomorphic on a neighborhood of |z|≤b, bounded there by C, and |h|≤δ on [−a,a], with a≤b/9. Interpolate at N+1 equispaced real nodes x_j in that interval. On |z|≤a the sum of absolute Lagrange weights is at most (2N)^N/N!≤(2e)^N. The Cauchy contour formula for the interpolation remainder bounds it by C b/(b−a) [2a/(b−a)]^{N+1}. Choosing N a sufficiently small positive multiple of log(1/δ) gives a bound C'δ^c on the whole smaller disk. On a polydisc repeat one coordinate at a time; retain a real interval in each coordinate not yet treated. For fixed d the resulting exponent is still positive. All analytic functions built from F for probabilities on [0,1]^d are bounded uniformly on fixed polydiscs at these steps. The real observation ball contains a small real cube about 0.

**One sign for the whole polydisc.** Let f,g be holomorphic and bounded by L≥1 on a polydisc and satisfy |fg|≤δ throughout it. For a fixed smaller concentric polytorus, the means of log|f| and log|g| sum to at most log δ. The statement is immediate if either factor vanishes identically. Otherwise these means are not −∞: apply each one-variable Poisson inequality successively to max(log|f|,−N), use monotone passage to the limit after subtracting the upper bound log L, and use a point where f≠0 inside the half-polydisc. The Poisson weight relative to uniform torus measure is at least 3^{−d} there, so a mean of −∞ would contradict that finite value. Apply the same argument to g. For one of the two factors the torus mean is at most (log δ)/2. Subtracting 3^{−d} from the product-Poisson weight bounds this particular factor uniformly by L^{1−3^{−d}}δ^{3^{−d}/2} on the half-polydisc. The sign choice is made once, not pointwise.

## 3. Upper modulus

All eigenvalues of these probability probes are in [0,4]. Thus differences of tr T² and e₃ are O(ε) on the observed ball. Their holomorphic extensions via (1) are uniformly bounded on fixed larger polydiscs, so the interval estimate and its iteration give O(ε^c) on a smaller fixed polydisc for some c>0. For G=8D(z)+2D(2z) compare coefficients and divide by 8+2^{j+1}. Cauchy's estimates and summing the resulting geometric series on a further smaller polydisc yield D=O(ε^c), and then also D(2z)=O(ε^c) and S_μ−S_ν=O(ε^c) after another fixed shrink.

It follows from S²+I²=A² A(2z) that (I_μ−I_ν)(I_μ+I_ν)=O(ε^c). The polydisc sign estimate selects η=+1 or −1 with B_μ(z)−B_ν(η z)=O(ε^{c'}) uniformly on a smaller fixed polydisc, for some c'>0. All F are uniformly near 1 on a sufficiently small fixed polydisc since |F(z)−1|≤exp(Σ|z_j|)−1. The corresponding logarithms anchored at 0 are uniformly well-defined. Equation (2) and Cauchy coefficients, dividing by 2+(−2)^j at every degree except 1, give
sup_{|z_j|≤ρ}|F^cent_μ(z)−F^cent_ν(η z)|≤C ε^β
for a fixed ρ>0 and β>0. The removal of degree 1 corresponds exactly to centering each measure by its own barycenter. All constants here depend only on d,R, not on a nonzero lower bound for any odd coefficient. Every centered measure now lies in [−1,1]^d.

Cauchy's estimate bounds the difference of the multi-index moment α by C α! ρ^{−|α|}ε^β. A 1-Lipschitz test, normalized to vanish at 0, has a polynomial approximation p_m of coordinate degrees O(m), uniform error O_d(1/m), uniformly bounded supremum norm, and monomial coefficient sum at most C_d^m. For clarity one may take a product of positive trigonometric Jackson kernels after substituting x_j=cos θ_j. The separately even pulled-back test is Lipschitz separately in θ_j, so the kernels give error O_d(1/m). The result is an even cosine polynomial, hence a tensor Chebyshev polynomial. Its cosine coefficients are bounded by a dimension constant, while each ordinary Chebyshev coefficient sum grows at most exponentially by the three-term recurrence. Kantorovich–Rubinstein duality therefore gives, for the selected representatives,
W₁≤C_d/m+C_{d,R}^m(C_d m)! ε^β
(with an integer C_d after enlarging constants). Taking m a small constant multiple of log(1/ε)/log log(1/ε) proves the desired upper bound. Centering is an allowed translation; it need not itself minimize the orbit distance.

## 4. Matching lower bound, including the quotient

For even n≥2 in one dimension take μ_n and ν_n on j/n, j=0,…,n, with respective even and odd masses 2^{1−n} binom(n,j). They are probabilities, both have mean 1/2, and both are symmetric about 1/2. Their signed distribution-function difference on [j/n,(j+1)/n) is 2^{1−n}(−1)^j binom(n−1,j), so W₁(μ_n,ν_n)=1/n. For any translation b of ν_n the distance is at least |b| by the mean and at least 1/n−|b| by the triangle inequality; hence at least 1/(2n). Central reflection changes only the translation within this family. For d>1 embed on one coordinate axis inside [0,1]^d. Projection on that coordinate is 1-Lipschitz and yields the same lower bound for *all* translations and either global sign.

The characteristic-function difference is exactly 2^{1−n}(1−e^{iξ/n})^n. Hence for real |ξ|≤2R it is at most 2(R/n)^n. The Gram entries and the Hermitian eigenvalue perturbation inequality give e_R≤C(R/n)^n, also for the embedded pair. Choosing the least sufficiently large even n with C(R/n)^n≤ε yields n∼log(1/ε)/log log(1/ε). This gives the matching worst-case lower modulus.

## Prior and scope

* Complex bispectra, diagonal/slice reconstruction and phase recursions are established, e.g. [Lohmann–Wirnitzer (1984)](https://doi.org/10.1364/AO.23.003121) and [Petropulu–Pozidis (1998)](https://doi.org/10.1109/78.655441). [Peard–Ayyer–Chapman (2023), eqs. (11)–(12) and §3](https://arxiv.org/abs/2210.03793v3) recover unsigned closure phases from triple intensity correlations and use two-frequency redundancy to resolve signs in their sampled model. [Edidin–Katz, arXiv:2408.09599v4](https://arxiv.org/abs/2408.09599v4) treat generic full invariant tensors for finite dihedral and band-limited O(2) representations. [Bendory et al., Proposition II.2](https://pmc.ncbi.nlm.nih.gov/articles/PMC5966049/) give local stability for finite-dimensional signals with nonvanishing DFT and full complex bispectrum. These are not the same local real diagonal information inferred from a sorted three-eigenvalue family.
* [Jaming–Kolountzakis (2003), Theorem 2.2](https://nyjm.albany.edu/j/2003/9-12.pdf) established uniqueness for compactly supported densities from the complete 3-deck, and their Theorem 2.4 gives noncompact separated Fourier-band collisions for the complete 3-deck. Those stronger-data collisions imply isospectral examples here and are not a new negative result.
* Polynomial moment-to-Wasserstein estimates and matching-moment lower bounds are classical ingredients, e.g. [Kong–Valiant (2017), Proposition 1 and its matching lower bound](https://theory.stanford.edu/~valiant/papers/AOS1525.pdf) and [Rigollet–Weed (2019), §2.3](https://academic.oup.com/imaiai/article/8/4/691/5425686). Limited-band Fourier synthesis has established analytic continuation estimates, e.g. [Isaev–Novikov](https://arxiv.org/abs/2005.01414). Neither the inverse logarithmic rate in other observation models nor the above general techniques are claimed here. The distinct statement is exact uniqueness and the sharp modulus through this rank-three anonymous eigenvalue observation, including the one global reflection sign without a genericity assumption.

## Exact finite diagnostic

Run `node audit-rank-three-local-spectra.js` (no packages) to verify Gram invariants on 1,020 weighted-matrix instances and exact moment matching in the binomial family. The general upper and lower bounds use the proofs above, not numerical spectral fits.
