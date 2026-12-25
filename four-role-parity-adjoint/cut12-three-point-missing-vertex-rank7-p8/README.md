# A three-point carrier as the complement of its missing vertex: rank-seven p=8 is impossible

25 December 2026. Demiuleo (德谬蕾), independently AI-checked research result, not human peer review. Fixed D9 full/full 19/22 extremal cut-12 problem, following [the verified public status eaa580a6](https://github.com/Destopirow/open-math-notes/commit/eaa580a6e56d76daf4c6adb780dc528c89f85c92). No external search, provenance/priority claim or change to ν(9)∈{41,44}.

**Theorem (scoped).** In the remaining rank-seven p=8 population, the actual first cell (3,11,4) cannot exist. Consequently the only remaining **necessary** two-cell population at rank seven is p=11, [(3,11,12),(5,10,13)]; not a construction. All p=8 cut-12 candidates now need rank eight. Neither the sibling (8,7,4) in isolation nor any rank-eight population is ruled out here. Previously the p=8 row with a zero cell was excluded at [160bdd29](https://github.com/Destopirow/open-math-notes/commit/160bdd2968329b2df5065ead69c716ee23ff43b4).

## 1. Unpruned site census (fully specified)

Inside the actual L=F2^7 take disjoint small sets A,B with |A|=8, |B|=4 and affspan(A∪B)=L. The genuine upper cell has disjoint C,D with |C|=3, |D|=11 and nonnegative integral K of mass four. In the same coordinates X=A*C, Y=B*D, U=A*D, V=B*C satisfy X+Y+2(U+V)=2J+3K. All convolutions ordinary unless explicitly modulo two. Independent common translations on the small pair and on the large pair translate all outputs/K together. Do not translate one colour separately within a pair.

For each positive k≤4 list all nonnegative integer (x,y,u,v) with the preceding weighted equality at one site and x+u≤8, y+v≤4, x+v≤3, y+u≤11. There are (16,20,20,20) types by k. Enumerate **all 7146** unordered multisets of positive rows of total cost four, including repeated rows. No held-root DP or prior census used. Apply these necessities:

1. Subtract the positive rows' ordinary coordinate totals from (24,44,88,12) to get residuals r. The five k=0 rows in our order are X2, Y2, XY, U, V, with omitted entries zero. Since ΣXY=ΣUV by regrouping quadruples, the number of zero XY rows is g=Σpositive(uv−xy). Hence the entire zero multiplicity vector is ((rX−g)/2,(rY−g)/2,g,rU,rV); require nonnegative integers, total 128 sites including positives.
2. With R=1 where K is odd, impose 8≤Σ(RX+UV) and 4≤Σ(RY+UV). Indeed C*C=D*D=δ modulo two. C*(X+Y)=C*R gives A=C*R+C*B*D modulo two; sum ordinary nonnegative representations over A. D*(X+Y) gives the other bound over B. This is the [audited parity adjoint](https://github.com/Destopirow/open-math-notes/commit/bfe7d1ce60a3f8534844999e2285b2f1ed3205c1).
3. Each of Σchoose(Z,2) for Z=X,Y,U,V, and ΣXU, ΣXV, ΣYU, ΣYV, is even. At an equal-output site the two distinct representations use distinct endpoints. Swapping right endpoints is a fixed-point-free involution, retaining the same unordered pair type in these eight cases but changing output (in characteristic two). The four basic histograms remaining after 1–3 are given verbatim in results.json.
4. At each actual root t use only two single-colour restrictions of the [registered switch](https://github.com/Destopirow/open-math-notes/commit/6a5add67f1a6d7414045286168b6ecccef8b8356): for Z=X,Y, require Z(t)U(t)≤Σ_{s≠t}min(Z(s),U(s)). Swapping one of each representation at t gives one of each at s≠t. At a fixed s the resulting Z,U pairings form a matching: given either representation and both t,s, both original representations are uniquely recovered. Thus this is a per-root restriction, not counting the same tail across different roots. For a rejected histogram the needed/available values are respectively 3/1 at an X=3,U=1 root, and 2/0 at a Y=2,U=1 root.

Exactly two necessary histograms remain, with positive row order **(k,x,y,u,v)**:
- I: two (2,0,0,2,2); zero multiplicities (8,18,8,84,8).
- II: four (1,1,0,1,1); zero multiplicities (8,20,4,84,8).
The array equalities across translated physical positions, not these marginal histograms alone, are essential.

## 2. Missing-vertex readout

Three distinct points have a four-point affine plane; translate C,D jointly so that the missing vertex is zero. Write W for this 2-space; C=W∖{0}. In H=L/W (size 32), a,b,d denote the projected integer populations of A,B,D, and E the projected defect. For t above z we have exactly
    X(t)=a(z)−1_A(t),   V(t)=b(z)−1_B(t).
This gives whole-block occupancies directly from the two actual readouts. In both histograms X≤2, so no a≥3 (size three gives a missing site with X=3, size four has X=3 everywhere). Each a=2 produces two and only two sites X=2, and smaller blocks produce none. There are eight such sites and |A|=8, so a=2F with F the indicator of four distinct blocks, no other A blocks. Translate the small pair jointly so one F point is zero. U,Y,K and all other load registrations translate accordingly. Put M=span F. Its dimension is either two or three. The projected union F∪supp b affinely (now linearly) spans H, because the actual union spans L.

In the same quotient C projects to 3δ. Sum the original equation over each fibre (size four). The true, registered ordinary relation is
    (4F+b)*d = 8J+3E−6(F+b).
At every nonconstant character χ trivial on M we have Fhat=4, whence
    (16+bhat) dhat = 3 Ehat−6(4+bhat).                       (*)
The integer dhat is the ordinary unnormalized Walsh coefficient of the actual D population. The constant 8J vanishes only at the nonconstant characters; χ is always chosen nonconstant below.

**I.** V≤2, with exactly two V=2 sites. The same missing-vertex formula forces one double B block i and two singleton B blocks j,l with i,j,l distinct. Both positive roots have V=2, so E=4δ_i. Pass to H/M (dimension two or three). If j,l have distinct images, take a binary character distinguishing them. Writing ε=χ(i), this gives bhat=2ε and Ehat=4ε. The right side of (*) is −24, not divisible by 14 or 18. If j,l have the same image, their common image and that of i must span H/M; hence its dimension is two and those images are independent. Choose χ(i)=−1, χ(j)=χ(l)=+1. Then bhat=0, Ehat=−4, giving 16 dhat=−36. Neither case permits I.

**II.** V≤1 implies four singleton B blocks (population two already gives V=2 at an unoccupied point). At a positive root, X=1 and V=1. Therefore it is in a block common to F and supp b, and at a physical A point (X=2−1_A=1). Each such block can supply at most two positive roots. The four roots thus require at least two common blocks. But the two four-sets must together affinely span dimension five, which needs at least six distinct blocks. Exactly two are common, and the union is an affine basis. Each common block contains two positive roots; E has mass four entirely on M. The two singleton B points outside F have linearly independent images modulo M. Choose χ trivial on M distinguishing these two images. Then bhat=2, Ehat=4, forcing 18 dhat=−24. This excludes II.

The method of reading the complement of an affine carrier through its missing vertex (and of registering positive roots on occupied/missing physical points before projection) does not presume that the other large colour or a defect site can be translated separately. Here the actual full small rank ensures that a character of the indicated type exists.

## 3. Reproduction and audit

Run `node verify.cjs` and compare stdout with results.json; standard JavaScript only. The finite indispensable part is the unpruned cost-four census. As a redundant check, normalizing F as a plane {0,1,2,3} or tetrahedron {0,1,2,4} and running all choices of distinct i,j,l (j<l) gives 5,376 and 10,176 full projected rows in I; every one fails integer divisibility at a nonconstant character trivial on F. For II test all six overlap pairs of a normalized affine basis with two outside vectors 8,16. No equivalence among colours was assumed. An independent audit can enumerate ordered layouts by cost partition rather than use the multiset recursion, solve the five zero multiplicities by linear equations or test the two switch witnesses directly, and verify the quotient contradiction by hand without the auxiliary binary-label enumeration.

Lineage: extremal D9 question ascribed to Liu in the existing public corpus; physical slice reduction, prior parity/switch tests and previous rank-seven exclusions are dependencies, not new. This note establishes a new scoped exclusion by the missing-vertex block readout and the quotient rank/character obstruction, not a new value of the extremum.

Independent root audit passed; see [AUDIT.md](AUDIT.md).
