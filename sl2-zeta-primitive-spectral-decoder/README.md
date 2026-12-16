# Recovering primitive cycle spectra from a two-variable zeta series

For a finite directed graph, give each edge a matrix in \(\mathrm{SL}_2(\mathbb Q)\). Parallel edges are distinct. For each based closed edge walk \(w\), let \(A_w\) be its ordered matrix product, and define the formal series
\[
F(s,t)=\sum_{n\ge1}t^{n-1}\sum_{|w|=n}\det(I-sA_w)^{-1}.
\]
This is the closed-walk series of the [cross-order rationality note](../integer-matrix-cross-order-zeta).

**Result.** Given the exact coefficients \([t^{n-1}]F\) as rational functions in \(s\), one can reconstruct, by length, the multiset of eigenvalue pairs of primitive edge cycles, counting each cycle up to cyclic rotation. This does not identify which cycle supplies a given pair.

## Proof
Write \(C_n\) for the counting measure of traces of the length-\(n\) based closed walks and \(P_n\) for the corresponding trace measure of primitive cycles. Let \(z=s+s^{-1}\). Since \(\det A_w=1\),
\[
s[t^{n-1}]F(s,t)=R_n(z),\qquad R_n(z)=\sum_a\frac{C_n(\{a\})}{z-a}.
\]
Substitution is injective, so partial fractions recover \(C_n\), including multiplicities. An explicit rational coefficient can be rewritten in \(z\) via \(s^2-zs+1=0\). Traces \(a=\pm2\) remain simple poles in \(z\).

Define \(p_0(x)=2,\ p_1(x)=x,\ p_{j+1}(x)=xp_j(x)-p_{j-1}(x)\). Cayley–Hamilton gives \(\operatorname{tr}(M^j)=p_j(\operatorname{tr}M)\) in \(\mathrm{SL}_2\); the polynomials satisfy \(p_a\circ p_b=p_{ab}\), as seen by writing \(x=\lambda+\lambda^{-1}\). A primitive edge cycle of length \(d\) yields exactly \(d\) based sequences when repeated to any length divisible by \(d\); traces do not change under cyclic rotation. Thus, writing \(*\) for pushforward of counting measures,
\[
C_n=\sum_{d\mid n}d\,(p_{n/d})_*P_d,\qquad
P_n=\frac1n\sum_{d\mid n}\mu(n/d)\,(p_{n/d})_*C_d.
\]
Substitution of the first formula into the second gives the standard divisor sum \(\sum_{k\mid j}\mu(k)=\mathbf1_{j=1}\). Each recovered trace \(a\) determines the two roots, with multiplicity, of \(X^2-aX+1\).

## Example and boundary
Take two vertices, edges \(0\to1\) carrying \(U=\begin{pmatrix}1&1\\0&1\end{pmatrix}\) and \(U^2\), and one edge \(1\to0\) carrying \(L=U^\top\). Then \(C_2=2\delta_3+2\delta_4\), \(C_4=2\delta_7+4\delta_{10}+2\delta_{14}\), and \(P_4=\delta_{10}\). The traces 7 and 14 come from repeated shorter walks; 10 is the primitive mixed cycle. In length six the primitive trace measure is \(\delta_{26}+\delta_{37}\). Run the [independent enumeration](replay.js) with Node.js to check these counts.

A single coefficient need not suffice without the determinant restriction. Write \(f_{ab}=((1-as)(1-bs))^{-1}\); then \(f_{12}+f_{23}=2f_{13}\), although the length-one spectra of the respective diagonal loop matrices differ. This is **not** a collision of the full two-variable series: the length-two coefficients of \(s\) are 34 and 40.

## Scope and precedent
The decoder combines simple-pole extraction, the classical trace-of-a-power identity and primitive-cycle Möbius inversion. Related reciprocal-determinant periodic trace formulas appear in [Pollicott–Sharp, Lemma 4.4](https://link.springer.com/article/10.1007/s00209-024-03437-4); see also [Baladi's survey of periodic traces and dynamical spectra](https://math.umd.edu/~dolgop/BalSur.pdf). This note concerns the explicit two-variable representation above. It does not show how to generate its coefficients quickly or solve the joint spectral radius problem.

Developed with AI assistance, independently checked by a separate AI reviewer; not peer reviewed.
