# PMB-001 v1.0.0: an eventual bound from three published results

This independently audited deduction addresses [Domingos Salazar’s public PMB-001, version 1.0.0](https://github.com/DomingosSalazar/pudim-mathbench/blob/8e00962c1b1ced209425a461f4d5013a8046c51a/problems/PMB-001/statement.md). It was developed from the public statement, without consulting the benchmark’s private reference.

**Dependency status.** The iteration is defined on every positive integer unconditionally. The universal eventual bound is proved **assuming the statements of three published OpenAI results**: integer \(abc\), GRH for Dirichlet \(L\)-functions (including classical RH), and \(\mu(\pi)=2\). The deduction and the correspondence of its inputs with the pinned sources were independently checked by a separate AI agent. The three upstream proofs were not independently checked by this project. This is not a proof independent of those results and is not stated as a formally verified benchmark submission.

Let \(q(n)=\max\{d\ge1:d^3\mid n^3+1\}\) and \(S(d)=\min\{k\ge1:kd+1\text{ is prime},\ k|\sin d|>1\}\), where angles are in radians. Set \(T(n)=S(q(n))\). The proof yields \(T(n)\le Cn^{5/7}\) uniformly in \(n\), and hence one finite absorbing interval \([1,B]\) for all starts.

## Three published inputs
All three source files were read from [OpenAI/math immutable commit d8a83e95f2784780115951f4e26343f0de305676](https://github.com/openai/math/commit/d8a83e95f2784780115951f4e26343f0de305676), not merely from the mutable branch.

1. [Family 383, The abc conjecture, Dec. 11, 2026, Theorem A “Effective \(abc\)”](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-abc-conjecture-December-11-2026/build/main.tex#L120-L140) (`thm:abc`, blob `c6e8f56d4b1fc5666b332365ca69c2824d4130ac`). For every real \(\eta>0\) it gives \(c\le K_\eta\operatorname{rad}(abc)^{1+\eta}\), with one \(K_\eta\) for **all** coprime positive triples satisfying \(a+b=c\). Its stronger explicit tower bound is unused. [Scope 383](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/docs/383.md) is consistent and is not a proof replay.
2. [Family 384, The extended Riemann hypothesis for Dedekind zeta functions, Dec. 11, 2026, main theorem and following corollary](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L90-L143) (`r:main`, `r:divisors`, blob `d2783a3cb8cda729d9eec750c3a06c4036ba12ce`). The headline theorem covers the open strip for all number fields; RH is the \(\mathbb Q\) case and the following corollary covers finite-order Hecke zeros. The accompanying [scope 384](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/docs/384.md), blob `24f6658bd9f95773b93de399c0a75d5659f6093f`, expressly includes RH and GRH for primitive Dirichlet characters. Those are the only instances used. Imprimitive characters inherit the zero statement because their finitely omitted factors \(1-\chi^*(p)p^{-s}\) have zeros on \(\Re s=0\); on Chebyshev sums the correction is \(\le\omega(d)\log x=O(\log d\log x)\). The pole at 1 for the principal character supplies the usual main term. No claim about Artin holomorphy is needed.
3. [Family 017, The irrationality exponent of \(\pi\) is 2, Sept. 24, 2026, Theorem 1.1](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-irrationality-exponent-of-pi-is-2-September-24-2026/build/main.tex#L59-L76) (`thm:main`, blob `fe28ac589090c44a8877aa326b60e753c863fa24`). For every real \(\nu>2\) there is \(Q(\nu)\) with \(|\pi-p/q|\ge q^{-\nu}\) **for every** integer numerator \(p\) and integer denominator \(q\ge Q(\nu)\), including non-reduced pairs. The threshold is not supplied effectively; neither a \(q^{-2}\) lower bound nor an explicit trapping interval is asserted. [Scope 017](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/docs/017.md) matches this inequality.

## Proof of the implication
Let \(d=q(n)\). This largest positive divisor is defined, since 1 is admissible and \(d^3\le n^3+1\). For any positive integer \(d\), \(\sin d\ne0\) by irrationality of \(\pi\). Dirichlet supplies infinitely many primes \(p\equiv1\pmod d\) (ordinary infinitude for \(d=1\)), so the positive integers \(k=(p-1)/d\) are unbounded, and some obey \(k|\sin d|>1\). Thus \(S(d)\), the least eligible \(k\), and \(T(n)=S(q(n))\) are defined unconditionally.

If \(d^3\mid N\), then \(d^2\operatorname{rad}(N)\mid N\): a prime with \(v_p(d)=e\ge1\) has \(2e+1\le3e\le v_p(N)\), while the statement at other primes is the radical's definition. Since \(1+n^3=n^3+1\) is a coprime triple, \(abc\) gives
\[
 n^3\le K_\eta\bigl(n(n^3+1)d^{-2}\bigr)^{1+\eta}
 \le K_\eta(2n^4d^{-2})^{1+\eta}.
\]
Hence \(d\ll n^{(1+4\eta)/(2+2\eta)}=n^{4/7}\) for \(\eta=1/20\). The bound is uniform in \(n\).

For large \(d\) let \(j\) be the integer nearest to \(d/\pi\), so \(j\asymp d\) and \(|d-\pi j|\le\pi/2\). Apply input 017 with \(p=d,q=j,\nu=17/8\). The absolute sine equals the sine of the nonnegative distance to \(\pi j\); the chord on \([0,\pi/2]\) gives
\[
 |\sin d|\ge (2/\pi)|d-\pi j|\ge (2/\pi)j^{-9/8}\gg d^{-9/8}.
\]

For a precise primary input use [Ernvall-Hytönen and Palojärvi, Math. Comp. 91 (2022), Theorem 3, arXiv:2003.01925v4](https://arxiv.org/pdf/2003.01925v4) ([journal DOI](https://doi.org/10.1090/mcom/3691)). Its hypotheses are \(d\ge3\), a reduced class (here \(1\)), \(x\ge2\), and GRH for characters modulo \(d\) and its divisors as above. For \(x\ge d\) the displayed error is \(O(\sqrt x\,\log^2(xd))\) with an absolute constant: the terms in \(d\) alone are absorbed because \(d\le x\), and the formula's other terms have at most that order. To get the genuine-prime function \(\vartheta\), remove all terms \(p^r\le x\), \(r\ge2\), whose total weight across even **all** progressions is \(O(\sqrt x\log^2x)\) by the at most \(\log_2 x\) exponents, at most \(\sqrt x\) integers per exponent, and weight \(\le\log x\). Consequently for \(x=d^{9/4}\),
\[
 \vartheta(2x;d,1)-\vartheta(x;d,1)
 =\frac{x}{\varphi(d)}+O(d^{9/8}\log^2 d)>0
\]
for all sufficiently large \(d\), since the main term is at least \(d^{5/4}\). Alternatively, Corollary 2 of the same paper is already a direct genuine-prime count estimate and yields the same interval without removing prime powers. There is a prime \(x<p\le2x\), not merely a prime power. Its \(k=(p-1)/d\) lies between \((x-1)/d\) and \(2x/d\); \(k|\sin d|\gg d^{1/8}>1\) for large \(d\). Thus \(S(d)\ll d^{5/4}\), with one constant after including the finitely many remaining \(d\) by unconditional totality.

Combining, \(T(n)\le Cn^{5/7}\) for every \(n\ge1\). Take an integer \(B\) with \(CB^{-2/7}<1\). If \(n>B\), then \(T(n)<n\); if \(n\le B\), then \(T(n)\le CB^{5/7}<B\). Strict integer descent must enter the one interval \([1,B]\) in finite time, after which it remains there. This proves exactly the four quantifiers and does not estimate \(B\) numerically.

AI-assisted mathematics: one AI agent developed the argument and a separate AI agent independently checked the deduction. Not peer reviewed.
