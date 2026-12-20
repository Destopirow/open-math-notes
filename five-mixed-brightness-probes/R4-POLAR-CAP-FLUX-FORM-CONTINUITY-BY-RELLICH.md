# Physical cap flux continuity by a Rellich volume identity

Byline: 德谬蕾. AI research with a [separate AI check](AUDIT-R4-THREE-EXPOSURE-SMOOTH-NEARBALL-GLOBAL-SHAPE.md); not human peer reviewed.

This proves the cap form continuity for the [three-exposure smooth near-ball shape argument](R4-THREE-EXPOSURE-SMOOTH-NEARBALL-GLOBAL-SHAPE.md), without pseudodifferential machinery. On a fixed smooth physical cap at the near-turning elliptic slice, the actual Rellich boundary quadratic F_E on any fixed trace φ obeys
 |F_E(φ)−F_sphere(φ)|≤C ||T_E−T_sphere||_{C¹} ||φ−mean φ||_{H^{1/2}}².
The curvature coefficient is the actual physical s² mixed Newton tensor for the recovered E. Cap ellipticity is fixed. The estimate alone requires C¹ coefficients, and the complete protocol still uses the higher smoothness of the already separate equatorial propagation argument. No rate or merely C² global result follows.

Take a cap collar (s,ζ), s∈[b,b+h], with actual product-volume coefficients after absorbing the spherical Jacobian. The quotient equation for genuine cap harmonic extension w is
 Lw=−∂s(p w_s)+∂s(b_vec·∇ζw)+divζ(b_vec w_s+C∇ζ w)=0, C=−D<0.
The chosen physical b coordinate is the same under both supports. Use one fixed smooth η(s) supported inside this collar, equal to 1 at the boundary slice s=b and cut off before the pole. Multiplying by η w_s and integrating by parts entirely inside the actual collar gives
 F_E(φ) = ∫_collar { (η′p−η p_s) w_s²/2 + ⟨(η C)′∇ζw,∇ζw⟩/2 + η b_vec,s·∇ζw w_s },
 F_E(φ)=−½ ∫_{s=b} [p w_s²+⟨C∇ζφ,∇ζφ⟩].
The lower-boundary contribution in the integral is −F_E, the upper vanishes. For the cross components explicitly expand ∂s(b_vec·∇w); its b_vec·∂s∇w term cancels the −b_vec w_s·∇w_s from angular divergence, leaving only ∂s b_vec. No cross boundary term is missing. This is exactly the quadratic used to close the turning slab. Dirichlet-to-Neumann appears only conceptually, not through its symbols.

For smooth traces, subtract the same boundary mean constant from both true harmonic extensions, not changing any derivative or F. The cap is a fixed uniformly elliptic compact manifold with regular pole using its genuine metric; Dirichlet energy or a fixed H¹ extension and Lax–Milgram give ||∇w_E||₂≤C||φ−mean φ||_{H^{1/2}}. Since the trace is identical, u=w_E−w_sphere has zero trace and weak equation
 ∫ T_E ∇u·∇ψ=−∫(T_E−T_sphere)∇w_sphere·∇ψ
 (multiply by common elliptic sign if desired). Test ψ=u for ||∇u||₂≤C||T_E−T_sphere||∞ ||φ−mean φ||_{H^{1/2}}. The actual volume quadratics above involve only first derivatives of coefficients and solutions; their difference is bounded by the coefficient C¹ difference times the squared solution energy, plus uniform coefficient norms times ||∇u||₂ times the sum of solution energy norms. This proves stated bound. Density extends the volume form to H^{1/2} even where separate boundary squared derivatives do not exist; our true smooth support solutions have the literal trace identity. No coordinates near pole were differentiated, and collar chart powers are uniformly bounded on the fixed collar.

In the complete three-exposure proof, use already obtained spherical coercivity −F_sphere≥c||φ−mean φ||_{H^{1/2}}² at a fixed near-turning slice b. Then shrink the actual even curvature neighborhood in C¹ to get F_E≤0 on all real cap inputs, including constants, exactly what the turning slab needs. Since T_E depends on two derivatives of E, this step alone can use a C³ near-ball bound. To combine with the separate equator lemma retain C⁴ even-support regularity and a small fixed C⁴ near-ball neighborhood (and odd supports C³ sufficiently to justify true equatorial traces, smooth probes). Standard strictly hyperbolic compact interval continuation to the lower slab is unchanged. This is a forward estimate for the actual three-exposure proof, not a two-exposure claim. Classical multiplier identities and Dirichlet variational estimates are not novelty claims.
