# Exact sampling graphs for a calibrated family of restricted covariograms

Developed with AI assistance and independently checked by a separate AI reviewer; not human peer reviewed.

For a body \(K\subset\mathbb R^n\), write \(g_K(x)=|K\cap(K+x)|\). Two bodies are considered equivalent here only under translations and reflections in a point. The displacement coordinates of the data are fixed; arbitrary rotations are not quotiented out.

**Theorem.** For every \(n\ge2\) and \(m\ge2\), there is a family of \(2^m\) distinct equal-volume \(C^\infty\) convex bodies \(K_\sigma\), \(\sigma\in\{+1,-1\}^m\), with positive principal curvatures and arbitrarily close to the unit ball in the smooth radial topology, with the following property. Every sampling set \(E\subset\mathbb R^n\) induces a simple undirected graph \(\Gamma_E\) on the \(m\) patch indices. For all \(\sigma,\tau\),
\[
 g_{K_\sigma}|_E=g_{K_\tau}|_E
 \quad\Longleftrightarrow\quad
 \sigma_i\sigma_j=\tau_i\tau_j\ \text{for every }ij\in E(\Gamma_E).
\]
One can realize every graph by taking one predetermined displacement per desired edge, or the union of the corresponding predetermined disjoint open windows. For every attainable datum the number of compatible bodies modulo translations and central reflection is exactly \(2^{c(\Gamma_E)-1}\), where \(c\) counts all components, including isolated vertices.

The graph topology is arbitrary; its attainable sign labels are not. The edge products always multiply to \(+1\) around each cycle, and any assignment satisfying this rule is attained by propagating signs along a spanning forest. In the calibrated family, any spanning tree of probes identifies a body up to the stated equivalence, and no fewer than \(m-1\) individual displacement probes can do so.

## Proof

**Choose separated lobes.** Choose unit vectors \(a_i\) with \(a_i\ne\pm a_j\) for \(i\ne j\). Require all \(4\binom m2\) points \(\epsilon a_i+\eta a_j\), with \(i<j\) and \(\epsilon,\eta=\pm1\), to be distinct and none to equal \(0,\pm2a_k\). These conditions are attainable: each unwanted equality is a nontrivial linear relation in independently variable unit vectors. Fix every direction except one with nonzero coefficient; the relation then dictates at most one value of that direction, so its closed zero set has empty interior since \(n\ge2\). There are finitely many exclusions. Choose a small Euclidean neighborhood of each \(\pm a_i\) so that its pairwise sum neighborhoods for distinct patch indices are disjoint for all four sign choices and all pairs. One may also keep these neighborhoods away from the cross-lobe regions of every same-index self-convolution: its centers are \(0,\pm2a_i\). Self-convolutions will in any event be independent of the sign assignment.

**Make the bodies smooth and convex.** In a sufficiently small spherical cap around each \(a_i\) choose a nonnegative smooth bump \(\phi_i\) supported in the cap, with \(\phi_i(a_i)=1\) and maximum \(1\). All the caps and their negatives are disjoint, and they leave a common untouched antipodal pair. Remove from the closed unit ball the thin radial shell \(A_i\) above radial height \(1-\delta\phi_i\) on the positive cap, or its negative on the other cap, according to whether \(\sigma_i=+1\) or \(-1\). Thus, writing \(\phi_{i,\sigma}(u)=\phi_i(\sigma_i u)\), the body has radial function \(\rho_\sigma(u)=1-\delta\sum_i\phi_{i,\sigma}(u)\). For sufficiently small \(\delta>0\) the gauge \(P_\sigma(x)=|x|/\rho_\sigma(x/|x|)\) is smooth off the origin and its Hessian on the sphere is uniformly close to that of Euclidean norm. In particular it is positive definite on \(x^\perp\). Homogeneity gives \(\nabla^2P_\sigma(x)x=0\), so the gauge is convex along lines not through the origin. On lines through the origin the two linear slopes satisfy the convexity inequality by positivity of the gauge. Thus \(\{P_\sigma\le1\}\) is convex. Euler's identity makes its level-one surface regular, and its tangent space does not contain the radial Hessian kernel, so the second fundamental form for the outward normal is strictly positive. The same \(\delta\) works for the finitely many patterns; it can tend to zero with the caps held fixed, giving convergence in every smooth radial seminorm. The disjoint reflected patches have equal paired volume, so all volumes agree.

**Separate the information in the convolution.** Up to sets of measure zero write
\[
 1_{K_\sigma}=f_0+\sum_i\sigma_i d_i,\qquad
 f_0=1_B-\tfrac12\sum_i(1_{A_i}+1_{-A_i}),\qquad
 d_i=\tfrac12(1_{-A_i}-1_{A_i}).
\]
Here \(f_0\) is even, each \(d_i\) is odd, and convolution is commutative. Therefore, with \(\widetilde f(x)=f(-x)\),
\[
 g_{K_\sigma}=1_{K_\sigma}*\widetilde{1_{K_\sigma}}
 =C_0-2\sum_{i<j}\sigma_i\sigma_j\,H_{ij},\qquad
 C_0=f_0*f_0-\sum_i d_i*d_i,\quad H_{ij}=d_i*d_j .
\]
This is a pointwise identity: all functions being convolved lie in \(L^2\) with bounded support, so the convolutions are continuous by translation continuity and Cauchy–Schwarz, and changes on null sets do not change them. Each \(H_{ij}\) is a sum of four signed nonnegative convolutions supported in the separate lobes near \(\pm a_i\pm a_j\). Within each lobe only one of those terms can be nonzero. It is nonzero on an open set: for example \(p_i=(1-\delta/2)a_i\) lies in the interior of \(A_i\), and \(1_{A_i}*1_{A_j}\) is positive at \(p_i+p_j\), since the integrand is one on a small ball about \(p_i\). The other signed choices can be treated by reflection of the corresponding removed patches. Terms from distinct pairs never overlap.

Now define \(ij\in E(\Gamma_E)\) precisely if \(H_{ij}(x)\ne0\) for some \(x\in E\). At a sample location at most one off-diagonal term is nonzero. When it is, the observed value determines that edge product by the displayed identity, because \(C_0,H_{ij}\) are calibrated. This gives both implications and also proves realization of arbitrary graphs, by taking the chosen points \(p_i+p_j\) or small disjoint neighborhoods where the relevant \(H_{ij}\) stays nonzero. One may add their negatives without altering the graph. The pointwise statement applies to any \(E\), without a measurability requirement. For measurable \(E\) and equality almost everywhere, the same result holds with the edge criterion replaced by \(|E\cap\{H_{ij}\ne0\}|>0\); the open-window realizations still work.

If the edge equations hold for \(\sigma,\tau\), the ratio \(\tau_i/\sigma_i\) is constant on each connected component, so there are \(2^{c(\Gamma_E)}\) sign assignments consistent with an attainable datum. Distinct assignments remove different positive-interior shells and give distinct bodies. The untouched antipodal sphere pair implies that the minimum enclosing ball is the common unit ball with uniquely determined center \(0\): any radius-one ball covering both \(v,-v\) must satisfy \(2+2|p|^2=|v-p|^2+|-v-p|^2\le2\) for its center \(p\). Thus a translation relating two members must vanish, and a reflection in a point relating them must be the one about \(0\). The latter is simultaneous reversal of every sign and has no fixed assignment. This proves the exact quotient count. One displacement can record at most one edge, so connected identification on \(m\) vertices needs at least \(m-1\) point samples.

**Optional common neighborhoods.** Choose the cap neighborhoods small enough that the entire set of off-diagonal supports lies in one radial annulus \(0<r_0<|x|<r_1<2\); this is possible because every \(\pm a_i\pm a_j\) for \(i\ne j\) has norm strictly between zero and two. Decrease the dent depth so \(K_\sigma\supset(1-\delta)B\) and \(2(1-\delta)>r_1\). All difference bodies coincide: inside radius \(r_1\) each contains the full ball, and outside the radius all covariograms agree and their supports are the difference bodies. Consequently adding a common open neighborhood of the origin and of the entire difference-body boundary to the selected edge windows costs no graph edges. This is a simultaneous-family formulation; the existence of a two-body coincidence on those neighborhoods is classical.

## Primary antecedents and scope

[Averkov–Bianchi, *Retrieving convex bodies from restricted covariogram functions* (2007), Theorem 4 and its proof in §6, pp. 627–628](https://doi.org/10.1239/aap/1189518630) already take a ball with two disjoint inward patches and flip one to its antipode. Their non-equivalent \(C^2_+\) bodies agree near the origin and the difference-body boundary in every dimension \(d\ge2\); their Remark 1 also shows loss of uniqueness after omitting two pairs of points from a different planar reconstruction set. In [arXiv:math/0702892v1, §6](https://arxiv.org/pdf/math/0702892v1#page=19) the journal's Theorem 4 is numbered Theorem 6. The authors credit [Goodey–Schneider–Weil (1997)](https://doi.org/10.1112/S0024609396001968) as a precursor for projection data. Graph synchronization from relative edge measurements is classical, including [Alexeev–Bandeira–Fickus–Mixon, *Phase Retrieval with Polarization*](https://doi.org/10.1137/12089939X). The increment here is the simultaneous geometric realization with one lobe-isolated comparison per sampled displacement, any resulting graph in one family, and the exact count for every sampling subset in that family. We make no priority claim about partial covariogram nonuniqueness, no determination up to arbitrary rotation, and no assertion about arbitrary convex bodies, full covariograms of unrestricted bodies, or noisy reconstruction.

## Exact finite diagnostic

Run `node audit-restricted-covariogram-sign-graph.js` (no packages) to verify separation of all 24 lobe centers for four rational planar directions, and the ambiguity count for all 64 graphs on four vertices. The diagnostic is independent of the general proof.

[Unregistered random-ray profile collisions](../covariogram-random-ray-profile-collisions/) apply the same geometry to show loss of information even in a whole ray profile when its direction is not recorded.
