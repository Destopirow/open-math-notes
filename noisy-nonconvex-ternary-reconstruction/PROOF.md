# Stable diameter-slice reconstruction from ternary displacement support

For a nonempty compact $K\subset\mathbb R^d$, define the **ordered** ternary displacement support
$
\mathcal D_2(K)=\{(x-y,x-z):x,y,z\in K\}.
$
The ambient norm on the data is the Euclidean product norm, and both sides of the Hausdorff error are required. A single thickened slice reconstructs $K$, up to translation, with a uniform square-root bound. No convexity, interior, measure, or connectedness assumption is used.

## Decoder and error bound

Suppose $S\subset\mathbb R^{2d}$ is nonempty compact and $d_H(S,\mathcal D_2(K))\le\varepsilon$, where $\varepsilon\ge0$ is supplied. Choose $(a_*,b_*)\in S$ maximizing $\|a_*\|$, using any maximizer, and return
$
R=\{-b:(a,b)\in S,\ \|a-a_*\|\le2\varepsilon\}.
$
Then $R$ is nonempty compact, and, writing $D=\operatorname{diam}K$,
$
\inf_t d_H(R,K+t)\le 3\varepsilon+\sqrt{6D\varepsilon}.
\tag{1}
$
If desired, $D$ can be replaced on the right by the known upper bound $\|a_*\|+\varepsilon$.

**Proof.** Choose some $(a_0,b_0)\in\mathcal D_2(K)$ within $\varepsilon$ of the selected datum, and write $a_0=x_0-y_0$ with $x_0,y_0\in K$. The true diameter displacement appears in $\mathcal D_2(K)$, so $\|a_*\|\ge D-\varepsilon$. For every $z\in K$, approximate $(a_0,x_0-z)$ by a point of $S$ within $\varepsilon$. Its first coordinate is within $2\varepsilon$ of $a_*$, and hence $z-x_0$ is within $\varepsilon$ of $R$.

Conversely, lift a selected datum $(a,b)$ to $(a_1,b_1)\in\mathcal D_2(K)$ within $\varepsilon$, writing $a_1=x_1-y_1,\ b_1=x_1-z_1$. We have $\|a_0-a_*\|\le\varepsilon$, $\|a_1-a_*\|\le3\varepsilon$, $\|a_1-a_0\|\le4\varepsilon$; in particular $\|(a_0+a_1)/2\|\ge(D-3\varepsilon)_+$. With $m_i=(x_i+y_i)/2$, both $(m_1-m_0)\pm(a_0+a_1)/2$ are, up to sign, cross-differences of points in $K$ and have norm at most $D$. Averaging their squared norms gives
$
\|m_1-m_0\|^2\le D^2-\|(a_0+a_1)/2\|^2
\le D^2-(D-3\varepsilon)_+^2\le 6D\varepsilon .
$
Thus $\|x_1-x_0\|\le2\varepsilon+\sqrt{6D\varepsilon}$, and $-b$ is within $3\varepsilon+\sqrt{6D\varepsilon}$ of $z_1-x_0$. The two directed estimates compare $R$ with the **same** $K-x_0$, proving (1).

At $\varepsilon=0$, every ordered diameter displacement $a_*$ has a unique ordered pair of endpoints: applying the square identity to two pairs with that same displacement forces their midpoints to coincide. The slice therefore returns $K-x_0$ exactly, even when several diameter **vectors** exist. If $D=0$, $K$ is a singleton and $\mathcal D_2(K)=\{(0,0)\}$; the output is itself within $\varepsilon$ of the translated singleton $\{0\}$. Compactness above ensures attainment and a nonempty slice, since $(a_*,b_*)$ belongs to it.

For a finite input list $S$, take a maximum of $\|a\|^2$ and then scan for $\|a-a_*\|^2\le4\varepsilon^2$, emitting $-b$ with repetitions allowed. This takes $O(d|S|)$ exact real arithmetic operations. It is not a claim about generating the full data from a raw cloud, number of measurements, a real-number oracle, or de-duplication time. For rational data and tolerance, comparisons use squared rational norms, so the algorithm also has ordinary polynomial bit complexity in its explicit input.

## Consequence for two exact supports

Put $\delta=d_H(\mathcal D_2(K),\mathcal D_2(L))$ and $d_{\rm tr}=\inf_t d_H(K,L+t)$. Then for $D_K=\operatorname{diam}K,\ D_L=\operatorname{diam}L$,
$
\delta\le2\sqrt 2\,d_{\rm tr},\qquad
d_{\rm tr}\le4\delta+\sqrt{6D_K\delta}+\sqrt{2D_L\delta},
$
and the upper estimate can be swapped in $K,L$. For the latter use $S=\mathcal D_2(L)$ in (1). Its maximizing first coordinate is now an exact diameter displacement of $L$ with unique anchor $u_0$. The output includes all $L-u_0$ (use the exact slice). Every added point uses a displacement within $2\delta$ of that exact diameter vector. The same cross-pair argument in $L$ now bounds the midpoint drift by $\sqrt{2D_L\delta}$ and the anchor drift by that plus $\delta$, with no noise in the second coordinate. The triangle inequality gives the upper bound. For the forward bound, align $L$ by any translation and match the three generating points of each pair within the aligned Hausdorff distance. Each of the two displacement errors is at most twice that distance. Take the Euclidean product norm, use both directions, and infimize over translations.

## Relation to exact deck reconstruction

- [Radcliffe–Scott, EJC 6 (1999) #R20](https://doi.org/10.37236/1452), p. 2, already use the one-dimensional diameter pair $\{0,\operatorname{diam}A\}$ and positivity of the three-deck to recover finite sets; their Theorem 6 proof also uses the cross-pair strict-convexity argument in an integer-lattice setting.
- Separately, [Pebody–Radcliffe–Scott, SIAM J. Discrete Math. 16 (2003), 262–275](https://doi.org/10.1137/S0895480101391648), [end of §3, Theorem 5 proof](https://people.maths.ox.ac.uk/scott/Papers/plane.pdf#page=9), already recover a finite planar set from its translation three-deck after obtaining an oriented deck. The exact slice uses the unique vector joining the two generic-projection extrema, which is determined by the oriented difference deck; the scalar projected width alone should not be used as that vector. This is earlier exact extremal-pair reconstruction, in a different overall deck pipeline.
- For convex bodies, this incidence object is [Schneider's higher difference-body construction](https://doi.org/10.1007/BF01303445), up to sign convention. Numerical triple correlations, such as [Jaming–Kolountzakis, Theorem 2.2](https://nyjm.albany.edu/j/2003/9-12.pdf#page=5), carry different data. For example a Lebesgue-measure-zero compact set has identically zero integral triple correlation, but its displacement support is still informative.

The quantitative claim is the direct, dimension-free noisy guarantee for arbitrary compact sets in this **full ordered Hausdorff observation model**, and the explicit decoder. Exact recovery is not presented as the new principle. No optimal exponent or coefficient is asserted, and nothing is inferred for incomplete observations with a one-sided guarantee, unregistered triangle shapes, unlabeled distances, or noisy volume/correlation samples.
