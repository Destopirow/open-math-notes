# Complete two-width threshold for same-window interval box data

Developed with AI assistance and independently checked by a separate AI reviewer; not human peer reviewed. The same unnormalized zero-extended model is used: \(T_c f(x)=\int_{x-c}^{x+c}f(t)dt\) is known for \(0<x<L\), and \(D_c=(T_c)'=f(x+c)-f(x-c)\) a.e.

## Claim

Fix \(0<a<b\), put \(p=2a,\ q=2b\). 

* When \(L\ge q\), joint injectivity and \(\|f\|_2\le C(\|D_a f\|_2+\|D_b f\|_2)\) hold, with a finite \(C=C(a,b,L)\).
* When \(L<q\), write \(L=np+s\), \(0\le s<p\), and form the open interval
\[
 I_*=\left(\max\{0,s-a,L-b\},\ \min\{a,s,b-np\}\right).
\]
If \(I_*\) has zero length (including reversed or equal endpoints), the same stability holds. If it has positive length, the exact joint derivative kernel consists of arbitrary \(h\in L^2(I_*)\) replicated on the \(n+1\) translates \(I_*+jp\), \(0\le j\le n\), zero elsewhere. The exact joint **integral** kernel is this space with \(\int_{I_*} h=0\); it has an infinite-dimensional smooth compactly supported subspace.

Examples in the formerly open intermediate range: \((L,a,b)=(9,3,8)\) has a free interval \((1,2)\) and a two-translate zero-integral kernel despite \(L>2a\) and \(L>b\). At \((10,3,8)\) the two residue endpoints meet at 2 and the pair is stable. At \(L=2b\) the wide aperture alone is the single-width integer case with derivative inverse norm 1; the long-window proof below includes this endpoint too.

## Proof for \(L<q\)

There are no pairs of support points separated by \(q\). A zero \(D_b\) forces \(f=0\) on the two portions \(t<L-b\) and \(t>b\) inside \((0,L)\); each such point is read directly against zero, at center \(t+b\) or \(t-b\), respectively. The two reading-center ranges are disjoint since \(L<2b\); the only unconstrained support is \(J_b=(\max(0,L-b),\min(L,b))\). If \(b\ge L\), this simply leaves the whole support and the wider integral is rank one.

The verified single-width argument shows that any free \(a\)-chain has \(n+1\) entries and starts in \((\max(0,s-a),\min(a,s))\), with the set empty if \(s=0\). For this increasing chain to be all in \(J_b\), its first entry must exceed \(L-b\) and its last entry \(t+np\) must be below \(b\); ties are null residues. This is exactly \(I_*\). The restrictions involving 0 and \(L\) already hold for every substantive chain. For such an \(h\), \(T_a f(0)=\int h\) (only its first entry lies in \((0,a)\)) while \(T_b f(0)=(n+1)\int h\) (all entries lie in \((0,b)\)). Both derivatives vanish, so these traces are the two constants, and there is exactly one scalar condition. This includes \(n=0\) and the previously checked \(L<2a\) range.

If \(I_*\) is empty, then for almost every residue every nonempty \(a\)-chain has a pin from either one of its own zero-extension endpoint measurements or a \(b\)-measurement on an entry outside \(J_b\). Choose the first such pin in a fixed ordering of measurable types. With at most \(K=\lceil L/p\rceil\) entries, each value is the pin plus a sum of at most \(K-1\) neighboring observed differences. Cauchy–Schwarz and summing over entries gives the squared norm per chain at most \(K^2\) times the sum of squared pin/difference readings. Distinct residues and entries use disjoint measured \(a\)-centers for the consecutive differences and endpoint pins, and distinct \(b\)-pinned physical points use disjoint \(b\)-centers. Thus integrating gives \(\|f\|_2^2\le K^2(\|D_a f\|_2^2+\|D_b f\|_2^2)\). No positive-width interval is needed at the equality of residue endpoints: those isolated residues are null.

## Proof for \(L\ge q\)

Put \(r=L-q\ge0\). As before, \(p\)-periodic \(w\) fitted on \((0,p)\) satisfies \(F:=\|f-w\|_{L^2(0,L)}\le K\|D_a f\|_2\), and the first pin gives \(\|w\|_{L^2(a,p)}\le\|D_a f\|_2\). Writing \(E_b=\|D_b f\|_2\), the left \(b\)-pin gives
\(\|w\|_{L^2(b,q)}\le E_b+F\)
and the right \(b\)-pin gives
\(\|w\|_{L^2(r,r+b)}\le E_b+F\).
The first is \(D_bf(t-b)=f(t)\) for \(b<t<q\); the second is \(D_bf(t+b)=-f(t)\) for \(r<t<r+b\). These centers lie inside \((0,L)\), also at \(r=0\). 

If \(b\ge p\), the left pin interval \((b,q)\) contains a full \(p\)-period. Otherwise let \(\delta=q-p=2(b-a)>0\); then \(b<p<q\), so the left pin's subinterval \((p,q)\) gives a base pin \(\|w\|_{L^2(0,\delta)}\le E_b+F\). If \(\delta\ge a\), this together with \((a,p)\) covers a full period. Otherwise set \(m=\min(a,r)\). When \(r<a\), the right pin controls \((r,a)\) because \(b>a\); if \(r\ge a\) nothing is required there. The only as-yet uncontrolled part is \((\delta,m)\), which may be empty. On \((0,m)\) the compared points \(t,t+q\) both lie in the data support, giving
\[
 \|w(\,\cdot+\delta)-w\|_{L^2(0,m)}\le E_b+2F.
\]
For \(t\in(\delta,m)\), repeatedly subtract \(\delta\) until landing in \((0,\delta)\), ignoring null endpoints. Every predecessor used in a step lies inside \((0,m)\), so the preceding difference estimate applies each time. Partition the interval into the finitely many residue strips \(j\delta<t<(j+1)\delta\), \(j\le\lceil a/\delta\rceil\). On each strip the \(L^2\) norm is bounded by the base-pin norm plus \(j\) times the difference norm, since the translations preserve Lebesgue measure and only restrict those domains. Sum over the finitely many strips. This gives a controlled norm of \(w\) on its full period using no closed rotation or irrationality. At \(r=0\) the shift domain is empty and the right pin covers \((0,a)\) outright. Repeat periods a finite number of times, and add \(F\), giving the claimed estimate. The estimate is not claimed sharp or uniform over varying apertures.

## Checks and prior scope

The separate diagnostic `check-two-box-threshold.js` exactly checked the residue graph and the two trace multiplicities for 10,260 triples of positive integers (including 114 with \(L=2b\)). For rational parameters one can rescale to integer grid cells, then each fractional coordinate repeats the same graph; this finite check does not prove arbitrary real parameters. The older local two-radii problem already differentiates and periodically extends, but only observes contained intervals ([Volchkov §1(3) and §9](https://www.mathnet.ru/eng/sm43)). The distinguishing ingredients here are the opposing zero-extension pins and the full threshold classification for this centered operator. Neither first-priority nor any higher-dimensional or noninterval analogue is claimed. A separate reviewer independently verified the short-window endpoints and stability, the two zero-integral traces, and the long-window boundary L=2b; an independent finite graph check on 9,660 integer triples agreed.
