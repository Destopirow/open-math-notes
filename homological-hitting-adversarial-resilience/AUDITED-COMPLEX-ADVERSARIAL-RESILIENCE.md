# Adversarial-deletion resilience in the Linial–Meshulam connectivity window

## Statement and budget conventions

Fix \(d\ge2\). On vertex set \([n]\), keep the complete \((d-1)\)-skeleton, and give each potential \(d\)-simplex an independent uniform label in \([0,1]\); \(Y(p)\) contains precisely the top simplices with labels at most \(p\). The order of labels is the usual uniform random-complex process. Write \(\deg_{Y(p)}(\tau)\) for the number of present top cofaces of a \((d-1)\)-face \(\tau\), and \(\delta(p)\) for their minimum. The natural logarithm is used throughout.

**Theorem.** Put \(p_-=(3d/4)\log n/n,\ p_+=(5d/4)\log n/n\), and \(b_n=\lfloor(\log n)/1600\rfloor\). With probability \(1-o(1)\), simultaneously for every \(p\in[p_-,p_+]\) and every erased set \(E\) of present \(d\)-simplices such that
\[
 \max_{\dim\tau=d-1}\#\{\eta\in E:\tau\subset\eta\}\le b_n,
\]
the complex \(Y(p)\setminus E\) has \(H^{d-1}(-;\mathbb Q)=0\) if and only if it has no isolated \((d-1)\)-face. The adversary can choose \(E\) after seeing the entire process.

Call vanishing **globally \(r\)-robust** if it remains after any deletion of at most \(r\) top simplices in total, and **locally \(r\)-robust** if it remains after any deletion of at most \(r\) top cofaces at each \((d-1)\)-face. The latter condition is stronger. On the same high-probability event, for every integer \(0\le r\le b_n\), the first step of either form of robust vanishing is the first step at which \(\delta\ge r+1\). At that step the minimum number of total deletions that destroys vanishing is exactly \(r+1\); equivalently the largest guaranteed total deletion budget is \(r\). The same sharp convention applies to the per-face budget at that step. The case \(r=0\) is the earlier HKP hitting theorem; the result here is the positive-budget and simultaneous adversarial extension. No vertex deletion, deletion of lower faces, finite-field or integral statement is asserted.

## 1. Two high-probability events in the original links

For each \((d-2)\)-face \(\sigma\), its link is a graph on \(N=n-d+1\) vertices. At deterministic \(p\) this graph has law \(G(N,p)\), since the edge \(uv\) corresponds to \(\sigma\cup\{u,v\}\). Its vertex \(v\) has graph degree equal to the coface degree of \(\sigma\cup\{v\}\). This also identifies the local deletion budget with erased graph edges at that vertex.

Let \(a=3d/4\) and \(\gamma=d/100\). **Low endpoints are separated.** With probability \(1-o(1)\), in every link any two vertices of degree at most \(\gamma\log n\) at any \(p\in[p_-,p_+]\) are nonadjacent and have no common neighbor. It suffices to exclude pairs whose two degrees are at most \(\gamma\log n\) at \(p_-\) but are joined by a path of length one or two at \(p_+\). Fix the link and a path with distinct endpoints (and distinct intermediate vertex if applicable). Condition on its edge labels being at most \(p_+\); ignore those edges and the edge between the endpoints if it was not on the path. The two remaining endpoint incident counts at \(p_-\) now involve disjoint independent sets of \(n-O_d(1)\) trials. Each has lower-tail bound
\[
 n^{-a+\gamma(1+\log(a/\gamma))+o(1)}\le n^{-3d/5}
\]
for all sufficiently large \(n\), via the binomial exponential bound (use \(e^{-t}=\gamma/a\) in Markov applied to \(e^{-tX}\), adjusting by \(o(1)\) in the rate). Indeed \(a-\gamma(1+\log 75)>3d/5\). The union bound over \(O(n^{d-1})\) links and path weights \(O(n^2p_++n^3p_+^2)=O(n\log^2 n)\) is \(O(n^{-d/5}\log^2 n)=o(1)\). By monotonicity of edges and degrees this is valid throughout the interval.

**Uniform adjacency estimate.** For every link and every \(p\) in the interval, there is \(\rho\ge0\), depending on the link and time, such that its original adjacency satisfies
\[
 \|A-\rho\mathbf J\|_{\mathrm{op}}=O_d(\sqrt{\log n}).
\tag{1}
\]
Here \(\mathbf J\) is the all-ones matrix. For \(u=\mathbf1/\sqrt N,\ P=I-uu^T\), [Hoffman–Kahle–Paquette (HKP), Prop. 5.2 in arXiv:1201.0425v6](https://arxiv.org/html/1201.0425v6) gives \(\|PA\|\le C\sqrt{Np}\) whenever \(p\ge\delta_0\log N/N\), with failure probability
\(C\exp(-m(Np)^{1/4}\log N)+C\exp(-mNp)\) for arbitrary fixed \(m\ge0\). Take \(\delta_0=a/2\). Since \(Np\asymp_d\log n\), choose \(m\) large enough to make this \(O_d(n^{-M})\) for any given fixed \(M\). The identity \(A-(u^TAu)uu^T=PA+uu^TAP\) gives the claimed form of (1) with \(\rho=u^TAu/N\).

To make this uniform in time, use a deterministic partition of \([p_-,p_+]\) of mesh at most \(n^{-B}\) with \(B=2d+4\) and \(O(n^B)\) endpoints. The union over endpoints and all links uses \(M>B+d+1\) in Prop. 5.2. Two fixed uniform labels have probability at most \(n^{-B}\) of occupying the same cell: the sum of squared cell lengths is bounded by the mesh. There are \(O(n^{2d+2})\) pairs of labels. Thus with probability \(1-o(1)\) each cell contains at most one top simplex label, and every intermediate complex equals one of the two adjacent endpoint complexes. This proves (1) without invoking a static graph estimate at a stopping time.

## 2. Robust link spectra and cohomology

Fix any good time, any allowed erasure, and suppose every retained face of codimension one has positive coface degree. In each link use the original low set \(L=\{v:\deg_{Y(p)}(\sigma\cup v)\le\gamma\log n\}\) and its complement \(H\). Write \(D'\) for retained degrees, \(A'\) for retained adjacency, and \(\epsilon=1/1600\). Each vertex of \(H\) has \(D'_{vv}\ge(\gamma-\epsilon)\log n\), and all vertices have positive retained degrees. The normalized adjacency \(T=D'^{-1/2}A'D'^{-1/2}\) has zero \(L,L\) block. The \(L,H\) block \(B_0\) has disjoint row supports by low-endpoint separation; its row at \(v\in L\) has squared norm
\[
 \frac1{D'_{vv}}\sum_{x\in N_{A'}(v)}\frac1{D'_{xx}}
 \ \le\ \frac1{(\gamma-\epsilon)\log n}.
\]
Thus \(\|B_0\|\le[(\gamma-\epsilon)\log n]^{-1/2}\), including degree-one low vertices. Having disjoint supports is material: in an \(m\)-leaf star, if all leaves are low and the hub is high, the \(L,H\) column consists of \(m\) entries \(1/\sqrt m\) and its norm remains one.

On \(H,H\), subtract \(\rho D_H'^{-1/2}\mathbf J_H D_H'^{-1/2}\). By (1), the original adjacency restriction before normalization has centered error \(O_d(\sqrt{\log n})\); the erased adjacency restriction has norm at most \(\epsilon\log n\), by symmetry and the maximum erased row sum. Normalization by the **retained** high degrees gives high-block error at most \(\epsilon/(\gamma-\epsilon)+O_d((\log n)^{-1/2})\). Completing with zero low part, \(T\) is therefore a positive semidefinite rank-at-most-one matrix plus a symmetric error of norm
\[
 \frac{\epsilon}{\gamma-\epsilon}+O_d((\log n)^{-1/2})
 =\frac{1}{16d-1}+o(1)<\frac1d .
\]
The norm of the symmetric off-diagonal pair of blocks is \(\|B_0\|\). By the min–max principle the second-largest normalized adjacency eigenvalue is less than \(1/d\). The link is connected: if it were disconnected with no isolates, eigenvalue \(1\) would be repeated. Its normalized Laplacian satisfies \(\lambda_2>1-1/d\), uniformly over the time and erasure choices.

Every face now lies in a retained \(d\)-simplex (by the full lower skeleton and the lack of codimension-one isolates), so the complex is pure. The [Ballmann–Świątkowski](https://doi.org/10.1007/s000390050022) form of Garland's theorem, quoted in [HKP §7](https://arxiv.org/html/1201.0425v6), proves \(H^{d-1}(-;\mathbb Q)=0\). For a direct verification of this criterion in the present case, take a real cocycle \(\phi\) orthogonal to coboundaries under the positive weights \(\deg(\tau)\) on \((d-1)\)-faces. For each oriented \(\sigma\) of dimension \(d-2\), let \(f_\sigma(v)=\phi([\sigma,v])\); orthogonality makes its degree-weighted link mean zero. The sum of local masses \(\sum_v\deg_{\mathrm{lk}\sigma}(v) f_\sigma(v)^2\) over \(\sigma\) is \(d\sum_\tau\deg(\tau)\phi(\tau)^2\). The sum of local energies \(\sum_{uv\in \mathrm{lk}\sigma}(f_\sigma(u)-f_\sigma(v))^2\) is \((d-1)\sum_\tau\deg(\tau)\phi(\tau)^2+\|\delta\phi\|_2^2\): on each top simplex with its signed facet values \(a_i\), the energy sum is \(\sum_{i<j}(a_i+a_j)^2=(d-1)\sum_i a_i^2+(\sum_i a_i)^2\). The link spectral gaps force the energy to be strictly larger than \((d-1)\sum_\tau\deg(\tau)\phi(\tau)^2\) if \(\phi\ne0\), but \(\delta\phi=0\). Hence the real cohomology vanishes, and the same holds over \(\mathbb Q\) by preservation of ranks of rational matrices.

Conversely, if \(\tau\) is isolated, its indicator (with either chosen orientation) is a cocycle. It is not a coboundary: in the complete \(d\)-skeleton its coboundary is nonzero on any possible top coface, and all coboundaries from degree \(d-2\) are unchanged because the entire degree-\((d-1)\) skeleton is unchanged. This direction is deterministic and does not require spectral input.

## 3. Hitting times

Let \(Z\) count isolated \((d-1)\)-faces at \(p_-\). Then \(\mathbf E Z=\binom nd(1-p_-)^{n-d}\sim n^{d/4}/d!\). The sets of possible top cofaces of two distinct faces are disjoint or share exactly one simplex, giving joint to product ratio \(1\) or \((1-p_-)^{-1}\). Hence \(\operatorname{Var}(Z)/(\mathbf E Z)^2\le1/\mathbf E Z+O(p_-)=o(1)\). At \(p_+\), the same binomial lower-tail bound for the threshold \(\epsilon\log n\) gives per-face probability \(n^{-5d/4+\epsilon(1+\log[(5d/4)/\epsilon])+o(1)}=o(n^{-d})\), since even replacing \(\epsilon\) by the larger \(\gamma=d/100\) leaves the rate strictly bigger than \(d\). The union bound shows \(\delta(p_+)>b_n\) with high probability. Thus all the relevant minimum-degree hitting times lie in the window.

Whenever \(\delta\le r\), deleting all cofaces of a minimum-degree face is legal under either budget and creates an isolated face. Whenever \(\delta\ge r+1\) in the window and \(r\le b_n\), any locally allowed deletion preserves positive codimension-one degrees, and the theorem gives vanishing; global follows. The minimum increases by at most one in a single process step, so at the hit it equals \(r+1\). The same deletion of one minimum-face star gives the sharp destructive budget \(r+1\); this upper bound does not require \(r+1\le b_n\). Both robustness properties are monotone when adding top faces (restrict any later deletion to the earlier complex; the cocycle space can only shrink under retaining extra top faces, while coboundaries are unchanged).

**Finite scope check.** The equivalence is not a deterministic fact for arbitrary complexes. On five vertices with all ten edges, include all triangles except \(014,234\). The minimum edge coface degree is two, and every one-triangle deletion preserves rational \(H^1=0\), but the edge-disjoint triangles \(034,124\) can both be deleted at local cost one. All edges are still in a triangle; \(H^1\) now has dimension one. An explicit witness after setting the four cochain values on edges from vertex \(0\) to zero is \(f(14)=f(34)=1\), all other increasingly oriented edge values zero. This separates the two budget definitions in general. The independent replay audit-complex-adversarial-resilience-independent.js checks finite cohomology, link energy orientations and the low-block examples exactly.

## 4. Antecedents and limits

The essential random-link and Garland tools are not new: [HKP](https://doi.org/10.1093/imrn/rnz077) Props. 5.2–5.3, Lemmas 6.3–6.4, §7 and Cor. 3.3 supply the spectral method, uniform link structure and zero-budget hitting theorem. [Newman–Paquette](https://arxiv.org/abs/1808.10647) gives the separate integral zero-budget hitting theorem. [Fountoulakis–Przykucki, arXiv Theorem 2](https://arxiv.org/html/2006.09445) already yields, by upper-Laplacian perturbation, some constant-log local robustness for deterministic density \((1+\eta)d\log n/n\) with fixed \(\eta>0\): its unweighted positive gap on cycles is \(\Omega(\log n)\), and removing at most \(r\) cofaces per face has operator norm cost at most \((d+1)r\) by Cauchy–Schwarz per removed simplex. [Dotterrer–Kahle, arXiv:1012.5316v2](https://arxiv.org/pdf/1012.5316v2) explicitly formulates the cell-deletion obstruction in terms of coboundary expansion (Observation after Def. 2.8, Cor. 5.2), giving another resilience antecedent over \(\mathbb F_2\) above a larger logarithmic density. [Haller–Trujić](https://arxiv.org/abs/1805.08744) treats graph connectivity hitting with fractional local edge budgets, and [Even-Zohar–Farber–Mead](https://doi.org/10.1007/s40879-021-00521-5) gives simplex-deletion resilience in the different ample-complex setting. The scope here is the simultaneous critical-window isolation equivalence and the resulting exact positive-budget rational hitting statement in the Linial–Meshulam process. It is not a general finite-field, fixed-fraction, homotopy, or vertex-fault theorem.
