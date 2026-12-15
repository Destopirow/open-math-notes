# Exact first-order PSD phase gaps over R, C and H by weighted simplex-facet rounding
Independently audited fixed-order PSD phase rounding. The new scope is the worst-case ratio and equality classification for all complex order-four and quaternionic order-six PSD costs. The real triangle case, symmetric witnesses and their interpolation majorants have precedents; see the [audit](AUDIT-FIELD-UNIFIED-FIRST-PSD-GAP.md).

## Precise theorem
Let F be R,C,H, with real dimension beta=1,2,4, and m=beta+2 (respectively 3,4,6). For self-adjoint positive semidefinite nonzero C of order d, set
  Phase(C)=max_{z∈F^d, |z_i|=1} z* C z,
  SDP(C)=max_{K≥0, K_ii=1} ReTr(CK).
Use real trace pairing in the quaternionic case; z*Cz is real. For d<m every instance has Phase(C)=SDP(C). For d=m the exact minimum ratio Phase(C)/SDP(C) is
  c_m = 2(1+sqrt((m−1)(m−2)/2))²/m²,
giving 8/9, (2+sqrt(3))/4, and (11+2sqrt(10))/18 respectively. Equality holds precisely for positive multiples of the projection onto the Gram range of a rank-two unit frame whose Hopf/Bloch points form a regular (m−1)-simplex. Coordinate gauges/reordering are allowed; no uniqueness beyond this explicit range description is required over H. This is the first matrix order with a nontrivial gap over each field, not a claim about larger n or an asymptotic Grothendieck constant. Phase/SDP is the ratio convention, so inverse if called a Grothendieck constant.

## Rank and deterministic weighted projection reduction (all three algebras)
Take any optimal extreme correlation matrix K=UU* of rank r, with unit rows u_i*. The real dimension of the Hermitian r×r space is r+beta*r(r−1)/2. If this exceeds d, find a nonzero Hermitian H with u_i*H u_i=0 all i; U(I±epsilon H)U* are distinct feasible perturbations, impossible for an extreme point. At d<m this forces rank one, which is an exact phase. At d=m ranks ≤2 are the only possibilities (at r=3 dimension 3+3beta>m). This rank reduction also constructs a rank-one/two optimal witness from arbitrary K: the objective has zero slope because of optimum and both feasible small signs, so move to an endpoint where rank drops. Over quaternions use the Hermitian spectral theorem and ReTr(AB)=ReTr(BA); the PSD cone is self-dual under this real pairing by positive square roots. The real-coordinate SDP is strictly feasible (primal I, dual large scalar), so there is real diagonal D≥C, Tr D=SDP(C), (D−C)K=0. If any D_ii=0 then C_ii=0 and the positive matrix has zero entire row and column, reducing to smaller order and no gap. Assume D>0 and t_i=D_ii/Tr D>0.

Put S=range K, S'=D^(1/2)S. T=D^(−1/2) C D^(−1/2) is a positive contraction equal to identity on S', hence T≥P_(S'). For any z, z*Cz≥||P_(S')D^(1/2)z||². The maximum of the latter over phases is
  max_(x∈S nonzero) (sum_i D_ii |x_i|)² / sum_i D_ii |x_i|².
This follows by duality for a projection norm and choosing phases aligned with the coordinates of a fixed vector; in H, z_i=x_i/|x_i| gives real nonnegative \bar x_i z_i, so noncommutativity causes no issue. After division by Tr D this is weighted l1/l2 frame rounding, with weights t. Conversely, for any unit frame of these ranks and positive weights t, let D=diag(t), C=D^(1/2) P_(D^(1/2)S) D^(1/2). Then D is dual feasible, Tr(CK)=Tr D, and the same expression is the exact phase/SDP ratio. This is a genuine weighted-projection normal form for worst instances, not merely a bound on correlation-matrix entry phases.

For r=2 a unit spinor u=(u_1,u_2) corresponds to
  uu* = (1/2)[[1+a,w],[conj(w),1−a]],
  a=|u_1|²−|u_2|², w=2u_1 conj(u_2).
Its point n=(a,w) lies on S^beta⊂R^(beta+1). Every point is realized: for a>−1 take u_1=sqrt((1+a)/2) real and u_2=conj(w)/(2u_1), and use (0,1) at a=−1. Multiplying the two rank-one projectors and taking real trace gives |u*xi|²=(1+n_u·n_xi)/2. Thus it remains to find a spherical direction r maximizing
  F_t(r)=(sum_i t_i sqrt(p_i))²/(sum_i t_i p_i),   p_i=(1+n_i·r)/2,
for m points in R^(m−1), with m=3,4,6.

## Weighted simplex-facet rounding for m=3,4,6
If affine dimension is <m−1, choose a normal with all dot products equal, orienting to make the p_i positive; F_t=1. Otherwise the points form a simplex. For facet i, orient a unit normal r inward: n_j·r=b for j≠i and n_i·r=a>b, a≤1. Let q=(1+a)/(1+b), k=sqrt(q), y=sqrt(t_i/(1−t_i)). When b>−1 the factor is
  F_t(r) = (1−t_i+t_i k)²/(1−t_i+t_i k²)
         = cos²(arctan(k y)−arctan y).
If 0 is not interior to the simplex, there is a facet with b≥0 and q≤2. Over all t and 1≤k≤sqrt(2) the above fraction is at least 4sqrt(2)/(1+sqrt(2))²=12sqrt(2)−16, which exceeds c_m for m=3,4,6 (e.g. ≥.968 and c_m<29/30). The simple identity
  (1−t+tk)² − [4k/(1+k)²](1−t+t k²)
  = [(k−1)/(k+1)]² ((k+1)t−1)²
gives the bound. So we may suppose 0 is interior. Write 0=sum_i lambda_i n_i with all lambda_i>0 and sum lambda_i=1. Then b=−lambda_i a/(1−lambda_i), so for lambda_i<1/2 the squared ratio has the bound
  q≤Q(lambda_i):=2(1−lambda_i)/(1−2 lambda_i).

Put t0=lambda0=1/m, y0=1/sqrt(m−1), k0=sqrt(Q(lambda0))=sqrt(2(m−1)/(m−2)), and theta=arctan(k0 y0)−arctan y0. The value cos² theta is c_m. Write h=tan theta>0 and s=sqrt((m−1)(m−2)/2). Use the affine pivot
  L(t)=1/m+sigma(t−1/m),   sigma=s−(m−2)≤0.
The L(t_i) sum 1, each is bounded above by L(0)=(m−1−s)/m<1/2, and some facet i has lambda_i≤L(t_i); at this selected facet L is necessarily positive. If h y≥1 then arctan(k y)−arctan y<theta for finite k. Otherwise the threshold k_* is (y+h)/(y(1−h y))>1, and its inverted barycentric value is
  phi(t)=(k_*²−2)/(2k_*²−2)
        =1/2− y²(1−h y)^2 / [2h(1+y²)(2y+h(1−y²))].
We need phi(t)≥L(t). At t0 we have phi(t0)=lambda0. Differentiating gives phi'(t0)=sigma: with k_*=tan(u+theta)/tan u, u=arctan y,
  dk_*/dt=(k_*−1)(k_* y²−1)(1+y²)/(2y²),
  dphi/dk_*=k_*/(k_*²−1)^2.
At t0 use m−1=k0²/(k0²−2) to simplify the product to (k0−2)/(k0²−2)=s−(m−2).
To prove the tangent is a global lower bound on 0<y<1/h, set A=1/2−L(0)>0 and B=1/2−L(1)≥A. Clear the positive denominator 2h(1+y²)(2y+h(1−y²)). The resulting polynomial is
  P(y)=2h(A+B y²)(2y+h−h y²)−y²(1−h y)^2.
The value and derivative just computed show it has the double root y0, hence P(y)=(1−y/y0)^2 R(y) for a quadratic R. Its leading coefficient is −h²(2B+1)y0²<0, so R is concave. R(0)=2h² A>0. Also P(1/h)=2h(A+B/h²)(h+1/h)>0, and y0 is strictly inside the interval (by h y0<1), so R(1/h)>0. Thus R is positive throughout and phi≥L, with equality only at t=t0. No guessed numerical convexity is used. Therefore at the selected facet Q(lambda_i)≤k_*² and our value ≥c_m.

## Attainment and matrix equality
Choose any regular simplex of m points in S^beta and lift to unit spinors. Their frame is tight with U*U=(m/2)I from the zero vector sum in the Hopf identity. Their K_0=UU* obeys K_0²=(m/2)K_0 and P=(2/m)K_0 is the projection onto S. SDP(P)=m, attained by K_0 and bounded by dual I. For every pure direction, the p_i have fixed sum m/2 and sum of squares m²/[4(m−1)] by the simplex 2-design. At a vertex their profile is (1,ell,…,ell), ell=(m−2)/(2(m−1)). The quadratic Hermite interpolant to sqrt(p) at ell (value and derivative) and 1 (value) lies above sqrt on [0,1] because f''' is positive and error factor (p−ell)^2(p−1)≤0. Fixed moments show this profile maximizes sum sqrt(p), and it yields exactly c_m. Tetrahedral complex attainment is already known; this is a self-contained verification all three.

If any lambda_i<L(t_i), its facet gives strict improvement. Otherwise all lambda_i=L(t_i) by their sums, and every facet forces t_i=t0 or strict improvement. Thus all t_i=lambda_i=1/m, and for equality a_i=1 on every facet, so r_i=n_i and n_j·n_i=−1/(m−1). This forces a regular Bloch simplex and uniform D=sI. Then C=s(P+Z) where Z≥0 lies in S^perp. Each vector z^(j)=(1/sqrt(ell))K_0 e_j+(1−1/sqrt(ell))e_j is unimodular (off-diagonal magnitudes sqrt ell) and aligns with its SIC column, hence maximizes P. Its perpendicular projection is (1−1/sqrt(ell))P_(S^perp)e_j, spanning S^perp as j varies. Unless Z=0, one such phase strictly improves. Thus C=sP (renaming s here as a positive scale). This also verifies equality for noncommutative quaternion phases.

## Explicit quaternionic exact check
One Bloch point is (1,0); the other five are (−1/5,(2 sqrt(6)/5) v_j) where the unit quaternions v_j form a regular 4-simplex in R^4: take 1 and (-1+sqrt(5)(eps_1 i+eps_2 j+eps_3 k))/4 for the four even-minus sign patterns in three bits. Lift by the Hopf map to (1,0) and (sqrt(2/5),sqrt(3/5) conj(v_j)). The companion check-first-field-psd-gap.js uses exact multiquadratics and quaternion multiplication: verifies tangent identities for m=3,4,6, all 36 quaternion Gram entries via K²=3K, off-diagonal squared overlap 2/5, and all-one phase energy (from K, as opposed to P=K/3) 11+2sqrt(10). The rank bound and facet argument are analytic and not delegated to this replay.

## Prior and scope
- Classical rank/extreme arguments: Li–Tam DOI 10.1137/S0895479892240683 over R,C; our proof given directly with quaternionic real dimensions, and no claim to a new general elliptope theorem.
- Classical PSD Grothendieck bounds and asymptotic factors: Nesterov real 2/pi, Zhang–Huang and So–Zhang–Ye complex pi/4, Briët–de Oliveira Filho–Vallentin and Bandeira–Kennedy–Singer for rank-restricted variants. The real triangle witness 8/9 is familiar from SDP MaxCut (all PSD objectives of order three reduce to the classical weighted triangle case, including equality, as shown in the audit). The complex SIC maximum is explicitly prior Szymusiak arXiv:1701.01139v2 Theorem 2 + Remark 2, and Eriksson AIRR ARR-2026-3P6N2M98QG9Q2AZR v2 Theorem 5.1 using its complementary toroidal witness. See the [audit](AUDIT-FIELD-UNIFIED-FIRST-PSD-GAP.md) for exact priority distinctions.
- Shmuel Friedland, Zehua Lai and Lek-Heng Lim, *Haagerup bound for quaternionic Grothendieck inequality*, https://arxiv.org/abs/2212.00208 : provides rectangular and self-adjoint/general conic Grothendieck inequalities over H. Those arbitrary-order constants are not this exact size-six PSD phase/elliptope ratio. Recent Eriksson v1 ARR-2026-7BEZVJMZVH9X9RAH uses simplex Hopf geometry and a quadratic majorant for a different Ky Fan adjacency maximization, and ARR-2026-1CBN7V53M184TR2M v1 treats O(m)/quaternionic rank-to-rank asymptotics. Such ingredients and symmetric simplex witnesses are not claimed new here. Bounded targeted searches for exact first-size PSD minimax (not just frame witnesses or unbounded-order constants) found no exact complex/quaternionic match yet. That is not independent proof of priority.
- The tangent certificate is valid generally as an analytic inequality for m≥3, but the stated theorem uses only m=3,4,6 with the given Hopf/rank correspondence and outside-simplex case. No octonionic, n>m, asymptotic, indefinite raw-ratio, or arbitrary tight-frame claim is made.
## Pinned prior clarification, 2026-12-15 17:02 UTC
Friedland–Lai–Lim, https://arxiv.org/pdf/2212.00208v1 , Theorem 3.3 on PDF p. 25 (extract lines 3372–3425) specifically takes **real PSD** coefficient matrices and quaternionic unit vector/scalar phases at arbitrary order, giving the sharp-for-that-class 9 pi/32 phase/SDP lower factor. Their general self-adjoint quaternionic formulation is separate. Neither assertion is the first-six-size quaternionic-coefficient PSD problem in this note. Eriksson ARR-2026-7BEZVJMZVH9X9RAH v1 Theorem 1.2(c) has the quaternionic S^4 six-point regular simplex in a zero-diagonal **Ky Fan two-largest-eigenvalue maximization**; the symmetric frame/witness geometry is not claimed new. No external lemma from either proof is required for our finite-size rounding.