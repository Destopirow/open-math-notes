# Exact matrix sizes of direct pencils for absolute-PPT spectra

Let \(2\le m\le n\), \(N=mn\), \(H=\{\lambda\in\mathbb R^N:\sum_i\lambda_i=1\}\), and \(C=\{\lambda_1\ge\cdots\ge\lambda_N\}\). Let \(A\subset H\) be the permutation-invariant set of normalized absolute-PPT spectra of \(m\otimes n\) states. A direct pencil is one affine Hermitian matrix \(P(\lambda)\); there are no existential variables. Its size is its matrix order (sum of the orders if presented in block-diagonal form). A fixed common kernel is permitted.

**Theorem.** The respective minimum sizes for the following three tests are
\[
\begin{array}{c|c}
 A\text{ as a subset of }H & m\,\dfrac{N!}{(N-m^2)!\,2^{m-1}m!}\\[3pt]
 A\cap C\text{ as a subset of }H & mr_m+N-1\\[2pt]
 A\text{ tested only on the promised domain }H\cap C & mr_m .
\end{array}
\]
The same sizes hold for real symmetric pencils and for the last row if nonnegativity is also part of the promise. Here \(r_m\) counts the strict orderings of the positive differences of \(m\) ordered real marks, **without** identifying reflected configurations. For \(m=2,3,4,5,6,7\) these counts are \(1,2,10,114,2608,107498\). In particular the three \(3\otimes3\) sizes are \(45360,14,6\). The result is about spectral coordinates, not affine pencils in the density matrix entries; it does not give lower bounds for lifts, or for any membership algorithm.

## Source of the pencils and the common ball

In the Hildebrand/AKW formulation an \(m\)-by-\(m\) block \(L\) has \(L_{ii}=2\lambda_{d_i}\) and \(L_{ij}=\lambda_{p_{ij}}-\lambda_{n_{ij}}\) (\(i<j\)), where the \(m^2\) slots are distinct. The characterization of \(A\) uses all slot assignments. It is valid on \(H\) with no separate nonnegativity constraints, because every \(\lambda_i\) appears on a diagonal of some block. For a real unit \(u\), \(u^\top L(\lambda)u/2=\langle\lambda,h_L(u)\rangle\), where \(h_L(u)\) has \(u_i^2\) in its diagonal slots, \(u_i u_j,-u_i u_j\) in the two edge slots, and zero otherwise. Thus
\[
{\bf 1}\cdot h_L(u)=1,\qquad \|h_L(u)\|_2^2=(\textstyle\sum_i u_i^2)^2=1.
\]
These are permutations of the partial-transpose eigenvalues of pure Schmidt states. The equivalence can also be obtained by testing PPT on pure vectors and minimizing over global unitaries via the eigenvalue rearrangement inequality. Real \(u\) suffice for real symmetric \(L\).

Let \(c={\bf1}/N\). Every witness \(h\) is supported by the ball of radius \(1/\sqrt{N(N-1)}\) centered at \(c\) in \(H\), since its projection to the trace-zero space has norm \(\sqrt{1-1/N}\). This is the known separable ball; using it here does not establish a new radius.

## Unique active determinant class

Fix any block \(L\). Choose a positive unit \(s\) having all products \(s_i s_j\) for \(i\le j\) distinct; normalization of the vector \((2^{-3^1},\dots,2^{-3^m})\) works since its product exponents have distinct ternary expansions. Let \(h=h_L(s)\) and
\[
\lambda_*=\frac{{\bf1}-h}{N-1}=c-\frac{h-c}{N-1}.
\]
It is in \(H\), strictly positive, and a contact of the above ball. For every block \(M\) and real unit \(u\),
\[
\tfrac12u^\top M(\lambda_*)u=\frac{1-\langle h,h_M(u)\rangle}{N-1}\ge0,
\]
with equality precisely when the two coordinate vectors are equal. This is also the useful gap identity \(1-\langle h,h_M(u)\rangle=\tfrac12\|h-h_M(u)\|^2\).

Equality forces full Schmidt rank because \(h\) has exactly \(\binom m2\) strictly negative coordinates. In the common witness vector, for each magnitude appearing negatively cancel its unique positive occurrence. What remains among the positive coordinates consists of the \(m\) distinct diagonal squares, identifying their slots and matching the vertices of the two blocks. The unique magnitude of each edge's product then identifies the two slots on that edge. After matching vertices, the edge slots are reversed exactly where \(\operatorname{sgn}(u_i)\operatorname{sgn}(u_j)=-1\). This is a cut, so \(M\) is a signed row-and-column permutation of \(L\). Conversely such congruence gives the same determinant and PSD condition.

In the chosen block the exact value is
\[
L(\lambda_*)=\frac2{N-1}(I-ss^\top),
\]
so it has a one-dimensional kernel while all other determinant classes are positive definite. The derivative of its determinant toward \(c\) is nonzero: on that kernel, \(L(c)=2I/N\) gives derivative \(2/N\), and the other \(m-1\) eigenvalues at contact are \(2/(N-1)\). By continuity a neighborhood of the contact within \(\{\det L=0\}\) is a smooth open patch with all other classes positive definite and with \(L\) of corank one. It lies on the boundary, since a small negative displacement in that direction violates this block and preserves every other class. Thus no class is redundant. This assertion is about the unique active class, not an exposed singleton: locally the support hyperplane \(h\cdot\lambda=0\) intersects \(A\) in the portion of \(L(\lambda)s=0\), with dimension \(N-m-1\).

## Degree and arbitrary affine Hermitian pencils

The map from \(H\) to the real symmetric entries of any block is onto. Choose every diagonal or edge difference first; the common shift of both edge slots of one edge then adjusts the trace without changing the block. Extend these matrix-entry linear coordinates to affine coordinates on \(H\). It follows that the block determinant is the generic symmetric determinant, irreducible of degree \(m\), in a polynomial ring with free extra coordinates. For example over \(\mathbb C\) the rank-\(\le m-1\) symmetric locus is the closure of the image \(B\mapsto BB^\top\) for \(m\)-by-\((m-1)\) matrices, hence irreducible; a corank-one nonsingular point rules out a nontrivial power. This also proves real irreducibility. If two restricted determinants are scalar multiples, homogeneity extends the identity to \(\mathbb R^N\), and their equal nonzero value at \(c\) makes that scalar \(1\).

For each equivalence class the isolated contact above shows that no determinant of any other class coincides. Among \(N!\) complete slot lists the operations preserving the class are the \((N-m^2)!\) unused permutations, the \(m!\) vertex relabelings, and the \(2^{m-1}\) different cuts. Their product counts the lists in each class, since distinct diagonal slots distinguish every nontrivial relabeling and opposite global signs give the same cut. This recovers AKW's count \(\kappa\); the new ingredient is the individually active patch in every class.

Let \(P\) be any direct affine Hermitian pencil for the set (or only for the stated promise). At some point \(\lambda_0\) with a full relative neighborhood in both the feasible set and the domain, every kernel vector of \(P(\lambda_0)\) is a common kernel vector on \(H\). Indeed its scalar quadratic form vanishes for both signs of each coordinate direction, and PSD then implies that both small endpoint matrices kill that vector. Subtracting their values gives the assertion for every affine direction. After compression \(P(\lambda_0)\succ0\). Its determinant is nonzero, real as a polynomial in real coordinates, and of degree at most the order. At each of the above patches in the interior of the domain, \(P\) must be singular because a positive definite value gives a full feasible neighborhood.

A polynomial vanishing on any such real open patch is divisible by the irreducible block determinant. One direct proof: at a corank-one PSD matrix at least one principal \((m-1)\)-minor \(D\) is positive. In the block coordinates, the determinant reads \(Dx_j+E\) for the remaining diagonal variable; on the chart \(D\ne0\) it is the rational graph \(x_j=-E/D\). Substituting this graph into the vanishing polynomial gives zero on an open set of the other coordinates, so the numerator is identically zero. Gauss's lemma and irreducibility give divisibility. Every distinct factor is therefore required, giving the lower bound \(m\kappa\). Block-diagonalizing one representative per class attains it.

## Sorted inputs and the extra facets

The rearrangement minimum for \(\lambda\in C\) puts the negative witness entries in the head, the positive entries in the tail, and zeros between, oppositely sorting \(\lambda\) and \(h\). With \(s_1>\cdots>s_m>0\) and all products distinct, the order of the positive products \(s_i s_j\), \(i\le j\), assigns all tail slots and also assigns the head slots through its off-diagonal restriction. There is one sufficient block for each realized generic order: all positive, tied or zero Schmidt vectors are limits of generic ones, and the minimum over finitely many rearrangements is continuous. This is Hildebrand's ordered characterization, not a new upper bound. Its smallest-coordinate diagonal equals \(2\lambda_N\); with the order promise, the blocks themselves enforce nonnegativity.

Distinct realized orders give distinct determinant classes. In an ordered block the diagonal slots \(d_i\) strictly decrease with the vertex rank \(i\), so the only vertex matching between two coinciding classes is rank-preserving and hence the identity. Edge switching cannot exchange head and tail slots, since all negative slots are in the head, all positive slots in the tail. Therefore the order of every product agrees if the classes agree. For its own \(s\) in a given order, \(\lambda_*\) is already strictly ordered except for the unused middle slots. If necessary split these ties by arbitrarily small displacements with sum zero on those slots alone, preserving the gaps to the head and tail and all other positive definite blocks. The active block is unchanged. This produces the open boundary patches inside the strict chamber, and also inside the ordinary probability simplex. Thus the degree lower bound is \(mr_m\) even under the promise of a sorted probability vector.

For the unpromised closed sorted subset, each additional hyperplane \(\lambda_i=\lambda_{i+1}\) has an open face: choose a sorted spectrum near \(c\) with just that tie, so every APPT block remains positive definite. The interior boxes in these faces force the \(N-1\) distinct linear factors in addition to the degree-\(m\) factors. Conversely append those \(N-1\) scalar order inequalities to the ordered pencil. This proves \(mr_m+N-1\).

To count orders, put \(x_i=\log s_i\); common log translation does not affect any tie or order. In the strict ordered chamber, a nontrivial pair-sum equality has no canceled common label. Put the largest of its labels on the left in \(x_i+x_j=x_k+x_l\); then \(x_i-x_k=x_l-x_j>0\). Conversely every equality between two distinct positive differences rearranges to a nontrivial pair-sum equality. Repeated labels within a sum are essential: adjacent equal gaps give a diagonal square tie. Thus the two arrangements have identical walls in the strict chamber, and each strict sign region is convex. Reflection is not quotiented out.

## Optional ambient convention

If \(A\) or \(A\cap C\) must be the PSD locus of **one** pencil on all of \(\mathbb R^N\), with trace normalization not permitted as a separate equation or promise, the stated relevant optimum increases by exactly one. Indeed the value at a relative interior point cannot be positive definite in the entire space. Its nonzero kernel may be compressed on \(H\), so the original order is at least one above the optimum there. For the upper bound extend the optimal pencil \(P_H\) affinely off \(H\) and append a scalar zero diagonal row/column with off-diagonal block \((\sum\lambda_i-1)v\) for a fixed \(v\ne0\). PSD forces that off-diagonal block to vanish, then requires exactly \(P_H\succeq0\). This optional convention is separate from giving trace one as an input.

## References and scope of priority

- [Roland Hildebrand, Positive partial transpose from spectra, PRA 76, 052325 (2007)](https://doi.org/10.1103/PhysRevA.76.052325); [arXiv version](https://arxiv.org/pdf/quant-ph/0502170v1), Thm. 1, §4, especially Eq. (5). The ordered constraints and the two qutrit blocks are old.
- [Ahiable–Kothakonda–Winter 2608.03390v2](https://arxiv.org/html/2608.03390v2), Thms. 4.1, 4.3 and 4.6, Lemma 4.5, Eq. (12), Appendix A: invariant constraints, congruence and orbit count, topological boundary as feasible portions of a union of distinct irreducible hypersurfaces. The distinction here is that **each** hypersurface has a smooth boundary patch separated from all other classes, yielding an exact minimum order against arbitrary direct pencils. Their §§4.1 and 6.1 already describe the ordered constraint count as minimal, but do not give this order lower bound.
- [Gurvits–Barnum 2002](https://arxiv.org/abs/quant-ph/0204159v2), and the normalization in AKW Definition 6.1, Eq. (68): the separable ball is old. The algebraic-boundary degree lower-bound method is standard, e.g. the size discussion after Eq. (1.2) and Proposition 2.8 in [Spectral Polyhedra](https://www.cambridge.org/core/journals/forum-of-mathematics-sigma/article/spectral-polyhedra/941BEFF902EB29C144B96DF8A97F2394).
- [Nathaniel Johnston, 12 February 2014](https://njohnston.ca/2014/02/counting-the-possible-orderings-of-pairwise-multiplication/) explicitly identifies the sorted product order count as the minimum number of APPT matrix inequalities and recognizes the older Golomb counts in the 18 February update. His page does not establish a degree bound against arbitrary Hermitian pencils. Counting separate inequalities of arbitrary size is not the size definition here. The known counts are in [Beck–Bogart–Pham, §5](https://arxiv.org/pdf/1110.6154) and independently in [Notik 2611.22656v3, Table 2 and §§3–4](https://arxiv.org/pdf/2611.22656v3). [Xiong–Sze, J. Math. Phys. 67, 012201](https://doi.org/10.1063/5.0273779), §III, supplies a twelve-matrix \(m=4\) test rather than a sharp lower bound on the order. The Golomb counts and sorted family are not claimed new.
- A targeted search through 2026-12-15 did not locate the same direct-size theorem. The recent [Tran 2609.18568v1](https://arxiv.org/html/2609.18568v1) and [Tran 2611.01492v1](https://arxiv.org/html/2611.01492v1) concern spectral optimization, volume, or restricted multiplicity boundary spectra rather than this direct pencil order. This is not a claim about ASEP versus APPT or about the separate AKW purity conjecture.
