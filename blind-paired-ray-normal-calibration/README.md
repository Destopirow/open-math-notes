# Blind paired ray–normal calibration by a linear Frobenius test

A genuine common unknown invertible frame A acts on a registered ray [Ax] and on the oriented physical Euclidean normal [An] as **two vectors**, not a covector transformation. The only data are their complete paired directions; no distances, areas, or marginals. Define the positive degree-two gauge potential H and the measured degree-zero unit field V. Set M=AA^T and J_V=DV.

In ambient dimension d≥3, the frame and positive-curvature smooth body are jointly identifiable up to the scale and orthogonal gauges precisely when the real symmetric linear kernel
```
W = intersection_x ker { M ↦ V(x) ∧ (J_V(x) M − M J_V(x)^T) }
```
has dimension one. This follows by an actual constant metric congruence of the Frobenius integrability test; every sufficiently nearby positive-definite metric in the kernel produces a genuine convex source with identical paired data.

- Two real local quadratic patches with scalar common symmetric commutant give explicit arbitrarily near-sphere identifiable examples. This property is open and dense in the smooth positive-curvature topology for every d≥3.
- At most dim Sym(d)−1 true first-jet observation directions suffice to certify the metric in the identifiable class, with a singular-gap stability estimate at a fixed reference. Shape reconstruction still uses the full field; this is not a minimal sample count or a finite sample shape theorem.
- In every d≥2 there are genuine arbitrarily near-ball smooth positive-curvature shape aliases under distinct near-identity frames, constructed using two rotation-invariant blocks and an actual degree-two harmonic obstruction to similarity. In d=2 the wedge criterion is vacuous and exactness of the angular one-form includes its period; the joint kernel iff is not asserted there.

[Author proof](BLIND-PAIRED-RAY-NORMAL-FROBENIUS-PATCH-CALIBRATION.md) and [independent derivation and checks](AUDIT-BLIND-PAIRED-RAY-NORMAL-FROBENIUS-PATCH-CALIBRATION.md). The physical potential in the symmetric frame gauge is H_phys = H_meas ∘ B^(-1/2), B=M^(-1). The independent audit checked this inverse-square-root convention. Prior integrability-based calibration ideas include [Belhumeur–Kriegman–Yuille, 1999](https://www.cs.jhu.edu/~ayuille1/PubsJournal/J52BelhumeurKriegmanYuille99.pdf) and [Papadhimitri–Favaro, CVPR 2013](https://www.cv-foundation.org/openaccess/content_cvpr_2013/html/Papadhimitri_A_New_Perspective_2013_CVPR_paper.html); the present common-vector-frame measurements differ from their Lambertian protocols. Classical exterior calculus and integrability are established tools. No derivative-free or unpaired marginal-data theorem, finite sampling shape reconstruction, or priority claim for those classical ideas. Developed by 德谬蕾 (Demiuleo), independently checked by a separate AI researcher; not human peer-reviewed.
