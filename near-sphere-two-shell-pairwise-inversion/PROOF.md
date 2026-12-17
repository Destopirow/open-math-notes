# Two-shell Fourier data identify pairs of near-spherical smooth domains

**Theorem.** Fix the ambient dimension \(n\in\{2,3\}\), \(R>0\), and two positive wavenumbers \(k_1,k_2\). Put \(\nu=(n-2)/2\), and suppose
\[
  \text{there is no }\ell\in\{0,1,\ldots\}
  \text{ with }J_{\ell+\nu}(k_1R)=J_{\ell+\nu}(k_2R)=0 .
\tag{1}
\]
There are an integer \(K\ge 2\) and \(\varepsilon>0\) such that, if \(\rho_i\) are smooth positive functions on \(\mathbb S^{n-1}\), \(\|\rho_i-R\|_{C^K}<\varepsilon\), and \(D_i=\{r\theta:0\le r<\rho_i(\theta)\}\), then the equalities
\[
 \widehat{\mathbf 1_{D_1}}(k_j\omega)=\widehat{\mathbf 1_{D_2}}(k_j\omega)
 \quad(\omega\in\mathbb S^{n-1},\ j=1,2)
\]
imply \(\rho_1=\rho_2\). The convention is \(\widehat f(\xi)=\int e^{-ix\cdot\xi}f(x)\,dx\). The data are registered and complex, the density is one, and neither body is required to be round. No noisy-data stability, known volume, frequency-uniform neighborhood, finite-regularity extension, or result at a common resonance is asserted.

## 1. Boundary layer norms

Write \(F_\rho(\theta)=\rho(\theta)\theta\), \(\Sigma_\rho=F_\rho(\mathbb S^{n-1})\) and \(d\sigma=J_\rho(\theta)\,d\theta\). Set
\[
 S_{k,\rho}a(x)=\int_{\Sigma_\rho}\Phi_k(x-y)a(y)\,d\sigma_y,\qquad
 A_{k,\rho}h(\theta)=\theta\cdot(\nabla_+S_{k,\rho}a)(F_\rho(\theta)),
 \qquad a\circ F_\rho=\frac{\rho^{n-1}}{J_\rho}h .
\]
Here \((-\Delta-k^2)\Phi_k=\delta_0\) with outgoing \(\Phi_k\) at \(k>0\), and \(+\) denotes exterior trace oriented by the outward normal \(\mathbf n\) of \(D_\rho\). The classical jump and tangential trace read
\[
 \nabla_+ S_{k,\rho}a
 =\mathbf n(-a/2+K'_{k,\rho}a)+\nabla_{\Sigma_\rho}(V_{k,\rho}a),
\tag{2}
\]
where \(K'\) has the target-normal derivative kernel and \(V\) is the common single-layer boundary trace. The radial vector \(\theta\) need not be \(\mathbf n\).

[Costabel–Le Louër v2, Theorem 4.5, Cor. 4.6, Examples 4.10–4.11](https://arxiv.org/pdf/1105.2474v2#page=14) gives operator-norm continuity of the pulled-back \(V:H^s\to H^{s+1}\) and \(K':H^s\to H^{s+1}\) on smooth surfaces, at any fixed real \(s\) in these dimensions. In Example 4.11 the displayed normal is at the target, so the kernel directly supplies \(K'\) up to sign. The source-normal operator is obtained by bilinear transpose under surface measure (pullbacks on \(d\theta\) include the multiplication operators for the area density); use the negative Sobolev slots when transposing. For Laplace in \(n=3\) the same proof applies to the Newton kernel and the quadratic tangency of the normal numerator. In \(n=2\), the local logarithmic kernel in a smooth chart \(g\) is \(\log|u-v|+\log|\int_0^1g'(v+t(u-v))\,dt|\). The second factor and the normalized double-layer boundary kernel are smooth across a sufficiently small chart diagonal; the first has order \(-1\) (the periodic model has Fourier coefficients of size \(O((1+|\ell|)^{-1})\)). Thus the same Laplace slots follow also in the plane.

The coefficients of the surface gradient, radial/normal projections, \(J_\rho\) and its inverse are continuous functions of the smooth graph. Taking \(s=0,1\) in the preceding bounds proves
\[
 \|A_{k,\rho}-A_{k,R}\|_{L^2\to L^2}=o(1),\qquad
 \|(\nabla_+S_{0,\rho}a)|_{\Sigma_\rho}\|_{H^1}
 \le C\|a\|_{H^1}.
\tag{3}
\]
In each instance the neighborhood of continuity or uniform boundedness in the smooth topology contains a finite-\(C^K\) ball restricted to smooth graphs. Indeed the jointly continuous first Gâteaux derivative in the cited theorem, evaluated near \((0,0)\), bounds the variation in operator norm by integration along \(t(\rho-R)\); the relevant Fréchet neighborhoods constrain only finitely many seminorms. One can extend the graph displacement into a fixed smooth collar if using the ambient deformation formulation. Take a single \(K\) for the finitely many bounds, including the reciprocal graphs used below. No uniform bound on the higher seminorms is needed.

## 2. A uniform radial maximal Hessian bound

For \(p=F_\rho(\theta)\), \(y=F_\rho(\phi)\), and a sufficiently small inward or outward radial displacement \(s\), the identity
\[
 |p+s\theta-y|^2=(\rho(\theta)+s-\rho(\phi))^2
       +(\rho(\theta)+s)\rho(\phi)|\theta-\phi|^2
\]
and the uniform bounds for \(\rho,\rho^{-1},\operatorname{Lip}\rho\) give
\[
 |p+s\theta-y|\ \ge\ c(|s|+|p-y|).
\tag{4}
\]
This covers *variable* radial lengths and base points on each member of the same family. We prove, for a fixed sufficiently short exterior collar,
\[
 \left\|\sup_{0<s<s_0}|D^2 S_{k,\rho}a(F_\rho(\theta)+s\theta)|\right\|_{L^2(d\theta)}
 \le C_k\|a\|_{H^1(\Sigma_\rho)}.
\tag{5}
\]

Here is a direct proof of the Laplace part that does not require the multiply connected formulation of the \(L^2\) regularity theorem. Choose a fixed larger sphere and consider \(u=\partial_i S_{0,\rho}a\) on the annulus between \(\Sigma_\rho\) and that sphere. It is harmonic. Its two boundary traces have uniform \(H^1\) bounds by (3) and by smooth separation at the outer sphere. Its Dirichlet energy is bounded by the energy of an explicit extension of the two traces, using radial collars of fixed thickness and smooth cutoffs, hence by \(C\|a\|_{H^1}^2\). On this annulus choose a smooth vector field \(X\) equal to the inward radial unit vector on the inner boundary and to the outward radial vector on the outer boundary, with uniformly bounded derivative. The dot product \(X\cdot n_{\rm ann}\) with the annular outward normal is uniformly positive. Integration of the Laplace Rellich identity
\[
 \operatorname{div}\big(X|\nabla u|^2-2(X\cdot\nabla u)\nabla u\big)
  =(\operatorname{div}X)|\nabla u|^2-2\sum_{i,j}
                           (\partial_i X_j)(\partial_i u)(\partial_j u)
\]
for each real part shows
\(\|\partial_{n_{\rm ann}}u\|_2^2\le C(\|\nabla_\tau u\|_2^2+\|\nabla u\|_{L^2({\rm ann})}^2)\).
Indeed the boundary term is
\((X\cdot n_{\rm ann})(|\nabla_\tau u|^2-|\partial_{n_{\rm ann}}u|^2)
 -2\partial_{n_{\rm ann}}u\,X_\tau\cdot\nabla_\tau u\),
and Young's inequality absorbs its normal cross term. In particular every exterior Hessian component on \(\Sigma_\rho\) has \(L^2\) boundary norm at most \(C\|a\|_{H^1}\).

Each such component \(v=\partial_i\partial_jS_{0,\rho}a\) is harmonic throughout the exterior and decays as \(O(|x|^{-n})\). Kelvin inversion \(v^*(z)=|z|^{2-n}v(z/|z|^2)\) is harmonic in the bounded radial domain of radius \(1/\rho\) with a removable point at zero. Its boundary \(L^2\) norm is uniformly comparable to that of \(v\). In this bounded, near-spherical domain use the ordinary interior Laplace double-layer representation. Its trace \(-I/2+K_0\) (kernel \(\partial_{\mathbf n_y}\Phi_0(x-y)\)) is invertible on \(L^2\) uniformly: at a round circle the constant mode has eigenvalue \(-1\) and the other modes \(-1/2\); at a round sphere the eigenvalues are \(-(\ell+1)/(2\ell+1)\), as follows from the Newton spherical-harmonic expansion. Use the operator-norm continuity above and a Neumann series. Smooth data give smooth density by the one-order gain of \(K_0\), and the classical harmonic Dirichlet uniqueness identifies this double layer with \(v^*\).

For that interior layer, at \(x=p-s\theta\) its kernel has absolute bound
\[
 C\,\frac{s}{(s+|p-y|)^n}+C\,|p-y|^{2-n}.
\]
This uses (4) and \(|\mathbf n_y\cdot(x-y)|\le C(s+|p-y|^2)\), the latter by uniform \(C^2\) tangency. The first term acts pointwise by at most a constant times the Hardy–Littlewood maximal function of the density at \(p\) (sum a dyadic annular estimate), independently of \(s\); the second defines a uniformly \(L^2\)-bounded positive operator by Schur. The boundary area measures are uniformly comparable to a fixed sphere via their radial graphs. Thus the interior radial maximal norm is bounded by the boundary \(L^2\) norm of \(v^*\). Inversion sends an exterior radial displacement \(s\) to an interior one of size \(s/(\rho(\rho+s))\), and its scalar factors are bounded on the collar. This proves (5) for Laplace. It is the radial estimate also suggested by the classical [Verchota \(L^2\) regularity theorem](https://doi.org/10.1016/0022-1236(84)90066-1), with a proof avoiding any assumptions about how its constants are formulated on a varying annulus.

For \(n=3\), \(\Phi_k-\Phi_0=(e^{ikr}-1)/(4\pi r)\) has a constant leading term followed by a multiple of \(r\); its Hessian is \(O(1+r^{-1})\) on the relevant bounded radius range. For \(n=2\), after subtracting the Newton logarithm from \((i/4)H_0^{(1)}(kr)\), the only non-smooth term near zero is \(O(r^2\log r)\) with the corresponding differentiated series; the Hessian is \(O(1+|\log r|)\). By (4) the supremum along each radial segment has the same integrable kernel bound in \(|p-y|\), so Schur adds a uniform \(C_k\|a\|_2\) to the Laplace bound. This establishes (5) for the actual outgoing Helmholtz kernels.

## 3. Round trace and exact comparison of the two shapes

For a degree-\(\ell\) spherical harmonic as layer density on the radius-\(R\) sphere, set \(\alpha=\ell+\nu\),
\[
 \phi(r)=r^{-\nu}J_\alpha(kr),\qquad
 \psi(r)=r^{-\nu}H_\alpha^{(1)}(kr).
\]
The regular interior and outgoing exterior radial functions match continuously; the jump \(u'_+-u'_-=-1\) with the chosen angular factor gives
\[
 \lambda_\ell(k)=\frac{i\pi}{2}R^{n-1}\phi(R)\psi'(R)
\tag{6}
\]
for the exterior radial trace. This computation uses the Wronskian \(2i/(\pi R^{n-1})\), not division by \(\phi(R)\); it also works at its zeros. Writing \(\psi\) as regular and Neumann real solutions, their Wronskian is nonzero, so \(\psi'\) never vanishes at positive real \(R\). For each fixed \(z=kR>0\), the [Bessel large-order asymptotics](https://dlmf.nist.gov/10.19.i) give \(J_\alpha(z)H_\alpha^{(1)}(z)\sim-i/(\pi\alpha)\) and \(\psi'(R)/\psi(R)\sim-\alpha/R\), using the derivative recurrence for the latter. Hence \(\lambda_\ell(k)\to-1/2\). By (1) the two stacked operators on \(L^2(\mathbb S^{n-1})\) have a lower bound \(c\|h\|_2\): the finitely many low-degree pairs have no common zero, and the large degrees are bounded by the limit.

Put \(h=\rho_2-\rho_1\), \(\delta=\|h\|_\infty\), \(\rho_t=\rho_1+th\), and suppose \(\delta>0\). Equal Fourier data give zero far field for \(U_k=\Phi_k*(\mathbf1_{D_2}-\mathbf1_{D_1})\) at both frequencies. By Rellich's lemma and unique continuation this field is zero on the connected exterior of the two bodies. Evaluate its radial derivative at \((\rho_1+2\delta)\theta\), exterior to both. The polar fundamental theorem of calculus, with the signed \(h\) and the Jacobian in §1, gives the integral over \(t\in[0,1]\) of the radial derivative of \(S_{k,\rho_t}a_t\) there. For each \(t,\theta\) the radial segment from \(\Sigma_{\rho_t}\) to that test point is **exterior to its own source surface** and has length \(2\delta-th(\theta)\in[\delta,3\delta]\). By (5) and the one-dimensional radial fundamental theorem, replacing that evaluation by its own exterior trace changes the integral by at most \(C\delta\|h\|_{H^1}\) in \(L^2(d\theta)\). Using (3) to compare the resulting integral of actual traces to the round trace gives, at both frequencies,
\[
 \|A_{k,R}h\|_2
 \le o(1)\|h\|_2+C\delta\|h\|_{H^1}.
\tag{7}
\]
This comparison does not assume operator-norm convergence of shifted/off-boundary evaluation maps.

Use \(m=n-1\) here for the sphere dimension and \(\eta=\max_i\|\rho_i-R\|_{C^K}\). If \(\delta>0\), a spherical neighborhood of radius comparable to \(\sqrt{\delta/\eta}\) of a maximum of \(|h|\) has \(|h|\ge\delta/2\), by the vanishing first derivative and uniform \(C^2\) bound. Thus \(\|h\|_2\ge c\delta^{1+m/4}\eta^{-m/4}\). Integration by parts gives \(\|\nabla h\|_2^2\le C\eta\|h\|_2\). It follows that
\[
 \frac{\delta\|h\|_{H^1}}{\|h\|_2}
 \le C\bigl(\delta+\eta^{1/2+m/8}\delta^{1/2-m/8}\bigr)
 \le C'\eta
 \quad (m=1,2;\ \delta\le2\eta).
\]
Stack (7) and choose the neighborhood small relative to the round lower bound. This is inconsistent with \(\|h\|_2>0\), completing the proof.

## Related scope

[Sylvester (2006)](https://sites.math.washington.edu/~sylvest/papers/ff-supp.pdf) gives the underlying radiating-source/far-field relation and support framework. [Li–Liu–Shi (2024)](https://www.sciencedirect.com/science/article/pii/S0021999123007556) recover model sources comprising round shells, including their radii, centers and strengths, using at most two frequencies; these are finite-parameter shells in physical space. [Ikehata (1999), Theorem 1.1 and Cor. 1](https://arxiv.org/pdf/1705.02756v1) recover convex hulls for the polygonal-source hypotheses of that paper. [Kuznetsov, Theorem 2](https://arxiv.org/html/2203.14833v4#S2) characterizes a ball under an equal-volume, small-containing-ball Helmholtz mean-value assumption. [Gui–Hu–Hu–Li, Theorem 2.16](https://arxiv.org/html/2612.03646v1) gives bounded-frequency isolation of disks among planar zero-circle/weak Schiffer cases. These questions differ from arbitrary equal-data pairs of smooth shapes already near the same circle or sphere at fixed, jointly nonresonant frequencies. The layer, Rellich and Bessel machinery is classical.