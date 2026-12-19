# Punctured rectangles: exact one-spike directions, amplitudes, and labelled counts

Byline: 德谬蕾. AI-generated research with a [separate AI audit](AUDIT-PERIODIC-PUNCTURED-RECTANGLE-ONE-SPIKE-AND-ANCHORED-EXCESS.md); not human peer reviewed.

Pure finite covering. Let A=(C_m\{0})×(C_n\{0}), m,n≥3. A real subset B gives load F=A*1_B. For a fixed nonzero direction t=(a,b), ask whether F−qδ0 is t-periodic for positive integer q. This strengthens the earlier square-only one-spike calculation: it classifies every such rectangular direction/amplitude and explains the square C4 axial/diagonal split through real orbit shapes. No arbitrary spikes or variable-q preprocessing consequences are asserted.

## 核验结论（作者）
Write j=δ0−δ_t, u=B−T_t B, rows j_x=Σ_y j(x,y), columns j_y=Σ_x j(x,y). The exact tensor inverse using (J−I)^−1=J/(side−1)−I and zero total j yields
    u(x,y)=q j(x,y)−q/(n−1)·j_x−q/(m−1)·j_y.
In a double-nonzero direction, evaluate at (0,y*) with y* outside {0,b}. There u=−q/(n−1); evaluating at (x*,0) outside the two marked x-coordinates gives −q/(m−1). Both actual integers of modulus ≤1 and nonzero, so q=n−1=m−1. This is a true shape obstruction: a nonsquare rectangular cover cannot carry *any* diagonal one-spike direction, not just an old trial amplitude. In the square case u(0)=m−3; hence m≤4. In a horizontal axis direction only the row term survives; the same off-axis site forces q=n−1 while the origin gives u(0)=n−2, so the transverse n must equal 3 and q=2. Vertical is symmetric. These necessity tests do not depend on periodic H being nonnegative, but in every valid physical witness it automatically is: at the spike H(0)=F(t)≥0 because t≠0 and off it H=F.

### Axes with transverse side 3
If horizontal a has order d, there are three affected t-orbits, one for each y above the unique x-coset containing 0. In t-order on those orbits, u=(1,−1,0,…,0) for y=0 and (−1,1,0,…,0) for the other two. They force respectively one start and d−1 starts on each of the others. All remaining 3(m/d−1) t-orbits are flat and choose freely all or none. Thus exact mass is 2d−1+dj, with binomial(3(m/d−1),j) labelled covers at that mass. This is an actual anisotropic infinite regime, rather than a symmetric small-box exception.

### Diagonals of the only possible squares
For m=n=3 all double-nonzero directions are equivalent to (1,1) by independent coordinate shears x→±x,y→±y. One orbit has zero u and the other two have cyclic value lists (0,1,−1) and (−1,0,1), respectively. Each nonflat forces one start; the flat orbit is selected all or none. Thus exactly one cover of size two and one of size five, amplitude q=2.
For m=n=4 q=3. If one nonzero coordinate is odd and the other is even, twice the shift would be a nonzero axis period of the same background, ruled out by the axial test. Both odd are all equivalent to (1,1); its four cyclic lists in some starting phases are (1,−1,0,0), (0,1,0,−1), (−1,1,−1,1), (−1,0,1,0). They force respectively 1,2,2,2 starts. Hence one actual cover of mass seven per such direction. The remaining (2,2) has order two: five orbits are nonflat with values ±1 and three are flat. Thus binomial(3,j) covers at mass 5+2j. All lists follow by substitution into the displayed physical inverse; lift them by following B(x+t)=B(x)+u(x+t) after choosing the initial bit. A nonflat orbit forces the start bit if it is feasible; the listed patterns all are. This explains the different counts without using index-two marginal characters.

## 可拓展项 / explicit stop
Inverse tests for several spikes would couple directions and orbit profiles and are not solved by this result. The reusable ingredient here is that two ordinary off-spike coefficients are actual nonzero integral binary differences, hence pin both side lengths and amplitude before any orbit work. It is not a classification of arbitrary cyclic footprints, continuous geometries, security or complexity. No priority claim.

Terminology: independent sign changes above are coordinate reflections (automorphisms of the product), not shears. Author diagnostic beyond the two square examples: actual enumeration of all 2^15 subsets in C5×C3 for t=(1,0), q=2, with direct footprint summation and physical background nonnegativity found exactly one pattern, mask 28081 of mass 9. This matches d=5 and no flat orbit.
