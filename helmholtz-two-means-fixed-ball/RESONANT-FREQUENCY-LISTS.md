# Finite resonant lists, and how an additional frequency repairs them

In the plane, keep the center of the reference disk registered. The data here are **signed angular means of complex Fourier shells**, not means of their magnitudes. Use \(R=1\) by rescaling and let \(A_k(r)=rJ_1(kr)/k\), so the datum is the average of \(A_k(\rho)\). A finite list that contains at least one root frequency \(J_1(k)=0\) behaves as follows:

- If every frequency is a root, there are arbitrarily near-disk, smooth, strictly positively curved, centrally symmetric non-disks with **exactly the same data** as the disk at all frequencies.
- If the list also contains a nonroot, that frequency and any one root frequency already give the fixed-disk square-root radial \(L^2\) upper bound.

There is no classification here of lists containing only nonroots, no uniformity in list size or spacing, and no implication of a collision for the complete complex shells.

## Why an all-root list fails

Remove repeated frequencies and write \(\lambda_i=k_i^2\), \(i=1,\ldots,m\). At a root, \(A_{k_i}(1)=0\) and \(A_{k_i}'(1)=J_0(k_i)\ne0\). Normalize \(y(z;\lambda_i)=A_{k_i}(1+z)/A_{k_i}'(1)\). It solves
\[
 y''=(1+z)^{-1}y'-\lambda_i y,\quad y(0)=0,\quad y'(0)=1.
\]
If \(y(z;\lambda)=\sum_{r\ge0}a_r(\lambda)z^r\), then
\[
 (r+2)(r+1)a_{r+2}
 =\sum_{j=0}^r(-1)^j(r-j+1)a_{r-j+1}-\lambda a_r .
\]
Induction gives \(\deg a_r\le\lfloor(r-1)/2\rfloor\) for \(r\ge1\). For \(r=2j-1\) the sum has degree at most \(j-1\), so the coefficient of \(\lambda^j\) in \(a_{2j+1}\) is \((-1)^j/(2j+1)!\). The intervening even coefficient \(a_{2j}\) has degree at most \(j-1\). Apply inverse Vandermonde on the distinct \(\lambda_i\), taking the coordinate functional for each degree \(j=0,\ldots,m-1\), and scale its nonzero leading coefficient to one. The resulting invertible change of observable kernels gives
\[
 K_j(z)=z^{2j+1}+O(z^{2j+2}).
\]

Put \(\psi(\theta)=\cos 2\theta\) and \(\rho=1+t f_b\), with \(f_b=\psi+\sum_{r=0}^{m-1}b_r\psi^{2r}\). Divide equation \(\operatorname{avg}K_j(tf_b)=0\) by \(t^{2j+1}\) and extend analytically at zero. At \((t,b)=(0,0)\), all equations hold by oddness of the powers under \(\theta\mapsto\theta+\pi/2\). The Jacobian in \(b\) has entries \((2j+1)\operatorname{avg}\psi^{2j+2r}\), a positive diagonal times the Gram matrix of \(\{1,\psi^2,\ldots,\psi^{2m-2}\}\). That Gram matrix is positive definite since a nonzero polynomial cannot vanish on the range \([0,1]\). The implicit function theorem supplies exact real solutions \(b(t)\to0\). Their \(\cos2\theta\) component survives, while smoothness, central symmetry and strict positive curvature follow by small perturbation of the disk. In particular these are actual domains, not formal moment vectors.

## How to repair a root list

For a root frequency \(k_a\) and a nonroot \(k_b\), subtract \((A'_{k_b}(R)/A'_{k_a}(R))A_{k_a}\) from \(A_{k_b}\) to cancel the linear term at \(R\). Since \(A_k'(r)=rJ_0(kr)\), the resulting second derivative at \(R\) is \(-k_bR J_1(k_bR)\ne0\). After a possible sign change, the resulting scalar function has a uniform local quadratic minimum. Its measured mean therefore bounds the squared radial \(L^2\) gap. This works even if \(J_0(k_bR)=0\).

## A separate two-frequency failure mode

More generally, with kernels \(\phi_i(r)=J_0(k_i r)\) and \(A_1'(R)\ne0\), suppose the Wronskian \(W=\phi'_2\phi_1-\phi_2\phi'_1\) satisfies \(W(R)=0\), \(W'(R)\ne0\). The locally invertible coordinate \(X=A_1(\rho)\) then makes \(A_2\circ A_1^{-1}\) have a true cubic inflection at the disk value. Take \(X=A_1(R)+a(\cos\tau\,\psi+\sin\tau\,\zeta)\) for \(0\le\tau\le\pi\), with \(\psi=\cos2\theta+\cos4\theta\), \(\zeta=\sin2\theta\). The first mean stays exact. The nonzero cubic mean gives strictly opposite signs for the second-mean discrepancy at the ends of the semicircle, so an intermediate parameter gives exact equality while the profile stays nonconstant and strictly convex. For example, take \(k_1\) sufficiently small through the second \(J_0(k_2r)\) zero. The radial Wronskian identity makes \(rW\) strictly increase between the first and second zeros of \(J_0(k_2r)\), from negative to positive, giving a simple crossing. Thus the loss can occur even when the first shell is individually in a nonresonant low band. It is the act of taking means that produces the exhibited ambiguity; the full shell data are not claimed to coincide.

See the [positive-lobe result and related prior work](README.md) for the corresponding sharp stability regime. The Bessel recurrence, Vandermonde inversion and implicit function theorem are classical tools. AI-assisted research with independent AI verification; not human peer reviewed.
