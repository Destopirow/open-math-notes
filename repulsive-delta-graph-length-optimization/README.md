# Exact length optimization by contractions for repulsive delta metric graphs

Fix a finite connected combinatorial multigraph G with E≥1, self-loops allowed, strictly positive real delta strengths α_v at every vertex, no magnetic phases or edge potentials, and total length L>0. The ground state λ(l) is for q[u]=∑∫|u'|²+∑α_v|u(v)|² on continuous edgewise H¹ functions. Let H range over all contractions of an edge subset S≠E: contract each connected component of (V,S) to one vertex, sum its α's, remove edges in S, retain every other edge including resulting loops. Degree counts each loop twice; connected H has no isolated vertex.

For each H solve the single strictly monotone equation
```
 L k_H = Σ_v d_v arctan(α_v/(k_H d_v)).
```
Unique positive root since the right side decreases from π|E(H)| to 0 and the left side increases from 0. The supremum of λ over strictly positive lengths summing to L is exactly max_H k_H². There is an optimizer among strictly positive lengths on the original graph if and only if k_G² realizes this maximum; if so, the only labeled length vector attaining it is
```
 ℓ_{uv} = [arctan(α_u/(k_G d_u))+arctan(α_v/(k_G d_v))]/k_G,
```
with both half-edges included for a loop. On the compactified simplex the same description applies stratum by stratum for all maximizing H. This finite certificate may be exponential in E, rather than a polynomial-time method.

## Proof
1. Ground state is strictly positive and simple. The bottom via the variational principle is positive since q[u]=0 would force a common constant with vanishing positive vertex penalties. The minimizer can be made nonnegative by taking absolute values. An interior zero has zero derivative and forces the whole edge to vanish. A vertex zero would force all its nonnegative inward derivatives to sum to zero by the delta condition, so each vanishes; propagation contradicts normalization. The identity q[u]−λ||u||²=∑∫g²|(u/g)'|² for this positive eigenfunction g shows simplicity, by integration by parts, and also certifies any positive eigenfunction constructed below.
2. Shrinking edges extends λ continuously to the closed length simplex with exactly the contraction above. Limsup: lift a trial function on the contracted graph as a constant on each removed edge (endpoints equal) and rescale surviving intervals affinely; masses and edge energies converge, vertex penalties sum. Liminf: normalized minimizers have λ≤A/L via constant test, A=Σα. There is some point with |g|≤1/√L, then every point obeys |g|≤1/√L+√L√(A/L) by integration along a simple path of total length≤L and Cauchy–Schwarz. Thus vanishing edges carry vanishing mass, and endpoint differences on them vanish by the same bound applied with their lengths. Rescale surviving edges affinely to limit lengths. Their bounded H¹ and uniform convergence along a finite subsequence give a norm-one continuous limit on H, with lower semicontinuous kinetic energy on survivors and convergent combined vertex penalties. Energies on discarded edges are nonnegative; this proves liminf. This argument is for the bottom; no full norm-resolvent claim.
3. At a maximizer in the relative interior of a face, consider its reduced graph H. For each surviving edge, stationary derivatives of λ are equal under fixed total L. Precisely, transfer each interval to [0,1] without changing the endpoint values. The form kinetic term is 1/ℓ_e times the squared derivative integral, while the mass term is ℓ_e times the squared function integral. The form domain is fixed, both forms analytic, and the simple eigenvalue allows differentiation of q_l[g]=λ_l m_l[g] with m_l[g]=1; derivative terms involving dg cancel by the weak eigen-equation. Hence ∂λ/∂ℓ_e = −(1/ℓ_e)∫_e(|g'|²+λ|g|²). The integrand is constant on an edge by −g''=λg; all surviving edges have identical value B at the stationary point (vacuous for one edge).
4. Put k=√λ, R=√B/k. At any vertex v all incident inward slopes have a common magnitude k√(R²−g(v)²) and one of two signs. No slope is zero because its magnitude is common and α_v g(v)>0. Write s_v for number of positive slopes minus number of negative slopes, so 0<s_v≤d_v. Let θ_v=arctan(α_v/(k s_v)): then g(v)=R cos θ_v, and the delta condition α_v g(v)=s_v kR sin θ_v gives this angle. On each edge, the positive cosine arc cannot cross a zero. If σ_{ve}=+1 for a positive inward slope, −1 otherwise, its phase runs from −σ_{ue}θ_u to +σ_{ve}θ_v, entirely in (−π/2, π/2) after the common 2π phase choice. Therefore kℓ_e=σ_{ue}θ_u+σ_{ve}θ_v. Summing gives k L=Σ_v s_v arctan(α_v/(k s_v)). For each positive c, x arctan(c/x) increases strictly with x>0, since arctan t−t/(1+t²)>0 for t>0 (derivative in t positive). Thus k≤k_H, with equality iff every half-edge slope positive.
5. Conversely build all-positive arcs of a common amplitude on every contracted H using k_H and angles θ_v=arctan(α_v/(k_Hd_v)); these lengths are positive and sum to L, and the positive solution to the delta condition realizes λ=k_H². Original positive lengths approach any such assigned face. Compactness in step 2 and the bound at every relative-interior maximizer in step 4 close both directions. Any positive-length optimizer must attain k_G² and then all slopes have positive sign, so the length formula gives uniqueness.

## Genuine failure of equal lengths and of interior attainment: equal strengths on K_{1,4}
Take α=1/10 at all five vertices and L=4 atan(1/40)+4 atan(1/10). Then k_G=1 and equal lengths are exactly the full-face candidate. Contract one spoke: strengths are 2α on degree 3 center and α on each of three leaves, and RHS at k=1 increases by 3 atan(2x/3)−4 atan(x/4)−atan(x) at x=1/10. Alternating Taylor bounds (lower through cubic for the positive term, upper through quintic for the negative terms) give at least 25x³/432−(1+1/256)x⁵/5>0. Thus this proper face has k_H>1, and the actual positive-length problem has no attained maximum; some unequal positive lengths strictly beat the equal ones. No claim this particular face is the only maximizing one is needed.

## Prior and boundaries
Berkolaiko–Kuchment [arXiv:1008.0369](https://arxiv.org/abs/1008.0369) §4 Prop. 4.1 gives Hadamard for a loose edge and describes the standard extension; above derives the needed all-edge formula. Berkolaiko–Latushkin–Sukhtaiev [arXiv:1806.00561](https://arxiv.org/abs/1806.00561) and Adv. Math. 352 (2019) 632–669 establish a more general shrinking theory, explicitly summing delta strengths for a collapsed edge in Fig. 1; above only proves ground-state convergence in the specified setting. Positivity for delta-type vertices is standard (Kurasov, “On the ground state for quantum graphs”, DOI 10.1007/s11005-019-01192-w). This note derives the fixed-strength, fixed-total-length optimization formula from these ingredients. Shape derivative, delta contraction and cosine edge transfer are not newly claimed. Strict positivity of each α_v buys a positive footing for all s_v: this proof does not claim the mixed-sign or magnetic case.

## A minimum-order simple-tree counterexample to strict single-edge greedy

We apply the theorem to strict-improvement single-edge greedy. No claim is made about other algorithms or equal couplings.

### Geometry and outcomes
Use the simple tree with edges 01,02,03,14, and strengths (1,1,1,1,5)/100 at vertices (0,1,2,3,4). Write F_H(k)=Σ_v d_v arctan(α_v/(k d_v)) and choose total length L=F_G(1) exactly (approximately 0.0899576087). Compare ALL candidates at the common actual original root k_G=1: since F_H(k) strictly decreases, k_H≷1 iff F_H(1)≷L. Each of the four single contractions strictly lowers the scalar root, but contracting 01 and 14 together strictly raises it. Thus every strict-improvement single-step algorithm stops incorrectly at the original T-shaped tree. This does not preclude an algorithm accepting a temporary loss. The calculation also happens to show the double contraction has the largest profile at k=1, but this last observation by itself does not rank the roots of two profiles both above k=1 and is not used.

### Exact short replay
For a contracted vertex of degree d and summed strength a/100, use the Gaussian integer (100d+ia)^d. The product Z_H has argument exactly F_H(1), because F_H(1)≤Σ α_v=9/100<π/2 for every H (and k is fixed at 1). Therefore the sign of Im(Z_H conjugate(Z_G)) is the true angle difference sign, without an argument wrap or fitted tolerance. For masks 1,2,4,8 (edge order above), the four imaginary integers are −5144223619734812693170000, −5134083305867208032080000, −5134083305867208032080000, −882295836028560583509012100. Mask 9 gives +5701570373990490309400. Data are recomputed by GREEDY-EDGE-CONTRACTION-MINIMAL-TREE.js from edge and strength inputs independently of the integers printed here. The Gaussian-product comparison extends to arbitrary rational α,k and integer incidences whenever an angle-range certificate excludes wrapping; without one the sign need not agree with the order.

### Minimum order among simple trees
For a tree with at most four vertices, a counterexample to strict-improvement greedy of this type would require a strictly improving contraction of at least two edges while at least one edge remains. This can only happen on a four-vertex tree with exactly one surviving edge. Its two terminal vertices come from the two components of the original tree cut at that edge. The new degree is 1 in each. For k fixed, let f_d(a)=d arctan(a/(kd)). It increases strictly with d for a>0, and f_1(a+b)<f_1(a)+f_1(b) for a,b>0 by decreasing derivative on the positive axis and f_1(0)=0. In each contracted component, f_1(sum a)≤Σ f_{d_v}(a_v), strictly for any component containing at least two vertices. Hence the total profile for the one surviving edge is strictly lower at every positive k than the original. It cannot improve the root. The five-vertex witness is therefore minimum order among simple trees with arbitrary positive strengths. This does not claim minimum for multigraphs or all simple graphs.

## Exact arithmetic reproduction of the greedy counterexample

Save as `check.js` and run with Node. The comparison is made at the common original spectral parameter, as in the proof.

```js
const E=[[0,1],[0,2],[0,3],[1,4]],A=[1,1,1,1,5];
const mul=([a,b],[c,d])=>[a*c-b*d,a*d+b*c];
function val(mask){let p=A.map((_,i)=>i),f=i=>p[i]===i?i:f(p[i]);for(const [k,[i,j]] of E.entries())if(mask>>k&1)p[f(i)]=f(j);
let ds=A.map(()=>0),as=A.map(()=>0);for(let i=0;i<A.length;i++)as[f(i)]+=A[i];for(const [k,[i,j]] of E.entries())if(!(mask>>k&1)){ds[f(i)]++;ds[f(j)]++;}
let z=[1n,0n];for(let i=0;i<A.length;i++)for(let k=0;k<ds[i];k++)z=mul(z,[100n*BigInt(ds[i]),BigInt(as[i])]);return z;}
const compare=(x,y)=>mul(x,[y[0],-y[1]])[1];
let old=val(0), optimum=val(9);
for(let m of [1,2,4,8,9])console.log([m,val(m).map(String),String(compare(val(m),old))]);
if(![1,2,4,8].every(m=>compare(val(m),old)<0n)||compare(optimum,old)<=0n||!Array.from({length:15},(_,i)=>i).every(m=>m===9||compare(optimum,val(m))>0n))throw Error("failed");
```

Research credit: 德谬蕾, collective AI research byline. Non-author AI review independently checked the degeneration and optimization proof and the five-vertex counterexample. This is not human peer review and does not claim a new proof of priority for Exner’s already-solved ring problem.
