# Exact same-anchor distance fibre of skew-cross-covariance Gaussian pairs

Independently AI-audited mathematical note, 2026-12-24; not human peer reviewed. Complement to general SO-chiral dependent cloud theorem in [chiral dependent cloud theorem](README.md). Here a closed-form joint Gaussian statistical model and exact fibre, no iid assumption.

## Model and theorem
Let A be any real d×d skew-symmetric matrix with operator norm<1. Let (X,Y) be centered joint Gaussian in R^{2d} with covariance
 Σ_A=[[I,A],[-A,I]].
It is symmetric SPD by Schur complement I−A^T A>0, with both marginals N(0,I). Compare models A,A'. Observation is the full joint law of (||X−c||²,||Y−c||²) for each individual registered common center c∈R^d (even labels known), or equivalently for this family the unordered pair of distances at each center. Claim these observations agree iff A²=A'². The actual unordered pair law {X,Y} agrees iff A'=±A. Consequently for d≤3 same-anchor observations identify unordered pair within this model, while for d≥4 true nonidentifiability can be exponential or continuous. No claim for arbitrary Gaussian cross-covariance matrices outside skew subclass.

For all pairs of independently chosen anchors c,d', joint laws of the unordered distance MULTISETS at the two centers in same realization suffice to identify A up to ±; no labels across anchors required. This is a secondary exact boundary, not an assertion any fixed two anchors universally suffice.

## Common-center joint Laplace formula
For u,v≥0, define D=diag(uI,vI), m=(c,c). Standard Gaussian quadratic Laplace formula (complete square, continuous also if u or v=0):
 L_A(u,v;c)= E exp(−u||X−c||²−v||Y−c||²)
 = det(I+2Σ_A D)^{-1/2} exp(−m^T D(I+2Σ_A D)^{-1}m).
Set a=1+2u, b=1+2v, C=ab I+4uv A², symmetric positive definite since eigenvalues A²=−λ², |λ|<1 and ab>4uv. Then
 I+2Σ_A D = [[aI,2v A],[-2u A,bI]],
 inverse = [[b C^{-1},−2v A C^{-1}],[2u A C^{-1},a C^{-1}]],
 determinant det C (by block multiplication/Schur complement).
C^{-1} commutes with A and is symmetric. A C^{-1} is skew. D times inverse has diagonal blocks ub C^{-1}, va C^{-1} and off-diagonal −2uv A C^{-1}, +2uv A C^{-1}. For m=(c,c) cross terms cancel (each diagonal-on-skew quadratic zero). Therefore exact
 [1] L_A(u,v;c)= det(C)^{-1/2} exp(−(u+v+4uv)c^T C^{-1}c).
This depends only A². Equality of such Laplace transforms gives equality of joint laws of nonnegative variables by Laplace uniqueness. Formula symmetric u,v, hence this common-center labeled distance pair is exchangeable despite (X,Y) generally not exchangeable. Thus its unordered distance law also recovers labeled symmetric law by uniform random swapping, so equivalence applies even unordered observations.

Conversely fix any u=v=λ>0. At c=0 equality fixes constant determinant factor. Then varying real c and taking logarithm of positive normalized expression yields equality of the quadratic form (2λ+4λ²)c^T C^{-1}c. Nonzero coefficient, symmetric matrix, hence C inverse identical by polarization. Here C=(1+2λ)^2 I+4λ² A²; so A²=A'². This proves exact observation fibre with no appeal to general Gaussian identifiability.

## Unordered Gaussian pair equality
Uniformly label the unordered pair randomly. Symmetric Gaussian mixture's joint characteristic function at (ξ,η) is
 exp(−(||ξ||²+||η||²)/2) cosh(ξ^T A η),
since swapping X,Y transposes A to −A. Equality for A,A' iff cosh equality for all real ξ,η; cosh strictly increasing on nonnegative gives (ξ^T Aη)²=(ξ^T A'η)². The product polynomial (ξ^T(A−A')η)(ξ^T(A+A')η) identically zero in real variables, integral domain forces one factor identically zero. Thus A'=A or −A. Converse evident from swapping.

For d=1 A=0; d=2 or3 skew rank ≤2, A² specifies its nonzero plane (image), squared speed, and kernel; only ± choices on the oriented 2-plane. Hence no unordered alias in d≤3 within model. For d≥4 take A=diag(α J,β J,0), A'=diag(α J,−β J,0), J=[[0,−1],[1,0]], 0<α,β<1. Equal squares but not ±, true alias. More generally distinct nonzero magnitudes on r fixed 2-planes yield 2^r skew choices with same square, 2^{r−1} unordered distinct laws. If A² has a repeated eigenspace −α² I of dimension 2r, r≥2, choose any orthogonal complex structure J on that eigenspace times α; continuum even after ± (space O(2r)/U(r), dimension r(r−1), standard). Registered coordinates matter: many are global orthogonal transformations of one another. If desired add common deterministic asymmetrical affine-basis markers as in chiral companion; marginals Gaussian nonatomic, marker set exactly fixed probability-one points, its trivial stabilizer means no isometry between different registered unordered laws. Extra same-center distance multisets are common marker contributions, so observations still identical, including arbitrary joint radii at a single center.

## Two-center joint observations remove this exact skew ambiguity
For distinct or arbitrary anchor vectors c,d', consider cross Laplace
 L_A(u,v;c,d')=E exp(−u||X−c||²−v||Y−d'||²).
Same determinant/inverse calculation with m=(c,d') gives
 det(C)^{-1/2} exp(−ub c^T C^{-1}c−va d'^T C^{-1}d' +4uv c^T A C^{-1}d').
For fixed u,v>0 the sum with A→−A equals twice the same positive diagonal prefactor times cosh(4uv c^T A C^{-1}d').

Even if actual observation is only the TWO unordered distance multisets with joint law (no across-center labels), we can evaluate expectation of product of their symmetric statistics:
 E[(e^{-u||X−c||²}+e^{-u||Y−c||²})(e^{-v||X−d'||²}+e^{-v||Y−d'||²})].
Two within-point terms are known from shared N(0,I) marginal, and the remaining sum is cross L_A+L_{−A}. Hence if all two-center joint laws agree, in particular single center gives A² same, so C same. Equality of the extracted cosh for all c,d' yields squared bilinear forms equal, as before, with A C^{-1} vs A' C^{-1}; hence equality or negative (C invertible), so A'=±A and unordered law identical. This uses all choices of two centers, not just one fixed pair. It also clarifies that same-center joint arbitrary radii (all obtainable from unordered distance law at that center) is weaker than true two-center joint observation on same realization. No claim for iid clouds, generic higher-dimensional Gaussian mixtures, unknown marginals, finite samples or noise.

## Prior boundary
Gaussian quadratic-form Laplace completion, skew spectral theorem, mixture characteristic cosh and ordinary polarization are classical. Existing work on multivariate noncentral chi-square laws typically fixes cross-component covariance patterns; the preliminary search did not locate this exact skew-cross covariance same-center fibre or dependent unordered point cloud interpretation. Do not claim first discovery without additional prior review. Candidate value is exact algebraic fibre A² vs unordered ±, explicit dimension/exponential/continuous ambiguity, and recovery from actual joint two-center unordered statistics (no label matching). Distinct from previously studied independent/iid sample distances. General SO-invariance companion gives stronger arbitrary many anchors obstruction in another model.

Audit: SPD and determinant, cross exponent and symmetry at one anchor, u=v varying c, polynomial cosh sign, fixed d cases, marker scope, two-center product and known within-point marginal terms.

[Independent audit and prior context](AUDIT.md).
