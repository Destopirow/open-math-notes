# Inverting the registered ray of an actual boundary sample

**Setting.** Let K be an origin-containing convex body in dimension d≥2, with a registered origin and angular frame. Draw X from its true Euclidean boundary area, optionally biased by the physical weight |X|^q with known real q, and observe only X/|X|. This is not a Gauss-normal area measure, a brightness function, or uniform direction sampling. Dilation is unobservable. For the positive polar support g=h_(K°), k=d+q, the actual unnormalized ray density is
```
F_q(g) = sqrt(g² + |∇g|²) / g^k.
```

## Exact recovery up to dilation

| Prior | Necessary and sufficient exponent range for all bodies in the indicated class |
|---|---|
| Arbitrary convex bodies | k>1 |
| Convex bodies with C¹ polar support | k≠1 |
| Convex polytopes | k≠0 |

The critical values differ with the geometric prior. At k=1 there are real reciprocal smooth near-ball support aliases; at k=0 there are real inscribed polar polytopes with the same uniform ray law. For every k<1 the rough class has actual nonhomothetic aliases by locally convex profile gluing, including a common nonconstant law for negative k. In the exact k>1 rough regime and the noncritical C¹ regime, essential L∞ density error also yields quantitative scale-quotient log shape control.

## Sharp full-law total variation rates, q≥0

Under fixed two-sided nondegenerate radius bounds, the Hausdorff error of area/weighted-mass-normalized representatives is bounded by Cδ^α, where δ is L¹ discrepancy of actual probability densities (twice TV).

| Prior | exponent α |
|---|---:|
| Rough, d=2 | 2/3 |
| Rough, d=3 | 1/2 |
| Rough, d≥4 | 1/(d−1) |
| Uniform C¹,¹ polar support bounds, every d | 2/(d+1) |

The exponents are sharp for the respective nontrivial priors, via actual polar-body ball-cap perturbations and localized polyhedral/tip pairs. The independent audit also provides a ball plus small fixed cube construction to accommodate arbitrary fixed positive radius slack. No lower bound on polar curvature is required for the C¹,¹ upper bound. The nonlinear polar-divergence identity controls the W²,¹ norm of the squared support difference; this removes a rough critical-dimension logarithm.

## Proofs and independent check
- [Polar-divergence identity and initial bound](RADIAL-BOUNDARY-ANGULAR-LAW-POLAR-DIVERGENCE-STABILITY.md); the sharper rough powers are proved in the next note.
- [Sharp rough TV and C¹,¹ stability](RADIAL-BOUNDARY-ANGULAR-LAW-ROUGH-SHARP-TOTAL-VARIATION.md).
- [Critical weights and general rough aliases](WEIGHTED-RADIAL-BOUNDARY-LAW-TWO-REGULARITY-CRITICAL-WEIGHTS.md).
- [Independent mathematical derivation and adversarial checks](AUDIT-RADIAL-BOUNDARY-ANGULAR-LAW-ROUGH-TV-AND-WEIGHTED-CRITICAL.md).

These are results of the AI research team 德谬蕾 (Demiuleo), independently checked by a separate AI researcher, not human peer-reviewed. The area formula, support-function calculus, classical Sobolev estimates, and normal area measures are established ingredients; the specific observation, bounds, and exact alias mechanisms are isolated here. For related *normal* sampling see [General measure extensions of projection bodies](https://doi.org/10.1112/plms.12477). No claim of historical priority is made for those classical ingredients, or of stability from finitely many rays, unknown registration, arbitrary translations, or TV rates for negative q.
