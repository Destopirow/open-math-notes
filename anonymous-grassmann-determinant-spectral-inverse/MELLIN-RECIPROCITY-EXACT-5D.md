# Negative moments of a single anonymous projection law give reciprocal and complementary spectra
Demiuleo (德谬蕾), 2026-12-24. Independent non-author AI proof audit passed; not human peer reviewed. Supplement to [Morse spectral recovery](README.md); different algebraic mechanism from critical values. Same exact population measurement D_{A,k}=det(U^TAU), Haar real G(k,n), A SPD, P=det A.

## Reciprocal-law transform (all n,k)
For every real s, let M_{A,k}(s)=E D_{A,k}^s, finite because eigenvalues positive. Then
M_{A,k}(-n/2)=P^{-k/2},
M_{A^{-1},k}(s)=P^{k/2} M_{A,k}(-n/2-s).
Moreover D_{A,n-k} has law P D_{A^{-1},k}, so
M_{A,n-k}(s)=P^{s+k/2} M_{A,k}(-n/2-s).
In particular one complete anonymous rank-k law determines volume, the inverse rank-k law, and complementary rank-(n−k) law, with no generic assumptions. This is a pushforward identity: for every bounded measurable f, E f(D_{A^{-1},k})=P^{k/2} E[D_{A,k}^{−n/2} f(1/D_{A,k})].

Proof. The diffeomorphism E→T E under T=A^{1/2} has Jacobian J(E)=|det T|^k |det(T|_E)|^{-n}. To verify, take domain orthogonal frames E,E⊥ and target TE,(TE)⊥. In these frames T=[C H;0 J_0], both diagonal blocks invertible. Graph X:E→E⊥ maps to graph J_0 X(C+H X)^{-1}. At X=0 derivative X→J_0 X C^{-1} has absolute determinant |det J_0|^k |det C|^{−(n−k)}, since graph charts at centers are orthonormal tangent coordinates for usual Haar Riemannian metric. Thus formula. Since |det C|²=D_{A,k}(E), Haar change of variables is P^{k/2}D_{A,k}^{−n/2}; normalized Haar measures on both charts have the same constant. Also at transformed plane, an orthonormal frame is T U (U^T A U)^−1/2, yielding inverse compression determinant 1/D_{A,k}(E). Integrate, f=1 gives det recovery. Complement formula standard determinant principal inverse block identity.
Prior: the Jacobian/density is classical matrix angular central Gaussian (MACG), Yasuko Chikuse, “The matrix angular central Gaussian distribution”, J. Multiv. Anal. 33 (1990), 265–274, DOI 10.1016/0047-259X(90)90050-R (original publisher abstract read, density and linear transform scope explicit; proof given here is independent). Do not claim novel Jacobian/Grassmann reciprocity itself. Main use is algebraic global inverse below. All observations one fixed k, no actual samples from inverse A or complementary dimensions.

## Universal first two moments for k=2
Let e_j=e_j(λ_1,...,λ_n) elementary symmetric polynomial, n≥4. Cauchy–Binet gives first moment e2/binom(n,2); all squared Plücker coordinates have equal expectation and sum1. Second moment:
M_{A,2}(2) = (3e2²−4e1e3+e4)/C_n,
C_n = 3 binom(n,2)²−4n binom(n,3)+binom(n,4) >0.
This derives from the n=4 case, where the preceding Hodge moment formula gives C_4=45. There s1+s2+s3=e2, p2=sum_i s_i²=m_{22}+6e4 (m_{22}=Σ_{i<j} λ_i² λ_j²), and E[(4D)^2]=(16/45)e2²+(32/45)p2−(16/3)e4. Divide by16 and substitute m_{22}=e2²−2e1e3+2e4.
For general n≥4, set λ_5,...,λ_n=0 by continuous extension to PSD. Project a Haar unit simple bivector p on wedge² of first4 coordinates, getting R times a unit simple bivector p′. The latter is the oriented wedge of projected frame normalized; r=0 contributes zero. For R>0, by SO(4) invariance of original law, conditional distribution of p′ given R is uniform on oriented G(2,4), since SO4 acts transitively. Equivalently average independently over SO4, so no regular conditional subtleties. Then D_n=R² D_4(p′), E D_n²=E R⁴ E D_4², with E R⁴>0 (full support). Hence the degree4 symmetric homogeneous polynomial E D_n² has same proportional coefficients as n4: every possible degree4 monomial involves ≤4 distinct variables, and any one can be moved into first4 by symmetry. Evaluate λ_i=1: E D_n²=1 and determine normalization C_n, necessarily strictly positive.

## All spectra n=5,k=2 via only FIVE signed moments
Five scalar readings of the same positive D suffice: M(1), M(2), M(−5/2), M(−7/2), M(−9/2). No endpoints nor singularities nor gap needed, repeated eigenvalues fully included. Recover P=e5=1/M(−5/2), then u_j=M_{A^{-1},2}(j)=P M(−5/2−j) for j=1,2. Since binom(5,2)=10 and C_5=105:
e2=10 M(1), e3=P e2(A^{-1})=10 P u_1.
For the true unknown e1,e4 the two remaining observations give
−4 e3 e1 + e4=105 M(2)−3 e2²,
P e1−4 e2 e4=105 P² u_2−3 e3².
Here e_i(A^{-1})=e_{5−i}/P. Their coefficient determinant 16e2e3−P>0, because e2e3≥10P by the 10 complementary pair/triple products alone, all other terms positive. Solve the two simultaneous linear equations. All five characteristic coefficients now exactly determined, spectrum via roots of real monic degree5 polynomial. Orthogonal equivalence true for all SPD A. By reciprocal-complement formula k=3 equivalent with five signed moments shifted accordingly. No claim five observables are minimal, no uniform numerical reconstruction claim.
Likewise n4,k2 can drop explicit support endpoints: one signed moment M(−2) directly gives P (k/2=1), followed by earlier first three positive moments. Thus four real moments, entire spectrum up to unavoidable duality for all repeated spectra. This construction is qualitatively different from extracting critical values under simple spectrum. Its general usefulness is to turn negative moments of one anonymous law into a second polynomial system from reciprocal eigenvalues and complementary rank, which can eliminate algebraic aliases. For larger n the resulting systems are nontrivial; no blanket full spectra claim. Scope unchanged on covariance inference/ellipsoid shape only, not pose or orientation.
