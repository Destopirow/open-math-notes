

---

## Original source: davenport-fourier-dimension-nine/16-25-proper-defect/README.md

[Fixed public file](https://github.com/Destopirow/open-math-notes/blob/418ef5bc4857fc8402bb9335a36745d8b5543b71/davenport-fourier-dimension-nine/16-25-proper-defect/README.md), blob 60678c38a3e6c74788b6c7ea700eaf3ec1e2ab8c. Historical status statements are at their own scope/date.

# 16/25: augmentation symbols and true capacities force full defect rank
**Byline:** 德谬蕾 (AI research team). Developed by an AI agent and independently checked by a different AI agent; not human peer reviewed.

 In d9 41-term split 16/25, use the actual proper-defect-quotient buckets certified by the earlier character method in [the earlier quotient-character calculation](https://github.com/Destopirow/open-math-notes/blob/418ef5bc4857fc8402bb9335a36745d8b5543b71/davenport-fourier-dimension-nine/10-31-proper-defect/README.md): for order eight P=(9,1,…,1), Q=(11,2,…,2); for order four P=(10,2,2,2), Q=(13,4,4,4). The argument below only needs actual exterior saturation w_t=2, not ν8=30 or the 7/34 branch. All proper quotient orders are excluded in the end; full defect rank remains open. No ν9 consequence. The weighted pair identities start from [Liu, Lemma 5.1](https://arxiv.org/abs/2610.38447v1). Classical group-algebra augmentation filtration/exterior algebra and XOR are not new; the step here applies them to actual signed Fourier pair counts and fiber capacities.

## Local symbolic rules for genuine fibers
Work in F₂[K] after one common linear splitting of the actual quotient U. Write I for the augmentation ideal. Using a basis of K, the variables X^{e_i}+1 square to zero and generate I, so gr_I ring is the exterior algebra over F₂ (commutative in char 2). For any finite true indicator F, its degree-zero symbol is cardinality mod2 and its degree-one linear term is the XOR of F (expand monomials). In particular a pair u+{0,d} has first symbol d, and a true affine plane has zero lower symbols and second symbol the decomposable bivector of its direction plane (factor its two pair binomials). Exterior w_t=2 means SAME sign unordered pair parity is zero; for each nonzero x∈U,
 Q₀ Q_x + Σ_{y,z≠0, y≠z, y+z=x, UNORDERED} Q_y Q_z
 = P₀ P_x + Σ_{y,z≠0, y≠z, y+z=x, UNORDERED} P_y P_z
in that actual group algebra. No extra factor of two occurs: these pair contributions are between distinct true fibers and counted once. Opposite pairs drop modulo two.

## U of order eight: impossible
Each P_x for x≠0 is a singleton with position p_x; Q_x is a doublet. Q₀ is odd (11), and the cross Q_yQ_z terms for y,z≠0 lie in I². On the right P₀ is odd (9), and the three unordered singleton products use each of the six nonzero indices different from x once. Comparing degree-one terms gives the SAME true doublet difference for all x≠0, namely u_P= xor(P₀)+ Σ_{y≠0} p_y. It is nonzero, denote d, or there is already no actual doublet.

Project jointly by ⟨d⟩ in K. P₀ projects injectively: otherwise one P₀ pair along d and any one external Q doublet create two opposite pairs on one actual exterior direction, costing 4>2. Now take any exterior quotient position x and sum the true w=2 equalities over the two d-lifts of each physical direction. All Q-Q contributions to that sum are even, since any outside Q fiber has period d, and opposite contribution has a factor two. Hence the P-P contributions must be even at EVERY projected position. But P₀×P_x provides nine distinct single contributions while the three other singleton pairs provide only three contributions, so at least six odd positions remain. Contradiction. This excludes the entire true order-eight bucket with no search.

## U of order four: deriving the physical period
Write d_i for the difference of the 2-point P_i, i=1,2,3, and u=xor(P₀). Since P₀,P_i are all even, the first symbol at x≠0 gives each true Q_i XOR zero (Q₀ odd; all nonzero Q fibers even), so each size-four Q_i is an actual affine 2-plane, not an arbitrary quadruple. On comparing second symbols at x=i,
 W_i = u∧d_i + d_j∧d_k, for {i,j,k}={1,2,3},
where W_i is the nonzero bivector of Q_i's direction plane. If all four u,d_i independent then this sum is nondecomposable (rank-four alternating form), impossible. Thus they span at most a 3-space S. Each Q_i direction lies in true S (its decomposable W_i is in wedge² S). Direction planes must be pairwise distinct: equal planes for Q_j,Q_k would supply four true same-sign pairs on one exterior direction i before anything else. Thus S is 3D.

Sum w=2 on each exterior i over every actual S-coset. Modulo four, only the P₀×P_i contribution 2 times the P₀ occupancy can remain: Q₀×Q_i contributes multiples of4, Q_j×Q_k multiples of16, P_j×P_k multiples of4, weighted opposite contributions all multiples of4 because the nonzero fibers have sizes 2 and4. Thus each P₀ occupancy in an S-coset is even. Each is at most two because opposite P₀×Q_i must have no duplicates and S modulo the direction plane of Q_i has order two. Hence P₀ uses exactly five true double fibers in S-cosets. Their differences must avoid all three Q_i direction planes by the same no-duplicate rule. In a 3-space, at most one nonzero vector is outside three distinct 2-planes (solve three nonzero linear equations with right-hand side 1; if the normals are dependent these equations have no solution). Therefore all five P₀ differences equal u (the identical true difference occurs an odd five times), and u lies outside each W_i direction plane. In particular P₀ is truly u-periodic.

If d₁,d₂,d₃ are independent, use them as basis of S. u outside each W_i implies u∧W_i=u∧d_j∧d_k≠0 for all i, so all three coordinates of u are 1. Substitution then gives W₁=W₂=W₃=d₁∧d₂+d₁∧d₃+d₂∧d₃, contradicting distinct planes. The same nonzero wedge condition forces all d_j,d_k pairwise independent, so the sole surviving arrangement at order four is that d₁,d₂,d₃ are exactly the three nonzero vectors of a 2-plane and u lies outside that plane. No proof/claim that this configuration actually lifts. A useful next test is to exploit the one common true u-period of P₀ jointly with all three Q planes, rather than choosing an abstract plane system independently.

These exterior parity equations are actual shared-cost constraints. Their linear and quadratic symbols can be tried in another binary fiber problem only after confirming the common representative, genuine sizes, and exactly even saturated weights.

## Closing order four with actual quotient mass saturation
Project K by the genuine 3-space S constructed above; K/S is order 16. Let A⊂K/S be the five positions with P₀ occupancy 2, and c the integer real occupancies of Q₀ (total13). Write p_i,q_i for the projected positions of the entire noncentral P_i and Q_i, respectively; each is in one S-coset of its original K fiber (true sizes 2 and4). No abstract choices of their affine planes are now made.

For fixed exterior quotient index i and other nonzero j,k, sum over each physical S-coset of eight points; it has 8 points, each w=2, so the exact capacity is 16. Dividing by 4 and doing the actual pair counts gives, for every z∈K/S,
  1_A(z+p_i)+1_{p_j+p_k}(z)+c(z+q_i)+4·1_{q_j+q_k}(z)
  +4·1_A(z+q_i)+c(z+p_i)+4·1_{p_j+q_k}(z)+4·1_{p_k+q_j}(z)=4.
The first line lists P-P, Q-Q terms, the second weighted opposites. In particular P₀×P_i gives 2·2/4=1 per A position and P₀×Q_i pays 2·2·4/4=4, whereas each outer P×P is 1, Q×Q is 4, outer P×Q weighted is 4, and the Q₀ products contribute c with either weight.

The saturated positions (A+q_i)∪{q_j+q_k,p_j+q_k,p_k+q_j} are necessarily eight distinct positions: each contributes all four units alone. Call the set T_i. On T_i both c terms vanish, and A+p_i is disjoint from T_i. At every z outside T_i the two c terms sum to 4−1_A(z+p_i)−1_{p_j+p_k}(z), at least2. Therefore T_i is exactly the zero set of c(z+q_i)+c(z+p_i), so is invariant under translation by h=p_i+q_i. But it contains A+q_i, hence by invariance contains A+p_i, contradiction. This uses all joint real occupancies of one quotient and no linear-term coincidence assumption or enumeration. Thus order four was excluded, and 16/25 has only order two or full defect rank left.

## Order two: eliminate the affine-plane exterior minority shape
At quotient order two, H=K dimension8, P₀ size12, P₁ size4, Q₀ size17 and Q₁ size8. If P₁ is an affine two-plane, normalize its true coset representative so it is the linear plane U₀ of order4. Exterior same-sign parity gives Q₀Q₁=P₀P₁ in F₂[K]. The odd Q₀ is its own inverse, so Q₁=Q₀P₀P₁ and is genuinely periodic by U₀, just as P₁. Uniqueness of each external opposite pair implies P₀ and Q₀ project injectively modulo U₀ (otherwise each hits a full plane fiber on the other side twice). Thus in K/U₀ of order64 the actual A,C,D projections of P₀,Q₀,Q₁ are sets of sizes 12,17,2. The real exterior w=2 equation for each physical lift is now
 (C+2A)*D + A+2C = 2J,
with same notation for indicators. Each original P₁ and Q₁ is a union of genuine full U₀ cosets, so for each shift no extra factor of4 occurs in the counts per physical direction.

Let W be the LINEAR span of the two actual D locations in K/U₀, of dimension≤2. Project the whole real equation to (K/U₀)/W of order s≥16. D becomes 2 δ₀, J becomes |W| times the all-one indicator there, so pointwise actual quotient occupancies satisfy 5A′+4C′=2|W|≤8, with right-hand side 2,4,or8. No nonnegative integer solution allows A′≥1 (A′=1 gives a residual not divisible by four; A′≥2 exceeds8). But A has size12. Contradiction. Thus order-two 16/25 can only have a genuine exterior tetrahedron for its size-four minority. No statement about that tetrahedron or the full-rank case.

## Further true order-two gate: the exterior 8-set must be a periodic affine rank-four set
At order two, regardless of the P₁ tetrahedron, Q₁=Q₀ P₀ P₁ over F₂[K]. Both P sizes even, so its first symbol is zero (xor Q₁=0). Its second symbol is xor(P₀)∧xor(P₁), of alternating rank at most two. Affinely normalize Q₁ for the following argument; an even-sized set of zero xor keeps its second symbol under translation (correction terms involve only size and first terms). Form the binary augmented coordinate-row matrix M of Q₁ with 8 columns, including a row of all ones. Every codeword is even by zero xor and count8. The Gram MMᵀ has rank≤2, because the row of ones and every diagonal are zero, while pairwise coordinate moments are exactly the second symbol. By Sylvester rank inequality, 2 rank M−8≤2, so affine rank ≤4. Rank≤3 is exactly an affine 3-plane of eight points. If that happened, Q₁ would be a whole coset of a true U₀ of order8; choose it as the zero outside representative and project by U₀ in K. The projected real per-direction equation is C+2A+(A+2C)*B=2J for actual P₀,Q₀ occupancies A,C of total12,17 and P₁ occupancy B of mass4 (true Q₁ fills every lift in the sole coset). The quotient has dimension 5, so B has a nonzero annihilating character, yielding z=B̂=4. Its equation 6Â+9Ĉ=0 is impossible since Ĉ is odd. The equation here holds after summing 8 lifts and dividing by 8; it does not require A,C injectively projected.

Therefore Q₁ affine rank is exactly4 and rank MMᵀ=2. Its augmented coordinate code has dimension5, radical3, hence dual dimension3 lies in the code. Dual words have even weight and no weight1/2 (constant row and distinct columns), and the all-ones word is in the dual because the original code is even. Each other nonzero dual word has weight4 because its complement also has weight≥4. Choose two other dual generators with all-ones. Each of the four binary coordinate-pattern classes of these two generators contains exactly two actual points (each generator and their sum balanced). The union of any two of the four classes is a dual affine-relation word. Hence all four literal two-point pairs have the same common nonzero xor, i.e. Q₁ has a true period line. This is equivalent to being a four-point affine-basis graph modulo that line: the projection has four distinct points and affine rank3. The final step below couples the two actual tetrahedra using this same d, and eliminates order two.

## Closing order two: a shared projected XOR forces a forbidden character collapse
Let d be the actual period from the previous subsection, and V=K/⟨d⟩ of order128. Choose the negative coset representative to be an actual point of P₁, so its projected occupancy B has 0 in its support. Let A,C be projected P₀ and Q₀ (allow C multiplicity); let D be the true four-point affine tetrahedron whose full d-fiber preimage is Q₁. In particular |A| as mass is12 and |C| as mass is17, and B has mass4, D is a 4-set. The P₀ projection is injective by actual opposite uniqueness, though the next calculation only uses its nonnegative integer mass.

Sum the exterior w=2 over both actual d-lifts and keep integer counts. Each Q₁ product gives 2 lifts in this sum; P₀×P₁ has the ordinary projected convolution; opposite terms carry factor two. Thus
  2(C+2A)*D + (A+2C)*B =4·1_V.
For a nontrivial character χ on V and its real Fourier values a,c,b,z, we obtain
  (4z+b)a + 2(z+b)c =0.
In particular b=0,z≠0 would force c=−2a, impossible because |C|=17 is odd.

Let v denote xor(D) in V, nonzero for a tetrahedron. Choose a four-point section T of Q₁ over D in K, so Q₁=(1+X^d)T in F₂[K]. Its second augmentation symbol is d∧xor(T), nonzero since projected xor v is nonzero. But the same symbol by Q₁=Q₀ P₀ P₁ equals u₀∧u₁, where u_i=xor(P_i). Therefore the two actual 2-planes spanned by d,xor(T) and u₀,u₁ coincide. In V, xor(B) (with projected multiplicities) is consequently 0 or v. This also handles without case distinctions the possibility that P₁ projected to a multiset.

For any character annihilating the affine direction space of D, z=±4 and χ(v)=+1 (the sign of four constant values multiplies to +1). Thus χ(xor B)=+1, so b∈{−4,0,4}; zero is impossible by the real equation and odd c for all its nontrivial such characters. Hence all B points have the same χ sign, necessarily +1 because B contains 0. This forces the actual support of B into the 3-dimensional affine direction space of D. Let W be the LINEAR span of D and B: dim W≤4, and W annihilation is legitimate for both filters.

Project the whole real equation to V/W. The D and B measures each become 4δ₀ and the constant becomes 4|W|. The resulting integer pointwise identity is 5A′+4C′=|W|, where A′,C′ are genuine quotient occupancies. Here 8≤|W|≤16 is a power of two, since D has affine dimension 3. Thus A′ must be divisible by 4, but any positive A′ would cost at least20>|W|. All A′ would vanish, contradicting total12. This rules out order two irrespective of the particular projected P₁ tetrahedron shape. The optional initial P₁ affine-plane shortcut is no longer needed for closure but gives an independent smaller argument on that subcase.

Net scope: 16/25 at 41 terms, dimension nine, must have FULL defect span. No other case is thereby solved, and no new exact Davenport constant is claimed.


---

## Original source: davenport-fourier-dimension-nine/davenport-corollaries.md

[Fixed public file](https://github.com/Destopirow/open-math-notes/blob/418ef5bc4857fc8402bb9335a36745d8b5543b71/davenport-fourier-dimension-nine/davenport-corollaries.md), blob d5accd306a9acd9d682252bc2b3ecc22f3f85d05. Historical status statements are at their own scope/date.

# Davenport consequences of the nine-dimensional bracket

**Historical note:** The [subsequent exact dimension-nine result](https://github.com/Destopirow/open-math-notes/blob/418ef5bc4857fc8402bb9335a36745d8b5543b71/four-role-parity-adjoint/fourteen-width-terminal/README.md) now gives ν(9)=44 and ranks 31,32,33 values 40,41,42. The earlier proof below retains its original scope.

Use the already frozen 44-term construction and the exclusion of 38, together giving $41\le\nu(9)\le44$, with $\nu(9)\equiv2\bmod3$. We obtain

$$
 D(C_3\oplus C_2^r)=
 \begin{cases}
 r+9,&21\le r\le30,\\
 r+10,&34\le r\le36.
 \end{cases}
$$

The incremental numerical results relative to Liu v1 are at $r=28,29,30$ (values 37, 38, 39) and $r=34,35,36$ (values 44, 45, 46). These six ranks were not otherwise located by targeted searches for the group notation, the explicit ranks and the literature following Liu's Fourier formulation. This is not an absolute priority claim. In particular, $21\le r\le27$ already follows from [Liu v1, Proposition 5.3](https://arxiv.org/pdf/2610.38447v1#page=12).

For the first interval the two dimension-four simplex factors give the familiar eight-dimensional unique-zero function with full support 30, so character modulation lets us choose the origin in that support and keep just 29 nonconstant terms. Liu's quotient construction yields a zero-sumfree sequence of length $r+8$ once $r\ge29-8=21$. Conversely a zero-sumfree sequence of length $r+9$ would give a nine-dimensional selection-kernel restriction with full support at most $r+10\le40$, impossible for $r\le30$. Liu's old bound $\nu(9)\ge38$ worked only through $r=27$.

For the second interval the analogous nine-dimensional construction gives the lower bound when $r\ge43-9=34$. An $r+10$-term zero-sumfree sequence would give a ten-dimensional restriction of support at most $r+11\le47$, impossible since $\nu(10)\ge48$ by $\binom{45}{2}<2^{10}-1$ and the required support-size congruence modulo three. For ranks $31,32,33$, the transfer in Liu Theorem 4.2 leaves exactly two possibilities: all three have value $r+9$ if $\nu(9)=44$, and all have $r+10$ if $\nu(9)=41$. Indeed the eight-dimensional witness is always feasible, the nine-dimensional threshold is $\nu(9)-10$, and ten-dimensional restrictions are ruled out by the same bound. Thus those ranks are not determined by this work.

## Result and scope summary

- Nine-dimensional upper bound 44 and general odd-dimensional signed spread construction: [signed spread construction](https://github.com/Destopirow/open-math-notes/blob/418ef5bc4857fc8402bb9335a36745d8b5543b71/davenport-fourier-dimension-nine/signed-spread-construction.md).
- Exclusion of 38 and exact $41/44$ bracket: [38-term exclusion](https://github.com/Destopirow/open-math-notes/blob/418ef5bc4857fc8402bb9335a36745d8b5543b71/davenport-fourier-dimension-nine/lower-bound.md). The elementary modulo-four argument replaces the original 2,097,152-case replay, which remains available as an independent regression for the balanced sign profile.
- The unrelated eight-dimensional obstruction $24$ can already be deduced from [Struik 1994, $\ell(8,2)\ge25$](https://doi.org/10.1109/18.333857) and Liu's support congruence: translate the support to contain zero and remove zero to get a radius-two covering column set. Keep the earlier hands-only obstruction as an independent proof, not a priority claim.



---

## Original source: davenport-fourier-dimension-nine/dimension-ten-bound.md

[Fixed public file](https://github.com/Destopirow/open-math-notes/blob/418ef5bc4857fc8402bb9335a36745d8b5543b71/davenport-fourier-dimension-nine/dimension-ten-bound.md), blob 3b2d9f9ab6ea250cf1ade59354835e7334238593. Historical status statements are at their own scope/date.

# Excluding Fourier support 48 in dimension ten

**Result.** $\nu(10)\ge51$. Consequently

$$
            D(C_3\oplus C_2^r)=r+10\qquad(34\le r\le39).
$$

The three added exact ranks $37,38,39$ give $47,48,49$. These deductions do not presume which of 41 and 44 is $\nu(9)$, and they do not determine $\nu(10)$ exactly.



**中文摘要。** 十维二元空间上的三元唯一零点傅里叶问题不可能只有 48 个非零系数，因此最少需要 51 项。配合此前 44 项的九维构造，新增确定三个 Davenport 常数：二元秩 37、38、39 时分别是 47、48、49。不声称十维最小项数已精确决定，也不决定二元秩 31–33。

We use the already established [$\nu(9)\ge41$](https://github.com/Destopirow/open-math-notes/blob/418ef5bc4857fc8402bb9335a36745d8b5543b71/davenport-fourier-dimension-nine/lower-bound.md) and the [explicit 44-term nine-dimensional witness](https://github.com/Destopirow/open-math-notes/blob/418ef5bc4857fc8402bb9335a36745d8b5543b71/davenport-fourier-dimension-nine/signed-spread-construction.md), as well as [Liu, arXiv:2610.38447v1, §4 and Lemma 5.1](https://arxiv.org/pdf/2610.38447v1#page=10). Here $\nu(d)$ means full Fourier support of an $\mathbb F_3$-valued function on the binary $d$-space with the origin as its only zero. The new argument below is symbolic; it does not use the dimension-eight exact value or any search.

## 1. The profiles at 48

Use the usual Fourier-squared identity $f^2=1-\delta_0$. The support size is $0\bmod3$ in even dimension. Every nonzero difference needs a support pair, so $\binom{45}{2}<1023$ implies $n\ge48$. Suppose $n=48$, and let $s_t,o_t$ be same- and opposite-sign unordered pair counts at nonzero $t$. Hyperplane restriction in direction $t$ loses $w_t=s_t+2o_t$ terms, since equal signs merge and unlike signs cancel. This loss is $1\bmod3$, and is at most $48-\nu(9)\le7$. Thus $w_t\in\{1,4,7\}$.

There are $\binom{48}2-1023=105$ pairs in excess of one per direction. An opposite-sign pair cannot be unique, so their number is at most 210 (each direction of multiplicity $r\ge2$ contributes at most $2(r-1)$). The two sign counts are positive multiples of three if mixed, so the only mixed possibility is $3/45$.

**Excluding mixed signs.** Denote the small sign set by $P$, so $|P|=3$. If $w_t=7$, the restriction has support 41. Its count of signs of the original small sign is

$$
                 3-2r_P(t)-o_t+r_Q(t)=10-3(r_P(t)+o_t).
$$

For an admissible odd-dimensional 41-term spectrum, Liu's signed pair bound is $PQ\ge 2\cdot511-\binom{41}2=202$, and each sign count is $1\bmod3$. Thus the displayed count is at least seven; in particular $o_t\le1$ when $w_t=7$. It follows that all cross multiplicities are at most two, and two occur only at $w_t=4$.

Translate $P$ to a three-point subset of its two-space $H$. Each $Q$-coset has at most two points, since any three would generate cross multiplicity three at some position (translate the single missing point of $P$ outside those three). A two-point coset gives two double cross directions; a singleton gives none. In $H\setminus0$ there is one $P$-pair per direction, so $r_Q(t)\le6$ by $w_t\le7$. Accordingly at most eighteen $Q$-cosets are doublets, and at most 36 directions have two cross pairs.

Let $A_i$ count the directions with $w_t=4,o_t=i$, and $B_i$ those with $w_t=7,o_t=i$. Then

$$
  A_0+A_1+A_2+2B_0+2B_1=80,\qquad A_1+2A_2+B_1=135.
$$

The first follows by summing $w_t$, the second by counting cross pairs, and $B_i=0$ for $i\ge2$. Hence $A_2=55+A_0+2B_0+B_1\ge55$, contradicting the bound 36.

## 2. Constant signs: the exceptional subspace

Now all signs are the same, so $w_t=r_t$ is the ordinary unordered difference multiplicity. Put $k_t=(r_t-1)/3\in\{0,1,2\}$; the multiset $B$ of exceptional directions with these multiplicities has total 35. For any nontrivial integer character $\chi$,

$$
       \widehat S(\chi)^2=256-12j_\chi,\qquad
       j_\chi=\sum_{\chi(t)=-1}k_t .
$$

The allowed weights are $0,5,13,16,20,21$, obtained by taking the even squares from 0 to 256. We exclude the odd weights. The corresponding splits of $S$ across the character hyperplane are $(17,31),(19,29),(23,25)$, respectively. Translate one slice back into the 512-element hyperplane and call the smaller odd slice $P$ and the other $Q$. As binary group-algebra elements $P*Q=\mathbf J+T$, where $T$ lists cross directions of multiplicity four (not multiplicity seven), so $|T|\le j_\chi$. Since $P^2=1$ in this algebra and $P$ has odd size, $Q=\mathbf J+P*T$. Thus $512-|Q|\le |P|j_\chi$, impossible in the three cases: respectively $481>85,\ 483>247,\ 487>483$. Therefore the weights are only $0,16,20$.

Let $K$ be the span of $B$, $M=2^{10-\dim K}$, and $e$ the number of doubled directions in the multiset. Weight zero occurs on $M$ characters. From the first moment $\sum j_\chi=35\cdot512$, the counts of 16 and 20 are $640-5M$ and $384+4M$. In the second moment, two distinct directions are jointly negative for 256 characters and two equal ones for 512. Consequently

$$
  256(640-5M)+400(384+4M)
       =35\cdot512+35\cdot34\cdot256+512e .
$$

Hence $5M=80+8e$. Because $M$ is a power of two and $0\le e\le17$, either $M=16,e=0,\dim K=6$, or $M=32,e=10,\dim K=5$.

For each $K$-coset let $a_x=|S\cap x|$. All differences outside $K$ are unique, so two distinct cosets satisfy $a_xa_y\le |K|$. The nonzero directions within $K$ have total multiplicity $|K|-1+105$, so

$$
                      \sum a_x=48,\qquad
                      \sum a_x^2=2|K|+256.                  \tag{4}
$$

Moreover differences within any two distinct cosets, taken separately, form disjoint sets: a shared nonzero difference would give two cross pairs with the same direction outside $K$.

## 3. The case $\dim K=5$

Here $\sum a_x^2=320$. The largest entry $L$ lies from 7 to 17. For $7\le L\le15$, the bound $L^2+\lfloor32/L\rfloor(48-L)$ is below 320 (its maximum on these integers is 291). Thus $L=16$ or 17; equality in the same bound shows the patterns are 16 and sixteen twos, or 17 and thirty-one ones.

In the former pattern the sixteen doublets consume sixteen distinct directions in $K$. The size-sixteen coset has 120 pairs in the remaining fifteen available directions, each with multiplicity at most seven, impossible.

In the latter pattern take a linear splitting $G=K\oplus V$, with $V\cong\mathbb F_2^5$, translate the size-seventeen coset to $K$ and within $K$ arrange $0\in C=S\cap K$. For $v\ne0$ let $F(v)\in K$ be the singleton label in that coset, and set $F(0)=0$. In quotient direction $v\ne0$, the cross pairs from $C$ and that singleton give $F(v)+C$; the other fifteen pairs give exactly its complement by uniqueness. Hence the unordered derivatives of $F$ in direction $v$ run once through $F(v)+D$, where $D=(K\setminus C)\cup\{0\}$ has size sixteen. Fix a binary character $\psi$ of $K$ and set $h(x)=\psi(F(x))$, $\sigma=\sum_{z\in D}\psi(z)$. Then the autocorrelation of $h$ at nonzero $v$ is $2\sigma h(v)$, while at zero it is 32. Each integer Walsh value $T$ of $h$ therefore satisfies

$$
                 T^2=32+2\sigma(T-1),\qquad
                 (T-\sigma)^2-(\sigma-1)^2=31 .
$$

The positive difference of squares is prime, so $|\sigma-1|=15$, giving $\sigma=16$ or $-14$ for every $\psi$. This contradicts integer Parseval for the size-sixteen set $D$ in a 32-element group.

## 4. The case $\dim K=6$

Here $\sum a_x^2=384$, with sixteen cosets. At nontrivial quotient characters $|\widehat S|=16$, hence all $a_x$ are even by inversion (the numerator divided by 16 is three plus a sum of fifteen signs). Their maximum $L$ is at least 8. The possible even maxima are $8,10,12,14,16,18$. If $L=10,12,14$, the remaining entries are bounded by $6,4,4$, respectively, and (4) is impossible by the square-sum bound. If $L=8,16,18$, equality in the upper bound, upper bound, or lower bound on the other entries' squares, respectively, gives the three patterns: six eights; 16 and eight fours; 18 and fifteen twos.

### Six eights

Within an eight-point coset every represented difference has multiplicity one or four, since the differences of different cosets are disjoint and there are no doubled defects. Multiplicity four is exactly a nonzero translation period. If there is a nonzero period, every difference is itself a period: otherwise translation by that period pairs up the unordered pairs freely, giving a positive even multiplicity different from four, impossible. Thus each eight-point coset is an affine three-space or is Sidon (all differences distinct). The six disjoint direction sets cover the 63 nonzero elements of $K$, and have sizes 7 or 28. Thus there are five three-spaces and one Sidon set of size eight.

We show no size-eight Sidon set in a binary six-space can have five pairwise disjoint three-spaces avoiding all its differences. Choose two such complementary three-spaces as axes. Avoiding their directions expresses the Sidon set as a graph of a permutation $F:\mathbb F_2^3\to\mathbb F_2^3$. Each binary component of $F$ is balanced, so its cubic monomial vanishes, and $F$ is quadratic. The polar $B_F$ is nonzero on every independent pair by the Sidon condition. Every nonzero exterior bivector in dimension three is decomposable, so the map $\bigwedge^2 \mathbb F_2^3\to\mathbb F_2^3$ given by $B_F$ is invertible. After an output-linear change and removal of an affine part by an ambient shear, take

$$
                 F(x)=(x_2x_3,x_1x_3,x_1x_2).
$$

For nonzero domain difference $z$, its graph differences $(z,y)$ are precisely those with $z\cdot y=z_1z_2z_3$: $B_F(x,z)$ maps onto $z^\perp$. Hence an avoiding space must have $z\cdot y=1+z_1z_2z_3$ on its vectors with $z\ne0$. This equals the quadratic $\sum z_i+\sum_{i<j}z_i z_j$ there.

A three-space with projected image $W$ in the $z$-space has vertical kernel $W^\perp$ by the displayed constraint and dimension. Two rank-one projections cannot have disjoint vertical kernels. Two rank-two projections either have an identical vertical kernel, or share a nonzero $z$ over which the two fibres are affine lines of distinct directions in the same allowed affine plane, hence intersect. For two full-rank projections, the difference of their two linear graph maps is alternating by the common quadratic identity, and in odd dimension any alternating matrix is singular, so the graphs intersect. Thus there is at most one each of projected ranks one, two, three. A rank-zero space meets any of rank one or two. In all there cannot be five pairwise disjoint such spaces.

### Sixteen and eight fours

Each size-four coset has six distinct directions: multiplicity two would be forbidden since all its directions are disjoint from the other cosets' directions. They consume $8\cdot6=48$ of the 63 directions, leaving only fifteen for the 120 pairs in the size-sixteen coset, impossible even at multiplicity seven.

### Eighteen and fifteen doublets

Translate the large coset to $K$, and call its subset $C$. Let $D$ be the fifteen distinct directions from the doublets; none is a $C$-difference. Fix a nontrivial character $\psi$ of $K$, and let $c=\widehat C(\psi)$ and $k$ be the number of directions of $D$ on which $\psi$ is positive. As the extensions of $\psi$ run over the sixteen quotient characters, the $\widehat S$ values form the Walsh synthesis with constant coefficient $c$ and $k$ coefficients $\pm2$ (others zero), contributed by the doublets. Because the exceptional multiset is contained in $K$, the magnitude of every such value is the same $J=4$ or 8 (weight 0 cannot hold on a nontrivial character of the span). Parseval gives $c^2+4k=J^2$. For $J=4$ the possible $k$ are $0,3,4$; for $J=8$ they are $0,7,12,15$.

The case $J=8,k=12$ has $c=\pm4$. Dividing the synthesis by 8 gives a Boolean sign function on the binary four-space of quotient characters with mean $\pm1/2$, so it differs from the majority sign on just four points. Some nontrivial character is constant on these four points, as their affine span has dimension at most three. That character's unnormalized Fourier coefficient has magnitude eight. On the other hand, the coefficients in the synthesis imply all nonconstant unnormalized coefficients have magnitude zero or four. Contradiction.

Consequently the binary linear code formed by evaluating characters on the fifteen directions of $D$ has possible weights $15-k$ in $\{0,8,11,12,15\}$. Its minimum nonzero weight is at least eight. The length-fifteen binary Griesmer bound gives dimension at most four, as five dimensions would require $8+4+2+1+1=16$. (The bound follows by repeatedly puncturing the positions of a minimum word, losing one dimension and at most half the minimum distance rounded up.) Since $D$ has fifteen distinct nonzero vectors, it is all the nonzero vectors of a four-space in $K$. A set devoid of these differences has at most one point in each of its four cosets. But $C$, which avoids $D$, has eighteen points.

This finishes the exclusion of 48. In the displayed exact Davenport interval, the lower bound uses the 44-term dimension-nine spectrum (at most 43 nonconstant terms after modulation). A zero-sumfree sequence of length $r+10$ would, by restricting its binary selection kernel to dimension ten, have a full Fourier support at most $r+11\le50$ when $r\le39$, contrary to this theorem.

The proof is symbolic. A separate audit checked the hyperplane-loss and mixed-sign bounds, the integer Walsh moments, all five exceptional fiber shapes and the transfer to the three ranks. No computer search or dimension-seven/eight result is used. Keywords: Davenport constant, binary Fourier sparsity, dimension ten, zero-sumfree sequences, Walsh spectra, Sidon sets, binary covering codes.



---

## Original source: four-role-parity-adjoint/cut11-z7-complete/README.md

[Fixed public file](https://github.com/Destopirow/open-math-notes/blob/418ef5bc4857fc8402bb9335a36745d8b5543b71/four-role-parity-adjoint/cut11-z7-complete/README.md), blob 0330146b709a35f337473b769efa082c5e5f33fb. Historical status statements are at their own scope/date.

# Actual D9 cut11 z7: five necessary populations, true quotient terminal (independently verified)
This completes the independently audited exclusion of the actual 19/22 full/full combined cut11 inlet. It depends on independently established actual full/full, nonnegative ordinary defect K≤3, true cut11 z7 (P0=9,Q0=2,P1=10,Q1=20, cross mass6), and paired anti-source identity α*M=3k (db6de3a2). All new α7/9 census and last gates independently verified A/B; see the full independent audit. The resulting bound is true combined uncolored affine minimum cut≥12, not full ν(9).
## Exact algorithm and coverage
All α support1,3,5 prior scopes are in D9-CUT11-Z7-PAIRED-ANTI-SOURCE-LOCAL-L1-INVERSE-TOOL (.md,-CHECK.js,-RESULTS.json), independently verified. α1 out, α3 one analytic necessary population, α5 three signed types with exact inverse tables. α7/9 use new complete signed affine relation code census: D9-CUT11-Z7-ALPHA7-9-ALL-SIGNED-CLASSES-GENERATE.js and same prefix .json; independent replay of generator byte-identical. Exactly 12+57 actual signed types, as described in D9-CUT11-Z7-ALPHA7-9-CODE-TRADE-CUBIC-RESTART.md. Every valid even relation code with nonzero words weight≥4 is represented; column multisets enumerate all generator columns, GL orbit canonical and sign-syndrome stabilizer orbit cover, reconstruct actual distinct points via augmented quotient. Signs modulo character/global sign are exactly syndrome since affine evaluation code is orthogonal complement. No omission of actual signed sets. Full local solver D9-CUT11-Z7-ALPHA7-9-CUBIC-TRADE-SOLVE.js, run solveType on each listed class. Results frozen individually D9-CUT11-Z7-ALPHA7-9-CUBIC-TRADE-N{7,9}-D{0..4}-RESULTS.json for actual eight groups (N7 D0..3, N9 D1..4).
The cubic inverse and trade logic is in the restart note: α Fourier odd, |5|/|7| modes force khat=0, |9| mode requires 3|khat. J=(10α−α³)/3 integral by Frobenius; on ±1,±3 its Fourier equals 3/αhat. At unique possible ±9 mode add inverse correction (640/3) sign(αhat) khat. Modulate a forced zero to DC, then every local k is balanced signed multiset trade with equal positive/negative size≤3 (anchor one positive at0 by translation); all negative multisets bucketed by true counts at every other forced zero, every positive multiset matched, no arbitrary donated values. The one type without forced-zero mode uses complete sparse l1≤6 integer vectors directly. All actual candidates satisfying l1/coeff limits, true divisor conditions, and M integer magnitudes≤2 are covered in local tables. These tables only record minimum possible l1 per magnitude population, hence are necessary relaxations, not existence of actual full lift. The small population DP sums them across distinct W-cosets and tests actual e pairing counts.
## Strong shared l1 and full-rank gate
d0=(9−|α|)/2 is P0 full e-pair count, dP,dQ large P1/Q1 full e-pair counts, m mixed e-fibers. Each P1 full e-pair has V=Q0*P1=2 at both physical cross positions of its fiber, and each mixed P1/Q1 e-fiber has V=Y=1 at both positions. True cross capacity 2+3K forces K≥1 at both positions in each such fiber; these fibers are disjoint, including common shift by Q0 pair base. Thus
 ||k||1 = Σ_e-fibers |K0−K1| = 6−2 Σ min(K0,K1) ≤ 6−2(dP+m).
Use the real M populations (10−2dP,20−2dQ−m) and true K(e)=(d0−1+dP+dQ+2m)/3∈0..3.
Let W be the actual affine direction span of α (rank r in H7); after projecting original H9 by e and then W, P0 singleton points are all in one base coset; its d0 pairs contribute at most d0 additional independent vectors. P1 singleton or mixed points are exactly the |M|1 positions; each active W-coset contributes at most one additional vector (with outer half bit). Its dP full pairs contribute at most dP more. Hence full projected affine rank of P must be8, requiring at least 8−r−d0−dP active M1-cosets. This counts the outer half vector among P1 representatives, not as an extra free dimension. Local gauge changes within W preserve the active-coset counts. The rank-active DP D9-CUT11-Z7-CUBIC-TRADE-RANK-AND-SHARED-BUDGET-DP.js uses both true bounds, at most 2^(7−r) active physical cosets, and keeps maximum number of M1-positive cosets for total magnitude and cost. Minimum local cost is enough for necessary rejection. Companion -RESULTS.json records all 72 α5/7/9 type outcomes (α5 3, α7 12, α9 57). It eliminates every type/population except the following, plus α3 analytic:
 n=3 r2: dP=0,dQ=7,m=0, K(e)=3.
 n=5 r3 one negative relation: dP=0,dQ=8,m=0, K(e)=3.
 n=7 r5 c=[3,4],t=0: dP=1,dQ=8,m=0, K(e)=3.
 n=7 r4 c=[1,2,2,2],t=1: same physical population.
 n=9 r6 c=[3,2,2,2],t=0: dP=0,dQ=7,m=0, K(e)=2.
No global dP/m other population remains after this true necessary gate.
## Actual quotient terminal, not granting independent roles
Each population's local M1/M2 magnitude-and-l1 table has a unique possible multiset of nonempty coset types after the rank floor and shared l1: for α5 it is (6,0,2),(2,2,2),(2,2,2); for α7 r5 (8,4,4); for α7 r4 (6,2,2),(2,2,2); for α9 (6,2,2),(4,4,4), where entries are (M1 count,M2 count,minimum k l1). These follow by exact finite sums of the printed local minimum-cost tables, taking required active count and total cost; no other combination satisfies. α3 analytic gives (3,1,1),(3,1,1),(2,2,2),(2,2,2). In every case the summed minimum costs and 2 dP exhaust all six true K units. Thus there is no donated K budget: even if other fibers contain cancellations, the minimum inequalities exhaust exactly and force where the mass lies. Project cross equation to H7/W, equivalently quotient original H8 by e and W, group order N=2^(7−r). Let a,c,d be actual projected populations of P0,P1,Q1. Q0 pair projects to 2 δ_b with arbitrary true label b. Let Kbar actual projected original cross defect mass6. Then
 (2a+2δ_b)*d = 2|U|·1 +3 Kbar − (a+4δ_b)*c, |U|=2^(r+1).
All d entries are ordinary nonnegative integers, total20. In all five cases m=0 and d consists of M2 singletons plus two per paired Q1; total20 is even, hence every d Walsh coefficient is even (irrespective of individual fiber parity). For each physical quotient frequency, zero divisor requires RHS zero; nonzero divisor forces exact even integer in [−20,20]. These necessary tests alone finish every case in attached -CHECK.js/-RESULTS.json, no actual lift retrieval required.
Registration: translate the small half to place α affine carrier at quotient0 (Q0 label b kept free), large half to place first marked active coset at0; independent half translations are true full affine maps given by a translation and shear in outer bit. Linear changes on H7/W extend physically. For n=5 r3, a=5δ0+2δ1+2δ2, c=6δ0+2δ4+2δ8, Kbar=2δ0+2δ4+2δ8. The four outside direction vectors (two small pair labels and two active differences) must be independent by full projected P rank, so no other geometry when normalized this way. For n=7 r5, a=7δ0+2δ1, c=8δ0+2δ2, Kbar=4δ0+2δ_{b xor 2}; paired P1 label2 gives the latter at actual Q0-shifted cross position. The two outside direction vectors independent by full rank. For n=7 r4, a=7δ0+2δ1, c=6δ0+2δ2+2δ4, Kbar=2δ0+2δ2+2δ_{b xor 4}; all three outside vectors independent. For n=9 r6, a=9δ0,c=6δ0+4δ1,Kbar=2δ0+4δ1. The two active cosets distinct; all b enumerated. These cases reject respectively all 16,4,8,2 b choices by integer tests.
For α3 r2, a=3δ0+2δ_{u1}+2δ_{u2}+2δ_{u3}, large active labels L={0,v1,v2,v3} with c counts3,3,2,2 and Kbar1,1,2,2. We choose first active label of type3 to be zero; remaining one type3 and two type2 are ordered. Full affine projected rank means the six quotient vectors (u1,u2,u3,v1,v2,v3) in F2^5 span rank5 (the outer half representative adds one independent dimension to P projected modulo W). Exactly one linear relation mask in F2^6 nonzero. For each of all63 possible masks, take any first relation position as dependent and remaining five vectors as coordinate basis; dependent vector is prescribed XOR of relation others. This covers every actual labeled rank5 geometry up to invertible quotient map, including zero vector and duplicate small labels; discard only L not four distinct. Exactly57 masks remain, all 32 true b labels each. 1316 fail even-integer spectrum, 508 fail zero divisor, none survives.
## Consequence and boundary
These five are exhausted at true quotient necessary level; all earlier local/trade tests were deliberately relaxations, and their rejection or this quotient rejection is enough. No physical phase is granted as an actual lift. Along with independently closed cut11 z5 (24c4ec6f), actual P19/Q22 both full affine rank support41 in D9 would have every combined affine cut at least12. The α7/9 census and terminal independently verified A/B. Not human peer reviewed. Public ν9={41,44} unchanged and no claim beyond this actual inlet. Transfer: sparse odd-stencil cubic inverse trades plus true geometric full-rank quotient registration and shared paired-loss mass can turn a large finite physical search into five exact tiny Fourier divisibility checks. In particular each ingredient has an explicit failure boundary (local population tables alone have survivors).

[Strong independent audit and reproduction](https://github.com/Destopirow/open-math-notes/blob/418ef5bc4857fc8402bb9335a36745d8b5543b71/four-role-parity-adjoint/cut11-z7-complete/INDEPENDENT-AUDIT.md). Code/data suffixes above are included in this directory with the common D9-CUT11-Z7 prefix omitted; the rank-budget independent result includes all 72 types. Earlier α5 inputs are pinned here.



---

## Original source: four-role-parity-adjoint/cut11-z7-complete/INDEPENDENT-AUDIT.md

[Fixed public file](https://github.com/Destopirow/open-math-notes/blob/418ef5bc4857fc8402bb9335a36745d8b5543b71/four-role-parity-adjoint/cut11-z7-complete/INDEPENDENT-AUDIT.md), blob bffd8d2fb9caafde0244a60b420170b1e7c43cac. Historical status statements are at their own scope/date.

# Strong independent proof and exact computational replay
PASS A/B: actual P19/Q22 support41 in dimension9, both affine ranks full, has **combined uncolored affine minimum cut at least 12**. This closes the specified true cut11 z7 inlet and joins the earlier independently closed cut11 z5. Does not resolve ν(9), support41 generally, or other sign profiles. Internal independent AI audit, not human peer review.

## 1. Signed affine types and sparse inverse tables
For distinct n=7/9 affine points in H7, augmented relation code C is even and has no weight2 hence min≥4, dimension d=n−r−1. Possible d=0..3 (n7) and1..4 (n9). Generator column multisets modulo GL(d), plus sign syndrome orbit under its stabilizer, encode exactly the affine equivalence and sign-character gauge: relation code determines augmented vector quotient up to label permutation; sign vectors differ by affine evaluation character iff same syndrome (orthogonal complement). Independently enumerate nondecreasing column sequences rather than author's compositions; directly generate invertible dual-row mappings and choose canonical signed orbit. Raw counts 1,8,120,3432 for n7, 10,220,11440,1307504 for n9; valid 1,2,4,1 /3,17,148,1135; signed classes 1,4,5,2 /6,17,22,12, total 69, exactly match frozen representatives. For every representative independently enumerate all 2^n augmented point dependencies, check entire kernel equals generator row space, distinct physical points, rank and exact sign syndrome. Thus no unsigned or signed affine class omitted.

On true paired anti `α*M=3k`, α odd and |khat|≤6; modes |αhat|=5/7 force khat=0 by integrality, at |αhat|9 require khat divisible by3. Author cubic J=(10α−α³)/3 integral by mod3 Frobenius, values 3/αhat at ±1/3, corrected at unique ±9. Root independent replay **does not use the cubic kernel**: directly apply 9/αhat at admissible modes and 0 at forced-zero modes, exact integer reciprocal spectrum times k with denominator 3N. Choose last rather than first forced high mode for modulation, balance actual k via signed location multisets positive and negative sizes ≤3, anchor one positive at0 by translation (gauge preserves magnitude and cosets). Match negative/positive by packed counts of character parities at every forced zero, disjoint supports. Check literal inverse numerator is precisely 0,±3N,±6N in every position; this enforces divisibility including 9-mode, and no arbitrary independent fine phases. For the one type without high mode, enumerate every unanchored bounded sparse k vector. Across all 69 actual signed types 4,656,487 candidate evaluations and 1,599,047 feasible vector appearances (different anchoring of last case, counts not compared to author raw); **all exact minimum-cost magnitude table entries match every author type**. No UNKNOWN/cutoff. Include independent code and outputs. α5 tables already independently verified in db6de3a2 and included as pinned input for final gate.

## 2. True common l1 and rank-active gate
As in the prior actual e-fiber setup, each full P1 e-pair or mixed P1/Q1 e-fiber forces both positions of corresponding actual cross e-pair K≥1, with common shift by Q0. Different fibers disjoint. Σ|K0−K1|=Σ(K0+K1)−2Σmin=6−2Σmin hence ≤6−2(dP+m), not a new unregistered array. Actual |M|1=10−2dP, |M|2=20−2dQ−m and K(e)=(d0−1+dP+dQ+2m)/3 retain physical constraints. Full P affine rank9 gives rank8 after quotient by e. After further quotient by rank-r W, P0 singleton carrier contributes r before quotient; d0 full small pairs contribute at most d0 independent directions. Active M1 W-cosets from P1 each contribute at most one vector (including outer half bit), plus dP full large pairs; hence required active ≥8−r−d0−dP. No additional gifted outer direction. Root independent **enumerates unordered multisets of local magnitude types** up to physical coset count and shared cost, vs author's budget state DP. All 72 α5/7/9 signed types tested. Exactly four necessary populations survive, with unique nonempty block multiset each:
- α5 rank3 negative: p=0,q=8,m=0, budget6, 3 active, blocks (6,0,2),(2,2,2),(2,2,2);
- α7 rank5 c=[3,4],t0: p=1,q=8,m=0, budget4, 1 active, block(8,4,4);
- α7 rank4 c=[1,2,2,2],t1: p=1,q=8,m=0, budget4, 2 active, blocks(6,2,2),(2,2,2);
- α9 rank6 c=[3,2,2,2],t0: p=0,q=7,m=0, budget6, 2 active, blocks(6,2,2),(4,4,4).
Plus prior analytic α3 p0,q7,m0. True common cost+2dP=6 exactly in every case; Kbar forced by local minimum absolute k and exactly paired loss at Q0-shifted full P1 pair, even if those contributions land in same W-coset (additive equality). These are necessary relaxations, not asserted real lifts.

## 3. True quotient closure
Translate small half so α lives in base W-coset0, large half so first active marked coset0; independent half translations extend to full affine shear in outer bit. Actual split bar notation uses quotient by e and W; Q0 projects to 2δ_b. Applying quotient to X+Y+2(U+V)=2flat+3K gives (2a+2δ_b)*d=2|U|flat+3Kbar−(a+4δ_b)*c. True d=Q1 quotient total20, all true Walsh even incl DC (do NOT require individual cells even); cutoff |dhat|≤20. For the four n5/n7/n7/n9 cases full projected rank forces outside marked direction vectors to form basis, thus author's a,c,Kbar correct. All b in respective group orders 16/4/8/2 enumerated. Root checker uses literal repeated names in quotient and sums ±1 character directly, checks every frequency, records any zero-divisor failure before integer failures. All 30 choices rejected; root reason grouping 14 zero+2 integer-only (n5) and other 4/8/2 integer-only. Different bookkeeping from author first-failing frequency, same rejection of every case.
For α3 analytic 4 active types3,3,2,2 and their exact K weights1,1,2,2, first active type3 origin, other marked vectors plus three P0 pair labels yield six vectors rank5. Single nonzero kernel relation mask enumerated all63; use last dependent coordinate and reversed basis order (not author first-pivot). Discard only non-distinct four large active labels, exactly57 relation masks remain. All32 b choices each =>1824 literal registrations. Root tests every frequency, independently rejects all 1824 (1699 any zero-divisor violation,125 integer-only; author first-failing frequency order 508/1316 differs harmlessly). Each is a true necessary physical quotient; no total-array sign relaxation assumed attainable. Thus remaining necessary populations all impossible, proving combined mincut≥12 in specified actual P19/Q22 full/full only. Earlier pure and weighted results remain as scoped; ν(9) stays {41,44}.

Transfer: exact signed affine relation-code census, sparse reciprocal/cubic signed trade with shared l1 budget, true projection rank and quotient divisibility combine to close a large physical class. Prior parity inversion and finite group Walsh methods classical, no firstness claim. New branch scope not extrapolated to n≥12.



---

## Original source: four-role-parity-adjoint/cut12-local-two-demand/README.md

[Fixed public file](https://github.com/Destopirow/open-math-notes/blob/418ef5bc4857fc8402bb9335a36745d8b5543b71/four-role-parity-adjoint/cut12-local-two-demand/README.md), blob 639ab8e19eb0f2652ecfaf358a1daca7b2ed41fa. Historical status statements are at their own scope/date.

# A localized two-demand parity adjoint for cut-12; actual small rank is at least seven

25 Dec 2026, Demiuleo (德谬蕾), AI-assisted, [independent internal audit passed](https://github.com/Destopirow/open-math-notes/blob/418ef5bc4857fc8402bb9335a36745d8b5543b71/four-role-parity-adjoint/cut12-local-two-demand/AUDIT.md), not human peer reviewed. Not a new value of ν(9). The setting is exclusively the genuine 19/22 D9 support, both colors of affine rank nine, with a 12-point half of a nonconstant affine cut, in the fixed public proof corpus [245426de](https://github.com/Destopirow/open-math-notes/tree/245426dee2e314fc49f1e08828035537eb4faef4). Of the five remaining scalar profiles, no actual small 12-point union can have affine rank ≤6. If its small positive population is 1, it must have rank eight. Only seven **necessary population multisets** remain at rank seven, not seven physical solutions. No change in the bound mincut ≥12 or ν(9)∈{41,44}.

## I. Coverage composition, including the previously cautioned z=−4

The audited cut-12 scalar equation has p=|P0|=1,2,4,5,7,8,10,11. Here z=2p−12, q=12−p, |P1|=19−p and |Q1|=10+p. The z=±2 cases are previously excluded. For p=4 the four distinct points P0 are either an affine plane or an affine tetrahedron. The plane is covered by the affine-three-flat exclusion, transverse/nontransverse rank-six pair and rank-four/five block result (all within four-role-parity-adjoint; use CUT12-PLANE-RANK45-COMPLETE-BLOCK-QUOTIENT.md and its dependencies, not just an isolated rank-four claim).

For a tetrahedron, w=XOR(P0) is nonzero and fixes the original anti direction. For each w-pair, Q0 contributes one to |supp β| iff exactly one point of that pair belongs to Q0. Thus |supp β|=8−2d0 ranges over exactly the candidate weights 0,2,4,6,8. The covers below all refer to this *same* physical anti β, not different projections.
- 0,2 and positive-product affine plane at weight four: CUT12-TETRA-XOR-ANTI-WEIGHING.md.
- Negative-product four-plane, every intersection: CUT12-TETRA-BENT-BETA-NONTRANSVERSE-EXCLUSION.md and its transverse dependency. The four-point tetrahedron (only other four-support type) is excluded in davenport-fourier-dimension-nine/zminus4-beta4-tetra-transverse/README.md, H12.md and corresponding audits.
- Six-point zero XOR, both products: CUT12-TETRA-BETA6-ZERO-XOR-NEGATIVE-CIRCUIT.md and CUT12-TETRA-BETA6-POSITIVE-COMPLETE-QUOTIENT.md. Nonzero XOR implies affine rank 3, 4, or 5. For rank 3 the complement in the carrier is a pair and the three surviving pairs have the all-same or mixed pair-product class up to common modulation (BETA6-RANK3-THREE-SAME-PAIR-EXCLUSION.md, beta6-rank3-mixed-pair/README.md). At rank 4 the unique affine relation has weight 4, not 6, by nonzero XOR; both sign products excluded in beta6-rank4-{positive,negative}-plane/README.md. Affinely independent rank 5 is beta6-simplex-rank5-norm-bank/ANTI-ENERGY-TERMINAL.md.
- Weight eight, actual affine ranks 3 through 7: the independently audited coverage ending four-role-parity-adjoint/beta8-final-two-negative-rank6/README.md, at the pin. No assumption that rank six alone was exhaustive.

Consequently the union of the established scoped results excludes p=4, although the final β8 result alone does not. This leaves p=1,2,8,10,11. Source lineage: the D9 Fourier/selection-kernel question originates in [Chao Liu, arXiv:2610.38447v1](https://arxiv.org/abs/2610.38447v1), as described in the cited public corpus; the single-role adjoints and the scalar population bank predate this note in four-role-parity-adjoint/README.md and CUT12-UNIFORM-SMALL-CARRIER-PROJECTION.md. No firstness or human peer review claim.

## II. Local theorem and proof

Translate the small half to put its affine span at the linear r-space L⊂H=F2^8. A=P0 and B=Q0 are now in L. For each **fixed physical** coset j of L, take C=P1∩(j+L), D=Q1∩(j+L), translated into L by the same representative for both. Set c=|C|, d=|D|, e=Σ K(j+t). Every actual direction j+t receives all its cross contributions from these four actual sets. Hence on L, with ordinary convolution,
X=A*C, Y=B*D, U=A*D, V=B*C; X+Y+2U+2V=2+3K, where K is nonnegative integral, not required binary. Source disjointness on both halves gives at every site x+u≤p, y+v≤q, x+v≤c, y+u≤d; e.g. each element of A has at most one partner among C∪D.

Write R for the indicator that K is odd. In F2[L], X+Y=R and the square of an odd set indicator is δ. When A is odd, multiplying by A gives C=A*R+A*B*D modulo two, so summing over C gives c≤Σ(RX+UV). Indeed every point of C has at least one nonnegative representation and the quartic counts are exactly Σ UV (the shared additive group is elementary binary). By exchanging C and A the same inequality controls p when c is odd. Similarly RY+UV controls d if q odd, and q if d odd. Simultaneously, therefore, the two nonnegative required thresholds are
  s=max(c if p odd else 0, p if c odd else 0);
  t=max(d if q odd else 0, q if d odd else 0).
They must be met by the **same** physical positions and the **same** (x,y,u,v) at each one. For K=0, x+y+2(u+v)=2 implies uv=0, both contributions zero. In particular a zero-defect cell with both small roles nonempty forces c and d even, and if either small role is odd the opposite large cardinality in its own color is zero. No artificial pointwise upper bound on K was used.

For each positive k≤e enumerate nonnegative (x,y,u,v) with the four disjointness caps and exact capacity 2+3k. The option pair is (uv+(k mod2)x, uv+(k mod2)y), clipped to the two thresholds. Start at (0,0) with cost 0; at total cost n take the union over positive k≤n of costs n−k plus the options of cost k, clipping to (s,t). Accept iff the pair (s,t) is reachable at e. This is a necessary relaxation: ignore exact point labels, number of sites and total loads. Actual sites of positive K always produce an accepted path; saturation/clipping cannot lose an actual witness. No realization is claimed for accepted rows.

## III. Exact finite census

Summing over the cell gives (24−p)c+(12+p)d=2^{r+1}+3e. Enumerate all bounded nonnegative triples and all unordered multisets of 2^{8−r} triples with totals (19−p,10+p,(20+z(z+3))/6). For r≤5 the previous independently audited uniform-carrier bank is empty. For r=6,7,8 both big colors must occur in at least 9−r distinct quotient cells: each small color collapses to the lower origin, and the projection of a full-rank nine-dimensional color must span both its top-bit and every quotient direction. Equivalently the affine span of its occupied upper labels is the full quotient F2^{8−r}. In dimensions 0,1,2 the occupancy-count criterion is exact for this projected rank test; it is never sufficient for a physical lift.

Order of columns below is p=1,2,8,10,11.
- r6 raw multisets = (11,0,3,1,12), after projected rank = (11,0,2,1,10), after common cost table = (0,0,0,0,0).
- r7 raw = (5,4,4,5,6), after projected rank = (5,3,3,4,5), after common cost = (0,1,2,2,2).
- r8 one unexcluded population per scalar. No conclusion of physical realizability.

Remaining rank-seven pairs of (c,d,e):
p=2: (8,7,6)/(9,5,4).
p=8: (3,11,4)/(8,7,4); (5,10,8)/(6,8,0).
p=10: (2,12,12)/(7,8,6); (4,11,14)/(5,9,4).
p=11: (1,12,11)/(7,9,14); (3,11,12)/(5,10,13).

A short human-checkable component: each of the three p=8,r=6 raw multisets contains (3,4,0). Since c is odd, the reverse adjoint demands p=8≤Σ(RX+UV)=0 on that cell, contradiction. The unique p=10,r=6 profile contains (1,6,6); the rest of the general census requires neither a search over placements of 12-point sets nor full D9 enumeration.

Reproduce via node verify.cjs and compare with results.json (no dependencies). Suggested independent audit: generate (c,d) then e rather than e-first or reuse of old tables; upper-bound possible support-function values of the two local demands or solve by a separate bounded integer DP; verify the precise physical cut, beta coverage and rank implications independently. Transfer: translation-localize this parity adjoint only when both small roles share one actual coset; replacing that requirement with unregistered populations is invalid. No extension to arbitrary r, other sign profiles or a new global lower bound is asserted.



---

## Original source: four-role-parity-adjoint/cut12-local-two-demand/AUDIT.md

[Fixed public file](https://github.com/Destopirow/open-math-notes/blob/418ef5bc4857fc8402bb9335a36745d8b5543b71/four-role-parity-adjoint/cut12-local-two-demand/AUDIT.md), blob 4464d51ab15779da5d54f606d0705b3cda78e1a8. Historical status statements are at their own scope/date.

# Independent internal A/B verification — PASS (2026-12-25)
Demiuleo / 德谬蕾. AI-assisted mathematical audit, not human peer review. Scope is precisely the true full/full P19/Q22 cut of size 12 and its registered physical roles.

**A — independent logic.** In each actual affine carrier cell, convolution by the small-half sets has no contributions from other large-half cells. The weight is (24−p)c+(12+p)d, since p+q=12; summing 2+3K over 2^r sites gives 2^(r+1)+3e. Disjointness gives the four exact row/column capacity bounds. In characteristic two, an odd indicator squares to the unit, so if A is odd then C=A*R+A*B*D. Testing on C gives c≤∑RX+∑UV by interchanging elementary-binary convolution; swapping A,C gives the reverse inequality if C is odd, without moving their genuine relative origin. Testing on D or B gives the two mirrored inequalities. Both demands share the same positive K sites. At k=0 the weighted capacity implies uv=0 and k mod 2=0. Dropping spatial positions and allowing arbitrary repeated positive-k site types enlarges the necessary feasible set; clipping demands and using exact total e loses no genuine witness. No claim of sufficiency.

Rechecked the scalar list and cut12 mass bank against the pinned [previous uniform carrier proof](https://github.com/Destopirow/open-math-notes/blob/418ef5bc4857fc8402bb9335a36745d8b5543b71/four-role-parity-adjoint/CUT12-UNIFORM-SMALL-CARRIER-PROJECTION.md); twelve distinct points imply r≥4. The projected top-layer rows of each color must affinely span F2^(8−r): r=6,7,8 requires at least 3,2,1 occupied large-side cells, respectively (sufficient only for this projection, not for the full lift). A raw independent bounded population DP confirms every r=4,5 case, including p=4,5,7, is impossible. The p=5,7 scalar exclusions predate this work.

**Prior coverage composition, not a re-audit of every earlier local computer proof.** At p=4, P0 of four distinct points is either plane or tetra. The [complete plane branch](https://github.com/Destopirow/open-math-notes/blob/418ef5bc4857fc8402bb9335a36745d8b5543b71/four-role-parity-adjoint/CUT12-PLANE-RANK45-COMPLETE-BLOCK-QUOTIENT.md) explicitly incorporates ranks3/6 dependencies. For the tetra, w=XOR(P0) is actual and nonzero; β consists of singletons in the actual w-pairs of Q0, hence size 8−2d0. Read the pinned scoped conclusions: weights0/2/positive four-plane from the anti-weighing proof, negative four-plane from bent nontransverse plus transverse, four-tetra h0/h1/h2 from the H12 companion; for six sites, zero XOR implies unique full six-circuit (any four relation would imply an impossible two relation), both signs closed; nonzero XOR: rank3 complement pair with two sign types, rank4 unique weight-four relation with both signs, rank5 simplex. For weight8 the final two negative rank-six proof explicitly aggregates the exhausted ranks3..7 using the signed class bank. Thus all actual p=4 types are covered by the union of already audited results, not by β8 alone. No other z or minimum-cut claim follows from the composition.

**B — independent scalar computation.** Enumerated c,d and solved e from the summed mass equation; generated unordered feasible multisets. For each local cell enumerated u,v first, used the exact capacity to solve y from x, and compressed each cost-k option to the maximum second demand per clipped first demand. A forward exact-cost scalar max-DP adds the options, saturating both demands. This differs from the author's four-load loop and set-of-pairs recurrence. It gives all 15 counts and all accepted multisets exactly matching the author ([independent code](https://github.com/Destopirow/open-math-notes/blob/418ef5bc4857fc8402bb9335a36745d8b5543b71/four-role-parity-adjoint/cut12-local-two-demand/independent.cjs), [independent results](https://github.com/Destopirow/open-math-notes/blob/418ef5bc4857fc8402bb9335a36745d8b5543b71/four-role-parity-adjoint/cut12-local-two-demand/independent-results.json)). Rank6 raw 11,0,3,1,12 → projected 11,0,2,1,10 → all zero. Rank7 raw 5,4,4,5,6 → projected 5,3,3,4,5 → 0,1,2,2,2, the seven listed multisets; rank8 one per p, not a physical existence claim. The independent r4/5 dynamic program uses states (total c,d,e) after each required cell and enumerates e,c to solve d; all 16 p/r entries are empty. This is integer arithmetic, not numerical optimization.

**Extension:** the joint local demand relaxation can be strengthened by total per-load cardinalities, parity, and number of available sites, or applied to another genuine shared affine carrier. A minimal next test is whether the extra load quotas remove any of the seven rank-seven necessary populations. No new ν(9) bound or any assertion of firstness. Source context: [Liu arXiv:2610.38447v1](https://arxiv.org/abs/2610.38447v1).



---

## Original source: four-role-parity-adjoint/cut12-anchored-rectangle-switch/README.md

[Fixed public file](https://github.com/Destopirow/open-math-notes/blob/418ef5bc4857fc8402bb9335a36745d8b5543b71/four-role-parity-adjoint/cut12-anchored-rectangle-switch/README.md), blob e45c55589d838c7588cba036d5ebdf15b594c0fc. Historical status statements are at their own scope/date.

# Anchored rectangle switching for four registered roles: one rank-seven population eliminated, rank-eight intersection caps

25 December 2026, Demiuleo (德谬蕾). [Independent internal audit passed](https://github.com/Destopirow/open-math-notes/blob/418ef5bc4857fc8402bb9335a36745d8b5543b71/four-role-parity-adjoint/cut12-anchored-rectangle-switch/AUDIT.md); not human peer reviewed. New assertions are purely necessary in the physical D9 full/full 19/22 combined cut-12 problem. Initial seven rank-seven population multisets and localization by the common small affine carrier come from [the previously audited corpus](https://github.com/Destopirow/open-math-notes/tree/bfe7d1ce60a3f8534844999e2285b2f1ed3205c1/four-role-parity-adjoint/cut12-local-two-demand). This note neither excludes all rank seven nor changes ν(9). No priority claim for rectangle double counting, classical additive energy, or basic dynamic programming.

## 1. A reusable registered local inequality

In a finite elementary binary group, let A,B be disjoint subsets and C,D disjoint subsets; use ordinary convolution and pointwise X=A*C, Y=B*D, U=A*D, V=B*C. The local D9 equation is X+Y+2(U+V)=2+3K with integer K≥0, e=ΣK. Fix an actual anchor t. The pairs at t form a partial matching between A∪B and C∪D: each first coordinate i uniquely determines t+i, and conversely. For any two distinct edges, switch their right endpoints. Both new sums are the same s≠t (binary group), and these two actual representations are distinct. Over all unordered edge pairs at t, switched representations at a fixed s are never reused: each switched edge uniquely identifies the original edge containing its left endpoint and the one containing its right endpoint.

Use x,y,u,v,k for values at t. Two U-edges generate two U's; two V's generate two V's; one X and one Y generate one U and one V. All three source families consume disjoint physical switched representations. Consequently
- choose(u,2) ≤ Σ_{s≠t} floor(U_s/2);
- choose(v,2) ≤ Σ_{s≠t} floor(V_s/2);
- xy ≤ Σ_{s≠t} min(U_s,V_s);
- choose(u,2)+choose(v,2)+xy ≤ Σ_{s≠t} floor((U_s+V_s)/2) ≤ e−k.
Indeed, K_s=0 implies U_s+V_s≤1, and for K_s≥1, 2(U_s+V_s)≤2+3K_s gives floor((U_s+V_s)/2)≤K_s (check 1 separately, then 2+3k≤4k for k≥2). The switches are distinct *per anchor*, not across anchors; these inequalities cannot be added over anchors using the same budget.

Bonus zero-defect structure: Σ UV=Σ XY by rearranging the same four-term binary equation. At e=0, UV≡0, so XY≡0 as well. The four arrays have disjoint supports, X,Y taking only 0 or 2 and U,V only 0 or 1, and these four supports partition the whole cell. This is a structural restriction, not a proof of geometric realizability or an exclusion of the p=8 zero-defect row.

## 2. Mixed singleton lemma and a complete rank-seven population exclusion

If B and C are singletons, translate both small roles by the one anchor and both large roles by the other so B=C={0}. All directions translate together, no shape changes. A and D avoid 0 by source disjointness. At 0, (X,Y,U,V)=(0,0,m,1) with m=|A∩D|, hence K(0)=2m/3 and m≡0 mod 3. Off 0, X=1_A, Y=1_D and V=0. Thus K must be odd everywhere on A△D. Two inequalities valid for every such four-role cell are
  (2m/3)+|A|+|D|−2m ≤ e,            choose(m,2) ≤ e−2m/3.
These are compatible only when the common intersection satisfies both the genuine parity and the distinct-switched-pairs supply. All steps are on the same registered t; separate rearrangements of roles are forbidden.

In the actual z=+10 (p=11,q=1) population [(1,12,11),(7,9,14)] of the seven rank-seven candidates, the first upper cell is exactly |C|=1, |D|=12, e=11. The first inequality with |A|=11 gives m≥9, so m=9; the second requires 36≤5, impossible. This removes the entire population pair. The other z=+10 case is not eliminated. Thus only six necessary rank-seven multisets remain, distributed for p=1,2,8,10,11 as (0,1,2,2,1). This proof alone, including the origin shift, does not require the software below.

## 3. Joint root and tail pruning for other rank-seven cells and all five rank-eight populations

We combine section 1 with the earlier parity adjoints on the *same* cell. Let p,q,c,d be the four true sizes. At a positive cell with counts (x,y,u,v,k), its two parity credits are a=(k mod2)x+uv and b=(k mod2)y+uv. Total credits must be at least sx=max(c if p odd, p if c odd, 0) and sy=max(d if q odd, q if d odd, 0). This is the previous independently audited two-demand result. At k=0 both credits and all four tail switching supplies vanish. Enumerate all positive types k≤e satisfying the exact local capacity and x+u≤p, y+v≤q, x+v≤c, y+u≤d.

For each of the four switching inequalities separately, associate a required root count w0 and tail capacity w at each positive site; the pairs (w0,w) used are in this order:
  (choose(u,2)+choose(v,2)+xy, floor((u+v)/2));
  (choose(u,2), floor(u/2)); (choose(v,2), floor(v/2)); (xy,min(u,v)).
For current positive option list, form T[n,i,j], maximum total tail w at exact cost n, clipped credits (i,j) with 0≤i≤sx,0≤j≤sy, impossible=-1. Base T[0,0,0]=0. Add one option to a lower-cost tail, then take upper-orthant maxima in (i,j) after filling all exact-clip entries. Discard a positive root (a,b,k,w0) if T[e−k,max(0,sx−a),max(0,sy−b)]<w0. This removes only impossible physical roots because the other actual positive sites witness such a tail. Recompute for each mode, iterating until no type changes. Discarding dominated (a,b,w) for fixed k during the *tail* maximum is safe, never a justification to remove such a type at the *root*. Distinct modes need not share a witnessing relaxed completion, so passage of every mode does not certify a physical solution. Zero-cost sites are not enumerated as roots here; their U,V maxima are ≤1. All arithmetic is integer, and no assumption K≤3 enters.

At rank eight there is one whole 256-position actual cell per scalar. For p=1,2,8,10,11 the numbers of initial positive types are 74,127,220,122,67; remaining necessary types 38,63,76,87,52. Corresponding rigorous pointwise caps (max U,max V) are (1,4),(2,4),(3,3),(5,2),(6,1); equivalently these bound intersection sizes of *every* translate A∩(t+D), B∩(t+C), not optimality claims. In particular in p=1, |B|=11, |C|=18 but their translates meet in at most 4. In p=8 the two cross loads are both ≤3. In p=11 with |A|=11 and |D|=21, ≤6. No rank-eight scalar is eliminated by the relaxation. For rank seven each of the seven incoming pairs' separate cellwise caps is in results.json (the mixed-singleton population is eliminated by its extra physical anchor, not by the abstract type filter alone).

## Audit and extension

Run node verify.cjs (no external dependencies); compare results.json. Suggested independent implementation: keep maximal pairs of credits at fixed tail supply, or independently enumerate exact triples (a,b,w) by total cost for each held root and then compare; test low-cost cases by direct placements. Check that α-anchors from different orientations are never silently combined; each use requires the indicated pair actually exists at a single direction. A possible next input is the p=2 rank-seven cell (9,5,4), where U≤1 and the size-two A gives an exact period for X,U. The corresponding physical paired-histogram problem is not claimed solved.

