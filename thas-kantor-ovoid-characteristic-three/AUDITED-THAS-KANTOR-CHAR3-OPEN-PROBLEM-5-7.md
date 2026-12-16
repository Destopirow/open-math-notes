# Characteristic-three cubic graph ovoids: Open Problem 5.7

## Statement and scope

Let q=3^h and Q(a,u,p,b)=ab+u·p on F_q^8, with u,p∈F_q³. In the chart of Bartoli–Durante–Grimaldi–Timpanella, Eq. (1), let F=(f_3,f_2,f_1) consist of trivariate polynomials of total degree at most three and form the completed graph
{[1:u:F(u):−u·F(u)] : u∈F_q³} ∪ {[0:0:0:1]}.
If this is an ovoid, it belongs to the Thas–Kantor projective class of their §3.2. For q≥9 the proof below applies without a preexisting parabolic-section assumption, a splitting assumption, or any large-field asymptotic. The previously known case q=3 is covered by the classical Patterson uniqueness attribution (see references). Thus the result answers the degree-three characteristic-three Open Problem 5.7 in both arXiv:2502.02219v1 and J. Algebraic Combin. 64:16 (2026), §5.2.3. It makes no claim about arbitrary ovoids not given by such polynomial graphs, or about other characteristics.

More precisely, for q≥9, given any chosen nonsquare δ∈F_q, the following normal graph is reached by projective similitudes of the ambient quadratic form that fix the point at infinity and preserve polynomial graph degree:
F_δ(x_1,y,z)=(x_1, 2x_1z+yz²−δ⁻¹y³, −2x_1y+y²z−δ z³).
Conversely all these graphs are ovoids; this gives a one-class characterization even under the indicated chart transformations.

## 1. Midpoint quadratics and the rank-one alternative

Write x for the midpoint and v for the difference of two inputs. The noncollinearity condition in Eq. (3) is D(x,v)≠0 for every v≠0 and every x, where
D(x,v)=v·[F(x+v/2)−F(x−v/2)]
       =vᵀ E(x)v +(1/4)v·F_3(v),    E=(JF+(JF)ᵀ)/2.
Here the subscript on the capital F_3 denotes its entire homogeneous cubic part. Expand each monomial: only terms with an odd number of v/2 factors survive, giving the derivative term and the cubic evaluation term. This does not divide by 3!. Put
D(x,v)=xᵀ A(v)x+L(v)·x+B_2(v)+B_4(v),
where A(v) is symmetric with homogeneous quadratic entries, L has homogeneous quadratic entries, and B_j has degree j. Write E_i for the degree-i homogeneous part of E, so xᵀA(v)x=vᵀE_2(x)v and B_4=v·F_3(v), since 4=1 in the field.

Over any odd finite field, a quadratic polynomial with no zero has homogeneous rank at most one. Indeed any nonzero linear variation on the quadratic radical gives a root; otherwise complete squares on the nonsingular part. Rank at least two contains a nondegenerate binary form, split or an anisotropic norm times a scalar, which represents every field element and hence gives a root. Thus all 2×2 minors of A vanish for every v. They have degree at most four, and q≥9, so vanish as polynomials (interpolation in each variable).

If A=0 then E_2=0. The identity
∂_{jk} G_i=∂_j E(G)_{ik}+∂_k E(G)_{ij}−∂_i E(G)_{jk}
is obtained by substituting E(G) and commuting partial derivatives. Applied to homogeneous cubic G=F_3, it shows that only pure cubes remain: all mixed degree-three monomials have a nonzero second derivative in characteristic three, and fixed second derivatives cannot cancel terms with distinct multiindices. Then L(v)=0 for each v, because a nonconstant affine function of x has a zero, hence L is identically zero. We obtain D(v)=B_2(v)+v·C v^[3], a homogeneous quadratic map on the underlying F_3 space of dimension 3h (cubing is F_3-linear). The h component polynomials in an F_3 basis have total degree sum at most 2h<3h. Chevalley–Warning gives a number of common zeros divisible by three, hence a nonzero zero in addition to v=0. This contradiction proves A≠0.

In R=F_q[v_1,v_2,v_3], choose a nonzero column of A, divide by its gcd, and call the primitive column c. Every column is proportional to c over the fraction field because rank is one. Such proportionality is over R: a denominator in lowest terms would divide all entries of c, impossible. Symmetry then makes the vector of column multipliers itself a polynomial multiple of c by the same argument. Thus A=gccᵀ. All entries of c have the same degree (a nonzero column was homogeneous and so was its gcd), and homogeneous degrees in a nonzero diagonal entry g c_i² show either c constant and deg g=2, or c=Mv linear and g=k∈F_q^×. Euler gives
vᵀA(v)v=vᵀE_2(v)v=v·JF_3(v)v=3 v·F_3(v)=0.
This is the formal polynomial identity g(c·v)²=0; the constant-vector case is impossible and M is alternating. The nonzero alternating form in three dimensions has rank two. After simultaneous input/dual-output coordinate choice the square is
xᵀ A(v)x=k ℓ²,  ℓ=Vz−Wy,  v=(U,V,W),  x=(x_1,y,z),
absorbing a nonzero square into k.

## 2. Absence of roots forces a homogeneous residual quartic

For w=(V,W)≠0, the radical condition of the quadratic in x forces L(v) to lie on the coefficient vector (0,−W,V) of ℓ. For w=0 the quadratic part is zero and L(v)=0. The proportionality minors have degree≤3, hence vanish formally. The column (0,−W,V) is primitive, so L·x=λ(v)ℓ for a homogeneous linear λ. Completing the square gives
D=k[ℓ+λ/(2k)]²+P_2(v)+B_4(v),  P_2=B_2−λ²/(4k).
For every w≠0 the quantity −(P_2+B_4)/k must be a nonzero nonsquare. Scaling v by any t∈F_q^× shows −(P_2(v)+t² B_4(v))/k is a nonsquare for every t≠0. If both coefficients were nonzero, the sum ∑_{t∈F_q}χ(a+b t²) would have absolute value at least q−2, whereas it equals −χ(b): count solutions to (s−t)(s+t)=a/b for a,b≠0. Hence P_2 B_4 vanishes off the radical line and V P_2 B_4 vanishes on the entire grid. Its degree is at most seven, hence it is the zero polynomial. One factor vanishes identically.

If B_4=0, the quadratic P_2 can have no zeros off the distinguished line and must take a single fixed nonzero square class there. Ranks zero and one have a zero plane; split rank two also has a zero plane. Anisotropic rank two has radical exactly its zero line and represents all scalars on a complement of that radical, which defeats fixed square class. For rank three, first find a nonzero isotropic vector u by diagonalizing and representing the negative of the third coefficient by the binary part. If it belongs to the distinguished line, choose s with polar value B(u,s)≠0; for some t the point s+tu is isotropic by linearity in t and lies off the line. Thus rank three is impossible as well. Therefore P_2=0 and B_4≠0.

## 3. The characteristic-three quartic obstruction, including q=9

We have E_2=k(0,z,−y)(0,z,−y)ᵀ. A cubic map producing this exact strain is G_3=(0,k yz²,k y²z), since the off-diagonal entry is 2k yz=−k yz. The difference F_3−G_3 has zero symmetric Jacobian and thus only pure cubes by §1. In particular
B_4 = 2k V²W² + v·C v^[3].
It has no U² term when viewed as a polynomial in U, and its coefficient of V²W² is 2k.

We use the following elementary consequence of Hasse–Weil. A polynomial f(T) of degree at most four taking only nonzero nonsquare values on F_q, q≥9 odd, is a nonsquare scalar times a polynomial square. Factor out the square part; it has no F_q root. If a nonconstant squarefree part remains, the smooth projective model of the corresponding double cover Y²=f_sqfree(T), with its constant factor retained, is geometrically integral of genus at most one, with zero rational points over the finite T-line and at most two rational points above infinity. Hasse–Weil gives at least q+1−2√q≥4 rational points, already a contradiction at q=9.

Apply this to −B_4(U,w)/k for fixed w≠0. A nonconstant square either is of a linear polynomial, which has a rational root, or of a quadratic aU²+bU+c with a≠0. In characteristic three the U² coefficient of that quadratic squared is b²+2ac=b²−4ac, the discriminant. It is zero here; the quadratic would again have a rational root. Thus B_4 is constant in U for each w≠0. Its positive U-degree coefficients vanish identically as polynomials in V,W by homogeneity at (0,0) and the grid bound; the U⁴ coefficient is already the identically zero constant. Now −B_4(1,0)/k is nonzero (using binary arguments V,W), so the dehomogenization −B_4(V,1)/k has degree exactly four. The same Hasse argument and rehomogenization show
B_4=−k t Q_2(V,W)²
where t is nonsquare and Q_2 is a binary anisotropic quadratic. Its values cannot vanish for w≠0.

## 4. Normal form and its ambient lift

On the radical line B_4=0, so the coefficient α of U in λ/(2k) must be nonzero. Choose any nonsquare δ∈F_q; there is T_2∈GL_2(F_q) with Q_2(T_2 w)=a(V²−δ W²), a≠0. Indeed diagonalize Q_2 and rescale the second coordinate using that the ratio of two nonsquares is a square. Let d=det T_2. Pull back both transverse coordinates of x and v by T_2; ℓ becomes dℓ. Pull back the first coordinate by the scalar d/α and translate the transverse midpoint so the remaining linear terms in V,W cancel with d(Vz_0−Wy_0). Then D is a nonzero scalar k d² times
[U+ℓ]²−t′(V²−δW²)²,   t′=t a²/d².
Scaling the output by (k d²)⁻¹ removes the multiplier of the gap. These transformations preserve the class of cubic graph maps. The new strain has k=1 in the calculation of §3, so its quartic coefficient of V²W² must equal 2. In this expression the coefficient is 2t′δ; therefore t′=δ⁻¹.

Direct expansion for F_δ gives this exact normal gap: its symmetric Jacobian entries, in triangular order, are (1,z,−y,z²,−yz,y²); its pure-cubic values give the diagonal quartic terms −δ⁻¹V⁴−δW⁴. The gap cannot vanish, because for w≠0 it is a square minus a nonsquare, and for w=0 it is U². If two maps share the gap, their difference G after subtracting G(0) satisfies u·G(u)=0 and u·G(v)+v·G(u)=0 for every u,v, by evaluating the gap on pairs. Taking v successively a basis vector proves that G is skew linear. Thus the normal gap determines the graph map up to an output translation and a skew linear shear.

These operations lift as follows. Input GL_3 uses the matching inverse-transpose on outputs (or its inverse for coordinate pullback). Chart translation by t in (u,p)=w uses (a,w,b)↦(a,w+a t,b−B_6(w,t)−aQ_6(t)), where Q_6(w)=u·p and B_6 is its polar form. Skew output shear maps p↦p+S u with Sᵀ=−S. Those maps preserve Q exactly; output dilation c instead uses (a,u,p,b)↦(a,u,c p,c b), multiplying Q by c. All are invertible and fix [0:0:0:1]; the composition is a projective similitude of the ambient quadratic form, not asserted to have multiplier one. The permutation old (X,Y,Z)=(z,y,x_1) and its dual permutation on outputs show directly that F_δ is §3.2 with μ=δ⁻¹. Its first output is x_1, so the normal graph is in a parabolic hyperplane section; this was not assumed.

## Primary references and scope of the contribution

- Bartoli–Durante–Grimaldi–Timpanella, arXiv:2502.02219v1, §1 Eq. (1)/(3), §3.2, and §5.2.3, and J. Algebraic Combin. 64:16, DOI 10.1007/s10801-026-01570-3. The formal problem has no numerical field lower bound or two-quadric hypothesis. The proof here for q≥9 is separate from characteristic-two Problem 5.6, p>3 branches, and Eq. (14).
- Patterson, J. Combin. Theory Ser. A 20 (1976), 365–366, DOI 10.1016/0097-3165(76)90031-5, is the classical q=3 reference. The uniqueness attribution is explicit in B. Williams, Ovoids of Parabolic and Hyperbolic Spaces, §4.1.1, p. 81, ref. [52], and the 2026 paper §1 includes it for q=2,3,4. No new q=3 classification or construction is claimed.
- Kantor, Ovoids and Translation Planes, DOI 10.4153/CJM-1982-082-0, and Thas, Polar spaces, generalized hexagons and perfect codes, DOI 10.1016/0097-3165(80)90049-7, give the old constructions. Williams, §3.1.4, describes their equivalence. Bartoli–Durante–Grimaldi, Des. Codes Cryptogr. 92 (2024), DOI 10.1007/s10623-024-01388-9, Main Theorem and Theorem 21, classified the two-polynomial graphs of the already parabolic Q(6,q) under q>6.3(d+1)^(13/3). It includes the displayed representative in that narrower large-field setting, not arbitrary degree-three charts of Q⁺(7,q), and its hypotheses do not cover q=9. The rank-one midpoint reduction and quartic argument above supply the missing ambient and small-field steps. Chevalley–Warning and Hasse–Weil themselves are standard inputs.