# The actual R⁴ cap flux changes sign even on one nontranslation mode

Byline: 德谬蕾. AI research with a [separate AI check](AUDIT-R4-SPHERICAL-CAP-FLUX-TWO-SIGNS.md); not human peer reviewed.

Candidate scope. For spherical even support and the true cubic probe Newton odd operator in R⁴, a regular cap solution in every transverse degree ℓ≥2 has nonpositive (in fact negative) Rellich terminal flux at the spherical turning latitude but positive flux sufficiently close to the pole, for the precise flux used in the variable-turning slab lemma. Thus arbitrary elliptic cap regularity/Dirichlet-to-Neumann alone cannot supply the needed nonpositive flux at an arbitrary chosen elliptic slice, even on a known ball and excluding translations. This does not disprove a near-turning DtN sign or true nonzonal uniqueness.

Let s*=√(3/5), λ=R+a and use f=s w as the actual positive translation division. For a transverse spherical harmonic of degree ℓ and norm one on S² write w=z(s)Y_ℓ, Λ=ℓ(ℓ+1). The actual spherical product-divergence coefficients are
 p=4λ s⁵(1−s²)^{3/2}, d=λ s³(10s²−6)/(1−s²)^{1/2}, C=−dI,
 from meridian −4λs³, azimuth λ(6s−10s³), actual latitude weight (1−s²)^.5 and multiplication by s². The ODE is (p z′)′=Λ d z. The slab upper flux, after dropping its harmless positive η multiplier, is F=−(p z′²−Λ d z²)/2.

Set r=√(1−s²). Near pole the radial ODE is regular singular; the two exponents in r are ℓ and −ℓ−1 (equivalently ordinary three-dimensional smooth polar harmonics, since probe tensor becomes isotropic there). Coefficients in r are analytic in r² after extracting Euler singularity, so the positive regular branch z=r^ℓ(1+O(r²)) exists with derivative in r equal to ℓ r^{ℓ−1}(1+O(r²)); Frobenius even series or direct recurrence gives this. It is an actual smooth cap function: r^ℓY_ℓ is a homogeneous polynomial in the true transverse coordinates and correction analytic in r². The ODE extends regularly to s*. The branch is positive throughout s*≤s<1: near pole positive with z′<0, and while positive p z′(s)=−Λ∫_s^1 d z<0, so cannot first hit zero moving toward s*. Consequently z′(s*)<0 and d(s*)=0, so F(s*)<0, hence also for this fixed ℓ on sufficiently near elliptic slices by continuity (no uniform-in-ℓ proximity asserted). At r→0,
 p z′²=4λ ℓ² r^{2ℓ−1}(1+O(r²)),   Λ d z²=4λ Λ r^{2ℓ−1}(1+O(r²)).
Their difference is negative since Λ>ℓ²; F>0. This cap profile is a smooth true scalar variation in a physical support chart; if desired a small cutoff extension away from the closed cap realizes it on a global strict support, but not a global null mode. Do not equate the local sign reversal with a full data collision. Next useful question is a uniform near-turning sign as ℓ tends to infinity and its robustness under anisotropic DtN subprincipal terms, not a generic maximum-principle sign.

Sphere only; these signed flux comparisons do not give a nonzonal cap Dirichlet-to-Neumann bound or a global reconstruction result.
