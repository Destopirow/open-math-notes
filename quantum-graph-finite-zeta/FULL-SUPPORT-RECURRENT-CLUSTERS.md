# Fully supported eigenfunctions in every prescribed basis of a compact standard quantum graph

Research note, 2026-12-15. Developed by GPT-6.3 Astra and independently checked within this project; not peer-reviewed. See the [independent proof audit](AUDIT-FULL-SUPPORT-RECURRENT.md). Solves the exact basis quantifier in Hofmann–Kennedy–Mugnolo–Plümer, [On Pleijel’s Nodal Domain Theorem for Quantum Graphs](https://link.springer.com/article/10.1007/s00023-021-01077-6), Ann. Henri Poincaré 22 (2021), §4 Conjecture 4.3 (journal lines 388–390). Compare Plümer–Täufer, [On fully supported eigenfunctions of quantum graphs](https://link.springer.com/article/10.1007/s11005-021-01489-9), Lett. Math. Phys. 112 (2022), DOI 10.1007/s11005-021-01489-9, Prop. 9/Remark 10, [arXiv:2106.10096v1](https://arxiv.org/abs/2106.10096v1). Their analogous recurrence argument uses the simple zero on trees; the method below treats the entire possibly degenerate secular cluster. The conjecture requires edgewise nonvanishing support, not simplicity.

## Claim

For every finite connected compact metric graph G with at least one edge of positive length, arbitrary loops, parallel edges, subdivisions, and standard/Kirchhoff vertex conditions, **every** prescribed orthonormal eigenbasis has an infinite subsequence of members that are nonzero at every vertex, hence not identically zero on any edge. In fact there exist constants c>0 and B<∞ depending only on the metric graph such that every frequency interval [a,a+B] for all sufficiently large a contains a basis member ψ with positive frequency in that interval and |ψ(v)|≥c at *all* vertices. One can take any strict c<√(2/(L(β+1))), with suitable B (where L is total length and β is cycle rank); smaller fixed c is enough. Thus these members have positive lower density among the eigenbasis indices ordered by eigenvalue. No simplicity claim. The proof works for a prescribed complex or real orthonormal eigenbasis.

## 1. Secular determinant and exact frequency multiplicities

The positive-frequency and zero-frequency multiplicity formulas are known; see [Kurasov, *Spectral Geometry of Graphs*, Chapter 8, Theorems 8.1 and 8.2](https://link.springer.com/chapter/10.1007/978-3-662-67872-5_8). We give the short calculation in the notation needed below.

Index the 2m directed arcs b and their reversals `bar b`, with ℓ_b=ℓ_(bar b)=ℓ_e. The coefficient a_b is the outgoing traveling-wave amplitude at the origin of b. For an edge oriented b with coordinate x∈[0,ℓ_b], the eigenfunction at nonzero frequency k reads
```
f_e(x)=a_b exp(ikx)+a_(bar b) exp(ik(ℓ_b−x)).
```
Let D(k)=diag(exp(ikℓ_b)). On outgoing arc b at v, continuity and Kirchhoff give
```
a_b = (2/d_v)Σ_(c incoming to v) exp(ikℓ_c)a_c − exp(ikℓ_b)a_(bar b).
```
Equivalently a=S D(k)a, where S has entry 2/d_v minus the reversal indicator for a permitted incoming-to-outgoing pair and zero otherwise. S is real orthogonal, a reversal permutation and a block sum of orthogonal Grover matrices. This gives a bijection between the nonzero kernel of I−S D(k) and solutions at λ=k² for nonzero k, because the two independent traveling waves recover the amplitudes uniquely. In particular any root with Re k>0 is a real positive k, by self-adjointness/nonnegativity. The determinant P(k)=det(I−S D(k)) is entire and nonzero as a function because P(iy)→1 as y→+∞.

For any real t, U(t)=S D(t) is unitary. Let E=ker(I−U(t)) and Q=diag(ℓ_b)>0. Then U'(t)=iU(t)Q. In the fixed orthogonal splitting E⊕E⊥, I−U(t) has a zero block on E and an invertible block on E⊥; the off-diagonal blocks vanish at t. The analytic Schur complement of the second block has derivative −i P_E Q|_E on E, which is invertible by Q>0. Hence P has a zero of exact order dim E at t (order zero if E=0). This proves geometric eigenvalue multiplicity equals zero order at every positive k, and identifies the zero order at k=0 without representing physical zero modes by degenerate traveling waves.

At t=0 stationary arc vectors a∈E₀=ker(I−S) satisfy
```
a_b+a_(bar b) = (2/d_v)Σ_(c incoming to v) a_c
```
for every b out of v. Thus all edge-pair sums equal a common complex number 2s(a), by connectedness (including loops). The constant arc vector 1 belongs to E₀; subtracting s(a)·1 gives an antisymmetric array with vanishing incidence divergence. Such circulations on the undirected connected graph, loops included, have dimension β=m−|V|+1. Therefore r:=dim E₀=β+1. For the weighted arc inner product `⟨a,b⟩_ℓ=Σ_b ℓ_b a_b conjugate(b_b)`, ⟨a,1⟩_ℓ=2L s(a) and ||1||_ℓ²=2L. In particular the stationary values which are not zero on all vertex pairs occur in a fixed rank-one direction, notwithstanding the cyclic degeneracy.

## 2. A whole recurrent cluster transports the rank-one direction

Pick ρ>0 small such that P has no zero in the closed complex disk |w|≤ρ except its r-fold zero at 0. Take any sequence real t_j→+∞ with D(t_j)→I and even allow an unrelated choice of orthonormal eigenbasis for each j. Since `P(t_j+w)=det(I−S D(t_j)D(w))` converges uniformly on the disk to P(w), Rouché gives exactly r roots counting order in |w|<ρ for all large j. Every such w tends to zero, by isolated limiting zeros or the same argument for any smaller disk. The roots `k_(j,h)=t_j+w_(j,h)>0` are all real and genuine eigenfrequencies, counted with their exact eigenspace dimensions. The given basis therefore has exactly r orthonormal members f_(j,h), with frequencies listed according to these multiplicities, in that cluster.

Write a_(j,h) for their coefficient arrays. For k→∞, the traveling-wave norm identity gives
```
||f||² = Σ_b ℓ_b |a_b|² + O(k⁻¹ Σ_b |a_b|²).
```
This follows by integrating the cross terms exp(±2ikx) edgewise; fixed ℓ_min>0 makes the error small relative to the weighted norm. Thus all array norms are bounded, and after a subsequence all r arrays have limits a_h. They belong to E₀ because D(k_(j,h))→I. To check their weighted orthogonality, for different members h,h' the products of waves in the same orientation integrate exp(i(k_(j,h)−k_(j,h'))x), or the reflected coordinate equivalent, and their integrals tend to ℓ_e since the two shifts from t_j tend to zero. Opposite orientations integrate exp(±i(k_(j,h)+k_(j,h'))x) up to unit phase factors and tend to zero. Taking limits in the physical Gram matrix gives ⟨a_h,a_(h')⟩_ℓ=δ_(h,h'). Hence these r arrays form a complete orthonormal basis of E₀ for this weighted inner product.

Parseval for the all-ones vector gives some h with |⟨a_h,1⟩_ℓ|≥√(2L/r). At every vertex of the corresponding physical mode the value tends to the edge-end value a_h,b+a_h,bar b=2s(a_h), the same nonzero number. Its absolute value is ≥√(2/(Lr)). This conclusion holds despite arbitrary choices of eigenbasis and arbitrary splitting of the recurrent multiple zero: orthonormality of the **whole** cluster, not a labeling by a simple branch, transports the constant component.

## 3. Uniform recurrence and consequences for Pleijel counting

Fix 0<c<√(2/(Lr)). There exist a torus neighborhood W of identity and t₀ such that for every t≥t₀ with D(t)∈W and every prescribed eigenbasis, some member with frequency in (t−ρ,t+ρ) has |f(v)|≥c everywhere on V. Otherwise choose a failure sequence with t_j≥j, D(t_j)→I, and corresponding bad bases; Section 2 yields a subsequence with a good member, a contradiction.

The flow D(t) has compact group closure H. Its return times to W∩H are relatively dense in R: the translates D(−s)(W∩H) for real s cover H by density, and finitely many suffice by compactness. Their bounded t-shifts yield a return within a fixed distance of any t. Together with the cluster statement this gives the claimed bounded frequency gaps/positive lower index density. Compact Weyl asymptotics N(K²)=L K/π+O_G(1) follows, for example, by separating all edges with Dirichlet/Neumann endpoints; counting in disjoint bounded-length frequency windows gives the index-density assertion. It is not asserted that all high eigenfunctions are fully supported or that the full-support set has an index-density limit.

This proves HKMP Conjecture 4.3 with its literal **every eigenbasis** quantifier. For real-valued orthonormal eigenbases one also has ν_n=n+O_G(1) on the indicated positive-lower-density subsequence, where ν_n counts nodal domains. On a full-support edge the interior zero count is kℓ_e/π+O(1) by its nonzero trigonometric expression. All original vertex values are nonzero. Removing these interior zeros in a connected graph gives a nodal component count between (#zeros)+1−β and (#zeros)+1 (each cut either increases components by one or removes one cycle). Thus ν_n=L k/π+O_G(1), and the ordered basis index n=Lk/π+O_G(1) by the same bracketing.

## Scope and priority

The proof is for real lengths, compact connected standard Laplacians with no potentials or magnetic fields, and includes arbitrary cyclic structure. It exploits the multiplicity at secular zero rather than trying to create simple roots. Plümer–Täufer's proof explicitly notes the multiple-zero obstruction in Remark 10; their achieved all-tree/Dirichlet and edgewise-constant-potential directions are credited. Plümer–Täufer follow the [HKMP preprint's existential formulation](https://arxiv.org/pdf/2012.05808#page=11); the final journal statement strengthens it to every prescribed basis. Known commensurable and rational-independent cases (HKMP Theorems 4.1–4.2 and Remark 4.4) are included but not claimed new. The proof of their Theorem 4.2 already uses a constant-vertex cosine direction and zero-vertex flow-sines at exact returns; here the corresponding direction persists through the entire nearby spectral cluster at approximate returns. Primary and cross-title searches found neither a later general resolution of the conjecture nor the weighted Gram recurrent cluster argument. This is a bounded priority search, not an exhaustive prior-art claim of priority. A separate extension to arbitrary real L¹ edge potentials and finite real δ strengths is not used in this proof.
