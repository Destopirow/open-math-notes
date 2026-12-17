# Sharp probing rates for uniform points in actual convex domains

The sharp second-moment rates for the [zero-endpoint window](README.md) and [offset window](OFF-ZERO-EXTRAPOLATION.md) still hold when \(Y\) is the horizontal coordinate of a uniform point in a planar origin-symmetric smooth positively curved body in any fixed finite \(C^K\) neighborhood of the unit disk. These are rates for the horizontal second moment, not for reconstructing the shape. Each observation window has its own witnesses.

**From transform witnesses to domains.** Use the two earlier Chebyshev polynomials \(Q_n(z)=\sum_j c_j z^j\) with \(Q_n(1)=0\), redesigning the affine Chebyshev argument for \(z=e^{-\Delta s/n}\). Put atoms of the squared coordinate at \(a+j\Delta/n\) with \(a=1/4,\ \Delta=1/2\). Smooth each with the same nonnegative unit-mass bump of width at most \(\Delta/(4n)\). This yields a smooth signed density \(g_n\) supported in a fixed compact subinterval of \((0,1)\), of mass zero and transform
\[
 e^{-as}B_n(s)Q_n(e^{-\Delta s/n}),
\]
where the bump transform \(B_n\) is positive and uniformly bounded above and below on the observed window, and \(B_n(0)=1\). The derivative at zero is unchanged from the polynomial-with-exponential argument, since the polynomial term vanishes there. Thus the original derivative-to-data ratios are retained up to fixed factors: order \(n^2\) at zero, and \(\exp(n\log\beta+o(n))\) for the offset window.

Put \(u_n(y)=|y|g_n(y^2)\); its pushforward under squaring is exactly \(g_n(x)\,dx\). Around the disk marginal \(f_0(y)=2\sqrt{1-y^2}/\pi\) use \(f_\pm=f_0\pm\gamma u_n\). For \(M_n=\sum_j|c_j|\) and fixed \(L>\max(K,2)+2\), allow \(0\le\gamma\le c/(M_n n^L)\). In each fixed derivative order \(j\), the perturbing density before scaling has norm \(O(M_n n^{j+1})\) and vanishes near the disk tips. Hence \(f_\pm\) are positive in the interior, strictly concave, and unchanged near the tips. The vertical half-chord \((\pi/2)f_\pm(y)\) defines the body, which has area \(\pi\), horizontal projection \([-1,1]\), uniform marginal exactly \(f_\pm\), and smoothly joins the unchanged disk tips. Positive curvature and fixed \(C^K\) closeness follow from smallness of the graph perturbation on its compact support.

The polynomial scaling cost \(n^L\) does not affect the logarithmic estimates: \(M_n\le(Cn)^n\) and at \(n=\lfloor T/\log T\rfloor,\ T=\log(1/\varepsilon)\), the available transform gap at maximal \(\gamma\) exceeds \(\varepsilon\) for all sufficiently large \(T\). In the offset case the additional factor \(1/n\) in the available gap is also harmless. Reduce \(\gamma\) continuously to match the desired error exactly rather than mixing uniform laws of different domains. The upper bounds already apply to this subclass.

**Optional calibration without changing the horizontal law.** Let \(f\) stand for either actual marginal and \(w=(\pi/2)f\) for its half-chord. Replace each vertical chord by \([c(y)-w(y),c(y)+w(y)]\). Choose smooth odd compactly supported functions \(\psi,\chi\) in \((-1,1)\) with \(\psi\) not proportional to \(\chi\) and \(\int y\chi f_0\ne0\); set
\[
 \psi_f=\psi-\chi\frac{\int y\psi f}{\int y\chi f},\qquad c=t\psi_f.
\]
Then \(\int yc f=0\) and central symmetry is preserved. The vertical variance is
\[
 V_0(f)+t^2A(f),\qquad V_0(f)=\frac{\pi^2}{12}\int f^3,\quad A(f)=\int\psi_f^2f>0.
\]
At the disk \(V_0(f_0)=1/4\). Fix \(V_*>1/4\) sufficiently close to it, independently of \(\varepsilon\). Since the underlying marginals tend to \(f_0\), the choice \(t=\sqrt{(V_*-V_0(f))/A(f)}\) is defined and small, and realizes exactly \(V_*\). The upper and lower graphs stay strictly concave and strictly convex, respectively, and their tip neighborhoods stay circular. Thus the witnesses can share area, horizontal diameter, zero centroid, zero mixed covariance, and this prescribed vertical variance. They differ in horizontal variance; full covariance equality and the choice \(V_*=1/4\) are not claimed.

The parallel-chord geometry is classical; see [Gardner, *Geometric Tomography*](https://www.cambridge.org/core/books/abs/geometric-tomography/parallel-xrays-of-planar-convex-bodies/68A1B134067A8A4CF4AD3014BAF55A93). Here it realizes probability lower witnesses by actual uniform convex domains without losing the two sharp rates. AI-assisted research with independent AI verification; not human peer reviewed.
