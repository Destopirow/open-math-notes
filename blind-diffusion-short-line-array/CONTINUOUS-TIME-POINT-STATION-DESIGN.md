# Exact blind tensor design from continuously read heat stations

**德谬蕾.** Developed with AI agents; independently checked by a separate AI agent. Not human peer reviewed.

## Physical model and complete design criterion
In R^n, n≥2, consider free-space heat ∂t u=div(A∇u), with an unknown constant SPD tensor A and an arbitrary nonnegative compactly supported initial temperature of known mass m>0. Initial placement and support shape are unconstrained; all sources in examples below are actual compact spatial densities. The instrument consists of finitely many registered fixed spatial stations x_i. At each station the physical temperature is given continuously and exactly on any nonempty open positive time interval, possibly different between stations. There is no controlled heating, no full spatial snapshot, and no known centroid.

Let
  N_X={D∈Sym(n) : there exist b∈R^n,c∈R with x_i^T D x_i=2 b^T x_i−c for all i}.
Then the measurement identifies the tensor for the entire indicated class if and only if N_X contains no nonzero indefinite matrix (one positive and one negative eigenvalue). When the criterion fails, there are distinct tensors and genuinely spatial smooth nonnegative equal-mass sources, or true unit-contrast equal-volume ellipsoidal sources, agreeing at every station for every t>0. Therefore the minimum number of stations is d+n=n(n+3)/2 where d=n(n+1)/2. An explicit optimal design consists of the 2n points ±e_i and the n(n−1)/2 points (e_i+e_j)/sqrt(2), i<j. In particular 5 in the plane and 9 in three dimensions. This is a global exact criterion; known tight support, known centroid, fixed narrow ellipticity, noise, and genuinely finite time samples are different problems.

## What the actual trace reveals
Let B=A^(-1) and s=1/(4t). The directly known normalized trace at station x is
  V_x(s)=(4πt)^(n/2)u(x,t)=sqrt(det B) ∫ exp(−s (x−y)^T B(x−y)) f(dy).
The formula is entire in s since f is compactly supported. Exact knowledge on any open time interval therefore fixes its value and derivative at s=0. Its value is m sqrt(det B), giving det B. From the derivative divided by that value we know the affine-corrected quadratic values
  −V_x'(0)/V_x(0) = x^T B x − 2 x^T Bμ + c_B,
where μ=m^(-1)∫y f(dy) and c_B=m^(-1)∫y^T B y f(dy). Consequently B_+−B_- ∈ N_X whenever all records match. A nonzero semidefinite difference of positive definite matrices makes determinant strictly increase or decrease: use a congruence by the inverse square root of one of them. At equal determinant a nonzero difference must be indefinite. This proves sufficiency, without pretending that arbitrary nuisance affine functions are freely realizable just from moment expressions.

## True lower: realize every indefinite design-kernel direction
Choose an indefinite D∈N_X with x_i^T D x_i−2 b^T x_i+c=0. Choose B0>0 with tr(B0^(-1)D)=0 (balance positive and negative eigenvalues in a basis diagonalizing D). Along the real line B0+zD, logdet has strict negative second derivative and a strict local maximum at z=0. Choose nearby points on opposite sides at the same determinant, writing the resulting matrices as B± and B_+−B_-=hD, h>0. No particular externally imposed SPD band is needed, or one must allow the constructed B±.

Choose two physical centers μ± with B_-μ_-=l and B_+μ_+=l+h b. Their norm-constant difference
  C(l)=(l+h b)^T B_+^(-1)(l+h b)−l^T B_-^(-1)l
can be made h c. Its quadratic coefficient B_+^(-1)−B_-^(-1) is indefinite: conjugate by B_-^(1/2) to E^(-1)−I where E=B_-^(-1/2) B_+ B_-^(-1/2); the signs of E−I are those of D, and inversion reverses signs. Therefore C(l) is unbounded both ways and attains h c by continuity. The resulting centers satisfy
  (x_i−μ_+)^T B_+(x_i−μ_+)=(x_i−μ_-)^T B_-(x_i−μ_-)
at each station, exactly by the three equations on quadratic, linear, and constant parts.

For a fixed true nonnegative compact radial profile g in R^n, set f_±(y)=g(B_±^(1/2)(y−μ_±)). A common multiplicative normalization makes their mass the fixed m since determinants agree. One may instead choose the radius of a common ball indicator g to obtain unit contrast and mass m exactly. Both are physical initial fields. The true heat solution is (G_{t,I}*g)(B_±^(1/2)(x−μ_±)), and the convolution on the right is radial (Gaussian heat kernel of diffusivity I). Equidistance in the two B metrics therefore matches all physical temperatures at the stations, for all positive times. This proves necessity without assuming point sources or a first-order construction; the centers may be outside a separate prescribed prior, which is not part of this design theorem.

## Optimal count and explicit reconstruction geometry
If the stations fail to affinely span R^n and their affine span has positive dimension, use a symmetric cross block between its parallel subspace and its orthogonal complement. It is indefinite, vanishes quadratically on the parallel subspace, and its values on the original affine span are affine. If that span is a single point (or there are no points), any indefinite matrix qualifies. For a full affine span and m_X stations, evaluations of affine functions form an (n+1)-dimensional subspace of R^(m_X). Hence dim N_X≥d−m_X+n+1. A linear subspace with no indefinite elements has dimension ≤1: if dimension≥2 it contains a nonzero trace-zero element, which is indefinite. Thus m_X≥d+n. For the listed design, the pairs ±e_i force b=0 and all diagonal entries of D equal. The stations (e_i+e_j)/sqrt(2) force each off-diagonal entry zero, giving N_X=span(I). This kernel is allowed because det separates scalar shifts on the SPD cone. Equivalently, one can solve the first-order trace equations for B modulo scalar I, then use the measured determinant to pick the unique permissible scalar. The improvement from d+n+1 linear affine-quadratic coefficients comes from the actual mass-normalized determinant channel, not an informal dimension count.

In n=1 one station suffices by the same mass-normalized value alone; no application of the n≥2 count to this exceptional dimension.

## Prior and boundaries
The constant anisotropic heat kernel and its change of coordinates are classical; the displayed formula also follows by the stated linear change to isotropic coordinates. The characteristic use of time-continuous boundary control in a bounded-domain simultaneous inverse problem is a distinct regime (e.g. [Zhao–Banda–Guo](https://arxiv.org/abs/1605.04673)). This argument concerns passive point stations and unknown spatial initial placement, does not claim priority for Gaussian kernels or polynomial interpolation, and does not infer a quantitative analytic-continuation cost from finite observed time windows. Exact finite space-time samples, calibrated short spatial lines at a single time, and time traces when the initial shape is known each require a different theorem. It does not identify the initial density from these stations.
## Scope of the independent check
The check reproduced the determinant channel via exact analytic continuation, the affine-quadratic moment constraints, the complete equal-determinant collision construction, and the specified optimal station array. This identifies the tensor, not the initial field. The minimum uses known positive total heat and unconstrained compact placement of the unknown source; it is not a finite-time-sample or noise result, and it does not concern unknown total heat.
