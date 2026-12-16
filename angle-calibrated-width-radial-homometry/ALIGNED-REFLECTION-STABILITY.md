# Conditioning of two already-aligned reflection sums

AI-assisted result with independent mathematical verification by a separate AI researcher; not human peer reviewed.

The following concerns **already-formed linear data**, with both reflection planes and their common alignment known exactly. It does not estimate sensitivity of anchor detection or of recovering these data from noisy triple probability laws.

Let \(r_\gamma\) reflect in the plane of longitude \(\gamma\) about a fixed axis of \(S^2\), \(R_\gamma f=f\circ r_\gamma\), and \(Tf=((I+R_0)f,(I+R_\alpha)f)\). Use the Hilbert product norm on the output and \(\|f\|_{H^s}^2=\sum_\ell (1+\ell(\ell+1))^s\|\Pi_\ell f\|_2^2\). We may restrict the input to even functions, in particular differences of centered support functions.

## Spectrum and finite derivative loss

In the real sine/cosine spherical-harmonic plane of order \(m>0\) within degree \(\ell\), \(R_0=\operatorname{diag}(1,-1)\) and \(R_\alpha=\left(\begin{smallmatrix}\cos 2m\alpha&\sin 2m\alpha\\\sin 2m\alpha&-\cos 2m\alpha\end{smallmatrix}\right)\). The two harmonics can be given equal normalization because they have the same latitude factor. Thus \(T^*T=4I+2(R_0+R_\alpha)\) has eigenvalues \(4\pm4|\cos(m\alpha)|\). For \(m=0\) there is one singular value, \(2\sqrt2\). For \(m>0\) put \(d_m=\operatorname{dist}(m\alpha,\pi\mathbb Z)\). The least singular value is
\[
\sigma_m=2\sqrt{1-|\cos(m\alpha)|}=2\sqrt2\sin(d_m/2)\asymp d_m.
\]
A rational \(\alpha/\pi\) has a kernel in orders divisible by its reduced denominator; irrational \(\alpha/\pi\) gives injectivity. The least possible degree is \(\ell_m=m\) without parity restriction and \(\ell_m=2\lceil m/2\rceil\) for even functions.

For every \(s\in\mathbb R\) and \(\tau\ge0\), the estimate \(\|f\|_{H^s}\le C\|Tf\|_{H^{s+\tau}}\) holds if and only if
\[
\inf_{m\ge1}(1+m)^\tau d_m>0.
\]
Indeed the smallest weighted singular factor at order \(m\) occurs in its least admissible degree and least singular branch. Necessity follows by one such harmonic; sufficiency by summing the orthogonal blocks. If the infimum is positive, \(k>0\), \(\|f\|_{H^{s+k}}\le M\), and \(\|Tf\|_{H^s}\le\delta\), apply the loss estimate at \(s-\tau\) and interpolate to obtain
\[
\|f\|_{H^s}\le (C\delta)^{k/(k+\tau)}M^{\tau/(k+\tau)}.
\]
Spatial Hölder control via embedding requires a sufficiently large recovered Sobolev index. This does not give the same result for a sup-norm noise model.

## Conditional L² modulus without a uniform divisor bound

For \(k,M,\delta>0\) put \(\omega=\sup\{\|f\|_2:\|f\|_{H^k}\le M,\ \|Tf\|_2\le\delta\}\) and, with \(\sigma_0=2\sqrt2\), define
\[
D=\sup_{m\ge0}\min\!\left\{\frac{M}{(1+\ell_m(\ell_m+1))^{k/2}},\frac{\delta}{\sigma_m}\right\},
\]
using \(\delta/0=\infty\). Then \(D\le\omega\le\sqrt2D\). One mode gives the lower bound. Partition the common orthonormal singular/harmonic basis into modes with \(H^k\) weight at least \(M/D\) and the remainder. By the definition of \(D\) and the minimal-degree/least-singular-branch comparison, each remaining mode has singular value at least \(\delta/D\). Each group has unweighted squared energy at most \(D^2\) by its designated budget. This is a factor bound, not equality of \(D\) with the full modulus.

## Liouville instability at the same actual anchors

Use the [published triple-anchor example at fixed revision](https://github.com/Destopirow/open-math-notes/blob/472cd9b7b2036d4d2694639201ee6d5a044748c1/angle-calibrated-width-radial-homometry/TRIPLE-ANCHOR-RECONSTRUCTION.md). Its construction moves the three projective critical directions of a diagonal quadratic with distinct eigenvalues by local diffeomorphisms and lifts evenly. We take the three lines to be those of \(a=e_1\), \(b=(t,1,0)/\sqrt{1+t^2}\), and \(c=(t,\cos\alpha,\sin\alpha)/\sqrt{1+t^2}\), where \(0<t<1/10\) and \(\alpha/\pi\) is Liouville close to \(1/2\). This gives independent lines with both \(a\cdot b\) and \(a\cdot c\) nonzero. Scaling the lifted field to a sufficiently small additive perturbation of support 1 gives a smooth strictly positively curved support \(h_0\). It has exactly three antipodal pairs of critical directions and three distinct critical levels. The reflection planes are the spans of \(a\) with \(b,c\).

Take latitude \(z=u\cdot a\) and a fixed smooth even nonzero cutoff supported compactly in \(1/3<|z|<2/3\). These bands avoid all the critical points of \(h_0\); \(|\nabla_Sh_0|\) is bounded below there. Choose increasing even \(m_j\) with \(d_{m_j}\le m_j^{-j^2}\), using stronger Liouville approximations before doubling if needed. Write \(u_j\) for the cutoff times a least-singular longitude vector at \(m_j\), normalized in \(L^2\). The reflections preserve latitude and the product measure in these coordinates is proportional to \(dz\,d\phi\), so \(\|Tu_j\|_2=\sigma_{m_j}\) exactly. Even \(m_j\) and an even cutoff enforce global antipodal parity. Away from poles each fixed \(C^r\) norm of \(u_j\) is \(O_r((1+m_j)^r)\).

Set \(h_j=h_0+m_j^{-j}u_j\) for large \(j\). \(C^2\) smallness keeps \(\nabla_S^2h_j+h_jI\) positive. \(C^1\) smallness compared with the strict gradient margin prevents new critical points in the bands, and all old critical neighborhoods are unchanged. At a radial contact, \(h=\rho\) holds exactly when the support gradient at that direction is zero, since the support point of normal \(u\) is \(h(u)u+\nabla_Sh(u)\). Thus the same three unique diagonal anchor labels and the corresponding reflection planes are retained exactly. Nevertheless
\[
\|h_j-h_0\|_2=m_j^{-j},\qquad
\|T(h_j-h_0)\|_2\le\sqrt2\,m_j^{-j-j^2}.
\]
Every fixed positive power of the latter bound is \(o(m_j^{-j})\). The family and its limit are compact in \(C^\infty\), so there is no positive-power Hölder inverse modulus even with bounded finite \(C^k\) or Sobolev norms on this anchored strictly curved family. This is not an estimate on raw triple laws.

## Classical inputs

With \(P_\gamma=(I+R_\gamma)/2\), \(T^*T=4(P_0+P_\alpha)\); the block range lines have principal angle with cosine \(|\cos(m\alpha)|\). This is classical ([Halmos, Theorem 2](https://doi.org/10.1090/S0002-9947-1969-0251519-5); [Reich–Zalas, §3](https://arxiv.org/abs/2306.12219)). The identity \((R_\alpha R_0-I)f=R_\alpha(I+R_0)f-(I+R_\alpha)f\) reduces the mechanism to the ordinary rotation divisor ([Avila–Kocsard, §2.4, Prop. 2.3](https://doi.org/10.1215/00127094-1345662)); the conditional-modulus framework is also prior ([Hofmann–Mathé–Schieck](https://doi.org/10.1515/JIIP.2008.030)). The scope here is the explicit quantitative specialization to the aligned geometric data and an actual Liouville family with the known geometric anchors preserved.

The exact geometric recovery in the [triple-anchor theorem](TRIPLE-ANCHOR-RECONSTRUCTION.md) precedes this linear measurement stage. No passage from a law metric such as Wasserstein distance to trigonometric reflection data is asserted here.
