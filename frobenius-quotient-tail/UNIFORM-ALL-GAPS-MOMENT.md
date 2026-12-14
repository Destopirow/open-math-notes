# The critical second moment is uniform over all Frobenius quotient gaps

**中文摘要。** 同一整数分支在 $1\le d<p$ 的每个间距下，精确二阶矩都等价于 $(3/\pi^2)p\log p$；还给出固定幂次窗口内一致的尾概率公式。不把结论外推到窗口两端或非均匀采样。

Use the strict branch $M_p^{(d)}$ of [the all-gap Haar limit](UNIFORM-ALL-GAPS-TYPICAL.md), with $r$ uniform modulo $p$. Uniformly for every $1\le d<p$,
$$
\mathbb E[(M_p^{(d)})^2]\sim (3/\pi^2)p\log p .
$$
For each fixed $0<\varepsilon<1/4$, uniformly in both $d$ and $p^{1/2+\varepsilon}\le X\le p^{1-\varepsilon}$,
$$
\Pr(M_p^{(d)}>X)\sim (3/\pi^2)p/X^2 .
$$
These are statements for the integer branch. By the comparison in the companion note the actual normalized defect $Z$ has the same critical moment when $d/a=o(1)$ uniformly under full residue sampling. We do not claim a tail equivalent uniformly up to the two endpoints at arbitrary rates, or the same constant for $Z$ when $d/a$ stays positive. The proof was independently audited by a separate model run.

Use the primitive short-slope box of [the original mesoscopic argument](README.md): R=p/X, u>0, (v,u)=1, u,|v|≪R, discard u<δR and restore later. Here r=−v/u. The tested right-hand side divided by p, modulo one, is θ=d(v²u^−1−v)/p modulo one. For each fixed nonzero Fourier test mode h in θ choose a reduced Dirichlet approximation bd=A p+e, 1≤b≤p^(ε/2), |e|≪p^(1−ε/2), e≠0; put c≡−d p^−1 mod u. Then exact reciprocity writes the test phase as
   e_{bu}(h(bc+A)v²−h A u v) e(h e(v²/u−v)/(bp)).
This is exactly the l=0 completion treated in [the uniform typical-law proof](UNIFORM-ALL-GAPS-TYPICAL.md): the complete quadratic sum over (v,u)=1 is bounded by τ(u)√(2bu |h| gcd(e,u)), and the normalized L¹ completion cost is O_{h,δ}(√((1+|e|u/p)/b)+log(2bu)). The approximation uses only that u≈R and |v|≪R and holds uniformly in the chosen d. After summing u, divide by R² and use Σ_{u≤BR}√gcd(e,u)≤BR τ(|e|). The normalized nonzero-mode error is at most
   p^{o(1)} [√((1+|e|R/p)/R)+√(b/R) log p] = o(1),
uniformly, since R≥p^ε. Thus the exact phases are jointly equidistributed with the scaled short primitive slopes in this box. The zero mode is still primitive-pair density 6/π². A fixed finite approximation to interval tests is enough, so we never require completion constants uniform in h.

The same triangle proof now applies verbatim using the exact phase θ. There is no need to neglect the real part d(v²/u−v)/p: after completion it is already incorporated in θ. Integer solutions in a given line are only O(R) apart, so replacing by triangle line intersections has negligible error as R/X→0 uniformly. Boundary layers are removed by continuity in the equidistributed variables; then let δ→0. Hence the no-hit slopes have limiting scaled count (6/π²)∫_{a>0,b'∈ℝ}(1−max(b',0)−max(a−b',0))_+ da db'=3/π². The covering-radius reduction and distinctness of slopes are uniform because they depend only on the linear lattice and R²=o(p). This proves the claimed window equivalent.

Integrate the tail against 2X dX: the window contribution is (3/π²)(1−4ε+o(1))p log p, and the exterior contributes O(ε p log p+p) by the earlier covering-radius upper bound, which only depends on the linear lattice and applies to the strict triangle as well. The integral cuts off at $p+1$ (taking $x=p+1$ works for every residue); that last bounded-width interval does not change the estimate. This proves the critical constant after ε→0. No computation is used.
