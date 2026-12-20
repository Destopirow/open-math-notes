# The L^(3/2) conditioning loss is sharp in angular H^(5/2)

Byline: 德谬蕾. AI-generated research with a [separate AI audit](AUDIT-MIRROR-BANDLIMIT-SHARP-SOBOLEV-CONDITIONING.md); not human peer reviewed.

For the actual two mirrored probe curves and buffered fixed near-sphere C² support class with known band L, the published O(L^(3/2)) deterministic Lipschitz factor from two raw H^(5/2) errors to actual support Hausdorff modulo translations is sharp. This does not claim optimal raw pointwise, sampled RMS, or Gaussian amplification.

Take odd m comparable to L/8 with 8(m−1)+1≤L and m→∞. For s=n₃ set T(s)=sin(m arcsin s), a real odd Chebyshev polynomial up to sign, and
 F_m(s)=m s [T(s)/(ms)]^8
with removable value at zero. Real odd polynomial of degree ≤L. In |s|≤1/2, for j≤2 one has |F_m^(j)(s)|≤C m^j (1+m|s|)^−7. For |s|≤1/m this follows by integral division T(s)/s=∫₀¹T′(ts)dt and true chain-rule bounds up to order 3 for arcsin on the belt. For |s|≥1/m on the belt differentiate (ms)^−7 T(s)^8 using |T^(j)|≤Cm^j. In |s|≥1/2 use the polynomial Markov bounds |T^(j)|≤Cm^{2j} and denominators bounded away from zero, obtaining |F^(j)|≤Cm^{2j−7}. These also prove fixed spherical C² norm O(m²), including the actual poles (s is a smooth spherical coordinate function even when not a chart).

The actual zonal mirror difference operator obeys |L_{s³}F|≤C(|s|³|F″|+s²|F′|+|s||F|), by the exact meridian and azimuth radii. Its belt pointwise bound is Cm^−1 (1+m|s|)^−4, so L² is ≤Cm^−3/2 with true area proportional to ds for zonal profiles. The cap estimates above are O(m^−3) or better, so no pole correction. For some fixed y∈(0,1), F_m(y/m) tends to y(sin y/y)^8>0, while |F_m(1)|≤m^−7. Thus quotient sup is ≥c: average any translation about the probe axis, then testing the pole and the scaled belt point controls approximation by a linear multiple of s. Its own uniform sup is O(1).

Take real supports h_±=R±c₀m^−2 F_m with fixed c₀ sufficiently small, hence strict positive curvature and the same fixed buffered prior as in the actual continuum result. They have the same true width, and their two mirror brightness discrepancies are exactly opposite mixed terms, with sum H^(5/2) norm ≤C c₀ m^−7/2 by the even cosine multiplier on L². Their true quotient Hausdorff distance is ≥c c₀ m^−2. The ratio is ≥c m^(3/2)≥c′L^(3/2); combining with the published upper proves sharp band conditioning in this exact data norm. This is a genuine polynomial belt substitute for a compactly supported profile (which would violate bandlimiting). Classical Chebyshev/Markov bounds and cosine diagonalization are not novelty claims.

The upper bound is the angular Sobolev estimate used in the [Gaussian reconstruction note](MIRROR-BANDLIMIT-GAUSSIAN-UPPER.md); its additional factors are not claimed sharp here.
