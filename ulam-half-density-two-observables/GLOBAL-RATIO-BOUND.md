# An explicit upper bound on the centroid-to-half-metronoid ratio

For a convex body \(K\subset\mathbb R^n\) with nonempty interior and centroid zero, \(n\ge2\), let \(Z\) be its ordinary centroid body and \(M\) its Ulam metronoid at half volume, both with probability normalization. Then
\[
 M\subseteq Z\subset \operatorname{int}(C_n M),\qquad
 C_n=2-2\int_0^1\left((1-\theta)\frac{n}{n+1}
                    +\theta\,2^{-1/n}\right)^n d\theta.
\]
No smoothness, symmetry, or flotation condition is used for these inclusions. The upper bound is explicit, not asserted optimal. AI-assisted result with independent mathematical checks; not human peer reviewed.

## Projection proof

Fix a unit direction and write \(Y=u\cdot X\) for \(X\) uniform on \(K\), \(F\) for its cumulative distribution, and \(m\) for its median. Write \(A=\mathbb E|Y|\), \(J=\mathbb E|Y-m|\). These are the support functions of \(Z,M\) in direction \(u\); for \(M\), the mean-zero assumption makes \(J=2\mathbb E[Y\,\mathbf 1_{Y\ge m}]\). The mean is zero, every interior projection level has a positive slice density, and the CDF is continuous with \(F(m)=1/2\). The median minimizes absolute deviation, so \(A\ge J\). Reverse \(u\) if necessary to make \(m\ge0\), without changing either moment. If \(m=0\) the ratio is one.

If \(m>0\), integration by parts in the median-deficit identity gives
\[
 A-J=2\int_0^m t\,dF(t)=m-2\int_0^m F(t)\,dt .
\]
This is positive. Also \(J>m\), since the upper half has positive mass at levels strictly above \(m\). By [Grünbaum’s centroid halfspace inequality](https://msp.org/pjm/1960/10-4/pjm-v10-n4-p18-s.pdf), \(F(0)\ge (n/(n+1))^n\). The Minkowski combination of two lower caps is contained in the lower cap at the interpolated level. Hence Brunn–Minkowski makes \(F^{1/n}\) concave on the interval \([0,m]\), giving
\[
 F(\theta m)\ge
 \left((1-\theta)\frac{n}{n+1}+\theta\,2^{-1/n}\right)^n.
\]
Divide the deficit by \(J>m\) and integrate this lower envelope to get \(A/J<C_n\). The integral is strictly less than \(1/2\) since \(n/(n+1)<2^{-1/n}\) for \(n\ge2\), so the ratio inequality is strict also if \(m=0\).

## Half-density consequence

If \(K\) floats in all orientations at relative density \(1/2\), then \(M\) is a ball. If \(Z\) is also an ellipsoid, its largest to smallest semiaxis ratio is therefore strictly less than \(C_n\). For \(n=3\), write \(a=3/4\), \(b=2^{-1/3}\). Then \(C_3=2-(a^3+a^2b+ab^2+b^3)/2\), and integer bounds on \(b^3=1/2\) give
\[
1.0795990302116832304691<C_3<1.0795990302116832304692.
\]
In particular this improves the weaker upper \(37/32\) obtained from \(F(t)\ge F(0)\) alone. It does not show that the stronger upper and the [separate small-anisotropy gap](PROLATE-ASPECT-GAP.md) meet or exclude all nonround ellipsoids.

The centroid and metronoid identifications and one-sided inclusion are classical or immediate from [Huang–Slomka–Werner](https://arxiv.org/abs/1803.08224v2) and the [average-quantile framework of Molchanov–Turin](https://arxiv.org/abs/2006.02186), §6.3. The displayed explicit upper is a direct application of the classical depth bound and lower-cap concavity to the [median deficit](README.md), not a new halfspace-depth theorem or a priority claim for the representation.
