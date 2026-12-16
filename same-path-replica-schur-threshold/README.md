# Sharp same-walk replica thresholds for symmetric spectrum statistics

Developed with AI assistance and subjected to a separate independent AI proof check; not human peer reviewed.

Let a finite directed multigraph carry \(d\times d\) real or complex matrices \(A_e\). For a based closed edge walk \(w\) of length \(n\), let \(z(w)\) be the eigenvalue multiset of its ordered matrix product, with algebraic multiplicities. Count based edge walks with their edge multiplicities; do not identify label words or cyclic rotations. For \(m\ge0\) consider the complete formal observation
\[
 Z_m(s_1,\ldots,s_m,t)
 =\sum_{n\ge1}t^{n-1}\sum_{|w|=n,\ {\rm closed}}\prod_{a=1}^m\det(I-s_a A_w)^{-1}.
\]
The empty product at \(m=0\) measures only the number of based closed walks at each length. All factors for \(m>0\) use the **same** walk. Products of separately aggregated generating functions do not give these observations.

**Theorem.** For any symmetric polynomial \(P\) in \(d\) variables, the sums \(\sum_{|w|=n,\ {\rm closed}}P(z(w))\), for every \(n\), are determined by \(Z_m\) in every finite model if and only if the Schur expansion of \(P\) has support on partitions with at most \(m\) parts. A failure is witnessed by two matrix labellings of the same finite directed multigraph with identical full \(Z_m\), not just a finite truncation of it. The same criterion holds for the \(d\) quotient eigenvalues of strictly positive rational stochastic \((d+1)\times(d+1)\) matrices. The latter witnesses can have every edge invertible; a separately qualified strongly connected version is below.

In particular the smallest universal number of replicas for \(e_r\) is \(r\) for \(1\le r\le d\), for \(s_\lambda\) it is \(\ell(\lambda)\), and for \(\det^p\) with \(p\) a positive integer it is \(d\), because \(\det^p=s_{(p^d)}\). In the stochastic case “quotient” removes one forced eigenvalue \(1\), so the top determinant still needs \(d\) replicas rather than \(d+1\). A statistic of the full stochastic spectrum can first be specialized at that forced \(1\) and then tested by the quotient criterion.

## Sufficiency: Cauchy gives the visible Schur traces

For each \(n\), Cauchy's identity expands the kernel \(\prod_{a,i}(1-s_a z_i)^{-1}\) as \(\sum_\lambda s_\lambda(s)s_\lambda(z)\), with \(\ell(\lambda)\le\min(m,d)\). The Schur polynomials in \(m\) variables of each degree are a basis of the symmetric polynomials of that degree. Thus the visible exact statistics are the indicated Schur sums, by change of basis at each finite total degree. Repeated eigenvalues pose no issue. At fixed spatial multi-index \((k_a)_a\), the coefficient has \(t\)-series \(\operatorname{tr}(T(I-tT)^{-1})\) for the block transfer with edge term \(E_{j,i}\otimes\bigotimes_a\operatorname{Sym}^{k_a}(A_e)\) on \(i\to j\). The block product and trace allow exactly the based closed walks and couple all orders to that one walk. This is a representation, not an efficiency claim.

## Necessity: balanced actual loop multiplicities at every length

Choose a shape of length \(\ell>m\) with nonzero coefficient in \(P\), and put \(e=d-\ell\). Fix a rational \(\tau>1\), and choose rational \(0<x_1<y_1<\cdots<x_d<y_d<1/(d+1)\) with \(y_i=\tau x_i\); the remaining choice of \(x\) is made below. Give \(x_i,y_i\) pair weights \(W_i(x_i)=1,W_i(y_i)=\tau^{-e}\). A vector of choices \(\epsilon\in\{0,1\}^d\) gives \(z_i^\epsilon\in\{x_i,y_i\}\) and sign \(\sigma(\epsilon)=(-1)^{\sum_i\epsilon_i}\).

For each choice \(\epsilon\) and permutation \(\pi\) of \(\{1,\ldots,d\}\), take a vertex with
\[
 b(\epsilon,\pi)=C\prod_{i=1}^dW_i(z_i^\epsilon)(z_i^\epsilon)^{d-\pi(i)}
\]
actual parallel self-loops, all carrying the same diagonal matrix with spectrum \(z^\epsilon\). A common positive integer \(C\) clears all denominators, so every multiplicity is a positive integer. Place the vertex in the first model if \(\sigma(\epsilon)\operatorname{sgn}(\pi)=+1\), in the second otherwise. The unique row \(i\) with \(d-\pi(i)=e\) allows flipping just its choice \(x_i\leftrightarrow y_i\), preserving \(W_i(z_i)z_i^e\) and reversing the sign. This involution pairs the models' vertices and all loop counts. Label matched vertices and edges identically to obtain a single common underlying unweighted multigraph. Each state contributes \(b^n\) based walks of length \(n\), each with spectrum \(((z_i^\epsilon)^n)_i\). No signed or probability weights are used in counting walks.

For any partition \(\mu\) of length at most \(d\), write \(k_j=\mu_j+d-j\). On expanding over \(\pi\), the signed difference of length-\(n\) Schur sums is
\[
 C^n\sum_\epsilon\sigma(\epsilon)\prod_i W_i(z_i^\epsilon)^n
   \det[((z_i^\epsilon)^n)^{d-j}]_{i,j}
   s_\mu((z_i^\epsilon)^n)
 =
 C^n\det\!\left[x_i^{n k_j}\bigl(1-\tau^{n(k_j-e)}\bigr)\right]_{i,j}.
\]
The first determinant expands the loop counts, the Schur bialternant changes its powers to \(k_j\), and multilinearity in rows sums the \(x/y\) choices. The coordinates for different rows are strictly separated, so the ordinary bialternant quotient is legitimate.

If \(\ell(\mu)\le m\), some tail value \(d-j=e\) occurs with \(\mu_j=0\): indeed \(j=d-e=\ell>m\). This is a zero column for every \(n\ge1\). Hence \(Z_m\) agrees in every degree at every length by Cauchy. For the selected shape of length \(\ell\), no exponent equals \(e\), as its first \(\ell\) exponents exceed \(e\) and the rest are smaller than \(e\). At \(n=1\) the surviving alternants in the difference for \(P\) have pairwise disjoint monomial supports, since distinct partitions have distinct strictly decreasing exponent lists. The selected shape has nonzero scalar multiplier, so the \(P\)-difference is a nonzero polynomial in \(x_1,\ldots,x_d\). Choose rational \(x\) avoiding its zero set in the nonempty open region of the strict inequalities above. This witnesses failure at \(n=1\) even though the entire measured series coincides. For a single target Schur shape one can additionally take \(x_i=a\rho^{i-1}\) for rational \(\rho>\tau\) and small rational \(a>0\); the remaining alternant is a Vandermonde on the distinct nodes \(\rho^{n k_j}\) for each \(n\), so the target differs at every length.

**Stochastic realization.** In \(\mathbb R^{d+1}\) let \(J=\mathbf1\mathbf1^\top/(d+1)\), and use the rational orthogonal basis \(v_j=(1,\dots,1,-j,0,\dots,0)\) of \(\mathbf1^\perp\), with \(j\) initial ones for \(1\le j\le d\). Its rank-one orthogonal projections \(P_j\) are rational. Replace every diagonal loop matrix by \(A=J+\sum_i z_i^\epsilon P_i\). It is rational, row stochastic, symmetric and invertible, with eigenvalues \(1,z^\epsilon\). All entries are strictly positive since the perturbation has operator norm \(\max z_i^\epsilon<1/(d+1)\). The extra eigenvalue contributes the known common replica factor \(\prod_a(1-s_a)^{-1}\), so the same conclusions hold. To obtain strong connectivity, on the matched vertex set add the same directed connector cycle with matrices \(\mathbf1\eta^\top\), where \(\eta\) is a fixed positive rational probability vector different from uniform. Any closed product using a connector has rank exactly one and remains row stochastic, so it contributes the same spectrum \((1,0,\ldots,0)\) on both sides, with the same count. The nonuniform reset does not commute with a loop matrix: \(A\mathbf1\eta^\top=\mathbf1\eta^\top\) but \(\eta^\top A\ne\eta^\top\), since the unique stationary vector is uniform. This version can be noncommuting but its added edges are singular. The invertible construction above has separate loop components and does not assert joint strong connectivity and invertibility.

**Optional consequence: fixed-length unlabelled spectra.** For \(m=d\), the data determine the multiset of eigenvalue multisets on all based walks of a fixed length \(n\), without assigning them to particular walks. The number \(N\) of such walks is observed in degree zero. Put \(a_w=(e_1(z(w)),\ldots,e_d(z(w)))\); for indeterminates \(y_1,\ldots,y_d\), the visible symmetric sums supply \(\sum_w (y\cdot a_w)^k\) for \(k=1,\ldots,N\), using total spatial degree at most \(dN\). Newton identities give \(\prod_w (X-y\cdot a_w)\), whose monic linear factors in the polynomial ring recover the multiset of \(a_w\)'s with multiplicities. Each \(a_w\) specifies the characteristic polynomial. The case \(N=0\) is immediate; the same argument applies after the stochastic normalization. The determinant counterexample for \(m<d\) proves sharpness for this multiset identification as well. This is an identifiability statement, not an efficient or stable reconstruction claim.

## Prior inputs and exact increment

The Schur basis, bialternant, Cauchy formula and Newton identities are classical: [Macdonald, second ed., Chapter I §§2–4, notably (3.1) and (4.3)](https://academic.oup.com/book/52932/chapter-abstract/421958234). These already yield the visibility/upper direction and the finite-multiset inference above; they do not by themselves realize an invisible shape through nonnegative integer walk counts on a fixed common graph at all lengths. The one-order block trace is the mechanism of the [prior cross-order integer note](https://github.com/Destopirow/open-math-notes/tree/ca400f16343be751870fd1865a32ac5931ae71ad/integer-matrix-cross-order-zeta); the [prior constant-determinant \(SL_2\) decoder](https://github.com/Destopirow/open-math-notes/tree/ad8fad6652eebac508d9a8280edfe843a797ca06/sl2-zeta-primitive-spectral-decoder) and its one-length differing-determinant example address different data. [Morris, arXiv:1905.00749v1](https://arxiv.org/abs/1905.00749v1) uses a Fredholm determinant to approximate a norm-weighted pressure from a given matrix family, not these inverse questions for the unweighted same-walk trace observation. No general new tensor functor, algorithmic complexity lower bound, or historical priority claim. The proved increment is precisely the finite, positive, common-history, all-length witness for the sharp converse. An independently checked example with two history states and three edges and its volume pressures are in the [separate all-length ladder supplement](ALL-LENGTH-LADDER.md).

## Exact finite replay

Run `node audit-same-walk-replica-schur.js` (no packages) for independent BigInt coefficient checks of the replica collision, targeted elementary symmetric functions and the three-edge ladder. It does not replace the proof.

[Application to quantum channels](../spectral-entanglement-breaking-boundaries/): three same-walk spectral factors are necessary and sufficient for an anonymous entanglement-breaking count in a shared Pauli basis. An independent companion separates direct indices for unital isospectral single channels.
