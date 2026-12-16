# Lipschitz translation recovery from higher-order offset supports

Let \(K,L\) be nonempty compact subsets of \(\mathbb R^d\), \(d\ge1\). Given \(m\ge1\), define
\[
D_m(K)=\{(x-y_1,\ldots,x-y_m):x,y_1,\ldots,y_m\in K\}.
\]
The offsets are ordered vectors in the same fixed coordinate system. There is one common anchor \(x\), repetitions are allowed, and the observation is the entire set, without multiplicities. Use Euclidean distance on sets in \(\mathbb R^d\), and the product norm \(\|(v_i)\|=(\sum_i\|v_i\|_2^2)^{1/2}\) on the offset space. Put \(\varepsilon=d_H(D_m(K),D_m(L))\).

**Theorem.** Two sufficient stability regimes are:
1. If \(m\ge d+1\), some explicit common translation \(c\) satisfies \(d_H(K+c,L)\le(\sqrt d+d/\sqrt{d+1})\,\varepsilon\). In the plane the data consist of four points including the anchor and the constant is \(\sqrt2+2/\sqrt3\).
2. If \(m\ge2d\), the difference \(c\) of the centers of the axis-aligned bounding boxes of \(L\) and \(K\), in any fixed common orthonormal basis, satisfies \(d_H(K+c,L)\le(1+1/\sqrt2)\,\varepsilon\). Here the data use \(2d+1\) points including the anchor.

These are sufficient arities and constants, not optimality claims. In particular this does not assert a failure of linear stability at three points in the plane. Singleton, disconnected, and lower-dimensional compact sets are included.

## A shared observation

Projection to the first \(r\le m\) offsets maps \(D_m(K)\) onto \(D_r(K)\) and is 1-Lipschitz. Thus each proof below may use its stated minimum number of offsets. For a compact set \(K\), let \(h_K(u)=\max_{x\in K}\langle u,x\rangle\). Directly optimizing over independent \(x,y_i\) gives
\[
h_{D_r(K)}(v_1,\ldots,v_r)=h_K\!\left(\sum_i v_i\right)+\sum_i h_K(-v_i).
\]
Support functions differ by at most \(\varepsilon\|(v_i)\|\) when the sets have Hausdorff error at most \(\varepsilon\). This will control width and support differences. In both proofs the later matching step uses the full set \(D_r\), not just support functions or its convex hull.

## The \(d+1\)-offset estimate

Put \(r=d+1\) and take the unit vertices \(u_1,\ldots,u_r\) of a regular simplex centered at zero in \(\mathbb R^d\). They sum to zero. The map \(U(t)=(\langle u_i,t\rangle)_i\) maps \(\mathbb R^d\) onto the zero-sum subspace and satisfies \(\|U(t)\|_2^2=(r/d)\|t\|_2^2\). For example, its row Gram matrix has diagonal 1 and off-diagonal \(-1/d\), hence equals \((r/d)(I-{\bf1}{\bf1}^{T}/r)\).

Set \(a_i=h_L(u_i)-h_K(u_i)\), \(\bar a=r^{-1}\sum_i a_i\), and let \(c\) be the unique vector with \(U(c)=a-\bar a{\bf1}\). The shared observation applied to \((-u_i)_i\) yields \(|\bar a|\le\varepsilon/\sqrt r\), because the summed first argument is zero and the product length is \(\sqrt r\).

For each \(z\in K\), choose a maximizer \(k_i\in K\) for each \(u_i\). Match their one tuple \((z-k_i)_i\) to \((\ell-l_i)_i\in D_r(L)\) with error vectors \(e_i=(\ell-l_i)-(z-k_i)\) of joint squared norm at most \(\varepsilon^2\). With \(q=U(\ell-z-c)\) and \(\eta_i=\langle u_i,e_i\rangle\),
\[
q_i\le \bar a+\eta_i,\qquad \sum_iq_i=0,\qquad \|\eta\|_2\le\varepsilon .
\]
The sign follows from \(l_i=k_i+\ell-z-e_i\) and \(h_L(u_i)\ge\langle u_i,l_i\rangle\). Write \(b=\bar a{\bf1}+\eta\) and \(S=\sum b_i\). Then \(S\ge0\), and if \(S>0\), \(q=b-(b-q)\) is a convex combination of the \(r\) vectors \(b-S{\bf e}_j\), with coefficients \((b_j-q_j)/S\). If \(S=0\) each such vector equals \(q=b\). For every \(j\),
\[
b-S{\bf e}_j=\bar a({\bf1}-r{\bf e}_j)+(I-{\bf e}_j{\bf1}^T)\eta .
\]
The first term has norm at most \(\sqrt{r-1}\,\varepsilon\); the second has squared norm
\(\sum_{i\ne j}\eta_i^2+(\sum_{i\ne j}\eta_i)^2\le r\|\eta\|_2^2\).
Consequently \(\|q\|_2\le(\sqrt{r-1}+\sqrt r)\varepsilon\). Converting by the frame gives the announced length bound for \(\ell-z-c\). Swapping \(K,L\) replaces \(c\) by \(-c\), so the same translation controls the other directed Hausdorff error.

## The \(2d\)-offset estimate

In the chosen basis write \(\alpha_j^-\le\alpha_j^+\) for extrema of \(K\)'s \(j\)-th coordinate and \(\beta_j^-\le\beta_j^+\) for those of \(L\). Put
\[
w_j=(\beta_j^+-\beta_j^-)-(\alpha_j^+-\alpha_j^-),\qquad
c_j=(\beta_j^++\beta_j^--\alpha_j^+-\alpha_j^-)/2.
\]
To see \(\|w_+\|_2,\|(-w)_+\|_2\le\sqrt2\,\varepsilon\), take any \(\gamma\ge0\) and use the shared observation on the \(2d\) offsets with dual vectors \((-\gamma_j{\bf e}_j,+\gamma_j{\bf e}_j)_{j=1}^d\). They sum to zero. Their support difference is \(\gamma\cdot w\), and their product norm is \(\sqrt2\|\gamma\|_2\). Choose \(\gamma=w_+\) and then \(\gamma=(-w)_+\), including zero vectors by continuity or directly.

For each \(z\in K\), pick separate extrema \(k_j^+,k_j^-\in K\) and match the entire tuple \((z-k_j^\pm)_{j,\pm}\) to one tuple \((\ell-l_j^\pm)_{j,\pm}\in D_{2d}(L)\). Let \(E_j^\pm=(\ell-l_j^\pm)-(z-k_j^\pm)\) be its joint errors, whose squared norms sum to at most \(\varepsilon^2\). With \(t=\ell-z\) the two coordinate bounds on \(l_j^\pm\) give
\[
c_j-w_j/2+(E_j^-)_j\le t_j\le c_j+w_j/2+(E_j^+)_j.
\]
Therefore \(|t_j-c_j|\le(w_j)_+/2+\max(|(E_j^-)_j|,|(E_j^+)_j|)\). The second vector on the right has Euclidean norm at most \(\varepsilon\), since for each \(j\) its squared entry is bounded by the sum of the squared norms of that pair's two distinct errors. The first vector has norm at most \(\varepsilon/\sqrt2\). This bounds \(\|\ell-z-c\|_2\). Swapping the two sets negates \(c\) and uses the bound for \((-w)_+\), proving both directed inclusions. No single point needs to realize several extrema or be a corner of the bounding box.

## What the bounds use

If an observed compact set \(S\) is at Hausdorff distance at most \(\eta\) from \(D_m(K)\), and a model \(L\) fits \(S\) to the same tolerance, the corresponding aligned discrepancy is at most \(2C\eta\) for either constant \(C\). This is a stability result for fitted models, not an algorithm to find one. The forward bound \(d_H(D_m(K),D_m(L))\le2\sqrt m\,d_H(K+c,L)\) holds for every \(c\), by matching the anchor and all other points independently. The dimension-independent inverse constant is for the product Euclidean norm, not the maximum per-offset norm; the norm comparison alone costs up to a factor \(\sqrt m\) if only maximum-norm error is known. Missing offset vectors, absolute distances without directions, independently rotated configurations, and measured correlation values are different data. Convexifying the observed support also loses information for nonconvex sets: \(\operatorname{conv}D_m(K)=D_m(\operatorname{conv}K)\) by the linear-image description.

## Prior context

Schneider introduced the higher-order difference body for convex bodies [Monatshefte für Mathematik 74 (1970), 258–272](https://doi.org/10.1007/BF01303445); see the defining display in [Haddad–Langharst–Putterman–Roysdon–Ye (2025), §1.1](https://doi.org/10.1007/s00208-025-03271-x). Here the same set operation is used without convexity. Exact extremal-anchor methods are older: [Radcliffe–Scott (1999)](https://doi.org/10.37236/1452) use the diameter in the finite real case, and the end of the proof of Theorem 5 in [Pebody–Radcliffe–Scott (2003), author PDF p. 9](https://people.maths.ox.ac.uk/scott/Papers/plane.pdf#page=9) uses a generic extremal displacement once a planar common-axis translation deck has been obtained. That paper's separate 18-deck theorem starts from rigid-motion classes and multiplicities; it is not the model above. [Jaming–Kolountzakis (2003)](https://nyjm.albany.edu/j/2003/9-12.pdf) treats correlation values, rather than this offset-set Hausdorff distance. The claim here is the two higher-order linear stability estimates for full offset supports, not first exact identification or first use of anchors.

AI research agents developed and independently checked this work. It has not been peer reviewed by humans.
