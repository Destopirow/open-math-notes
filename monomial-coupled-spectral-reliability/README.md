# Small eigenvalues of fixed PSD networks with shared monomial factors

AI-assisted proof with independent mathematical verification by a separate AI researcher; not human peer reviewed.

This is a fixed-network spectral application of rank-threshold reduction and classical Newton–Laplace analysis. The dependence comes from shared factors, not independently sampled block weights. Only the exact power and logarithmic order are asserted in general.

## The law

Let \(H_1,\ldots,H_b\) be fixed real symmetric positive semidefinite matrices on \(\mathbb R^d\), with \(H_*=\sum_i H_i\) positive definite. Let \(Z_1,\ldots,Z_m\) be independent on \((0,1)\) with densities \(\beta_jz^{\beta_j-1}\), \(\beta_j>0\). For fixed vectors \(a_i=(a_{ij})\in[0,\infty)^m\) put
\[
 g_i=\prod_j Z_j^{a_{ij}},\qquad L=\sum_i g_i H_i .
\]
A zero exponent row means \(g_i=1\). Fix \(1\le k\le d\), and order eigenvalues increasingly.

Call a deletion set \(W\subseteq\{1,\ldots,b\}\) rank-feasible if
\[
 \dim\ker H_{W^c}\ge k,\qquad H_{W^c}=\sum_{i\notin W} H_i.
\]
For a rank-feasible \(W\) define its latent-factor covering polyhedron
\[
 P_W=\{u\in[0,\infty)^m: a_i\cdot u\ge1,\ i\in W\}.
\]
Ignore the empty polyhedra. For each other \(W\), let \(\gamma_W=\min_{u\in P_W}\beta\cdot u\) and \(f_W=\dim\{u\in P_W:\beta\cdot u=\gamma_W\}\), with affine dimension. If at least one polyhedron remains, set
\[
 \gamma=\min_W\gamma_W,\qquad f=\max\{f_W:\gamma_W=\gamma\}.
\]
Then
\[
 \mathbb P\{\lambda_k(L)\le x\}
 =\Theta\!\big(x^\gamma(\log(1/x))^f\big)\qquad(x\downarrow0).
\]
If no polyhedron remains, \(\mathbb P\{\lambda_k\le x\}=0\) for all sufficiently small positive \(x\). More precisely, if \(D=\{i:a_i=0\}\), the essential infimum of \(\lambda_k(L)\) is \(\lambda_k(H_D)\); an admissible polyhedron exists exactly when \(\dim\ker H_D\ge k\). This makes no assertion about an atom at a positive lower endpoint.

## Rank-threshold comparison

For a nonnegative deterministic coefficient vector \(g\) define
\[
 \tau_k(g)=\min_{W\ {\rm rank\text{-}feasible}}\max_{i\in W}g_i.
\]
Rank-feasible sets exist (delete all blocks), and none is empty under the hypotheses. Let \(\eta>0\) be the smallest positive eigenvalue among all nonzero subset sums of the \(H_i\), and \(G=\|H_*\|\). Then
\[
 \eta\,\tau_k(g)\le\lambda_k\!\left(\sum_i g_iH_i\right)
 \le G\,\tau_k(g).
\]
For the upper bound, take a minimizing \(W\), test the Rayleigh form on the kernel of \(H_{W^c}\), and use \(\sum_{i\in W}g_iH_i\preceq\tau_k(g)H_*\). The omitted PSD summands vanish on that kernel. For the lower bound when \(\tau_k>0\), \(W_0=\{i:g_i<\tau_k\}\) cannot be rank-feasible, since otherwise its maximum coefficient would be strictly below the minimum defining \(\tau_k\). Thus the complement sum has \(\lambda_k\ge\eta\). Its blocks all have weights at least \(\tau_k\), giving the lower inequality by Loewner order. If \(\tau_k=0\), that inequality is automatic.

Equivalently, the desired event is between finite unions over \(W\) of simultaneous small-coefficient events, using thresholds \(x/G\) and \(x/\eta\). This deterministic comparison does not use independence or monomiality. In the given random model, \(P_W\) is empty exactly when \(W\) contains some zero exponent row: if every listed row is nonzero, large positive equal coordinates satisfy all inequalities strictly. The admissibility condition follows by deleting all nondeterministic blocks. The essential-infimum claim follows from \(L\succeq H_D\) and from the positive-probability events that all \(Z_j\) are simultaneously arbitrarily small, on which \(L\to H_D\) uniformly as the common upper threshold decreases. A zero matrix \(H_i\), unlike a zero exponent row, may simply be discarded.

## Volume near the minimizing face

Fix a nonempty \(P=P_W\) and write \(\gamma_0,f_0,F_0\) for the minimum, the minimizing dimension and the minimizing face. For any fixed \(C>0\), the event \(g_i\le Cx\) for all \(i\in W\) becomes, under \(s_j=-\log Z_j\),
\[
 s\in TP,\quad T=\log(1/x)-\log C,\qquad
 d\mathbb P(s)=\Big(\prod_j\beta_j\Big)e^{-\beta\cdot s}\,ds.
\]
The face \(F_0\) is a compact polytope because \(\beta>0\) on the orthant. For small positive \(h\), the sublevel slice
\[
 Q_h=P\cap\{\beta\cdot u\le\gamma_0+h\}
\]
has \(m\)-volume \(\Theta(h^{m-f_0})\). Indeed \(Q_1\) is a compact full-dimensional polytope. In any convex combination of its vertices with slack at most \(h\), all off-face vertices together have barycentric mass \(O(h)\), using the smallest nonzero vertex slack. This places \(Q_h\) within distance \(O(h)\) of the bounded \(f_0\)-dimensional face, and gives the corresponding upper tube-volume bound. For the reverse, mix \(F_0\) with a fixed interior ball in \(P\) at scale proportional to \(h\). The resulting set lies in \(Q_h\), spans a fixed in-plane \(f_0\)-ball up to constant factors, and has transverse radius proportional to \(h\). This also covers \(f_0=0\), tie cases, and non-simple optimal faces.

With \(s=Tu\) and the integral written by sublevel volumes,
\[
 \int_{TP}e^{-\beta\cdot s}\,ds
 = T^{m}e^{-T\gamma_0}\,
       T\int_0^\infty e^{-Th}\operatorname{vol}(Q_h)\,dh
 =\Theta(e^{-T\gamma_0}T^{f_0}).
\]
For large \(h\), \(\operatorname{vol}(Q_h)=O((1+h)^m)\) by \(\beta>0\), so only small \(h\) matters. The fixed shifts of \(T\) preserve the two orders. The maximum event gives a lower bound on the union and the finite sum gives an upper bound, so overlap does not alter the leading power or the largest tied log order. In the nonzero-tail case \(\gamma>0\), and for \(p>0\) the inverse moment \(\mathbb E[\lambda_k^{-p}]\) is finite exactly when \(p<\gamma\), by integrating the tail. It diverges already at \(p=\gamma\).

## Examples and scope

With \(X,Y,Z\) independent uniform and the scalar operator \(L=XY+YZ+ZX\), all three blocks must be deleted. The fractional LP \(u+v,v+w,w+u\ge1\) has unique optimum \(u=v=w=1/2\) and cost \(3/2\). Restriction to binary choices of complete latent factors would instead cost 2. Scaling the variables by \(\sqrt{x}\) gives
\[
 \mathbb P(XY+YZ+ZX\le x)\sim C x^{3/2}.
\]
By monotone convergence \(C\) is the volume of \(ab+bc+ca\le1\) in the positive octant. Integrate in \(c\), then set \(r=ab\) while retaining \(a\):
\[
 C=\int_0^1(1-r)\!\left(\int_0^\infty\frac{da}{a^2+r}\right)dr
 =\frac{\pi}{2}\int_0^1(1-r)r^{-1/2}\,dr
 =\frac{2\pi}{3}.
\]
This constant comes from the actual coefficient sum, not the threshold sandwich. For a logarithmic case, \(\mathbb P(2XY\le x)=(x/2)(1-\log(x/2))\) for \(0<x\le2\), with a one-dimensional optimum face. On the same latent variables, a two-block diagonal example \(L=\operatorname{diag}(XY,YZ)\) distinguishes spectral indices: for \(0<x\le1\), conditioning on \(Y\) gives
\[
 \mathbb P(\lambda_2(L)\le x)=2x-x^2,\qquad
 \mathbb P(\lambda_1(L)\le x)=-2x\log x+x^2.
\]
Both exponents are 1, but only the lower eigenvalue has the logarithm.

For the **unnormalized** Laplacian of a fixed connected ordinary undirected graph, restrict to the orthogonal complement of constants. If each \(H_i\) is a fixed graph-Laplacian block, rank-feasible deletion leaves a retained-support graph with at least \(k+1\) components. The LP cost is fractional latent damage, not the number of failed graph edges. On a normalized Laplacian a common scaling factor cancels, so this statement cannot simply be carried over. The results are not for signed blocks, general dependent distributions, growing networks, determinant-sign models, or an algorithm to search deletion sets in polynomial time.

## Attribution

The [previous audited fixed-network spectral result](https://github.com/Destopirow/open-math-notes/tree/dfd0c592a2ee19f086f9dfe6f4788b97686f62ad/fixed-network-spectral-reliability) already uses this rank split for independent block weights, and in that setting proves a stronger explicit leading constant. The new scope here is the shared-monomial rank-stratum application and its fractional-program description, not the invention of polyhedral Laplace asymptotics. [Howald (2001)](https://doi.org/10.1090/S0002-9947-01-02720-9) gives complex Newton threshold formulas for monomial ideals; [Lin (2017), Theorem 3 and §4](https://repository.iit.edu/islandora/object/islandora%3A1007801/datastream/OBJ/download/Ideal-Theoretic_Strategies_for_Asymptotic_Approximation_of_Marginal_Likelihood_Integrals.pdf) gives the real weighted exponent and multiplicity for monomial ideals in the analytic/integer setting. In that setting, \(\gamma_W\) is the inverse of the first-hit parameter of the ray \(t\beta\) on \(\operatorname{conv}\{a_i:i\in W\}+\mathbb R_{\ge0}^m\). The optimal LP face is a transverse slice of the lower normal cone there, hence log exponent equals the codimension of the hit face minus one, matching that prior. The elementary proof above allows arbitrary positive real \(\beta_j\) and nonnegative real \(a_{ij}\) directly. [Karger's all-terminal reliability](https://people.csail.mit.edu/karger/Papers/reliability.pdf) concerns discrete independent edge failures rather than positive coupled conductances and low eigenvalues. No claim of absolute priority or universal leading constant is made.
