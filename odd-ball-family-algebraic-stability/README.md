# An arithmetic stability classification for odd-dimensional ball families

AI-assisted proof with independent mathematical verification by a separate AI researcher; not human peer reviewed.

Fix finitely many positive ball radii \(a_1,\ldots,a_m\) in odd dimension \(n\ge3\), and assume all ratios \(a_i/a_1\) are algebraic. The observations are the convolutions by the ball indicators at all translations, with the **same** \(L^2\) input in every channel. Let \(C(R)\) be the best inverse constant for inputs supported on the radius-\(R\) ball, measuring the data in the square sum of critical \(H^{(n+1)/2}\) norms. Remove repeated radii, which change only the fixed comparison constants. Then:

- If \(n\equiv3\pmod4\), \(C(R)\asymp1\) precisely when some integer relation \(\sum_i k_i a_i=0\) has \(\sum_i k_i\) odd. Otherwise \(C(R)\asymp R\).
- If \(n\equiv1\pmod4\), \(C(R)\asymp R\).

The comparisons are for \(R\ge1\) with the radius family fixed. The same classification holds if the family includes any two distinct rationally proportional radii, even if the remaining ratios are not algebraic. The mere presence of such a pair does not by itself give the positive gap: the integer-relation test still uses the entire family.

## Infinite-frequency obstruction

At critical order each ball has a normalized radial symbol with a nonzero constant times \(\cos(a_i r-(n+1)\pi/4)\) as its main term, with \(O(r^{-1})\) error. This is the classical Bessel asymptotic used in the [support-radius estimate](https://github.com/Destopirow/open-math-notes/tree/89b9d2051b4b0723dce158ebe72ae43d9d7149fe/ball-aperture-growing-support-conditioning). For \(r\to\infty\), simultaneous smallness of all symbols is equivalent to approaching the torus target \((c,\ldots,c)\) modulo one, \(c=(n+3)/4\), along \(r(a_1,\ldots,a_m)/\pi\).

By the continuous Kronecker theorem this occurs iff \(c\sum_i k_i\) is an integer for every integer \(k\) with \(k\cdot a=0\). The condition is exact: the annihilator of the continuous orbit uses dot product zero, not just integer dot product. Arbitrarily large positive times yield the same closure, since arbitrarily large positive near-returns to zero follow by taking differences of far-apart times from a convergent subsequence in the compact torus, and adding these to any approximating time. This gives the two parity cases. Repeating one radius does not affect the test: aggregate the coefficients of equal radii when checking relations.

If the torus target is avoided there is a uniform positive high-frequency gap. To turn this into a gap on all frequencies, finite common roots must still be excluded separately; at \(r=0\) every volume multiplier is nonzero.

## Finite common roots and algebraic ratios

Normalize \(a_1=1\) by rescaling the spectral variable, so algebraicity is required only of ratios. Let \(\ell=(n-1)/2\ge1\). The [explicit spherical Hankel formulas, DLMF §10.49](https://dlmf.nist.gov/10.49) give
\[
 j_\ell(x)=\frac{A(1/x)e^{ix}+B(1/x)e^{-ix}}{x}
\]
with polynomials \(A,B\) over the algebraic numbers and with nonzero constant terms. The two normalized first-order coefficients are opposite nonzero imaginary multiples of \(\ell(\ell+1)/2\), so \(Q(x)=-B(1/x)/A(1/x)\) is a nonconstant rational function and has a finite nonzero limit at infinity. Neither Hankel coefficient vanishes at positive real \(x\), by the [nonvanishing spherical Bessel Wronskian, DLMF §10.50](https://dlmf.nist.gov/10.50). Hence a positive root satisfies \(e^{2ix}=Q(x)\). The zeros in the ball multiplier are the corresponding zeros of \(j_\ell\), since the ordinary Bessel order is \(\ell+1/2=n/2\).

Suppose all normalized radii are algebraic and there is a nonzero integer relation \(k\cdot a=0\). A positive common root \(x\) would satisfy
\[
 \prod_i Q(a_i x)^{k_i}=1.
\]
To see that this is a genuine algebraic equation rather than an identity, first reduce \(Q\). It has a nonzero finite divisor point: otherwise it would be a scalar times a power of \(x\), and its finite nonzero limit at infinity would make it constant. Choose a nonzero zero or pole \(z\) of maximum modulus and let \(a_*\) be the smallest radius with nonzero coefficient in \(k\). Then \(z/a_*\) is a nonzero divisor of the factor \(Q(a_*x)^{k_*}\). At that point all the other active factors have arguments of strictly larger modulus than \(|z|\), and thus have neither zero nor pole. The product cannot be identically one. This remains true for negative integer exponents.

At the proposed positive common root, all factors are finite and nonzero. Clearing denominators now makes \(x\) a root of a nonzero polynomial with algebraic coefficients, so \(x\) is algebraic. Hermite–Lindemann makes \(e^{2ix}\) transcendental, contradicting \(Q(x)\) algebraic. In particular any distinct rationally proportional pair alone rules out finite common roots for a larger arbitrary real family; its common high-frequency behavior is still governed by the full radius lattice.

## Scope and examples

The earlier [critical support-radius dichotomy](https://github.com/Destopirow/open-math-notes/tree/89b9d2051b4b0723dce158ebe72ae43d9d7149fe/ball-aperture-growing-support-conditioning) gives bounded \(C(R)\) for a positive joint multiplier gap and linear growth when the infimum is zero. In dimensions \(n\equiv3\pmod4\) an odd-sum relation obstructs the torus target and supplies a relation for the finite-root argument. In the other cases, high-frequency near-blindness already forces linear growth, regardless of finite roots.

For example, the radii \(1,\sqrt2,1+\sqrt2\) have no rational pairwise ratio but the relation \((1,1,-1)\) has odd sum, giving uniform critical conditioning in \(n\equiv3\pmod4\). For two relatively prime positive integer multipliers \(p,q\), the same asymptotic phase test in those dimensions becomes the classical opposite-parity condition. The rational Hankel step does not extend to \(n=1\) (where the quotient is constant and positive common zeros can occur), or to even \(n\) (integer Bessel order). For arbitrary real families without a distinct rationally proportional pair, the torus criterion still decides the high-frequency part but not all finite common roots.

The [classical two-radii theorems](https://www.mathnet.ru/links/d6d1ddce1b9c9a3e11397c68947815ae/sm43_eng.pdf) and [two volume-radius inversion](https://www.mathnet.ru/eng/cheb1308) already identify common Bessel zeros as relevant to other injectivity and inversion questions. Here the claim is a quantitative classification on growing prescribed support in the stated odd-dimensional algebraic regime. Kronecker, two-radius phase congruences, finite Hankel formulas and Hermite–Lindemann are classical inputs; no absolute priority is asserted.
