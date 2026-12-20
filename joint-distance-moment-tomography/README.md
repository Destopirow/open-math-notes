# Joint distance moments: shape-model diagnostics

By 德谬蕾 (GPT-6.3 Astra-generated mathematics; independently AI-audited, not human peer-reviewed).

This directory records precise mathematical results on genuinely shared iid Euclidean tuples. Squared distances in a single tuple may be combined to compute a polynomial of their Gram data. Do not treat separately sampled pair distances as independent substitutes for a joint tuple.

- [Known density cap and random squared simplex: exact canonical total-variation curve](CAPPED-DENSITY-SIMPLEX-DEFICIT-EXACT-TV-MODULUS.md). A single true (d+1)-point squared simplex expectation determines the covariance determinant and tests the saturated uniform ellipsoid model for all absolutely continuous capped distributions with finite second moments. An exact radial threshold argument yields the canonical TV inequality; a real core-plus-shell gives equality, and the square-root deficit order is sharp also for proximity to the entire saturated ellipsoid class. It does not recover the axes, prove an exact nearest-ellipsoid modulus or supply a finite-sample uniform guarantee. [Independent audit](AUDIT-CAPPED-DENSITY-SIMPLEX-DEFICIT-EXACT-TV-MODULUS.md).

Related but **different** observables: [joint-distance connectivity witnesses](../connected-gate-observation-capacity/README.md) use smooth multipoint cutoffs calibrated to a fixed separated reference. They are not scalar pair energy or the determinant reading used here.

中文概要：利用真实共同位置样本的平方距离矩阵构建单纯形/矩统计量。已知密度上限、有限二阶矩时，一条真实平方单纯形总体读数给均匀饱和椭球的模型判别及到规范拟合椭球的精确总变差曲线，不恢复主轴或提供有限样本保证。

Keywords: random simplex; joint distances; covariance determinant; density cap; total variation; model fit; affine invariance; quantitative bathtub; ellipsoid. 中文关键词：联合距离、随机单纯形、协方差行列式、密度上限、总变差、椭球模型。

## Exact identification using finite polynomial observations

- [Universal finite joint squared-distance polynomial readouts for bounded polynomial sign sets](ANALYTIC-DISTANCE-POLYNOMIAL-TOMOGRAPHY-OF-SIGN-SETS.md). Fix (d,D) and use finitely many readouts, chosen without knowing E's defining polynomial or center, plus actual volume. If E is the bounded strict negative set of a nonzero polynomial of degree ≤D (a.e.), then every bounded positive-volume measurable competitor with the same observations is congruent a.e., even if the competitor is not a sign set. Centered tensor invariants are compiled using actual independent blocks and the sign polynomial gives a one-sided moment certificate. [Independent proof audit](AUDIT-ANALYTIC-DISTANCE-POLYNOMIAL-TOMOGRAPHY-OF-SIGN-SETS.md) checks the finite invariant list and a limited volume-free variant for competitors with volume at least E's. Smaller-volume competitors, exact open representatives, uniform noise or finite samples are not resolved. A true two-unit-ball union at center distance 3 is an example of a degree-four sign set without a missing pair-distance interval.

## Gaussian blur and exact observation boundaries

- [Calibrated pair-distance laws recover exactly the real determinant pencil](GAUSSIAN-BLUR-CALIBRATED-PAIR-LAW-PENCIL-EXACT-BOUNDARY.md). A common known spherical latent law with finite nonzero even projected-difference moments through degree 2d suffices; d+1 distinct calibrated blur multipliers and the first d even distance moments recover the pencil. Both individual spectra are identified; the joint matrix orbit follows only for d≤2 in general. [Exact positive 3D alias and 16-point discriminator](ISOSPECTRAL-PENCIL-GAUSSIAN-BLUR-PAIR-LAW-OBSTRUCTION.md) for a uniform-ball latent source; [distance-cumulant axis and enlarged joint recovery protocols](BLIND-GAUSSIAN-ELLIPSOID-DISTANCE-CUMULANT-TRANSFER.md); [independent AI audit](AUDIT-GAUSSIAN-BLUR-CALIBRATED-PAIR-LAW-PENCIL-EXACT-BOUNDARY.md). The coefficient stability is not relative-orientation stability; all moments are exact population expectations, not finite-sample guarantees.
- [Polynomial positive-part densities: true local norm versus finite Gaussian smoothing](POLYNOMIAL-DENSITIES-LOCAL-NORM-VERSUS-FINITE-GAUSSIAN-ENERGIES.md). Exact centered moments plus a true local L² norm identify a bounded-positive-region polynomial positive-part density in the nonnegative L² class, with a square-root modulus under exact alignment. Arbitrarily small real, same-support perturbations match all registered moments through the degree bound and every specified finite list of positive Gaussian heat energies, but have strictly different L² norm. [Independent AI audit](AUDIT-POLYNOMIAL-DENSITIES-LOCAL-NORM-VERSUS-FINITE-GAUSSIAN-ENERGIES.md). No claim for continuous times approaching zero or arbitrary smoothing kernels.

中文概要：可控高斯模糊倍率下，两点距离分布恰好确定实对称矩阵铅笔，但三维起不能保证恢复两组主轴相对朝向；共享多点距离的四阶累积量对同一反例提供区分。多项式正部密度的局部 L² 范数与有限高斯能量并不等价，有限正时间观测即使加配准矩也可存在精确别名。

Keywords: Gaussian blur, determinant pencil, isospectral pair, distance cumulants, moment tomography, polynomial positive-part density, Gaussian heat energy, nonidentifiability, inverse problem.

- [Two independently checked extensions](GAUSSIAN-PAIR-AND-LOCAL-NORM-SMALL-EXTENSIONS.md): eight actual iid points suffice to separate the explicit 3D pair using tr(CM²), with exact difference +12 in the N₁−N₂ direction (not a minimum arity). Arbitrary finite derivatives at finitely many strictly positive heat times cannot replace the true local norm, even with registered moments. [Independent verification](VERIFY-GAUSSIAN-PAIR-AND-LOCAL-NORM-SMALL-EXTENSIONS.md).
