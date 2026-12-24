# Exact logarithmic coefficient at critical radial/angular margin exponent

2026-12-24. Developed within the Demiuleo AI-assisted research workflow; independently mathematically checked by a different AI reviewer. Not external peer review. Companions [PROOF.md](PROOF.md) (all orders, arbitrarily correlated radii) and [WEAK-RADIUS-EXACT-CONSTANT.md](WEAK-RADIUS-EXACT-CONSTANT.md) (strict weak-radial exact constant). Here critical α=q with independent radii; true simultaneous small radius and angular cone distance. No claim angle-dominated (all α>q) constant.

## Theorem
d,n≥2; k=min(n,d)≥2, q=d−k+1∈{1,…,d−1}. Independent Haar U_i∈S^{d−1}. Independent positive finite radii R_i with CDF F_i(x)∼c_i x^{α_i}, independent of all directions. Suppose α_min=q, let I_*={i:α_i=q}; all c_i>0. D=dist(0,conv R_i U_i). Define
 c_{d,q}= Γ(d/2)/[Γ(q/2+1) Γ((d−q)/2)],
 the small-norm coefficient P(||projection q-space U||≤z)∼c_{d,q} z^q.
Then
 P(0<D≤ε) ∼ ε^q log(1/ε) × q c_{d,q} 2^{−(n−1)} binom(n−1,d−q) ∑_{i∈I_*} c_i.
All terms positive. Exact log coefficient, not only order. D=0 Wendel atom excluded. k=1 cases have no angular mechanism or log and are in previous main theorem.

## 1. Deterministic relative cone approximation
Fix i, other weighted hull K_0=conv{R_jU_j:j≠i}, D0=dist(0,K0). Let C=pos{U_j:j≠i}, Δ=dist(−U_i,C). Event E={0∉full hull directions} iff Δ>0 a.s. by general position proof in weak-radius constant companion. On E, D0>0. For r>0 replacing chosen radius by r, write D_i(r) distance to full hull. We need relative, not absolute, approximation even when both Δ and r tiny:
 [1] r Δ ·max(0,1−2r/D0) ≤ D_i(r) ≤ r Δ.
Upper: take nearest c∈C to −U_i (exists closed convex cone). Represent c=Σ_{j≠i} a_j v_j, a_j≥0, v_j=R_jU_j. Choose actual convex weights λ_i=1/(1+r∑ a_j), λ_j=r a_j λ_i; combination= r λ_i(U_i+c), norm≤rΔ. Lower: in rescaled hull minimizer y=λ U_i+c', c'=Σ(λ_j/r) v_j∈C, ||y||≤1 because U_i feasible. Then ||c'||≤2 and ∑λ_j/r≤2/D0 because c' is that sum times point of other hull. Thus λ≥1−2r/D0 and λ≥0. Homogeneity of cone gives ||λ U_i+c'||≥λ dist(−U_i,C)=λΔ. Multiply by r. No bound on nearest-cone coefficients needed, and valid for every positive r on E. This uniformly handles tiny Δ for fixed relative r/D0.

## 2. Conditional cone-distance tail and critical scalar coefficient
Fix all other directions. For a.e. general position, C° either {0} (if others positive-span whole space) or full-dimensional polyhedral cone, possibly lineality dimension at least q when n≤d. By face-projection proof in weak-radius constant companion, conditional distribution of positive Δ=||proj_{C°}(−U_i)|| is a mixture of Z_j projection norms for j≥q (j≤d), with mixture weights v_j(C°) (Gaussian projection face probabilities, nonnegative sum≤1). If C°={0} all positive mass zero. Z_d=1. Since q<d, small positive tail
 H(t)=P(0<Δ≤t | other data) = b_i t^q+o(t^q), b_i=c_{d,q} v_q(C°),
including b_i=0 interpreted as o, and uniform H(t)≤C t^q on 0<t≤1 (finite set of projection dimensions, mixture weights sum≤1). This distribution depends only other directions, not other positive radii. Sign-average cone-angle calculation companion gives
 E b_i = c_{d,q} 2^{−(n−1)} binom(n−1,d−q).
Here v_q=0 when C°={0}; all others with nonzero v_q have D0>0 (other hull exclusion). No angular constant for the full unit-weight margin used; BCL2010 exact coverage prior explicitly in companion.

For critical radius R_i independent of other data and direction U_i, F_i(x)∼c_i x^q, fix any η>0. Conditional on other data,
 [2] P(R_i≤η, 0<R_iΔ≤ε | other data) / (ε^q log(1/ε)) → c_i b_i q.
Proof (allows b_i=0): write ∫_{0<z≤1} F_i(min(η,ε/z)) dH(z). For z≤ε/η contribution O_η(ε^q) by uniform tail. Choose a∈(0,η) small so F_i(x)/x^q within tolerance of c_i for x≤a. Region ε/η<z≤ε/a contributes O_a(ε^q). For z>ε/a integrand within (c_i±tol) ε^q z^{-q}. Stieltjes integration by parts gives
 ∫_{(h,1]} z^{−q}dH(z)=H(1)−h^{−q}H(h)+q∫_h^1 z^{−q−1} H(z)dz.
Boundary O(1); log-normalized integral tends q b_i, including b_i=0 (using H(z)/z^q→b_i). Let tolerance→0. Uniform upper bound for normalized probability (small ε) independent of other data, from F_i(x)≤C min(x^q,1), H(z)≤C z^q and same integration by parts: O(ε^q log(1/ε)). Thus DCT valid over other data even if v_q varies. Scaling ε by constant a>0 multiplies asymptotic coefficient by a^q (log shift lower order). η fixed arbitrary throughout. The R_i upper truncation ≤η does not alter leading log coefficient, because log accrues from increasingly small radii and angles together.

## 3. Localize leading event to disjoint good critical-radius regions
Fix δ0>0 and η>0 with 2η<δ0. Define
 G_i={R_i≤η, R_j>η all j≠i, D0_i≥δ0}, i∈I_*.
These are disjoint. Distinguish E outside event separately, so good product events include Δ_i>0. Let normalized scale w(ε)=ε^q log(1/ε).

By true nearest-face witnesses in main companion, on 0<D≤ε some label i and subset J containing i (|J|≤k) has R_i Z_{i,J}≤kε, where projection norm onto complement of other J directions conditional on ALL other data has fixed law of dimension q_J=d−|J|+1≥q (if |J|=1 then Z=1). R_i independent of all other data and U_i. If α_i>q, probability of witness O(ε^q) (or smaller): if q_J=q, strict angular exponent q; if q_J>q, min exponents>q. If i critical but R_i>η, witness requires Z≤kε/η, probability O_η(ε^q) by projection tail (if Z=1 impossible eventually). Hence such cases negligible relative w(ε) for fixed η. If critical R_i≤η but G_i fails on E, then BAD other-data event:
 some R_j≤η (j≠i), OR 0<D0_i<δ0.
D0_i=0 impossible on E since other hull subset full hull. BAD depends only other directions/radii, independent of R_i,U_i. For any witness involving i, conditional on all other data its scalar product tail is fixed; at critical α_i=q and projection codimension≥q it is at most C w(ε) by main order (if q_J>q, even no log). Thus
 P(witness and BAD) ≤ C w(ε) P(BAD),
constant uniform η,δ0 (for ε small, fixed n,d radial laws). Finite witness union yields omitted contribution normalized limsup at most
 C ∑_{i∈I_*} [P(some other R_j≤η)+P(0<D0_i<δ0)].
This tends0 as η,δ0→0 (strict positive radii, shrinking *strictly positive* distance interval excludes atom). This is why one must not include D0=0 bad event. No assertion all E occurs in some good region; only leading log mass as trunc thresholds shrink.

## 4. Exact coefficient by relative bounds
On E∩G_i, [1] with r=R_i≤η,D0_i≥δ0 gives
 (1−2η/δ0) R_i Δ_i ≤ D ≤ R_i Δ_i.
Hence lower subset {G_i,0<R_iΔ_i≤ε} contained actual small positive D event; upper {G_i,0<D≤ε} contained product≤ε/(1−2η/δ0), positive. Given other data, G_i's other-data part is H_i={R_j>η all j≠i,D0_i≥δ0}; R_i restriction≤η handled by [2]. Thus lower product probability normalized tends (q c_i E[b_i 1_{H_i}]); upper scaled product tends same times (1−2η/δ0)^{−q}. Disjoint G_i add probabilities across critical labels. Add omitted-event upper estimate from section3. Take ε→0 first at fixed η,δ0. Then choose δ0→0 and η→0 with η/δ0→0 (e.g. η=δ0²), omitted proportion→0, relative factor→1. H_i increases to event other radii positive and D0_i>0 along such sequence; b_i=0 when D0_i=0 (general position C°={0}). DCT since b_i≤c_{d,q}. Hence E[b_i1_H_i]→E b_i. Result coefficient q Σ c_i E b_i, substitute sign-averaged cone angle from companion. This proves exact log term. Critical radius interactions handled by bad-other-data conditioning, not assuming distinct pivot events independent or ignoring positive-probability other hull atom.

## Prior and scope
Direct unit-sphere coverage/positive margin prior Bürgisser–Cucker–Lotz, Ann. Probab. 38 (2010) 570–604, DOI 10.1214/09-AOP489, arXiv0712.2816v3, and Wendel/Cover–Efron/conic intrinsic volume projection formulas prior as in companions. Scalar critical product logarithm classical. Candidate new increment is true simultaneous-radius/angular relative cone bound and exact log coefficient for independent heterogeneous radii at critical minimum q, with bad-other-data witness estimate controlling all overlap. No first claim without broader prior search. Arbitrary correlated radii only previous exact order, not this coefficient. Angle-dominated strict α_min>q and finite nonzero radii lack this relative approximation, not claimed. Fixed n,d asymptotics only.

Audit: exact relative bound both sides incl λ positivity; conditional v_q tail and uniform bound; restricted scalar log exact coefficient including b=0; conditional witness independence of bad data; E requires D0>0 excluding atom; disjoint G_i and two-step limits; binomial sign-average factor.