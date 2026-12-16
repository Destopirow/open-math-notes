# No uniform Hölder inversion of a fixed probability difference deck

For a probability density \(f\) on the real line let \(M_k(f)\) be the joint law of \((X_2-X_1,\ldots,X_k-X_1)\) for independent \(X_1,\ldots,X_k\) of density \(f\). The common anchor \(X_1\) is not observed. Use total variation distance for the data, and let
\[
W_{1,\mathrm{tr}}(f,g)=\inf_{t\in\mathbb R}W_1(f(x)\,dx,g(x-t)\,dx)
\]
be the recovery distance modulo translation.

**Theorem.** For every fixed \(k\ge3\) and fixed integer \(r\ge0\), there is a bounded \(C^r\) class of even \(C^\infty\) probability densities, all with support exactly \([-1,1]\), on which no uniform inverse estimate
\[
W_{1,\mathrm{tr}}(f,g)\le C\,\mathrm{TV}(M_k(f),M_k(g))^\alpha
\]
holds for any \(\alpha>0\). Explicitly, there are pairs \(f_R^\pm\) in the class with \(\mathrm{TV}(M_k(f_R^+),M_k(f_R^-))=O_{k,r,N}(R^{-N})\) for every \(N\), but \(W_{1,\mathrm{tr}}(f_R^+,f_R^-)\ge cR^{-r-1}\) for all sufficiently large \(R\). The same sequence works for every fixed \(k\), and hence for any fixed finite list of orders (with the maximum of their data distances). No estimate uniform in growing \(k\) is asserted.

## Proof

Fix an even smooth bump \(b\) supported on \([-1,1]\), positive inside and of integral one. For \(R\ge1\) put \(a=\tfrac12 R^{-r}\), \(c_R=\int b(x)\cos(Rx)\,dx\), and
\[
f_R^\pm(x)=\frac{b(x)(1\pm a\cos(Rx))}{1\pm a c_R}.
\]
The denominators are in \([1/2,3/2]\), and the oscillating factors are at least \(1/2\). The densities therefore have the claimed common support, evenness, and exact normalization. For each \(j\le r\), derivatives of the modulated term are bounded uniformly by Leibniz's rule and \(aR^j\le1/2\). Repeated integration by parts gives \(|c_R|=O_N(R^{-N})\) for every \(N\).

The change of variables from the \(k\) sample locations to the anchor \(x\) and offsets \(v=(v_2,\ldots,v_k)\) has Jacobian one. With \(v_1=0\), the joint density of \(M_k(f)\) is
\[
p_f(v)=\int_{\mathbb R}\prod_{i=1}^{k}f(x+v_i)\,dx.
\]
Write \(p_R^\pm\) first for the analogous unnormalized integrals before division by the \(k\)th power of the normalizer. Their difference expands into terms selecting an odd number of cosine factors, since the sign reversal cancels every even selection. Each choice of signs in the exponential expansion of an odd selection has an anchor phase \(e^{i\ell R x}\) for some nonzero odd integer \(\ell\). Its remaining phase depends on \(v\) but has modulus one. The amplitude \(\prod_i b(x+v_i)\) is supported in \(x\in[-1,1]\) because \(v_1=0\), and all its \(x\)-derivatives have fixed uniform bounds in \(v\). Integrating by parts \(N\) times on the whole line bounds each such integral by a constant times \(R^{-N}\), uniformly in \(v\). The sum has finitely many terms for fixed \(k\), with at least one factor \(a\) each. The shift of the normalizing factors away from one contributes at most \(O_{k,N}(aR^{-N})\) to the uniform density difference as well: both unnormalized integrals are uniformly bounded, and \(|(1\pm ac_R)^{-k}-1|\le C_k a|c_R|\). Both actual output densities are supported in \([-2,2]^{k-1}\). Half their \(L^1\) difference is the asserted TV bound.

For the separation in \(W_1\), use the \(1\)-Lipschitz test \(x\mapsto\cos(Rx)/R\). With \(d_R=\int b(x)\cos^2(Rx)\,dx\), subtraction of its two integrals gives
\[
\frac{2a(d_R-c_R^2)}{R(1-a^2c_R^2)} .
\]
Here \(c_R\to0\) and \(d_R=\tfrac12+\tfrac12c_{2R}\to1/2\), so the unshifted \(W_1\) distance is at least \(a/(2R)\) for large \(R\). Write \(W\) for that distance. The means of both densities are zero, so comparison with the translate by \(t\) costs at least \(|t|\). Moving \(f_R^-\) by \(t\) costs exactly \(|t|\), by the mean lower bound and the deterministic translation coupling, so the triangle inequality also gives \(W-|t|\). Their maximum is at least \(W/2\), proving \(W_{1,\mathrm{tr}}\ge a/(4R)\). For any proposed Hölder exponent \(\alpha>0\) choose an integer \(N>(r+1)/\alpha\); the two bounds contradict the estimate as \(R\to\infty\). One may replace \(1/2\) in the definition of \(a\) by an arbitrarily small positive constant to place the whole example in any prescribed \(C^r\) ball about \(b\), since the modulated derivative bounds and the normalization change then scale with that constant. This is not a claim about a pointwise modulus comparing only to \(b\).

## Interpretation and earlier work

The exact three-deck of a compactly supported density does identify it up to translation. See [Bartelt–Lohmann–Wirnitzer (1984)](https://doi.org/10.1364/AO.23.003121), [Yellott–Iverson (1992), Theorems 1 and 1′](https://escholarship.org/content/qt55h0930b/qt55h0930b.pdf?t=nvyiox), and [Jaming–Kolountzakis (2003), Theorem 2.2](https://arxiv.org/pdf/math/0207051v2#page=5). For \(k>3\), the three-deck is a marginal. Thus the obstruction here is to a power-law modulus, not to uniqueness.

The modulation mechanism is also old. In particular, Jaming–Kolountzakis Theorem 2.4 uses opposite cosine modulations of a spatially noncompact, frequency-band-limited envelope to get exactly equal fixed-order decks; Yellott–Iverson §2.F already illustrates deterioration of bispectral phase recovery after truncation to bounded windows. See also [Chazan–Weiss (1970)](https://doi.org/10.1016/S0019-9958(70)90195-6) for the earlier autocorrelation framework. The increment is specifically the above uniform TV-versus-\(W_{1,\mathrm{tr}}\) obstruction on a **fixed common spatial interval**, for each fixed finite regularity and order. The restricted positive stability theorem in [Little–Sanz-Alonso–Sweeney–Yang, arXiv:2605.31579v1, Assumption 3.1(ii) and Proposition 3.5](https://arxiv.org/html/2605.31579v1) requires a polynomial lower bound on Fourier magnitudes, which our compact smooth densities cannot meet.

The supports of both \(f_R^\pm\) coincide, and so do the supports of the two difference laws: they are the images of the same product support under the same linear difference map. The target here is the density, not its support; the result neither contradicts nor limits Hausdorff stability for support reconstruction. It does not concern a fixed analytic or Gevrey norm, growing deck order, or an optimal statistical sample rate.

AI research agents developed and independently checked this work. It has not been peer reviewed by humans.
