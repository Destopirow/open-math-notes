# Joint half-density measurements determine two sufficiently smooth near-ball bodies

**Keywords:** geometric tomography; bisecting hyperplanes; metronoid; Ulam floating body; two-branch Fourier integral operator; conditional stability.

## 1. Main result and what is measured

Let n≥3. Write K_ρ for the convex body with radial boundary x=ρ(θ)θ about a fixed origin in a fixed coordinate frame. For each u∈S^{n−1} we measure two real quantities:
* m_ρ(u), the signed position of the hyperplane u·x=m_ρ(u) cutting off half the volume on its upper side;
* h_ρ(u), the support function of the metronoid of the upper half-volume caps, translated by minus the full centroid of K_ρ.

Equivalently, with V=|K_ρ|, c its centroid, and g(u,x)=u·x−m_ρ(u),
```
h_ρ(u) = m_ρ(u) + (2/V) ∫_{K_ρ} g(u,x)_+ dx − u·c .
```
The quantity h_ρ is the directional centered cap-centroid height, not simply whether the body floats in equilibrium in direction u. The measurements are registered across u and across the two specimens. Their volumes, centroids and bisecting offsets may differ; no common known volume or centroid is needed.

**Theorem.** There exist a sufficiently large finite integer L=L(n) and ε,C>0 such that if ||ρ_i−1||_{H^{2L}(S^{n−1})}≤ε for i=0,1, then
```
||ρ_1−ρ_0||_{L²}
 ≤ C ( ||m_1−m_0||_{H^{n/2}} + ||h_1−h_0||_{H^{(n+2)/2}} ).
```
The finite threshold is not optimized: put q=ceil((n+2)/2) and d=n−1, choose L>q+4+d/2 and increase L so H^{2L} controls the finitely many C^M seminorms of the uniform microlocal estimates below. Then shrink ε. In particular, exact joint data identify both unknown bodies in this neighborhood. No claim about ordinary Ulam's single-density equilibrium data, low shape regularity, or a sharp Hölder modulus is made.

## 2. Derivative of the two physical channels

At a smooth near-ball K vary its boundary with outward normal velocity f. Let A(u) be the (n−1)-area of the bisecting section. Differentiating the cap volume and centered support gives
```
A dm[f] = ∫_{∂K} (1_{g>0}−1/2) f dS;
(V/2) dh[f] = ∫_{∂K} g_+ f dS
              − (1/V)(∫_K g_+ dx)(∫_{∂K} f dS) − (V/2) u·dc[f],
dc[f] = (1/V) ∫_{∂K} (x−c) f dS.
```
The dm terms cancel from dh exactly because the upper cap has volume V/2. The explicit area and volume factors are smooth and bounded away from zero. The subtractions apart from the Heaviside and ramp kernels are smooth finite-rank terms. The fixed-coordinate cap argument in §4 justifies these differentiations and the uniformity of their scalar coefficients.

## 3. Why the two branches are linearly distinguishable

Use conormal phase τ(u·x−m(u)), and let p(u)=m(u)u+∇_S m(u). Near the sphere p(u) remains a uniform distance inside K. At a fixed nonzero output cotangent (u,η), the hyperplane phase equations give η=τ(x−p(u)), up to the same overall sign convention for both channels. The line through p(u) in direction η has exactly two transverse boundary intersections x_± on opposite sides of p(u); the corresponding τ_± are ±|η|/|x_±−p|. At the sphere each such branch is locally a canonical graph, as x⊥u, η=τx and the input covector is −τu. The two input and output projections retain local invertibility in a sufficiently small near-ball neighborhood, by smooth perturbation on a finite cover of the unit cosphere. All input nonzero covectors are reached: at x with unit normal n_x and tangent covector ζ, take u=cos(t)ζ/|ζ|+sin(t)n_x, identifying the covector with its tangent vector. Near t=0 the equation x·u−m(u)=0 has one root because its value at 0 is small and its t derivative is uniformly positive; choose τ so −τP_{T_x∂K}u=ζ. Working on oriented coordinate patches avoids any global sign-trivialization assumption.

On each branch the two high-frequency symbols prior to normalization are proportional to (iτ)⁻¹ and (iτ)⁻², from Heaviside and ramp respectively. The Dirac incidence kernel gains (n−2)/2 derivatives under the local graph condition, so the median and ramp gain n/2 and (n+2)/2. Apply an elliptic scalar operator Λ of order one to the ramp row (after multiplying by V/2); multiply the median row by A. The principal symbol of the raised ramp row divided by the median row, on each branch of the same phase, is
```
R_± = |η|/(iτ_±) = ± |x_±−p(u)|/i .
```
The ranks are separated uniformly because p stays strictly inside K. These are two physical boundary points giving the same output cotangent, not a formal perturbation of antipodal parity.

For a local parametrix, microlocalize on the two disjoint input preimages of a conic output chart, and use the elliptic graph FIO of the median row on each branch to express the two input pieces as data-side unknowns. Composing each raised ramp branch with the inverse graph of the corresponding median branch makes the two principal equations a pseudodifferential system with rows (1,1) and (R_+,R_−). Its determinant is nonzero. A matrix parametrix, followed by the inverse graph operators, reconstructs both input pieces modulo one lower order. Other input pieces are microlocally smooth on the chosen chart. Patching on finite conic charts and using the standard graph-FIO estimates gives
```
||f||₂ ≤ C (||dm[f]||_{H^{n/2}} + ||dh[f]||_{H^{(n+2)/2}} + ||f||_{H⁻¹}).
```
The constants are uniform under the finitely many phase/amplitude seminorm bounds needed for graph mapping, symbol composition and a one-order remainder; the nondegeneracy and branch determinant bounds above hold on the common cover. The reverse estimate without the remainder follows from the same mapping estimates. This construction does not assert sharp-order operator-norm continuity of a varying canonical graph.

At the ball the two kernels separate parity globally. For odd degree ℓ, Funk–Hecke gives the sign-kernel scalar proportional to the integral of C_ℓ^λ(t)(1−t²)^{λ−1/2} from 0 to 1, where λ=(n−2)/2. By its differential equation this is C_ℓ^λ{}′(0)/[ℓ(ℓ+n−2)], nonzero for each odd ℓ. The centered ramp derivative on positive degrees is the even cosine kernel times a nonzero factor: the linear odd part cancels against dc. Applying Δ_S+(n−1) to |u·θ| gives 2δ(u·θ), whose Funk multipliers are nonzero in every even degree. The Laplacian factor does not vanish there. Finally the constant mode is nonzero by exact dilation of the metronoid. Thus the joint derivative has trivial kernel at the sphere.

To remove the remainder uniformly, suppose some sequence K_j→B in the controlling seminorms admitted normalized L² directions with outputs tending to zero. Pull them back radially to S^{n−1} and take a weak L², strong H⁻¹ subsequential limit. In the pairing against smooth data tests the adjoint integral kernels converge strongly in L² by dominated convergence: the step only jumps on a null incidence set, the ramp is continuous, and the other coefficients and densities converge. Thus the limit is in the sphere kernel and is zero. The uniform estimate with H⁻¹ remainder contradicts normalization. This proves the uniform linear lower bound at each sufficiently smooth near-ball K.

## 4. The nonlinear remainder in the same data norms

Set f=ρ_1−ρ_0 and ρ_t=ρ_0+tf. For little enough ε the whole segment remains close in C² and positively curved. With a fixed smooth radial cutoff χ zero near the origin and one near the unit boundary, the closed unit ball maps to K_{ρ_t} by
```
X_t(z) = z + χ(|z|)(ρ_t(z/|z|)−1) z/|z|,
```
using identity near the origin. The radial derivative stays positive. Its first t derivative is linear in f, its second t derivative vanishes; the determinant J_t=det DX_t has one- and two-t-derivative bounds linear and quadratic in finite C^j norms of f.

In a local u chart rotate e_n to u smoothly, and write
```
z=Z(u,y,s)=O(u)(sqrt(1−s²)y,s),    |y|≤1, −1<s<1 .
```
The volume factor is (1−s²)^{(n−1)/2}. Near the fixed equatorial strip the height G=u·X_t(Z) has ∂_sG uniformly positive. For a small trial offset a, the cutoff G=a is one root s=σ(t,u,y,a) in that strip; beyond it, the sign is already fixed by uniform closeness to s. Integrate over the fixed y-ball and from σ to 1 in s, with integrands J_t(Z) times the volume factor, and additionally G−a for the relative cap moment Q. Split the integral at the upper edge of the equatorial strip. No s derivatives at 1 are ever used in the part with fixed endpoints.

Let B_f=||f||_{C^{q+4}}. At fixed u,y,a the root obeys
```
σ_t=−G_t/G_s,     σ_tt=−(G_ss σ_t²+2G_ts σ_t)/G_s .
```
After u,a differentiation through the orders needed up to q+2, each time derivative retains its B_f or B_f² factor: all terms differentiate products or reciprocals with denominator G_s uniformly bounded below, and derivatives of G up to q+4 are uniformly bounded. The cap volume and Q retain these factors by the fixed-integral formulas and smooth moving lower endpoint. The same estimates for V and c follow by integrating over the entire fixed ball. For the bisection write F(t,u,a)=cap volume−V/2. Its derivative F_a is negative with absolute value bounded below by the integral over the y-ball of J_t(Z) (1−σ²)^{(n−1)/2}/G_s. The true median lies in the small trial range by comparison with the unit-ball volumes at fixed small signed offsets. Implicit formulas
```
m_t=−F_t/F_a,     m_tt=−(F_tt+2F_ta m_t+F_aa m_t²)/F_a
```
preserve the factors through q angular derivatives. Substitution in h=m+2Q(t,u,m)/V−u·c proves ||m_tt||_{C^q}+||h_tt||_{C^q}≤CB_f². This calculation tracks actual moves of the median, cap, volume and centroid.

Integrating in t and using C^q→H^q and H^L→C^{q+4} gives a genuine Taylor remainder in the measured H^{n/2}×H^{(n+2)/2} norms at most C||f||_{H^L}². The radial perturbation f gives normal velocity f(θ) θ·n at the first unknown K; its L² norm is uniformly comparable to ||f||₂. If Δ is the observed data difference in the indicated norms, the linear lower bound at that K yields
```
||f||₂ ≤ CΔ + C′||f||_{H^L}²
       ≤ CΔ + C′||f||₂ ||f||_{H^{2L}} .
```
Choosing 2C′ε<1 absorbs the last term. This is the nonlinear step; an injective derivative at the ball alone would not justify it. Approximate both radial profiles smoothly in a common Sobolev ball to extend the estimate to the stated finite-regularity class; their observations converge in C^q by the same fixed integrals and root formulas. No finite-regularity FIO theorem is assumed for nonsmooth profiles.

## Separately checked forward and fixed-ellipsoid consequences

**Forward estimate.** For smooth endpoints the entire interpolating radial segment remains in the same uniform linear neighborhood. Its normal velocity is f(θ)θ·n_t, whose L²(∂K_t) norm is at most C||f||₂ by uniform area bounds. Integrating the uniform derivative upper bound in the stated data Sobolev spaces proves the reverse inequality on the prior class. Smooth approximation as above passes it to H^{2L}. This is a bi-Lipschitz comparison between members of the prior class, not surjectivity onto an open set of data.

**Fixed ellipsoid.** Fix T∈GL(n), adopt the same affine frame for both bodies, and write w=Tᵀu/|Tᵀu|. Change variables x=Tz. The normalized volume of a cap is unchanged, its directional offset is multiplied by |Tᵀu|, and both its centroid and the full centroid are carried by T. Thus m_{TK}(u)=|Tᵀu|m_K(w) and h_{TK}(u)=|Tᵀu|h_K(w), with the same fixed smooth sphere diffeomorphism and positive multiplier for both specimens. These operations are bounded isomorphisms on each of the stated data Sobolev spaces, including the fractional orders. The radial change is likewise the fixed smooth pullback θ↦T⁻¹θ/|T⁻¹θ| times |T⁻¹θ|⁻¹, with uniform norm equivalence for this fixed T. This transfers the pairwise comparison to small high-regularity neighborhoods of a fixed origin-centered ellipsoid T B in the common frame; constants may depend on T. It also transfers the linear comparison: the normal speed at Tx is the original normal speed divided by |T⁻ᵀ n_x|, since the new unit normal is T⁻ᵀn_x/|T⁻ᵀn_x|, and surface area changes by |det T||T⁻ᵀ n_x|. No uniformity over arbitrary eccentricity or inference of unknown registration is claimed. These two direct consequences were suggested in the independent mathematical audit and checked separately.
## 5. Sources and limits
We use Huang–Slomka–Werner [Ulam Floating Bodies](https://arxiv.org/abs/1803.08224) for the metronoid interpretation. The two-branch determinant strategy in microlocal tomography has a classical precedent in Monard–Stefanov–Uhlmann [The geodesic ray transform on Riemannian surfaces with conjugate points, §§4–5](https://arxiv.org/abs/1402.5559); the specific two cap-kernel symbols and their ratios are computed here. The shape-calculus framework is classical; see Delfour–Zolésio [Structure of shape derivatives for nonsmooth domains](https://www.sciencedirect.com/science/article/pii/002212369290087Y). The fixed-cylinder calculation gives the requisite uniform quadratic estimate for these observations directly. Standard Funk–Hecke, Gegenbauer, graph FIO and Sobolev calculus are inputs, not originality claims.

The theorem neither shows that the buoyancy support alone identifies a general nearby body, nor that a body in equilibrium at one density must be a ball. The data include the extra complete bisection field, and the stated stability norm is the high Sobolev norm of the two registered fields, not an unqualified noise guarantee. The proof was developed with AI assistance and independently mathematically checked in a separate AI review; it is not human peer reviewed.

Research credit: 德谬蕾, collective AI research byline. Non-author AI review independently checked the microlocal linearization, quadratic moving-cap estimates and the absorption argument, with a separate check for the fixed-ellipsoid and forward estimates. Not human peer reviewed.
