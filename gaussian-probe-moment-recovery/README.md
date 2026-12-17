# Sharp second-moment recovery from Gaussian-probe central densities

Let \(Z\) be standard Gaussian, independent of \(Y\), with \(|Y|\le1\) almost surely. For fixed \(S>0\), observe the density at zero of \(Z+\sqrt{2s}\,Y\) for \(0\le s\le S\), up to a uniform absolute error. Over all such laws, the modulus of continuity of \(\mathbb EY^2\) is, as \(\varepsilon\downarrow0\),
\[
 \Theta_S\!\left(\varepsilon
 \left[\frac{\log(1/\varepsilon)}{\log\log(1/\varepsilon)}\right]^2\right).
\]
Here the modulus compares pairs whose predicted curves differ by at most \(\varepsilon\); allowing a single common noisy curve gives the same order. No law symmetry is needed for the upper bound; the lower bound is realized by symmetric laws. This is a deterministic real-data error model, not a sample-complexity statement.

The central density, multiplied by \(\sqrt{2\pi}\), is exactly \(L(s)=\mathbb E e^{-sY^2}\). For two probability laws of \(Y^2\), their transform difference is the transform of a signed measure of total variation at most two on \([0,1]\). Its degree-\(n\) Taylor polynomial \(P_n\) at zero differs from the transform by at most \(2 e^S S^{n+1}/(n+1)!\) uniformly on the window, and \(P_n'(0)\) is minus the difference of the moments. The classical Markov polynomial inequality gives \(|P_n'(0)|\le (2/S)n^2\|P_n\|_\infty\). With \(n\) a sufficiently large constant times \(\log(1/\varepsilon)/\log\log(1/\varepsilon)\), the Taylor tail is at most \(\varepsilon\). This proves the upper bound.

For the lower bound let \(z=e^{-s/n}\), \(z_0=e^{-S/n}\) and \(Q_n(z)=T_n(2(z-z_0)/(1-z_0)-1)-1\), where \(T_n\) is the degree-\(n\) Chebyshev polynomial. Write \(Q_n(z)=\sum_{j=0}^n c_jz^j\), with \(M_n=\sum_j|c_j|\). Since \(Q_n(1)=0\), the positive and negative parts of the signed measure with coefficients \(c_j\) on \(j/n\) each have mass \(M_n/2\). Normalize them to probability measures of \(Y^2\) and lift each atom symmetrically to the corresponding signed square roots.

Their transform difference is \(2Q_n(e^{-s/n})/M_n\) with uniform norm \(4/M_n\); their moment gap is \(2|Q_n'(1)|/(nM_n)=4n/[(1-z_0)M_n]\). The Chebyshev recurrence and the affine argument's coefficient \(\ell^1\) norm \(O_S(n)\) give \(M_n\le(C_S n)^n\). Choose \(n=\lfloor c\log(1/\varepsilon)/\log\log(1/\varepsilon)\rfloor\) for fixed \(0<c<1\). Then \(4/M_n\ge\varepsilon\) for every sufficiently small \(\varepsilon\). Mix each law with the same base probability, using weight \(\varepsilon M_n/4\) on the respective constructed measure. This gives exactly the desired transform discrepancy and moment gap \(\varepsilon n/(1-z_0)\), of order \(\varepsilon n^2\). The normalization of the original density only changes fixed constants.

Taylor, Markov and Chebyshev are classical tools. The probability model matters here: the lower example is not an arbitrary analytic function, and achieves the rate for every sufficiently small error, not just for a subsequence. The related [BP5 mixed-slope extraction](../busemann-petty-fifth-split-gauge/APPROXIMATE-SPLIT-STABILITY.md) uses a geometric Taylor tail from a fixed holomorphic disk; bounded support here gives a factorial tail.

AI-assisted research, independently checked by a separate AI researcher; not human peer reviewed.
