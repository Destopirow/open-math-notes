# Two parallel X-rays against a fixed disk

Measure two entire signed-offset chord-length functions of a planar body and compare them to the corresponding readings of the unit disk. The target norm below is radial \(L^2\) about the registered reference origin, not Hausdorff distance or an estimate between two arbitrary unknown bodies.

## Orthogonal views: the sharp square-root rate

Two orthogonal chord-length functions determine area and the two coordinate second moments by Fubini. For radial profile \(\rho\) in a fixed small uniform neighborhood of 1, the measured energy difference is exactly
\[
 \int_K (|x|^2-1)\,dx-\int_B(|x|^2-1)\,dx
   = \tfrac14\int_0^{2\pi}(\rho(\theta)^2-1)^2\,d\theta .
\]
Thus a sup error at most \(\varepsilon\) in the two functions gives \(\|\rho-1\|_2=O(\sqrt{\varepsilon})\); bounded support controls the integrals of the errors. This part does not need boundary smoothness or convexity.

For sharpness, take a nonzero smooth radial perturbation \(h\) odd under each coordinate reflection and vanishing near the four axial tip directions. For example, multiply \(\sin 2\theta\) by a suitable even symmetric cutoff. The first variation of each chord length sums contributions from its two reflected endpoints with equal denominators, and hence is identically zero. The offsets affected by the perturbation stay in a compact interior offset interval, where intersection with the boundary is uniformly transverse and the Taylor remainder is \(O(t^2)\); around the tips no change occurs. To keep area exactly \(\pi\), add \(b(t)k\) to \(1+t h\), where \(k\) is a nonnegative centrally symmetric smooth function supported away from all tips with positive integral. The area equation has a solution \(b(t)=O(t^2)\), since \(\int h=0\). This preserves the uniform \(O(t^2)\) chord discrepancy and radial distance of order \(t\), and gives actual centered, smooth strictly convex bodies. A uniform rescaling would not justify the same tip estimate, which is why the correction is local.

## Nonorthogonal views: a fixed-angle estimate and a nonuniformity example

Suppose the normals have fixed angle \(\alpha\) with \(|\sin(\ell\alpha)|\ge c\ell^{-\tau}\) for all integers \(\ell\ge1\). If \(\rho=1+h\) has sufficiently small uniform deviation and a fixed \(H^K\) bound with \(K>\tau+3\), then the two actual traces give
\[
 \|h\|_2\ \le C\varepsilon^{K/(K+\tau+1/2)} .
\]
No extra area or mixed-moment measurement is needed, and this rate is not claimed sharp.

Let \(a=\|h\|_\infty\), \(x=\|h\|_2\). Use the Chebyshev polynomial \(T_\ell\) to take moments of the two measured trace differences. For a normal angle \(\theta_i\), the exact moment is
\[
 \int_0^{2\pi}\int_1^{1+h(\theta)} r T_\ell(r\cos(\theta-\theta_i))\,dr\,d\theta .
\]
At first order this is the rotated cosine coefficient of \(h\). For \(\ell\ge1\) the two rows recover both real Fourier components with inverse norm \(O(|\sin(\ell\alpha)|^{-1})\); use an area row for \(\ell=0\). For \(|s|\le1+a\), the cosine and hyperbolic-cosine formulas give \(|T_\ell(s)|\le Ce^{C\ell\sqrt a}\) and \(|T_\ell'(s)|\le C(\ell+1)^2e^{C\ell\sqrt a}\). This includes the support outside the unit interval. The error in each moment due to data noise is therefore at most \(C\varepsilon e^{CN\sqrt a}\), and its nonlinear radial remainder is bounded by \(Ca(\ell+1)^2 e^{CN\sqrt a}x\) by \(|h|^2\le a|h|\) and Cauchy–Schwarz. Summing through \(N\) in \(\ell^2\), applying the two-row inverse, and adding the \(H^K\) tail gives
\[
 x\le C\varepsilon N^{\tau+1/2}e^{CN\sqrt a}
       +CaN^{\tau+5/2}e^{CN\sqrt a}x+CN^{-K}.
\]
Take \(N\) proportional to the minimum of \(\varepsilon^{-1/(K+\tau+1/2)}\) and a small constant times \(a^{-1/(\tau+5/2)}\). Then the middle term is absorbable, the exponential is bounded, and the tail is \(O(\varepsilon^{K/(K+\tau+1/2)}+a^{K/(\tau+5/2)})\). Fourier Sobolev interpolation gives \(a\le Cx^{1-1/(2K)}\), so the remaining \(a\)-power is absorbable in a sufficiently small fixed neighborhood because \(K>\tau+3\). All neighborhood constants can depend on the angle.

The neighborhood cannot instead be uniform over all angles. Take \(\alpha\in(0,\pi/2)\) and write \(\beta=\alpha/2\) in bisector coordinates, so the two normals are \(u_\pm=(\cos\beta,\pm\sin\beta)\). The ellipse with shape matrix \(S=\operatorname{diag}(\tan^2\beta,\cot^2\beta)\) is nondisk, has \(\det S=1\), and satisfies \(u_\pm^{\mathsf T} S u_\pm=1\). An affine image of the disk has chord profile scaled by its determinant divided by the projection scale and evaluated at offset divided by the same scale. Thus these two complete profiles are exactly those of the disk. The ellipse tends to the disk as \(\alpha\to\pi/2\), but this is not an arbitrarily near collision for one fixed nonorthogonal angle.

The classical Hammer work of [Gardner–McMullen](https://doi.org/10.1112/jlms/s2-21.1.171), subsequent noisy tomography, and [Ambartzumian](https://doi.org/10.3103/S1068362313010032) provide context; no qualitative disk priority is claimed. The two-angle result in [this recent paper, Proposition 7.1](https://arxiv.org/abs/2611.14528v1) uses a disk shape prior, not an unrestricted unknown convex source. These estimates are deterministic and fixed-reference. AI-assisted research with independent AI verification; not human peer reviewed.
