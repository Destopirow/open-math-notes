# An exact 39-context all-versus-nothing arrangement on a qutrit

**Explicit result:** a connected simple graph with 39 contexts and 57 edges has an all-versus-nothing (AvN) realization on $\mathbb C^3$; all its observables are real rank-one reflections and all 39 eigenvalue signs are $-1$. This gives an explicit certificate for the dimension-three question in the Discussion and Remark S28(vi) of Tahmeed Hossain, [*Outerplanarity decides all-versus-nothing proofs of contextuality*, arXiv:2612.00315v1](https://arxiv.org/html/2612.00315v1). It is not a size-minimality claim, an example on either atom in Hossain, or a state-independent Kochen–Specker proof.

## 1. Exact source model and the distinct earlier results

Hossain's Setting and equation (1) ask for a finite loopless multigraph, a Hermitian involution $A_e$ for each *edge*, commuting pairs for all edges at each common vertex, and a unit vector $\psi$ with
$
 S_v\psi=\epsilon_v\psi,\qquad S_v=\prod_{e\ni v}A_e,\qquad
 \prod_v\epsilon_v=-1.
$
The definition neither requires the commuting set at a vertex to be maximal nor demands that the values $A_e$ of different edges be pairwise distinct. An edge occurs just once in a vertex product, and exactly twice across all vertices. The example below uses a simple graph, no repeated edge within a context, and only orthogonal distinct rays within each context. Degree-two contexts are allowed and occur already in Hossain's own atomic example.

Strong prior credit: Václav Voráček and Mirko Navara, [*Generalised Kochen–Specker Theorem in Three Dimensions*, Found. Phys. 51, 67 (2021), DOI 10.1007/s10701-021-00476-3](https://link.springer.com/article/10.1007/s10701-021-00476-3), supplied the 21-ray, 13-basis block used below (§3 and PDF p. 3) and their global odd-frame-color theorem (Theorem 4.4). Their Remark 4.5 already uses the reflection of this block about the plane spanned by the terminals $u,o$, yielding the two-copy 40-ray isochromatic gadget. The first two copies and reflection here are that old construction. Moreover, their Theorem 4.4 already implies the existence of some finite qutrit arrangement in the same graph model, as explained below. The contribution here is the specific third reflected block and completed exact 39-context/57-edge certificate, not a first abstract existence theorem.

For comparison, [Svozil, *Physical (A)Causality*, Ch. 12 (2018), Eqs. (12.47)–(12.51)](https://link.springer.com/chapter/10.1007/978-3-319-70815-7_12) gives a seven-context state-dependent parity reduction of the Cabello–Estebaranz–García-Alcaine 18-ray configuration **in four-dimensional space**. In particular two of the seven remaining contexts still consist of four orthogonal rays. It is a prior State-dependent-parity construction, not a qutrit arrangement. [Ramanathan, arXiv:2402.09186v2 (2024), Theorem 1 and Appendix C](https://arxiv.org/html/2402.09186v2) uses finite probability alphabets with ordinary exclusions and additive completeness, not binary involution products and edge incidence. The [trureturing Hossain two-squares result](https://the-omega-institute.github.io/trureturing-mdbook/Blueprint/D5/S3/QuantumContext/HossainTwoSquares.html) is about an outerplanar quantum value, not this dimension question. Focused follow-up searches did not identify an earlier graph realization for the requested qutrit statement; no exhaustive priority guarantee.

## 2. The old block in exact algebraic coordinates

Let $Y$ be the unique positive root of $3Y^3-Y^2-3Y-1=0$. There is exactly one: the quotient by $Y^3$ is strictly increasing on positive reals, goes from $-\infty$ to $3$, and changes sign between $1$ and $4/3$. In Voráček–Navara's coordinates one can take $y=\sqrt Y$ and $x=-\sqrt{2Y}$. This is the same positive-Y, negative-x solution used in their printed radicals: $X=x^2$ satisfies $(1+Y)X^2-YX-(1+Y)^3=0$, whose unique positive root is $2Y$ by the cubic. We give integer-scaled input for easy replay.

Put $U=3Y$, $\lambda=\sqrt2$, and $\eta=\sqrt{3U}$ (positive roots), so $U^3=U^2+9U+9$ and $\eta=3y$. Use the following nonzero vectors by their rays; the two scaled inputs d and f differ from the source only by a common factor 3 within each ray:
$
\begin{array}{c|l@{\ \ }c|l@{\ \ }c|l}
a&(1,0,0)& b&(0,1,0)&c&(0,0,1)\\
d&(-\lambda\eta,3,0)& e&c\times d&f&(0,3,\eta)\\
g&a\times f& h&e\times g&i&g\times h\\
j&e\times h& k&b\times i&l&i\times k\\
m&b\times k& n&m\times f&o&m\times n\\
p&f\times n& q&d\times p&r&p\times q\\
s&d\times q& t&s\times l&u&j\times t
\end{array}
$
The 13 basis labels, in the order used for the graph, are
$
(abc,\ afg,\ bkm,\ cde,\ dqs,\ ehj,\ fnp,\ ghi,\ ikl,\ jtu,\ lst,\ mno,\ pqr).
$
These are triples of pairwise orthogonal nonzero vectors, not necessarily normalized. Every letter occurs exactly twice except the three terminal letters $u,o,r$, which occur once each. Pair orthogonality and all norms are checked exactly in the attached verifier. To see why the tuned equations vanish, in the unscaled variables $l\cdot s=-xy^2[(1+Y)X^2-YX-(1+Y)^3]$; for $j\cdot t$, on substituting $X=2Y$ the unscaled coordinate expansion is $-(1+2Y)(3Y+1)(3Y^3-Y^2-3Y-1)$, again zero. All basic triple checks, including these two, are also recomputed from the scaled input by the script, independently of the printed radicals.

## 3. Closing the three terminals by two reflections

Let $n_0=u\times o$ and put
$
 N=n_0\cdot n_0,\quad R=r\cdot r,\quad D=n_0\cdot r,\quad
 M=NR,\quad Q=M-D^2,\quad P=3M-4D^2.
$
The exact block has $N>0,\ D>0,\ Q>0,\ P>0$. For readability, the verifier can certify positivity by reducing each to a polynomial of degree at most two in the positive $U$ with three nonnegative coefficients and at least one positive. For the scaled input above the following are the exact coefficients in the order $1,U,U^2$:
$
\begin{array}{c|rrr}
D&21196842826628423952&26631758666128358592&9184079818269827568\\
N&1361793616586143324920900000&1710999592418353163864112000&590063408653675539384564768\\
Q&18549463442675678442210562611432296583168&23306116909538542345430887033229884188672&8037457342038350574817109384082935199744\\
P&50037370732003889373907831477296564542976&62868492974148865092525522541301383915008&21681124847969241875199510379649432684544 .
\end{array}
$

For a nonzero real vector $w$, write $\mathcal R_w=I-2ww^{\mathsf T}/(w^{\mathsf T}w)$, the orthogonal reflection in $w^\perp$, also a Hermitian involution on $\mathbb C^3$. Take three copies of the block:
* A unchanged.
* B conjugated by $F=\mathcal R_{n_0}$; this fixes $u,o$ and sends $r$ to $r'=r-2D n_0/N$.
* C conjugated by $G=\mathcal R_{n_1-n_0}$, where
$
 n_1=\frac{DN r+(M-2D^2)n_0+\sqrt{NP}\,(r\times n_0)}{2Q}.
 \tag{2}
$
This is well-defined with a positive real square root. Indeed the first two terms divided by $2Q$ give the unique vector $v_0$ in the $\{r,n_0\}$-plane with $v_0\cdot r=D$ and $v_0\cdot n_0=N/2$; its squared norm is $NM/(4Q)$. Also $\|r\times n_0\|^2=Q$, so adding the third term gives $\|n_1\|^2=NM/(4Q)+NP/(4Q)=N$. Thus $n_1\cdot r'=0$. Since $n_1\cdot n_0=N/2$, $n_1-n_0\ne0$; the equal-norm reflection $G$ maps $n_0$ to $n_1$, and fixes $r$ because $(n_1-n_0)\cdot r=0$. Consequently $G u,G o\in n_1^\perp$. All copies preserve within-context orthogonality.

Pair terminal u and terminal o between A and B, and terminal r between A and C. Omit just the remaining three terminal occurrences: $r'$ from B, and $G u,G o$ from C. They all lie in $n_1^\perp$. Indicate $\psi=n_1/\sqrt N$.

## 4. Exact graph and quantum check

The vertices are $A_1,\ldots,A_{13},B_1,\ldots,B_{13},C_1,\ldots,C_{13}$, corresponding to the ordered basis labels in §2. In each copy the 18 internal unordered edges, specified by the ray labels, are

| label | pair | label | pair | label | pair |
|---|---|---|---|---|---|
| a | 1,2 | b | 1,3 | c | 1,4 |
| d | 4,5 | e | 4,6 | f | 2,7 |
| g | 2,8 | h | 6,8 | i | 8,9 |
| j | 6,10 | k | 3,9 | l | 9,11 |
| m | 3,12 | n | 7,12 | p | 7,13 |
| q | 5,13 | s | 5,11 | t | 10,11 |

The only inter-copy edges are $A_{10}B_{10}$ (u), $A_{12}B_{12}$ (o), $A_{13}C_{13}$ (r). Their endpoint rays agree by construction. No pair repeats; all are pairs of distinct vertices. The internal edges connect each copy and the inter-copy edges connect the copies. Exactly $B_{13},C_{10},C_{12}$ have degree two; the other 36 have degree three. Thus there are 57 edges as claimed, and every edge contributes to exactly two context products. Omitting a terminal here means not creating an edge with that unmatched occurrence; it does not create a dangling half-edge or remove one occurrence of an existing edge.

Set the involution $A_e=\mathcal R_w$ for its corresponding ray. Incident rays within every context are orthogonal, so their rank-one projectors, and thus their involutions, commute. The product for a full orthogonal basis of $\mathbb C^3$ is $-I_3$. When the ray $z$ was omitted the product of the two retained involutions is $-\mathcal R_z$, because multiplying them by $\mathcal R_z$ completes that basis. Since $z\perp\psi$, the truncated product also sends $\psi$ to $-\psi$. This proves Hossain's Eq. (1) for **every** vertex with $\epsilon_v=-1$. Their product is $(-1)^{39}=-1$. Any purported noncontextual assignment $E\to\{\pm1\}$ would instead have product $+1$ because every edge occurs twice.

## 5. Replay, alternate existence route, and boundaries

Run `node verify-qutrit-39-exact.js`. Its model is an integral polynomial quotient with $U^3=U^2+9U+9$ and commuting radicals squaring to $2,3U,NP$. It avoids division: use the representatives $2Q n_1$ for the state ray and $\|w\|^2 I-2ww^{\mathsf T}$ for each scaled reflection. It recomputes all original and transformed orthogonality relations, checks nonzero norms by positive coefficients, checks equality of the endpoint rays by vanishing cross products, tests the simple connected graph and degree counts, then checks all 39 products on the explicit state up to the exact positive scaling. A zero identity in the quotient implies equality after substituting the selected real radicals; irreducibility of the radical tower, floating tolerances, and numeric angle estimates are unnecessary. An independent replay normalizes instead by the sextic relation for the single generator η and checks all 117 pairs across the 39 full bases before truncation, all 57 shared rays, all three omitted occurrences, and all 39 actual local eigenproducts.

For the earlier existence implication, apply Voráček–Navara Theorem 4.4 to odd triad colorings on real rays. The all-ones coloring is the only one. Fix a ray $b$; compactness of the product of binary value sets gives finitely many distinct triad equations inconsistent with $f(b)=0$. Summing suitable rows over $\mathbb F_2$ to obtain the contradiction must use that added equation (all ones satisfy every triad equation). Hence the selected distinct triads are odd in number and only $b$ has odd incidence. Take $\psi\perp b$, omit one occurrence of $b$, and pair every remaining same-ray occurrence into edges. There are no loops. Nor are there parallel edges: two distinct triads sharing two rays would share their unique orthogonal third ray and hence be the same triad. All contexts give sign $-1$. All components not containing the single truncated context are 3-regular and have even order; keep only the component containing it. This supplies a connected simple real-rank-one all-negative qutrit arrangement from the 2021 result, without a claimed size. The 39/57 construction above is independent of that existence argument and is a concrete certificate, not a claim of minimum size or priority for any qualitative property.

No claim of all pairwise different ray operators across nonadjacent graph edges, planar realizability, minimal size, all-qutrit graph classification, or improving the known dimensions for $K_{4}$ or $K_{2,3}$ is made. The argument uses no unverified external or AI theorem for its explicit realization.
