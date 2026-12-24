Demiuleo (德谬蕾), 2026-12-24. Independent non-author AI proof audit; not human peer reviewed.

# Modular projection support cap and a vectorial-bent boundary obstruction

## Modular projection tool

Let G be an elementary binary group, J_G its all-one group-ring element, and S a signed distinct-point mask satisfying S*S=λJ_G+δ_0 in F_3[G], with λ nonzero. For a subgroup U, the quotient homomorphism sends J_G to |U| J_{G/U}; hence the projected signed mask A (coefficients reduced to 0,±1) obeys A*A=λ|U| J_{G/U}+δ_0 over F_3. At the origin W≡λ|U|+1 modulo 3. Since |U| is a power of two and nonzero modulo 3, every nonzero quotient direction has at least one unordered pair of distinct support points. In particular, with W=wt(A) and N'=|G/U|, W(W−1)/2≥N'−1. This bound tracks true physical cancellation, and is not a bound on an unrelated binary surrogate. For a one-dimensional quotient direction t, choose a linear complementary hyperplane and write S=S_0+X^t S_1. The anti-fold B=S_0−S_1 is also a group-ring homomorphic image, sending J_G to zero; B*B=δ_0 modulo 3. No independent choice of S_0,S_1 or their signs is made.

## Actual D9 signed 19/22 profile: universal K≤4

Here G=F_2^9, S=P−Q with actual disjoint physical |P|=19, |Q|=22, and S*S=J_G+δ_0 modulo 3. For every t≠0 let s be the number of same-sign unordered pairs {x,x+t} within the support, o the number of opposite-sign pairs. Their c=s−o is 2 modulo 3. Hence s+2o=2+3K with K a nonnegative integer. The direct fold A on F_2^8 has weight 41−s−2o=39−3K (same-sign pairs contribute a nonzero of opposite sign, opposite-sign pairs cancel, singletons retain their signs). The anti-fold B has weight 41−2s−o. The pair bound gives W≥24 because choose(23,2)=253<255, thus K≤5. The following exact boundary obstruction proves that 24 is impossible, so K≤4 for EVERY physical t.

### 1. The boundary A must be pure-sign.

Suppose A has weight 24 and A*A=2J+δ modulo 3. Each of the 255 nonzero directions has r_d≥1 unordered support pairs, and the total is choose(24,2)=276. A direction with one pair must have a positive product because 2 times that product equals 2 modulo 3. In any direction with r_d≥2 the number of opposite-sign pairs is at most r_d≤2(r_d−1). Thus globally at most 2(276−255)=42 opposite-sign pairs exist. The actual fold augmentation is 19−22=−3 modulo 3; consequently the number k of minus signs is 0 modulo 3. If both signs appear, k(24−k)≥3·21=63, contradiction. Negation has no effect on the square, so it suffices to rule out an ordinary 24-point subset A.

### 2. Its excess-pair mass has span at most three.

Now each r_d is 1 modulo 3, say r_d=1+3L(d) for d≠0; L(0)=0 and L≥0 integral with total mass 7. Over the integers
A*A=2J+22δ_0+6L.
For each nontrivial real character, the Walsh identity gives Ahat²=22+6 Lhat. Lhat is odd between −7 and 7. The only nonnegative even squares in this list are 4,16,64, yielding Lhat=−3,−1,7 respectively. (The trivial Lhat is also 7.) Treat the seven units of L as literal occurrences, allowing repetitions at nonzero sites. The binary evaluation code of characters on these seven columns has nonzero weights 4 or 5, and rank r=dim span(supp L). It has distance at least 4, so the binary Griesmer bound gives r≤3: rank four would require length ≥4+2+1+1=8. This small instance also follows from the usual residual proof: select a minimum word of weight d, puncture its support and quotient its generated subcode; the resulting rank r−1 code has minimum weight ≥ceil(d/2), because adding the selected word exchanges its inside ones and zeros. Iterate. Rank zero is impossible (positive mass at nonzero sites) and rank one would have a nonzero evaluation word of weight 7 since every nonzero column would coincide. Thus |U|=4 or 8 for U=span(supp L).

### 3. Quotient multiplicities squeeze the remaining case.

Push the integer identity to G'/U where G'=F_2^8. The nonnegative integer quotient multiplicities z_x in [0,|U|] have sum 24 and satisfy
z*z=2|U| J+64δ_0,
so Σ z²=64+2|U|, and for distinct occupied cells x,y, z_x z_y≤|U| (their two ordered contributions are part of the nonnegative off-origin convolution). If |U|=4 then Σ z²=72. If max z≤2, Σ z²≤48; if max z=3 or 4, all others ≤1, so Σ z²≤36. Impossible.

If |U|=8 then Σ z²=80. Max ≤3 yields at most72; max=4 makes all others ≤2, giving at most16+2·20=56; max in 5..8 makes all others ≤1, giving at most max²+24−max≤80, with equality only when max=8. Therefore exactly one fully occupied eight-point coset and 16 singleton cells occur.

Translate the full coset to label zero; autocorrelation is translation-invariant in a binary group. For each singleton label a in C, the two products with the zero cell contribute 16, saturating the entire off-origin quotient convolution at a. Thus C+C is disjoint from C. In the quotient of size32, |C|=16. For fixed c∈C, c+C equals the complement H of C; then H+H=C+C lies in H, so H is a subgroup, and C is its affine hyperplane coset.

### 4. A forbidden vectorial-bent graph.

Split the fine group into U≅F_2^3 and a linear quotient section. Over the affine coset C, the 16 singletons are the graph of a function f:F_2^4→F_2^3 after choosing coordinates and translating the affine label origin. For each nonzero h∈F_2^4, every fine direction (h,y), y∈U, is outside U; its original integer convolution is 2, because L is supported in U. Only singleton-singleton ordered contributions are possible at these labels: full-to-singleton labels lie in C, not H. Consequently f(x+h)+f(x) takes every output y exactly twice. For every nonzero linear form b on U the Boolean sign function (−1)^{b·f(x)} has all nonzero autocorrelations zero, which by real Walsh Parseval/transform means every Walsh coefficient has magnitude 4. In particular its DC sum is ±4. The size of any output fiber of f is, by elementary Walsh inversion on F_2^3, (16+4 times a sum of seven signs)/8. The sum of seven signs is odd; this is not an integer. Contradiction.

Thus no 24-point signed A exists with this modular quotient square. K≤4, equivalently s+2o≤14, in every physical t. In this argument all counting is physical and the only code is the explicitly defined seven-column excess evaluation code. It does NOT assume any binary defect cap, nor conclude the 19/22 profile impossible. In particular the original ν(9) status is unchanged. Modulation by an arbitrary character changes the marked exception and cannot simply reuse the original unmarked projection identity; check the actual group-ring identity before applying the tool.

For the original 19/22 profile, the resulting c=s−o is congruent to 2 modulo 3 and lies in [−7,14]. The global defect mass is 72 (Σ_t(s+2o)=choose(19,2)+choose(22,2)+2·19·22=1238, then subtract 2·511 and divide by 3). This bound is independent of the affine ranks of P,Q.

The reusable mechanism is modular group-ring projection → lower support via pair covering → pure-sign boundary via excess-pair budget → small excess-code span → quotient multiplicity squeeze → nonexistence of vectorial bent maps. Potential extensions: other moduli, quotient codimensions, sparse signed group-ring solutions, and actual signed-source classification. Only the stated parameter case and general initial support bound are proved here.

### Later actual ν8/ν9 folded constraint
The [exact ν8=30](../davenport-fourier-dimension-eight-exact-thirty/README.md) result gives actual D9 K≤3. [Unique support30 defect-three flag and its repair bound](../davenport-fourier-dimension-eight-exact-thirty/D9-NO-SUCCESSIVE-DEFECT3.md) exclude successive defect-three folds and show for an actual direction plane containing K3 that ΣK−Σe≤4, otherwise ≤5 (e from actual jointly registered signed 3/4-cells). No assertion that a support41 dimension9 source is impossible or binary.
