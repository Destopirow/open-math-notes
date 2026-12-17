# Truncated ball integration on its support window in three dimensions

Developed with AI assistance, and independently checked by a separate AI reviewer; not human peer reviewed.

For a>0 and R>0, extend f in L²(B_R) by zero on the complement and measure
T_{a,R}f(x) = ∫_{B_a(x)} f(y) dy   (x∈B_R⊂R³).
Here B_R is centered at the origin. Apertures may cross the boundary B_R. Normalizing the integral by |B_a| does not change either assertion.

**Theorem 1.** T_{a,a} is injective on all of L²(B_a), not just the radial subspace.
**Theorem 2.** If R/a is positive and not an integer, the kernel of T_{a,R} contains an infinite-dimensional space of radial functions in C_c^∞(B_R).

Neither result decides integer ratios R/a≥2. The proof of Theorem 1 gives model-specific uniqueness, not an all-harmonic quantitative inverse estimate. Volume averages, not surface means, are being measured.

## 1. A shared radial identity

For a radial function with profile b, let F(t)=t b(|t|) be its odd extension, including the radial support cutoff, and k_a(t)=(a²−t²)_+. Angular integration on each sphere of radius t gives, for x>0,
x T_{a,R} b(x) = π(k_a*F)(x).                                    (1)
Indeed, for positive t the angular-integral factor in x T/π is t times
(a²−(x−t)²)_+−(a²−(x+t)²)_+; this is 0, the cap expression, or 4xt, as appropriate. The formula uses only the radial integrable density.

Distributionally k_a''=−2·1_{(−a,a)}+2a(δ_{−a}+δ_a). At R=a and 0<x<a, put W(x)=(a−x)b(a−x), and V W(x)=∫_0^x W(t)dt. The right-shifted F(x+a) vanishes, the left-shifted F(x−a)=−W(x), and by oddness ∫_{x−a}^{x+a}F=∫_0^xW. Consequently
(x T_{a,a} b(x))'' = −2π(aW(x)+VW(x))                             (2)
in distributions and in L²(0,a) when b∈L²((0,a),r²dr). In particular the radial kernel is zero. One may also read the exact sharp radial seminorm constant from (2):
∥r b∥_{L²(0,a)} ≤ [1/(2πa)]∥(r T_{a,a} b)''∥_{L²(0,a)}.
Here 2 Re⟨W,VW⟩=|∫W|², while V is compact, so (aI+V) has minimum modulus a, approached on any orthonormal sequence. This does not claim a full nonradial Sobolev estimate. For the volume-normalized average the displayed constant is multiplied by |B_a|.

## 2. Critical radius: from a harmonic to a radial polynomial

Rescale to a=R=1. The kernel 1_{|x−y|<1} is zonal on pairs of concentric spheres; the spherical harmonic projections commute with the operator (equivalently apply Funk–Hecke). A single mode has the form b(r)Y_l(θ), b∈L²((0,1),r²dr), with solid harmonic H_l(rθ)=r^lY_l(θ). The case l=0 is (2).

For l≥1 put g_l(r)=r^{−l}b(r), and integrate g_{j−1}(r)=−∫_r^1 t g_j(t)dt for j=l,…,1. Set φ(r)=g_0(r) and extend it by zero outside the unit ball. Iteration gives
φ(r) = (−1)^l/[2^{l−1}(l−1)!] ∫_r^1 t^{1−l}(t²−r²)^{l−1} b(t)dt.  (3)
Cauchy–Schwarz for t b(t) bounds |φ(r)| by a constant times ∥t b∥₂ [∫_r^1 t^{2l−4}dt]^{1/2}. For l=1 the squared bound is O(1/r) at zero, still integrable against r²dr; the bound is uniform at zero for l≥2. Near 1 the same inequality retaining (t²−r²) gives |φ(r)|≤C_l ∥t b∥₂(1−r)^{l−1/2}. If b is approximated in its weighted L² space by smooth profiles supported away from both endpoints, their primitives are polynomials in r² near zero and are zero near 1. Hobson's solid-harmonic differential identity applies globally to the smooth approximants. The L² bound just proved and distributional continuity of differentiation show that, on all of R³,
H_l(∂)φ = b(r)Y_l(θ),                                           (4)
with no additional origin or sphere-boundary distribution.

Let U=1_{B_1}*φ. If the input mode has zero measurements, H_l(∂)U=0 on B_1, by (4) and commutation of differentiation and convolution. U is radial and continuous, as a convolution of two compactly supported L² functions. On every annulus in 0<r<1, the distributional radial Hobson identity gives ((1/r)∂_r)^l U=0; this follows by radial regularization and testing against Y_l. The change of variable r² has no singularity on an annulus, so U=P(r²), where P has degree at most l−1; overlapping annuli give the same polynomial.

Apply (2) with b=φ. Then W(x)=(1−x)φ(1−x),
W+VW = Q,  Q(x)=−(xP(x²))''/(2π).
The odd polynomial Q has degree at most 2l−3 and is O(x^{l−1/2}) at zero. Only odd exponents l≤d≤2l−3 remain. The unique solution of W'=Q'−W with W(0)=0 is analytic through x=1. Expand W(1−r)/r in powers r^{j−1}. Applied to the jth power, (4) multiplies it by ∏_{h=0}^{l−1}(j−1−2h) and changes its radial exponent to j−1−l. For even j<l this multiplier is nonzero and the exponent is ≤−2. Such a leading power is not in radial L². The odd j<l are killed and different powers cannot cancel. Thus
W^{(2i)}(1)=0   (0≤i≤m),  where m=⌊(l−1)/2⌋.
This uses only the identity on punctured annuli after (4); an imagined distribution at zero could not excuse a failure of weighted L² there.

For m=0, Q=0. Otherwise Q=Σ_d c_d x^d with exactly m allowed d. Repeatedly differentiate W'=Q'−W and subtract the equations from consecutive even orders. One gets Q^{(2i)}(1)−Q^{(2i−1)}(1)=0 for 1≤i≤m, so M c=0 for the matrix
M_{i,d} = (d)_{2i}−(d)_{2i−1}=(d)_{2i−1}(d−2i),                 (5)
where (d)_k is the falling factorial. The rows as polynomials in d are nested products: q_1=d(d−2), q_{i+1}=q_i(d−(2i−1))(d−(2i+2)). All roots are at most 2m. Set x=d−(2m+1/2)>0. These rows are among p_k(x)=∏_{h=1}^k(x+c_h), with all c_h>0 and k=2,4,…,2m.

The coefficient matrix of p_k in nondecreasing powers is totally nonnegative: its (k,j) entry is a sum of weights of directed lattice paths from (k,0) to (0,j), with steps (r,y)→(r−1,y) of weight c_r and (r,y)→(r−1,y+1) of weight 1. For increasing sources and sinks, an inverted pairing forces intersection, since the relative heights reverse between the first common column and the end. The Lindström–Gessel–Viennot determinant identity therefore gives nonnegative minors. Evaluation of increasing monomials at increasing positive x has strictly positive minors (generalized Vandermonde, or its Schur factorization). Their product (5) has positive determinant by Cauchy–Binet: every term is nonnegative and the powers 2,4,…,2m give a triangular coefficient minor with diagonal 1. Thus c=0, W=φ=0, and b=0. Completeness of the harmonic expansion proves Theorem 1.

## 3. Noninteger ratios: exact smooth radial nulls

Rescale to a=1, write 2R=2m+s with m≥0 integer and 0<s<2, and use (1). Let D=d/dt. A third derivative gives
(k_1*F)'''(x)=2[(D+1)F(x−1)+(D−1)F(x+1)].                     (6)
For residues t in J=(max(0,s−1),min(1,s)) there are m+1 points t+2j−R, j=0,…,m, inside the support window. The midpoints linking its outer points to the next exterior points are t−R−1<−R and t+2m−R+1>R. Thus no condition in (6) is imposed at either exterior midpoint for that residue.

Pick a nonempty open interval U with closure inside J, disjoint from s−U, and small enough that its shifted copies t+2j−R do not meet 0 or ±1. This amounts to avoiding finitely many residues and one midpoint of J. Let ξ∈C_c^∞(U), ψ=ξ'', and assign
F_raw(t+2j−R)=(-1)^j(D+1)^j(D−1)^{m−j}ψ(t)    for t∈U.
Take F_raw zero elsewhere. Adjacent terms cancel in (6) since differential operators commute. All other residues are zero; there is no junction distribution since the supports are compact in their intervals. Thus (6) vanishes in the measurement interval for F_raw. Its reflection does too (k_1 is even). Set F=F_raw(t)−F_raw(−t). The raw and reflected pieces have disjoint residues, U and s−U. The map ξ↦F is injective: on raw residue j=0 it is (D−1)^m D²ξ, and a compactly supported solution of this constant-coefficient ODE can only be zero.

Now k_1*F is odd and has zero third derivative on (−R,R), hence is linear there. Its slope at zero is 2∫_{−1}^{1}t F(t)dt. Because each raw interval avoids ±1 and ψ=ξ'', every raw interval contributing to this integral lies wholly inside (−1,1) and contributes zero: integration by parts pairs constant-coefficient derivatives of ξ'' with an affine polynomial. The reflected contributions are zero as well. This is a null for the actual data, not merely a derivative null. Since F also vanishes near zero and near |t|=R, its profile b(r)=F(r)/r extends to a smooth compactly supported radial function on B_R. Injectivity of the map from C_c^∞(U) completes the proof of Theorem 2.

## 4. Previous work and scope

* [Hobson (1892)](https://doi.org/10.1112/plms/s1-24.1.55) supplies the solid-harmonic differentiation identity. Positivity of the path-coefficient and generalized Vandermonde determinants are classical, not new general results.
* [Berenstein–Gay (1986)](https://doi.org/10.1007/BF02765026) and [Volchkov (1995), Theorem 1 and formula (2)](https://www.mathnet.ru/eng/sm43) treat local two-radii tests for functions on an ambient domain; in the latter the permitted centers for radius r are B_{R−r}. [Gay (1989)](https://doi.org/10.5802/jedp.377), reporting work with Berenstein and Yger, likewise treats local two-disc deconvolution. In the present one-aperture problem the density is known to be zero on B_R^c and the measurement centers fill B_R.
* [Volchkov (1997), equation (1) and Theorem 1](https://www.mathnet.ru/eng/sm255) is a support theorem with **exterior-center** zeros. His §5 Theorem 2 concerns simultaneous **surface and volume** means of contained balls, as in the definition of W_r=U_r∩V_r on p.1281. Neither is the critical one-volume-measurement statement above. All-center injectivity for compactly supported densities also follows directly by Fourier transformation and does not supply this interior-only result.
* No direct antecedent for these precise same-window conclusions was found in the primary sources checked; no absolute priority claim is made.

## Exact finite diagnostic

Run `node audit-truncated-ball-hobson.js` (no packages) to verify integer determinants up to harmonic degree 64 and exact piecewise-polynomial examples at seven noninteger ratios. The proof, not the finite replay, covers all harmonics and all noninteger ratios.

[Companion stability and instability thresholds for general center radii](../ball-aperture-strict-center-threshold/) distinguish finite Sobolev stability from the exact injectivity proved here. In particular at equal radii the all-mode inverse is injective but cannot have a finite Sobolev loss on this window.
