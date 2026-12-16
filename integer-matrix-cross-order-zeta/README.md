# Rationality of a cross-order symmetric-power trace series

Let \(A_1,\dots,A_m\in M_d(\mathbb Z)\), \(d,m\ge1\), and let \(R\) denote their joint spectral radius. Repeated matrices may occur as different letters. For \(k\ge0\) put \(S_k=\sum_a\operatorname{Sym}^k(A_a)\), so \(S_0=m\). Define the formal two-variable series
\[
F(s,t)=\sum_{k\ge0}s^k a_k(t),\qquad
a_k(t)=\frac{d}{dt}\log\det(I-tS_k)^{-1}
      =\operatorname{tr}\bigl(S_k(I-tS_k)^{-1}\bigr).
\tag{1}
\]
This is a sum of **logarithmic derivatives** of fixed-order zeta functions, not a claim about a single infinite determinant.

**Theorem.** If \(R\le1\), then \(F(s,t)\) is rational. If \(R>1\), \(F\) satisfies no nonzero linear differential equation in \(t\) with coefficients in \(\mathbb Q(s,t)\) (indeed \(\mathbb C(s,t)\)). In particular it is not rational, algebraic, or bivariate D-finite in the second case. The original nonnegative-integer case and the signed extension below use the same rationality proof. No exact formula or new algorithm to evaluate an expanding joint spectral radius is asserted.

## 1. Two coefficient descriptions

For a word \(w=(a_1,\ldots,a_n)\), write \(A_w=A_{a_n}\cdots A_{a_1}\), in application order. Multiplicativity of \(\operatorname{Sym}^k\) gives \(\operatorname{tr} S_k^n=\sum_{|w|=n}\operatorname{tr}\operatorname{Sym}^k(A_w)\). For any \(B\), the eigenvalues of its symmetric powers are the degree-\(k\) monomials in its eigenvalues with algebraic multiplicity; triangularize \(B\) to see this, without assuming it diagonalizable. Therefore, in \(\mathbb Q[[s,t]]\),
\[
 F(s,t)=\sum_{n\ge1}t^{n-1}\sum_{|w|=n}\det(I-sA_w)^{-1}.
 \tag{2}
\]
Each identity is coefficientwise; there is no assertion of joint analytic convergence. In (1) we can also regard each \(a_k(t)\) as a rational function, regular at \(t=0\).

## 2. The cyclotomic denominator when \(R\le1\)

Repeating a word \(w\) shows \(\rho(A_w)\le R^{|w|}\) by the ordinary spectral radius formula and the definition of \(R\). Thus every algebraic-integer eigenvalue \(\alpha\) of every product has all its conjugates in \(|z|\le1\), and degree at most \(d\). A direct form of Kronecker's argument: all positive powers of \(\alpha\) have degree at most \(d\) and monic integer minimal polynomials with uniformly bounded coefficients by the elementary symmetric formulas. This leaves finitely many possible powers, so \(\alpha=0\) or a root of unity.

Let
\[
D_d(s)=\prod_{\varphi(r)\le d}\Phi_r(s)^{\lfloor d/\varphi(r)\rfloor}.
\]
This product is finite: \(r\le2d^2\) follows from \(\varphi(r)^2\ge r/2\), seen by applying \(\varphi(p^j)^2/p^j=p^{j-2}(p-1)^2\) to the prime factors. Each \(\det(I-sA_w)\) divides \(D_d(s)\), with the unit sign immaterial and \(D_d(0)\ne0\). Indeed the cyclotomic multiplicity is bounded by the total degree of the characteristic polynomial, and the zero eigenvalues contribute no factors. Formula (2) now shows that \(D_d(s)F(s,t)\) is polynomial in \(s\) of degree at most \(\deg D_d\). Each coefficient of that polynomial is a finite linear combination of rational \(a_k(t)\) by (1). Thus \(F\) is rational. This proof allows unbounded polynomial growth of words and nontrivial Jordan blocks; it does not give a polynomial-size expression in the input dimension.

## 3. Expanding products give new poles and no \(t\)-ODE

First suppose the matrices are nonnegative. The symmetric powers have nonnegative entries in the natural orbit-sum basis. Take any coordinatewise strictly positive \(u,v\). The sum \(\sum_{|w|=n}(u^\top A_wv)^k\) is their lifted row/column pairing in \(S_k^n\); since those lifted probes are strictly positive, its \(n\)-th root tends to \(\rho(S_k)\), by comparison with the entry-sum norm of the nonnegative matrix and by Gelfand's formula. Similarly \(u^\top A_wv\) is comparable to the entry sum of \(A_w\) up to constants independent of \(w\). Bounding the sum between its maximal term and \(m^n\) times that term gives
\[
 R^k\le\rho(S_k)\le mR^k\qquad(k\ge1).
\tag{3}
\]
In particular if \(R>1\), the spectral radii of the lifts are unbounded.

**Extension to signed integer matrices.** Work at even order \(2k\) in the symmetric subspace of the full tensor power with its ordinary inner product, and put \(v_*=\sum_i e_i^{\otimes 2k}\). Then
\[
 v_*^\top S_{2k}^n v_*=\sum_{|w|=n}\sum_{i,j}(A_w)_{ij}^{2k}.
\]
Every summand is nonnegative. By norm equivalence the \(n\)-th root of \(\max_{w,i,j}|(A_w)_{ij}|\) tends to \(R\), while the \(n\)-th root limsup of the probe is at most \(\rho(S_{2k})\) by Gelfand's formula. Hence \(\rho(S_{2k})\ge R^{2k}\), enough for unbounded lift radii without a positive real Perron eigenvalue. Section 2 did not need nonnegativity, so the integer dichotomy holds also with signs.

At any strict record radius \(\rho(S_k)>\max_{i<k}\rho(S_i)\), choose an eigenvalue \(\lambda\) of modulus \(\rho(S_k)>0\). Then \(p=1/\lambda\) is a pole of \(a_k\) and cannot be a pole of any lower \(a_i\), by their smaller spectral radii. Indeed \(a_k=-\partial_t\log \det(I-tS_k)\), so its residue at \(p\) is the negative of the algebraic multiplicity, never zero; a repeated eigenvalue increases the absolute residue. Nonreal poles cause no difference. Unbounded radii ensure infinitely many distinct strict records (over **all** orders, even if only even orders were used to prove unboundedness).

For any series with rational \(t\)-coefficients, infinitely many first-occurring finite poles preclude a linear ODE in \(t\). To see this, clear denominators of a purported equation and divide its polynomial coefficients by their maximal common power of \(s\). In the coefficient of \(s^k\), the operator coefficients at \(s=0\) act on \(a_k\), and all other terms involve only lower \(a_i\). Let \(j\) be the largest \(t\)-derivative order with nonzero operator coefficient at \(s=0\). At any pole first occurring in \(a_k\), lower-order coefficients in the series and their derivatives are analytic. Absent a zero of this leading polynomial coefficient, the \(j\)-th derivative of \(a_k\) has strictly higher pole order than all remaining terms, an impossibility. Thus the polynomial would have infinitely many zeros. Coefficient extraction uses just rational functions expanded near \(t=0\); no choice of nonzero numerical \(s\) or analytic continuation of \(F\) is needed. The integer assumption is essential for the low side: the rational scalar \(A=1/2\) already has poles \(2^k\), despite \(R=1/2\).

## 4. Exactly the closed edge-path version

For a finite directed graph supporting a matrix \(A_e\) on each edge \(e:i\to j\), take \(B_e=E_{j,i}\otimes A_e\). Here the matrix unit acts from source \(i\) to target \(j\). Products in application order are zero for illegal edge words. On a composable path from \(i\) to \(j\) the product equals \(E_{j,i}\otimes A_w\). If open, its square is zero, and if closed, its only potentially nonzero block is \(A_w\). Hence \(\det(I-sB_w)=1\) on all illegal or open words. On a closed path it is \(\det(I-sA_w)\).

Let \(F_{\rm cl}\) be (2) summing only closed edge paths, **with a starting state/order counted** as in an ordinary trace, not modulo cyclic rotation and not deduplicated by labels. Let \(B\) be the adjacency matrix counting individual parallel edges. For \(m\) graph edges,
\[
 F_B^{\rm lift}(s,t)-F_{\rm cl}(s,t)
 =\frac{m}{1-mt}-\operatorname{tr}\bigl(B(I-tB)^{-1}\bigr),
\tag{4}
\]
where \(F_B^{\rm lift}\) is (1) for the unrestricted family \((B_e)\). The difference is rational and independent of \(s\), since each illegal/open word contributed 1 in (2). Thus the same dichotomy applies to \(F_{\rm cl}\), with the joint spectral radius of \((B_e)\), equivalently the maximum-product growth over composable edge paths (zero when no path exists at that length). This is not a trace formula for arbitrary accepted words from specified initial/terminal states. It is also not the model in which one first sums over all hidden paths with a given label word and then takes a power of that sum. Such a model uses genuinely different per-letter matrices, and nondeterministic paths need not be counted once per word.

## Prior work and claim boundaries

- Fixed-order lift and approximation are classical: [Blondel–Nesterov, Theorem 3, arXiv:math/0407485](https://arxiv.org/abs/math/0407485), [Jungers–Protasov, Section 2](https://doi.org/10.1137/090777906), and [Ogura–Martin, arXiv:1401.3026v2](https://arxiv.org/abs/1401.3026v2). In particular even-order lifting and the \(p\)-radius limit are not claimed new. The finite-dimensional rational zeta determinant at each fixed order has the classical [Bowen–Lanford](https://people.math.harvard.edu/~knill/history/lanford/papers/BowenLanford.pdf) trace-determinant form. [Morris, arXiv:1905.00749](https://arxiv.org/abs/1905.00749) gives related fixed-parameter matrix-pressure Fredholm determinants under a different model and hypotheses.
- [Bell–Coons–Hare, arXiv:1410.5519v1](https://arxiv.org/abs/1410.5519v1) already analyze tame signed integer semigroups, whose product eigenvalues are roots of unity or zero; the low-side spectral characterization itself is not novel. Prior use of coefficient poles to test bivariate D-finiteness includes [Bousquet-Mélou–Rechnitzer](https://doi.org/10.1016/S0196-8858(02)00553-5) and [Rechnitzer, arXiv:math/0406450, Theorem 15](https://arxiv.org/abs/math/0406450). That theorem tests D-finiteness in the **series-index variable** using pole accumulation, not the \(t\)-ODE in the coefficient variable here.
- [Jungers–Protasov–Blondel, *Efficient algorithms for deciding the type of growth of products of integer matrices*, 2008](https://doi.org/10.1016/j.laa.2007.08.001) already decide \(R>1\) in polynomial time for nonnegative integer matrices. The criterion above transfers that existing threshold decision to rationality for this series; no comparable complexity claim is made for signed inputs or symbolic expression construction.
- The result is the dichotomy for this specific **cross-order** series, not a solution about the original ATG resource, a general dynamical zeta rationality theorem, an identification with graph-group zeta, nor an exact computation of \(R>1\). It is not an assertion about arbitrary complex-valued weighted path moments or a series after setting \(s=t\).

Developed with AI assistance, with an independent AI proof check that also verified the signed extension; not peer reviewed.

## Reproducibility

See the [independent audit](AUDIT.md) and run `node audit-symmetric-power-capacity.js` for exact finite checks of the two coefficient descriptions and the closed-edge-walk correction. The script does not substitute for the general proof.

**Complementary stochastic result.** [The two-state signed-quotient criterion](../two-state-stochastic-cross-order-zeta/) detects recurring contraction through an (s)-ODE obstruction in a different model and variable direction. No identification with the integer case is asserted.
