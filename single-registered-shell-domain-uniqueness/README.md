# Identifying star-shaped or convex constant-density domains from one registered shell

Developed with AI assistance, and independently checked by a separate AI reviewer; not human peer reviewed.

Use the convention \(\widehat{1_D}(\zeta)=\int_D e^{-i\zeta\cdot x}\,dx\), extending the transform to complex \(\zeta\). Let n≥2. Suppose D₁,D₂ are bounded open star-shaped domains about the **same** interior point, with positive Lipschitz radial functions about that point. They carry the same known constant density, normalized below to 1. A registered shell is the complete function of the direction θ, not unregistered angular statistics or the modulus of a real-frequency transform.

* **Low real shell.** There is \(c_n>0\), depending only on n, such that if both domains lie in \(B_R\) about the shared star center and \(0<kR<c_n\), equality of \(\widehat{1_D}(k\theta)\) for all unit θ implies D₁=D₂.
* **Screened shell.** For every \(\kappa>0\), equality of \(\widehat{1_D}(i\kappa\theta)=\int_D e^{\kappa\theta\cdot x}dx\) for all unit θ implies D₁=D₂, with no size condition. These values are positive; this is not a claim about real-frequency phaseless data.
* For two convex bodies of nonempty interior in the same known ball \(B_R\), no common point need be given: the corresponding conclusions hold for \(kR<c_n/2\) and for every \(\kappa>0\), respectively. For the convex statement identify the closures of the interiors.

These are uniqueness statements for equal-amplitude characteristic sources; there is no stability claim and no arbitrary-real-frequency assertion.

## 1. The global distribution and its exterior zero set

Translate the shared star center to zero; this multiplies the two registered transforms by the same nonzero factor. Write \(f=1_{D_1}-1_{D_2}\) and \(U=D_1\cup D_2\). Its radial profile is the maximum of the two profiles, positive and Lipschitz. In particular \(\mathbb R^n\setminus\overline U\) is connected: join each exterior point radially to a sphere beyond the supports, then join on that sphere.

For the real case let \(u=G_k*f\) be the outgoing fundamental-solution convolution for \(L_k=-\Delta-k^2\). Its far-field amplitude is a nonzero constant times \(\widehat f(k\theta)\). Rellich's lemma then gives \(u=0\) outside a large ball. For the screened case take \(u=G_\kappa^{\rm sc}*f\) for \(L_\kappa^{\rm sc}=-\Delta+\kappa^2\). The radial fundamental solution is a positive multiple of \(r^{-(n-2)/2}K_{(n-2)/2}(\kappa r)\). Its standard large-r asymptotic gives, uniformly in θ,
\[
 r^{(n-1)/2} e^{\kappa r}u(r\theta)\longrightarrow
 C_{n,\kappa}\int e^{\kappa\theta\cdot y} f(y)\,dy,\qquad C_{n,\kappa}>0.
\]
Indeed \(|r\theta-y|=r-\theta\cdot y+O(r^{-1})\) uniformly for bounded y; insert this into the radial asymptotic and integrate the compact f. If the limit is zero, every spherical-harmonic projection has zero leading coefficient. For each fixed degree ℓ its exterior radial ODE has solution a multiple of \(r^{-(n-2)/2}K_{\ell+(n-2)/2}(\kappa r)\): the other, I branch, grows at infinity, and the K branch has nonzero limit under the chosen rescaling. Hence all these projections vanish in the exterior, and so does \(u\). This does not rely on a Rellich analogue that only assumes decay of some unspecified order for a screened equation.

In both cases the homogeneous constant-coefficient equation is analytically elliptic in \(\mathbb R^n\setminus\overline U\); analytic continuation gives \(u=0\) throughout that connected exterior. The convolution solves \(Lu=f\) in distributions on **all** of \(\mathbb R^n\) and has \(\operatorname{supp}u\subset\overline U\). Interior elliptic regularity gives \(W^{2,p}_{\mathrm{loc}}\) for each finite p. No assertion about an individual boundary normal or a classical transmission condition at a meeting of the two boundaries is needed.

## 2. Common dilation test

Let \(E=x\cdot\nabla\). For a smooth function v near \(\overline U\), the polar fundamental theorem of calculus gives
\[
 I(v):=\int f(E+n)v\,dx
 =\int_{S^{n-1}}\{\rho_1(\theta)^n v(\rho_1(\theta)\theta)
                  -\rho_2(\theta)^n v(\rho_2(\theta)\theta)\}\,d\theta.
\]
For each j choose continuous data on ∂U given by
\[
 g_j(\max(\rho_1,\rho_2)(\theta)\theta)=\min(1,j(\rho_1-\rho_2)_+).
\]
Let \(v_j\) solve the harmonic Dirichlet problem on U for the real-shell case, and the screened homogeneous Dirichlet problem in the screened case. The exterior-cone condition of the Lipschitz radial graph gives the continuous extension to the boundary, and the maximum principle gives \(0\le v_j\le1\).

For the distributional tests below, first solve with the transferred \(g_j\) on \((1+\eta)U\). This domain contains \(\overline U\) compactly, so its solution is smooth near \(\overline U\). Pulling it back to U gives exactly \(v_j\) in the harmonic case. In the screened case the pulled-back potential parameter is \((1+\eta)^2\kappa^2\); the difference from \(v_j\) solves an equation with zero boundary values and forcing bounded by the parameter difference. Comparison with a constant gives uniform convergence to \(v_j\); using uniform continuity of \(v_j\) for the dilation gives the same convergence on \(\overline U\) of the original tests. Multiplying a smooth enlarged-domain test by a compact cutoff equal to 1 near \(\overline U\) justifies every global distributional integration by parts. We may then pass to the limit using the polar formula and the volume integrals in which derivatives have already been moved off the test.

On \(\rho_1>\rho_2\) the outer boundary value tends to 1 and the inner value is at most 1. On \(\rho_2>\rho_1\) the outer boundary value is zero and the other contribution is nonnegative. Equal profiles cancel. With \(A=|D_1\setminus D_2|\), Fatou's lemma (the integrands are uniformly bounded) gives
\[
 \liminf_{j\to\infty} I(v_j)\ \ge n A.                           \tag{1}
\]
Relabel the domains before constructing these tests so \(A\ge A'=|D_2\setminus D_1|\).

## 3. Real shell: smallness of physical kR

For harmonic v, \((E+n)v\) is harmonic. The whole-space equation and skew integration by parts of the dilation with respect to Lebesgue measure give
\[
 I(v)=-k^2\int u(E+n)v=k^2\int v\,Eu.
\]
Thus \(|I(v_j)|\le k^2R\|\nabla u\|_{L^1(B_R)}\). For \(kR\le1\), the outgoing kernel satisfies
\[
 |\nabla G_k(z)|\le H_n |z|^{1-n}\quad(0<k|z|\le2),\qquad
 H_n=\frac{1}{4(2\pi)^{(n-2)/2}}\sup_{0<s\le2}s^{n/2}|H^{(1)}_{n/2}(s)|.
\]
This follows by differentiating \(r^{-(n-2)/2}H^{(1)}_{(n-2)/2}(kr)\); the derivative raises the Hankel order by one. The supremum is finite by the small-argument expansion, including n=2 (order one, even though the undifferentiated kernel has a logarithm). First derivatives are locally integrable. Fubini on \(B_{2R}\) gives \(\|\nabla u\|_{L^1(B_R)}\le C_n R\|f\|_1\), where \(C_n=2|S^{n-1}|H_n\). Thus (1) implies \(nA\le2C_n(kR)^2 A\). For instance \(c_n=\min(1,\sqrt{n/(4C_n)})\) is sufficient. This uses no maximum principle for the real Helmholtz operator and no uniform bound on the Lipschitz profiles' gradients.

The frequency restriction is genuine in general. At a fixed k, two concentric balls with \(k\) times their radii chosen as distinct positive zeros of \(J_{n/2}\) give the same identically zero real shell by the classical Fourier transform of a ball. This does not optimize \(c_n\).

## 4. Screened shell: positive comparison mass

For a screened homogeneous test, \([-\Delta+\kappa^2,E]=-2\Delta\), and \(\Delta v=\kappa^2 v\). Hence the true global distributional equation gives
\[
 I(v)=-2\kappa^2\int uv\le2\kappa^2\int u_- .
\]
Here \(u\) is real. The screened kernel is strictly positive and has total mass \(\kappa^{-2}\) (e.g. integrate its heat-kernel representation). Thus
\[
 u_-\le G_\kappa^{\rm sc}*1_{D_2\setminus D_1},\qquad
 \int u_-\le\kappa^{-2}A'.
\]
For n≥3, (1) and \(A'\le A\) imply \(A=0\). For n=2, if \(A'>0\), the comparison function has strictly positive mass outside a ball containing U, whereas \(u_-\) vanishes there. The mass inequality is then strict and \(2A<2A'\) would be necessary, a contradiction. If \(A'=0\) the inequality already forces \(A=0\). This establishes all \(\kappa>0\) with no interior field measurements. In both parts \(A=A'=0\) implies equality of the continuous radial profiles.

## 5. Dropping the shared-center assumption for convex bodies

If the two open convex interiors were disjoint, a separating hyperplane would place the two interiors strictly on opposite sides, say \(\omega\cdot x>b\) and \(\omega\cdot x<b\), with \(|b|\le R\). Equality at ±ω makes \(\int f\sin(k(\omega\cdot x-b))\,dx\) vanish in the real case and \(\int f\sinh(\kappa(\omega\cdot x-b))\,dx\) vanish in the screened case, by the corresponding linear combinations of the measured values. But both integrals have strict positive sign: use \(2kR<\pi\) for sine, and no size restriction for sinh. Thus the interiors meet. Any common interior point supplies positive Lipschitz radial profiles (the reciprocals of the restricted convex Minkowski gauges), and the enclosing radius about that point is at most 2R. Our chosen \(c_n\le1\) makes the earlier real sign restriction automatic under \(kR<c_n/2\). This does not assert a common star center for general nonconvex sources.

## Prior work and scope

The dilation/Dirichlet argument is Novikov's gravimetry method, presented in [Isakov (2006), §4.1, Theorem 4.1.1](https://doi.org/10.1007/0-387-32183-7); the new step in this proof is absorbing the term from the nonzero constant of the PDE after transferring it to the compactly supported difference field. [Alves et al. (2017), §1](https://doi.org/10.1155/2017/2472060) distinguish the missing star-shaped real-frequency uniqueness from their numerical and centroid results. [Ikehata (1999)](https://doi.org/10.1088/0266-5611/15/2/019) supplies independent fixed-frequency results for polygonal sources. Those are not claimed as new here.

For the screened equation, [Roberty–Rainha (2009), Theorem 1.1](https://www.enama.org/wp-content/uploads/2013/04/E3_Resumo_Completo_III_ENAMA.pdf#page=122) already state uniqueness without interior observations for C² domains under simultaneous convexity hypotheses on the two differences and the intersection; this is not the shared-center hypothesis of the present proof. [Mamud–Roberty–Alves (2014), §2.2 and eq. (6)](https://www.inverseproblems.org/2014%20ICIPE/ICIPE2014_Conference_Proceedings.pdf#page=190) explicitly use this Laplace-shell reciprocity transform, with their proven uniqueness results for symmetric source centroid/effective radius. [Bin-Mohsin–Lesnic (2017), Theorem 2](https://doi.org/10.1016/j.apm.2017.01.021) state convex screened uniqueness with an extra known interior-ball field observation. [Alves et al. (ENAMA 2016), Definition and Theorem 2.1, pp.83–84](https://www.enama.org/wp-content/uploads/2016/11/AnaisEnama2016.pdf#page=83) state a strong conditional stability bound with a strict Neumann-data separation hypothesis; the two-page note does not specify the \(S^{n-1}\)-indexed reciprocity testing norm well enough to identify its conclusion with unconditional injectivity from the present fixed shell, and it does not directly state the equal-data case. We make no claim of historical first priority.

[High-real-frequency nondisk bifurcation](../single-real-shell-nondisk-bifurcation/) gives a different result: a strictly convex nondisk and a disk can share a nonzero, fully registered real Fourier circle, with both densities one. It is not a zero-shell or equal-volume statement.
