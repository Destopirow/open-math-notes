# Boundary pinning for box averages measured only at local centers

Developed with AI assistance and independently checked by a separate AI agent; not human peer reviewed.

Let \(L,a>0\). The unknown \(f\in L^2(0,L)\) is extended by zero outside that interval, and the data are the **unnormalized** box integrals
\[
 (T_a f)(x)=\int_{x-a}^{x+a} f(t)\,dt,\qquad 0<x<L.
\]
Only the centers in the support interval are observed, including centers where the averaging window extends outside it. In \(H^1(0,L)\) these data satisfy \(D_a f:=(T_a f)'=f(x+a)-f(x-a)\) almost everywhere.

## 1. One width: exact resonance and derivative stability

Write \(p=2a\), \(L=np+r\), \(n\) a nonnegative integer, \(0\le r<p\). For almost every \(t\in(0,p)\), list the chain at points \(t,t+p,\ldots\) actually belonging to \((0,L)\). Its adjacent differences are recorded at their midpoints by \(D_a\). A nonempty chain's first value is recorded against zero exactly for \(t>a\). Its last value is recorded against zero if its following midpoint lies inside the observation interval. Equalities at endpoints are null sets.

If \(r=0\), necessarily \(n\ge1\); each chain has \(n\) entries and exactly one end is pinned. If \(r>0\), the unpinned nonempty chains are precisely
\[
 I=(\max(0,r-a),\ \min(a,r)).
\]
Indeed first unpinning requires \(t<a\). If additionally \(t>r\), a nonempty chain has last value at \(t+(n-1)p\) and the following midpoint lies strictly inside \((0,L)\), so it is pinned. If \(t<r\), its last coordinate is \(t+np\), and unpinning there requires \(t\ge r-a\). The interval \(I\) has positive length for every \(0<r<2a\).

A function in \(\ker D_a\) therefore vanishes on the other chains and equals a common value \(h(t)\) on the \(n+1\) entries of each free chain. Its average data are constant, and their trace at \(x=0\) is exactly \(\int_I h(t)\,dt\): only the first entry of each free chain lies in \((0,a)\). Thus \(\ker T_a\) has the extra condition \(\int_I h=0\), not just \(D_a f=0\). Taking arbitrary zero-mean members of \(C_c^\infty(I)\) and translating them to the chain positions gives an infinite-dimensional kernel in \(C_c^\infty(0,L)\), including the regime \(a\ge L\). Consequently \(T_a\) is injective **if and only if \(L/(2a)\) is a positive integer**.

At \(L=2na\), both chain pieces are the \(n\times n\) difference matrix \(B(v)=(v_1,v_2-v_1,\dots,v_n-v_{n-1})\) up to reversal and signs. This is an isometric decomposition for both input and output: \(t>a\) labels outputs at \(t-a+pj\), \(t<a\) labels them at \(t+a+pj\), \(0\le j<n\). The two output pieces tile \((0,L)\) up to endpoints with no multiplicities. The sine vectors for \(B^*B\) give squared singular values \(4\sin^2((2j-1)\pi/(4n+2))\), \(1\le j\le n\): the boundary conditions for the second difference are \(v_0=0\) and \(v_{n+1}=v_n\). This matrix spectrum is classical, explicitly in [Davies–Simon, Theorem 4.3](https://web.ma.utexas.edu/mp_arc/c/06/06-50.pdf#page=13). We obtain the sharp derivative estimate
\[
 \|f\|_2\le \frac{\|D_a f\|_2}{2\sin(\pi/(4n+2))}.
\]
Equality is realized by a lowest singular vector times a nonzero \(L^2\) function of \(t\) supported on one half-period. We do not claim this constant for the full \(H^1\) data norm or the normalized box average.

For aligned Cartesian products, the operator is the tensor product of these one-dimensional integrals. It is injective exactly when every ratio \(L_i/(2a_i)\) is a positive integer; a noninjective factor gives a tensor null input. In the injective case the optimal bound using the single mixed data derivative \(\partial_{x_1}\cdots\partial_{x_d} T f\) is the product of the one-dimensional constants, by tensorization and separable equality inputs.

## 2. Two widths: a boundary-based bound without Diophantine losses

Let \(0<a<b\) and \(L\ge2(a+b)\). Then there is a finite \(C(a,b,L)\) such that
\[
 \|f\|_2\le C(a,b,L)(\|D_af\|_2+\|D_bf\|_2).
\]
In particular the pair is jointly injective even for rational \(a/b\). Let \(p=2a,q=2b\), and let \(w\) be the \(p\)-periodic extension of the first segment \(f|_{(0,p)}\). Telescoping the first-width chains and Cauchy–Schwarz give \(\|f-w\|_{L^2(0,L)}\le \lceil L/p\rceil\|D_af\|_2\). The left endpoint observation pins \(w\) on the half-circle \(J=(a,p)\) with \(\|w\|_{L^2(J)}\le\|D_af\|_2\).

For \(0<t<p\), we may compare \(t,t+q\) at the permitted center \(t+b\), because \(L\ge p+q\). Hence on the \(p\)-circle,
\[
 \|w(\cdot+q)-w\|_{L^2(0,p)}
 \le \|D_bf\|_2 + 2\|f-w\|_{L^2(0,L)}.
\]
If \(q/p\) is irrational, a finite set of translates of the open arc \(J\) covers the circle. If \(q/p\) is rational but not an integer, the finitely many translates include an evenly spaced grid with step at most \(p/2\), so the arcs cover up to endpoints when the step is exactly \(p/2\). On a translated arc \(J-jq\) the norm of \(w\) is at most \(\|w\|_{L^2(J)}+|j|\|w(\cdot+q)-w\|_2\) by telescoping. A finite cover yields a constant uniform over all \(f\) for those fixed widths; no Diophantine condition is used or uniformity over all widths asserted.

If \(q/p\) is an integer at least 2, \(b\ge p\). The left endpoint pin for the wider aperture records \(f(t)\) at \(t-b\) for \(b<t<2b\). Therefore \(\|w\|_{L^2(b,2b)}\le\|D_bf\|_2+\|f-w\|_2\); this interval contains a full period. In every case, the finite number of periods in \((0,L)\) transfers this to a bound for \(\|w\|_{L^2(0,L)}\) and then \(\|f\|_2\). For example \(a=2,b=3,L=13\) is joint-injective but fails both single-width integer tests.

In the opposite range \(L<2a\), the open interval \((\max(0,L-a),\min(L,a))\) is a nonempty common region contained in every width-\(a\) box and hence every width-\(b\) box. A smooth, compactly supported, zero-integral function there is in the kernel of both **original integral data**, not merely of their derivatives. The exact threshold and kernel at every intermediate length are given in the [independently checked two-width supplement](TWO-WIDTH-EXACT-THRESHOLD.md).

## Prior scope

[Volchkov 1995, §1 Theorem 1(1),(3), and §9](https://www.mathnet.ru/eng/sm43), already proves irrational-ratio uniqueness at and above the length threshold \(2(a+b)\) for the one-dimensional **inside-only** local two-radii problem, and already uses differentiation and periodic extension. That uniqueness in our larger data model is thus not new. The restriction there is that only averaging intervals wholly inside the observation domain are used. The zero exterior and the permitted overhanging windows here supply endpoint information that also handles rational ratios and yields a one-derivative estimate. [Berenstein–Gay–Yger's local Pompeiu inversion](https://www.numdam.org/articles/10.5802/jedp.377/) likewise uses a contained-translate convention. [Johnstone–Raimondo](https://doi.org/10.1214/009053604000000391) and [Pensky–Sapatinas](https://arxiv.org/abs/1102.2298) treat periodic boxcar data, which has no exterior endpoint pins. The contribution claimed here concerns the explicit same-window, zero-exterior resonance and boundary-sensitive stability, not a new general two-radii theorem, truncated-shift method, or matrix spectrum.

## Exact finite diagnostic

Run `node audit-truncated-box-chain-resonance.js` (no packages) to check integer-grid chain decompositions, pinned ends and exact kernel constraints, along with examples of the difference-matrix characteristic polynomials. The general argument does not depend on the grid checks.
