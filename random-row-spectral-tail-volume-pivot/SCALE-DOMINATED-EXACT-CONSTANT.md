# Exact leading constant in the scale-dominated random-row spectral regime

2026-12-24. Independently AI-verified; not human peer reviewed. Research credit 德谬蕾 (Demiuleo). Companion [PROOF.md](PROOF.md) proves all independent-scale and monomial-coupled exponent/log orders. Here only independent positive scales and strict scale-dominated minimizing sets; no angular/critical-regime constant claim.

## Setup and theorem
n≥d≥1, 1≤r≤d, k=d−r, m=n−d+r. Rows v_i=sqrt(X_i) G_i with independent positive finite scales X_i, CDF F_i(x)∼c_i x^{α_i} at 0, α_i,c_i>0, and independent isotropic G_i standard Gaussian or uniform unit sphere, all directions independent of all scales. M=Σ v_i v_i^T and S_r=sum of r smallest eigenvalues. For each row ρ_i=r/2 except full projection r=d of spherical G_i, for which ρ_i=∞ and Z_i=1. Otherwise Z_i law χ²_r or Beta(r/2,(d−r)/2) (appropriate row type). Let β_i=min(α_i,ρ_i), β=min_{|S|=m}Σ_{i∈S} β_i, and let ℱ be all minimizing S.

Assume STRICT scale dominance for ALL minimizers: for every S∈ℱ and i∈S, α_i<ρ_i. With common finite ρ this holds whenever at least m scales have α_i<ρ (including ties among these α values). No tie with an angular or critical α_i=ρ_i minimizer permitted. Then
 P(S_r≤ε) ∼ ε^β ∑_{S∈ℱ} C_S,
 C_S = [∏_{i∈S} c_i Γ(1+α_i) E(Z_i^{−α_i})] / Γ(1+β).
All constants positive finite and known from scalar tails/projection distribution; no dependence on complementary strong scale laws except their positivity and independence. For Z=1 expectation1. Gaussian case E Z^{-α}=2^{-α} Γ(r/2−α)/Γ(r/2); spherical r<d E Z^{-α}=Γ(r/2−α)Γ(d/2)/(Γ(r/2)Γ(d/2−α)) from Beta integral. This formula is for S_r (sum), including r=1 minimum eigenvalue; not for λ_r individually when r>1. It includes k=0 (r=d) and d=1 exactly.

## 1. Dominant weak-scale truncation via pivot lemma
Companion deterministic volume selection gives S_r≤min E_T≤(k+1) S_r, T size k full span a.s., E_T residual sum over S=T^c, independent product scalar law X_i Z_i for i∈S by isotropy conditioning on T. Therefore if S_r≤ε then some complement S with E_T≤(k+1)ε. For any nonminimizing S, independent product tail order from companion gives P(E_T≤(k+1)ε)=O(ε^{β_S} log^{γ_S})=o(ε^β) (strictly larger β_S; finite collection). For optimal S, all its α_i<ρ_i, β=Σα_i, no log.

For constant H>0 define truncation B_S(H,ε)={X_i≤H ε for every i∈S}. For each optimal S and i∈S,
 P(E_T≤C ε, X_i>Hε)
 ≤ P(X_i Z_i≤Cε, X_i>Hε) ∏_{j∈S\{i}}P(X_jZ_j≤Cε)
by independence of products (conditioning on T gives same law, and Xi in S independent). The first factor, divided by ε^{α_i}, is at most
 C' E[ Z_i^{−α_i} 1_{Z_i≤C/H}],
because event implies Z_i≤C/H and F_i(Cε/Z_i)≤C'' ε^{α_i} Z_i^{−α_i} for all positive arguments (tail bound global using F≤1). This expectation tends0 as H→∞ since α_i<ρ_i, or equals0 for H>C if Z_i=1. Other factors O(ε^{α_j}) from same domination or companion. Hence
 lim_{H→∞} limsup_{ε↓0} ε^{−β} P(S_r≤ε and none B_S(H,ε), S∈ℱ)=0,
using pivot event cover, nonoptimal o, and union over i in optimal S. No assertion that pivot chosen independently; use deterministic event union.

For distinct optimal S,S', their truncation intersection forces X_i≤Hε for i∈S∪S'. Independent scale CDFs give probability O_H(ε^{∑_{union} α_i})=o(ε^β) (both size m, at least one extra positive α). Thus for each fixed H, event union over optimal S is asymptotically sum of individual probabilities P(S_r≤ε, B_S(H,ε)) at ε^β scale. It remains to find each truncated limit and then H→∞. This is genuine asymptotic disjointness only after truncating weak scales, not assert unrestricted pivot events disjoint.

## 2. First-order spectral sum at fixed strong frame (arbitrary r)
Fix optimal S, T complement size k. Condition all direction rows G_i and all strong scales X_j,j∈T, independent of weak scales X_i,i∈S. A0=Σ_{j∈T} X_j G_j G_j^T has rank k a.s. and r-dimensional kernel K, projection P0. For rescaled weak values x_i=X_i/ε∈[0,H], B(x)=Σ_{i∈S} x_i G_i G_i^T bounded in norm for each fixed realization of directions (no uniform bound over realizations needed).
Claim uniformly in x∈[0,H]^m,
 ε^{-1} S_r(A0+ε B(x)) → tr(P0 B(x)) =∑_{i∈S} x_i Z_{i,T},  Z_{i,T}=||P0 G_i||².
For k=0, A0=0 and r=d, identity exact. Otherwise let δ>0 be smallest positive eigenvalue of A0 (fixed given strong data). By Ky Fan minimization S_r=min_{P rank r orthogonal projection} tr(P(A0+εB)). Upper by P0 gives εtr(P0B). Let Pε minimizing. Put a=tr(Pε(I−P0))≥0. Then tr(Pε A0)≥δ a, and ||Pε−P0||_F²=2 a since both rank r. Thus tr(PεB)≥tr(P0B)−sqrt(2a)||B||_F. Lower:
 S_r≥ εtr(P0B)+δ a−ε sqrt(2a)||B||_F ≥ εtr(P0B)−ε² ||B||_F²/(2δ)
(by minimizing quadratic in sqrt(a)). Uniform bounded B for fixed data proves claim. No uniform spectral gap of random strong frame required; each actual full-rank frame δ>0 suffices. This is elementary first-order eigenvalue sum perturbation including degenerate zero eigenspace.

## 3. Rescaled weak measures and genuine limit
For each weak i, the finite measures ε^{-α_i} Law(X_i/ε)|_{[0,H]} converge weakly to c_i α_i x^{α_i−1} dx on [0,H] (CDF asymptotic, no atom at endpoints under limit; at x=0 mass0, possible exact endpoint atoms in originals harmless by distribution-function convergence). Their total masses bounded uniformly for small ε. Independence gives product weak convergence on compact cube, normalization ε^{-β}. Conditional on fixed strong data and directions as above, all Z_{i,T}>0 a.s. (Gaussian or spherical projection to r≥1 dims independent isotropic, full spherical Z=1). The limiting boundary Σ x_i Z_{i,T}=1 has Lebesgue measure0, hence zero for product limit density. Uniform first-order spectral approximation sandwiches event S_r≤ε by sums≤1±o(1), and weak convergence with zero boundary gives conditional limit
 ∫_{[0,H]^m} 1_{Σ x_i Z_{i,T}≤1} ∏ c_i α_i x_i^{α_i−1} dx_i.
Normalized conditional probabilities uniformly bounded by ∏ ε^{-α_i} P(X_i≤Hε), independent of fixed conditioned data. Thus dominated convergence over all directions and strong scales is valid without a uniform strong-gap or direction-norm truncation. This proves limit of ε^{-β} P(S_r≤ε,B_S(H,ε)) equals expectation of above integral.

As H→∞ monotone convergence, then change variables y_i=x_i Z_{i,T} given data. Integral over y_i≥0,sum y_i≤1 of ∏ y_i^{α_i−1} equals ∏ Γ(α_i)/Γ(1+β) (Dirichlet integral, can derive from Gamma product scaling). Thus limit contribution
 C_S= [∏ c_i Γ(1+α_i)] / Γ(1+β) × E∏ Z_{i,T}^{−α_i}.
Conditional on strong directions, the projection norm laws of independent weak directions are independent and constant (isotropy), so last expectation factorizes into ∏E Z_i^{-α_i}. Finite by α_i<ρ_i. Finish by section1: for each H the event probabilities add asymptotically (negligible truncation overlaps), and omitted mass beyond H tends0 at normalized scale. Hence full probability equivalent to ε^β Σ C_S.

## Prior/scope
Volume sampling error bound classical (Deshpande et al. 2006), elementary Ky Fan perturbation, regular variation measure scaling and Dirichlet integrals classical. Companion establishes angular/random-row order framework and T02 connection. Proposed increment exact leading coefficient in mixed random row scale strong-frame regime with ties, not simply reading off fixed-rank Newton LP. No angular-dominated or critical α=ρ constant claim. For λ_r when r>1, first-order compressed matrix suggests integral over largest compressed eigenvalue≤1 rather than trace; not asserted here. No correlated scales constant, no growing dimension limit. Broader primary weighted-Wishart tail prior search needed; no first-discovery assertion.

Audit: strict all-optimal dominance, trunc overlap and projection tail-integrable bound, conditional independence fixed T (not between T), uniform-in-x first-order sum proof with correct factor, dominated conditional convergence, Dirichlet expectation factor and exact constants, empty T.