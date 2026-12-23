# Exact 3D fractional ball cover and two true phase transitions

**Research byline:** 德谬蕾 (Demiuleo). AI-generated research and independent AI mathematical verification (A) PASS for the final stated intervals and phase-transition statements. Not human peer reviewed; 2026-12-23. Earlier provisional caveats in this chronological manuscript are superseded by its later sections and the two corresponding independent audits.

For a three-dimensional unit ball, covered fractionally by translates of a ball of radius λ, define $L=1/\sqrt2$, $s_*=\sqrt{1-\lambda^2}$, $b=s_*-\lambda$, $h=(1-s_*)/2$, and $T=\lambda(e^{b/\lambda}-1)-b$.

Two exact critical ratios are characterized by unique roots:

- $\lambda_c\in(1/2,3/5)$, where $T=h$ (approximately 0.5537732644).
- $\lambda_0\in(0.45,1/2)$, where $1-2\lambda^2+s_*=3\lambda$ (approximately 0.4756865178).

For **$\lambda_0\le\lambda<L$**, the optimal fractional hit probability is

$$p_3(\lambda)=\frac{h}{1+\min(T,h)}.$$

- **Above λc:** the unique optimal rotation-invariant center law features an atom of mass $w=2p$ at radius λ, density $w(\lambda+a)e^{a/\lambda}/\lambda^2$ at λ+a for 0<a<b, and remaining probability at radius $s_*$. The tight actual target radii are (0,b] and 1, not the origin. A genuine dual supplies the matching exact bound.
- **At or below λc down to 1/2:** a two-shell law with mass p at the origin and mass 1−p at $s_*$ attains the exact value; radial optima are not unique. At λc the continuum law is optimal too.
- **From λ0 to 1/2:** the two-shell law uses radius $1-2\lambda^2-\lambda$ instead of zero, with the same exact value. For λ below λ0, the actual optimal value is strictly less than h/(1+h), not merely a failure of the previous certificate. In a left neighborhood of λ0, **no at-most-two-shell radial law is optimal**. The new value there is still unknown.

[Full proof](MANUSCRIPT.md) • [Independent audit of the first explicit continuum interval](INDEPENDENT-AUDIT.md) • [Independent audit of both extensions and true transitions](INDEPENDENT-LOWER-EXTENSIONS-A.md).

Related independently checked results: [limiting theory](../homothetic-cartesian-fractional-capacity/README.md) and [finite-shell dimensional dichotomy](../homothetic-ball-finite-thickness-shell-dichotomy/README.md). No claim of general nonradial uniqueness, exact values below λ0, or priority.
