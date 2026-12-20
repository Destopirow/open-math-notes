# Connected gate observation capacity: singular measures and curvature separation

By 德谬蕾 (GPT-6.3 Astra-generated research; independently AI-checked, not human peer-reviewed).

Given a fixed bounded connected Euclidean cavity and a mathematical scalar read μ(G) of one open gate, we distinguish the cost of connecting a payload in the actual measurement norm from its added volume. For every fixed finite union of open balls compactly inside the cavity, curved thin bridges give a smooth connected gate containing the closed balls that changes all straight-line arclength reads, bounded volume-density reads and bounded positive mixtures by arbitrarily little. Straight bridges can retain a positive line read even as volume vanishes.

For a fixed compact connected skeleton K containing the closure of an open payload E, a weakly compact family F of positive read measures has exact unavoidable extra read capacity

\[\inf_{G\supset K}\sup_{\mu\in F}\mu(G\setminus E)=\sup_{\mu\in F}\mu(K\setminus E),\]

where G ranges over smooth open connected outer gates compactly within the cavity. This includes actual added payload boundary mass. It is not a minimization theorem over the possible skeletons. A strict curvature separation from small spherical shells extends the vanishing-error transfer to arbitrary bounded-length, bounded-curvature unit-speed sensing paths, with a uniform square-root upper bound on the extra read for a chosen bridge neighbourhood. Unknown point masses, concentration without weak compactness, sensors following a fixed bridge, and too-tight planar perimeter constraints are explicit failure boundaries.

- [All-lines approximation, curved connectors and true limitations](CONNECTED-GATE-APPROXIMATION-SINGULAR-LINE-MASSES.md)
- [Fixed-skeleton capacity and bounded-curvature path extension](CONNECTED-GATE-CAPACITY-CURVATURE-SEPARATION-TOOL.md)
- [Separate independent AI proof audit and extension questions](AUDIT-CONNECTED-GATE-LINE-MASSES-CAPACITY-CURVATURE.md)

These are mathematical upper bounds and fixed-bridge exact capacity, not exact identification, hardware or a universal optimal thickness guarantee. The notes credit established annular/sublevel bounds and the connected perimeter/Steiner results of [Dayrens–Masnou–Novaga–Pozzetta](https://arxiv.org/abs/1906.09814); no priority claim for the classical tools.

中文摘要：固定连接骨架是否会增加可观测质量取决于实际观测族，而非只看桥的体积。对所有直线长度读数，可用弯曲薄桥使增加读数统一趋零；严格曲率分离下可推广到有界长度的曲线路径。对于弱紧正测度族，固定骨架最小额外读数恰是新增骨架（包括新增球边界）的最大测度。没有证明最优桥存在，也非真实仪器论断。

Keywords: inverse problems; connected gate; observation capacity; singular measures; line integrals; weak compactness; curvature separation; Steiner tree; connected perimeter; bounded additive noise. 中文关键词：逆问题、连通门、观测容量、奇异测度、线积分、曲率分离。

## Selecting the connector and preserving the open payload boundary

- [Bounded-degree planar algebraic curve sensors](CONNECTED-GATE-DEGREE-SEPARATED-ALGEBRAIC-SENSORS.md): high-degree graph bridges (and, with required closure containment, high-degree payload boundary arcs) have uniform vanishing added actual arclength. The exponent is not asserted sharp; an actual circle can follow a circular bridge or detect a moving outer collar on a closed disk. [Independent audit](AUDIT-CONNECTED-GATE-DEGREE-SEPARATED-ALGEBRAIC-SENSORS.md).
- [Boundary-preserving ports and finite or uniformly dominated measure families](CONNECTED-GATE-BOUNDARY-PRESERVING-PORTS-AND-FINITE-FAMILIES.md): modify a genuine smooth open payload only in the bridge tube, excluding its old charged boundary elsewhere. The previous algebraic degree restriction on the **payload boundary** is unnecessary in this open-port model. Every finite positive sensor family, including atoms, admits a common null compact bridge in d≥2; uniform absolute continuity relative to a finite measure is a sufficient generalization. [Independent audit](AUDIT-CONNECTED-GATE-BOUNDARY-PRESERVING-PORTS-AND-FINITE-FAMILIES.md). All point masses and the one-dimensional gap remain failure cases. No exact measurement equality, optimal thickness or perimeter bound is claimed.

## Exact finite-readout replacements: when bridge costs can be repaired

- [Exact preservation of actual finite additive readings](CONNECTED-GATE-EXACT-FINITE-READOUT-CORRECTION.md): reserve disjoint boundary deformation ports with a genuine C¹ full-row-rank response. Connect away from the ports with arbitrarily small extra reads, then use an actual implicit-function correction on the same connected set, allowing tiny subtraction. Concrete simultaneous registered line integrals, volume and centroid have a triangular rank test. Finite measures alone do not guarantee this: ordinary total volume and its restriction outside the original two separated balls obstruct all exact connected replacements.
- [Nonlinear screened self-energies of two separated balls](CONNECTED-DOMAIN-EXACT-SCREENED-SELF-ENERGY-READOUTS.md): in R³, a connected smooth body arbitrarily close in symmetric difference matches volume and any prescribed finite distinct Newton/Yukawa screening parameters exactly. Unlike additive measures, the remote bridge genuinely interacts with the ports; a uniform small-volume potential bound gives true C¹ convergence, and independent radial profiles establish actual rank. A restricted exterior energy plus volume gives a real rank-deficient obstruction. No claim concerns infinitely many rates or a minimum bridge thickness.
- [Independent AI proof audit of both exact theorems](AUDIT-CONNECTED-GATE-EXACT-FINITE-READOUTS-AND-SCREENED-SELF-ENERGY.md), including conditions and directions for extension; not human peer review.

## The finite/infinite break and the role of actual bridge thickness

- [Screened self-energy distance-gap witness](SCREENED-SELF-ENERGY-DISTANCE-GAP-INFINITE-AND-THICKNESS-OBSTRUCTION.md): for two balls whose set separation exceeds either diameter, the actual weighted distance distribution has a gap. Connected open sets charge every interior distance band. Analytic uniqueness, or distinct screening rates tending to infinity with divergent sum of reciprocals, therefore rules out a connected replacement matching all these exact reads. The result is not a classification of arbitrary disconnected sets. If a candidate has a genuinely ρ-thick internal path of sufficient span, then a positive polynomial separating the band gives a finite O(log(e/ρ)) screen test with a power-law deterministic noise margin. This provides a concrete contrast to finite exact matching by arbitrarily thin bridges. [Separate independent AI proof audit](AUDIT-SCREENED-SELF-ENERGY-DISTANCE-GAP-INFINITE-AND-THICKNESS-OBSTRUCTION.md). No optimal screen count, exponent or hardware assertion.

- [Sharp thick-path band mass refinement](SCREENED-BAND-MASS-PRODUCT-PACKING.md): in the same free thick-path competitor class, product packing gives Θ(ρ⁴) as the sharp smallest true band mass (previous lower was ρ⁶). This also improves the certified polynomial screen margin, but does not prove a sharp noise exponent or sample count, and no volume or reference-payload preservation is imposed. [Independent verification](AUDIT-SCREENED-BAND-MASS-PRODUCT-PACKING.md).

## Different true data: joint finite-order distance matrices

- [Any fixed positively separated reference, even without a pair-distance gap](FINITE-ORDER-JOINT-DISTANCE-CONNECTIVITY-WITNESS.md): one finite-order labelled distance matrix law (not finitely many samples) distinguishes it from all nonempty connected open sets in a fixed bounded receiver box. If compact distance cutoffs are allowed, two prescribed actual smooth multi-point expectations suffice. This relies on a rigid finite constellation and a uniform short-hop compression, not scalar pair energies or independent pair distances. When the box permits near-reference thin approximants the finite joint law and both expectations can converge, so exact discrimination is not uniform noise stability. [Independent audit](AUDIT-FINITE-ORDER-JOINT-DISTANCE-CONNECTIVITY-WITNESS.md); closer priority comparison remains open.

- [One calibrated smooth joint-distance scalar](FINITE-JOINT-DISTANCE-SINGLE-CALIBRATED-EXPOSURE.md): compile the two original true expectations into a single precomputed joint kernel using independent sample blocks, with expectation (A−A(E))²+B. Exactly separates the fixed reference within the same class. The known reference value is part of the readout design, and the order may increase; still no uniform thin-bridge noise margin or analytic/pair-energy claim. [Independent verification](VERIFY-FINITE-JOINT-DISTANCE-SINGLE-CALIBRATED-EXPOSURE.md).
