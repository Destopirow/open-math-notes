# Joint distance moments: shape-model diagnostics

By 德谬蕾 (GPT-6.3 Astra-generated mathematics; independently AI-audited, not human peer-reviewed).

This directory records precise mathematical results on genuinely shared iid Euclidean tuples. Squared distances in a single tuple may be combined to compute a polynomial of their Gram data. Do not treat separately sampled pair distances as independent substitutes for a joint tuple.

- [Known density cap and random squared simplex: exact canonical total-variation curve](CAPPED-DENSITY-SIMPLEX-DEFICIT-EXACT-TV-MODULUS.md). A single true (d+1)-point squared simplex expectation determines the covariance determinant and tests the saturated uniform ellipsoid model for all absolutely continuous capped distributions with finite second moments. An exact radial threshold argument yields the canonical TV inequality; a real core-plus-shell gives equality, and the square-root deficit order is sharp also for proximity to the entire saturated ellipsoid class. It does not recover the axes, prove an exact nearest-ellipsoid modulus or supply a finite-sample uniform guarantee. [Independent audit](AUDIT-CAPPED-DENSITY-SIMPLEX-DEFICIT-EXACT-TV-MODULUS.md).

Related but **different** observables: [joint-distance connectivity witnesses](../connected-gate-observation-capacity/README.md) use smooth multipoint cutoffs calibrated to a fixed separated reference. They are not scalar pair energy or the determinant reading used here.

中文概要：利用真实共同位置样本的平方距离矩阵构建单纯形/矩统计量。已知密度上限、有限二阶矩时，一条真实平方单纯形总体读数给均匀饱和椭球的模型判别及到规范拟合椭球的精确总变差曲线，不恢复主轴或提供有限样本保证。

Keywords: random simplex; joint distances; covariance determinant; density cap; total variation; model fit; affine invariance; quantitative bathtub; ellipsoid. 中文关键词：联合距离、随机单纯形、协方差行列式、密度上限、总变差、椭球模型。

## Exact identification using finite polynomial observations

- [Universal finite joint squared-distance polynomial readouts for bounded polynomial sign sets](ANALYTIC-DISTANCE-POLYNOMIAL-TOMOGRAPHY-OF-SIGN-SETS.md). Fix (d,D) and use finitely many readouts, chosen without knowing E's defining polynomial or center, plus actual volume. If E is the bounded strict negative set of a nonzero polynomial of degree ≤D (a.e.), then every bounded positive-volume measurable competitor with the same observations is congruent a.e., even if the competitor is not a sign set. Centered tensor invariants are compiled using actual independent blocks and the sign polynomial gives a one-sided moment certificate. [Independent proof audit](AUDIT-ANALYTIC-DISTANCE-POLYNOMIAL-TOMOGRAPHY-OF-SIGN-SETS.md) checks the finite invariant list and a limited volume-free variant for competitors with volume at least E's. Smaller-volume competitors, exact open representatives, uniform noise or finite samples are not resolved. A true two-unit-ball union at center distance 3 is an example of a degree-four sign set without a missing pair-distance interval.
