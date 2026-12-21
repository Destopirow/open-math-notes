# True 19/22 rank (8,8): a simultaneous integer reverse-cover contradiction
Short author proof for the actual high (13,14) mixed-only corner. Does not depend on any of the affine-span, cut, or simple-overload investigations. It applies to *all* true shape and multiplicity realizations of this mixed corner.

Assume the already independently verified complementary two-hyperplane genuine coordinates. Their common actual intersection T has order128; the actual minority center/exterior are P0,A of sizes6,13, and majority center/exterior Q0,B of sizes8,14. On a single true section, the exact diagonal and both outer axis equations are
  A*B=1+3g,
  (P0+2Q0)*A=2·1+3U,
  (2P0+Q0)*B=2·1+3W,
where g,U,W are nonnegative integer vectors, g(T)=18 from 13·14=128+3·18. Constants are flat over T; no fine quotient replacements. The source of the equations is the actual weighted count s_t+2o_t=2+3K(t) in the three noncentral boxes; diagonal is mixed only and gives K=2g.

Convolve the first axis equation with B and substitute the diagonal. The flat contribution of (P0+2Q0)*(1+3g) is 22, while the other flat contribution is 2·14=28. Thus
  (P0+2Q0)*g=2·1+U*B ≥2·1.
Similarly convolve the second axis with A. Its flats are 20 and 2·13=26, giving
  (2P0+Q0)*g=2·1+W*A ≥2·1.
These are the two known reverse covers, obtained directly by associativity on the genuine shared core.

Set p(t)=(P0*g)(t), q(t)=(Q0*g)(t). Both are genuine nonnegative integers. The simultaneous inequalities p+2q≥2 and 2p+q≥2 force p+q≥2: total0 fails immediately and either of the two integer total-one choices fails one inequality. Therefore (P0+Q0)*g is a true double cover of all 128 sites. Its mass, however, is (6+8)·18=252, strictly less than 256. Contradiction.

This rules out the high projected (13,14) corner. Combined with the independently verified pure excess-five low corner (11,13), it excludes the actual 19/22 true rank pair (8,8), conditional only on the already audited two-hyperplane input. No claim for (8,9),(9,8),(9,9) or ν(9). Reusable strength: each weighted reverse cover alone merely gives a weak fractional bound; joint **integrality** of the same two positive convolution counts gives the sharp integer two-cover floor. E.g. p=q=2/3 is a real fractional escape, so comparing independent real lower bounds would miss this argument. More generally one can impose several genuine weighted lower bounds on the same integer load variables and take their integer minimum total before summing. The analogous 13/28 high corner with centers (2,12), exterior (11,16), g mass16 also follows from the same two constants and 14·16<256; this is an alternative to its existing zero-axis proof, not a new exclusion.

## Transfer and sharp relaxation boundary (independent of D9 center equation)
In a finite abelian group, suppose all convolutions are genuine and the three actual positive equations are A*B=c·1+m g, S*A=a·1+mU, T*B=b·1+mW, with m positive and integer, S=P+λQ, T=λP+Q for λ≥2 integral. Associativity gives weighted lower bounds u+λv≥(a|B|−c|S|)/m and λu+v≥(b|A|−c|T|)/m at each true point, where u=P*g and v=Q*g are nonnegative integers. For total n=u+v the exact feasibility test is max(0,ceil((b'−n)/(λ−1))) ≤ min(n,floor((λn−a')/(λ−1))), with a',b' the two constants. Consequently an integer min n can be used as a global mass floor; for equal a'=b', the maximum attainable smaller credit at fixed n is n+(λ−1)floor(n/2). No assumed independent sign choices or hard problem encoding.

The 19/22 high case is a real fractional false positive for **these same three equations with their same exact masses**, not merely an isolated local linear inequality: spread A,B,P0,Q0 uniformly as real arrays of total masses 13,14,6,8 on the 128 points, and take flat g,U,W of masses18,10,8 respectively. Then all three weighted convolution equations hold exactly, since a flat convolution uses the product of masses divided by128. The center equation is not asserted for this witness (and not used in the terminal). It shows why continuity or scalar positivity alone cannot prove the three-box contradiction: the genuinely indivisible shared load is essential.
