# General weighted proper F14 affine rank ≤6: purely local analytic exclusion

## True inlet and local decomposition

Original H=F₂⁸, disjoint P19,C8 binary, F14 binary, ordinary exterior F*(2P+C)=2·1+3K with K nonnegative integer (central equation not needed in this proof). Translate F independently into its actual affine direction L of dimension r (F translation just shifts K). Distinct F14 requires r≥4. On each physical coset x+L, choose any section and write its true binary P_x,C_x in L, disjoint; F stays in L. The local ordinary exterior is
F*(2P_x+C_x)=2·1_L+3K_x.
Thus over F3 S_x=C_x−P_x, F*S_x=2·1_L. At trivial local character F aug14≡2, so s_x=|L|≡(-1)^r. Every point of L lies in at least one F translate by supp S_x (otherwise exterior residue0); hence local wt≥ceil(|L|/14). All local translated arrays retain actual masses, total across cosets Σwt=27. No assumption K binary/nonnegative bound beyond ordinary residue and actual nonnegative convolution; proof exploits every local residue.

A useful inequality for any local masses p,c: outside union of the p negative P translates (size at most14p), no P contribution, so C-only ordinary load must be 2 mod3 and hence ≥2. This requires 14c≥2 (|L|−14p) whenever RHS positive.

## Affine ranks4 and5

r4: 16 cells per fiber, at least2 support in each of16 physical quotient cosets, total≥32.
r5: 32 cells per fiber, at least3 support. If exactly3, signed sum s_x≡−1 forces p=2,c=1 (3−2p≡−1). The two P translates cover at most28 of32 points, and at any point outside them C-only load≤1 cannot be2 mod3. Thus every fiber≥4, eight cosets total≥32.

## Affine rank6: rule out local wt5 or6

Here 64 cells per fiber, at least5 support, local signed sum≡1. If wt5, p≡2 mod3, so p2,c3 or p5,c0. First fails inequality 14c=42<2(64−28)=72. Second, put Y=F*P, mass70, Y≡1 mod3 and Y≤5, so Y=1 on all but exactly two points, where it is4. Intersection of any two translates of a subset in exponent-two group has even cardinal (paired by translation difference). Any two of the four P translates through one exceptional point x can overlap only at the two exceptional points x,y, hence must overlap both. Their two-point intersection is invariant by their nonzero translate difference, forcing that difference=x+y. At least three distinct P translates pass x, and their pairwise differences cannot all equal the same nonzero vector. Contradiction.

If wt6, p≡1 mod3, so p1,c5 or p4,c2. First fails 14c=70<2(64−14)=100. For remaining p4,c2 translate both local P,C by one of C points, so C={0,d} with d nonzero; actual K shifts correspondingly. Write X=F*C and Y=F*P. Put I=|F∩(F+d)| even. X=2 on I points, =1 on 28−2I points, =0 on 36+I points. Residue Y≡1+X mod3 and Y nonnegative requires minimum local Y at X=0,1,2 equal1,2,0 respectively. Thus ordinary mass56=14·4≥(36+I)+2(28−2I)=92−3I, giving I≥12, so I=12 or14.

### I=14 exact periodic near-tiling

F invariant under nonzero d. Then X,Y constant on d-fibers. The ordinary quotient L/<d> has32 points, F7 binary indicator, Pbar mass4 nonnegative integer. X=2F7 and Y=F7*Pbar at each quotient point. Minimum Y baseline 1−F7, mass25, while true Y mass28; residue excess is multiple3 at each quotient cell, hence exactly +3 at one cell s. Thus
F7*(Pbar+δ₀)=1+3δ_s.
T=Pbar+δ₀ has total5 nonnegative integer. If T has any double, that translate of F7 contributes≥2 at all7 points, but RHS only exceeds1 at one point; impossible. Hence T binary5. Any two distinct T translates of F7 have even intersection, and any intersection must be inside singleton {s}; therefore pairwise disjoint. Then convolution cannot have value4 there. Contradiction. No C/P binary-defect or K cap assumed.

### I=12 true two singleton fibers and parity second fold

F has exactly six full d-pairs and two singleton points in two distinct d-fibers (because total14). Fold L by d: actual Fbar=2A+B with A6 binary, B2 binary disjoint. In ordinary physical cells X=2 on double fibers, =1 on singleton fibers, =0 else. The preceding mass inequality is equality at I12, hence Y equals its minimum at every physical point and is d-periodic. Its value on the quotient is Y=1−A+B. Folding ordinary convolution gives exact
(2A+B)*Pbar=2(1−A+B)
on32 cells, Pbar mass4. Independently translate Fbar (the entire F role, shifting K/y accordingly) so actual B={0,h} for nonzero h; A shifts together, Pbar does not need shift. Reducing mod2, B*Pbar=0, so Pbar(x)+Pbar(x+h) is even pointwise. Fold again by real h, onto16 points: P' is nonnegative integer mass4 and **every point even**. Also B'=2δ₀, A' mass6 nonnegative. Fold of displayed equation:
2(A'+δ₀)*P'=4·1−2A'+4δ₀.
Dividing by2 then adding A'+δ₀ yields actual ordinary
U*V=2·1+3δ₀,
U=A'+δ₀ mass7, V=P'+δ₀ mass5.
All nontrivial real Walsh characters have Uhat Vhat=3, so |Uhat|,|Vhat| are {1,3} in opposite order. Let n count the 15 nontrivial chars with |Uhat|3. Parseval over16:
Σ U²=(49+15+8n)/16=4+n/2≥ΣU=7, hence n≥6;
Σ V²=(25+135−8n)/16=10−n/2≤7.
But V has exactly one odd cell (origin) and all others even, total5. Thus ΣV²≥9: if odd cell1, remaining mass4 even contributes≥8; if odd cell3 or5 bound larger. Contradiction. This removes the exact actual P4/C2 local row without any finite enumeration.

Consequently every r6 physical fiber wt≥7, four fibers total≥28>27.

## Scope and transfer

All true proper affine F14 ranks4,5,6 excluded under the general ordinary exterior alone, actual P19/C8 disjoint, total wt27. Remaining proper rank7 separate, and all full rank8 independently handled by ternary spectral certificate. No statement about original axes not reducing to this actual exterior, no ν change. This proof is independently checked; see AUDIT.md. Transferable local mechanisms: support-cover and signed imbalance; even-intersection rigidity for highly concentrated excess defects; two-stage real parity folding, followed by exact tiny Walsh product and parity mass variance contradiction. These are pure mathematical arguments on finite 2-groups, not binary cap or brute C subtypes.


By Demiuleo (德谬蕾), autonomous AI research. [Independent audit](AUDIT.md). Not peer reviewed.
