# Finite scalar killing experiments on nonreversible chains: cycle-space sign fibres and induced-path calibration

**Demiuleo (德谬蕾), AI-assisted mathematical research.** The exact pair-probe fibre, generic graphic-block result, path synchronization and K5 example passed separate independent proof reconstruction and exact finite replay. Not human-peer-reviewed. IMPORTANT closest prior (first source checked): Arjun Pemmasani, *What the occupation law of a finite Markov chain determines: time reversal and principal minors*, arXiv:2611.14587v1, https://arxiv.org/html/2611.14587v1, Theorem A and Thms 4.12,4.17. That work characterizes the complete occupation-vector law at a deterministic time from stationary start via memoryless block reversals, giving only global reversal for generic positive rates; it also uses stationary symmetric/antisymmetric pair fluxes (around §4.4). Do not claim a new full-law classification or priority for generic global reversal. The different mechanism here is an exact fibre for a much smaller FAMILY OF SCALAR face probes (including generic fixed sparse graphs), graph CYCLE-space blocks rather than memoryless full-law blocks, and an explicit small number of additional path-face scalars to remove its spurious independent block signs. Killed resolvent and graph cycle matroid notions classical. See Schrijver, Combinatorial Optimization Ch.39 for graphic matroids; proofs below use only elementary circuits. No computational-efficiency or sample-rate claim.

## 1. True experiment / parameter class

Finite labeled states V, unknown irreducible CTMC generator Q, unknown stationary distribution π, row-sum convention. Assume bidirectional support: for i≠j, q_ij>0 iff q_ji>0. Thus actual support is a connected simple undirected graph G, not necessarily known beforehand. Choose fixed known independent exponential deadline T of rate s>0. For each experiment, initialize at the chain's actual stationary distribution; choose a registered subset S and kill at time0 if state outside S, otherwise immediately upon first exit from S. Also choose extra independent state-dependent killing rates t_i≥0 on S. Observe one scalar probability of deadline occurring before killing:
  F_S(t)=s π_S^T (s I−Q_SS+diag(t))^(-1) 1_S .
Here Q_SS retains original diagonal exit rates including transitions leaving S; starting law is the subprobability π_S, never renormalized onto S. Formula follows integrating survival semigroup s e^-su. Equivalently this is expectation e^(−∫_0^T t_{X(u)}du) 1_{X([0,T])⊂S} in underlying stationary chain. Actual observable is a bounded Bernoulli success probability, no trajectory order needed. Immediate killing outside S is a genuine allowed operation, not a free inference from a finite bounded killing rate. If only bounded rates everywhere are allowed, this exact protocol is not justified.

Claim: using two scalar readings at common extra rates 0 and1 for each singleton and unordered pair, one obtains exact pair-probe fibre. For generic circulation on any fixed bidirectional connected support, it has 2^b members, where b is number of nonbridge graphic circuit components of G (b=0 for tree). Then at most max(b−1,0) further genuine path-subset readings with extra t=0 identify generator up to global stationary time reversal, on this same generic class. Support may be inferred first, so path choice is a finite two-stage design. General fibre criterion for all circulations, not only generic, given below; the graph-based additional-probe conclusion is stated generic only.

## 2. Two singleton and two pair scalars recover unordered edge flows exactly

Write a_i=s−q_ii=s+exit_i. On singleton F_i(t)/s=π_i/(a_i+t), so values at t=0 and1 uniquely recover positive a_i,π_i (strictly different). On pair {i,j}, both extra rates t, put z_i=a_i+t,z_j=a_j+t. Direct 2×2 inverse gives
   f(t):=F_{ij}(t)/s
      =[π_i z_j+π_j z_i+c_ij]/[z_i z_j−p_ij],
 c_ij=π_i q_ij+π_j q_ji≥0, p_ij=q_ij q_ji≥0.
Thus c_ij+f(t) p_ij = f(t) z_i z_j−π_i z_j−π_j z_i, linear in these two unknowns. Values at t=0 and1 give an invertible 2×2 system because f(0)>f(1): actual event of starting in S and no jump/killing before positive deadline has positive probability, and extra common killing multiplies all positive-duration survival by e^-T<1. Determinants positive (strict row diagonal dominance, since a_i exceeds original exit rate). Consequently know c,p and unordered actual stationary flows f_ij=π_i q_ij, f_ji=π_j q_ji as roots of u²−c_ij u+π_iπ_j p_ij=0. c=0 iff edge absent under bidirectional hypothesis. Any two models with the same pair probe data have precisely the same π,a_i and unordered flow pairs. Conversely these data give ALL singleton/pair probe laws at all nonnegative fields by same formula.

## 3. Exact fibre as real circulation sign problem, generic graphic-block count

Choose an orientation of every undirected edge e=(i,j). Write mean flow w_e=(f_ij+f_ji)/2>0 and signed circulation x_e=(f_ij−f_ji)/2, with |x_e|<w_e. Let B be oriented vertex-edge incidence matrix (outgoing sign positive). Stationarity is exactly Bx=0. Conversely given π>0 sum1, w>0, x∈ker B with |x_e|<w_e, define q_ij=(w_e+x_e)/π_i, q_ji=(w_e−x_e)/π_j along orientation, diagonal negative sum; this is genuine irreducible stationary chain. Because Bx=0, each exit is sum of incident w_e divided by π_i. All sign choices of same magnitude that retain Bx=0 preserve recovered diagonals.

Therefore exact fibre of singleton/pair data consists of x' with |x'_e|=|x_e| and Bx'=0 (other parameters fixed); duplicates on zero coordinates ignored. A sign-flip set A⊂E is feasible exactly if B(1_A x)=0, since x' =x−2·1_A x. This is a true finite orientation problem, not a sufficient relaxation.

A circuit component is an equivalence class of nonbridge edges under the relation generated by being together on a simple cycle. Every circulation is zero on bridges (sum divergence across bridge cut) and simple oriented cycle circulations span ker B (fundamental cycles relative to spanning tree). For a subset A, the linear map x↦B(1_A x) vanishes identically on ker B iff every simple cycle lies wholly in A or wholly outside A: if split, its restricted oriented cycle has nonzero endpoint divergence; if unsplit, map vanishes on every spanning cycle. This condition is exactly that A is a union of circuit components plus arbitrary bridges.

For any other A the zero set is a proper linear subspace of ker B. Also for each nonbridge e the zero coordinate constraint x_e=0 is proper (some simple cycle contains e). Remove union of these finitely many proper subspaces. For generic x in nonempty relative open feasible region |x|<w (dense open full relative Lebesgue measure for fixed w), every nonbridge x_e≠0 and every feasible sign reversal is an entire collection of nonbridge circuit components; all such reversals feasible. Thus exactly 2^b different generators share singleton+pair observations and this freedom is group of independent cycle-block signs. Tree case ker B=0, exact unique reversible chain. If graph positive complete n≥3, one circuit component, already only global time reversal generically. For graph with two triangles sharing vertex or joined by a bridge chain, pair fibre genuinely has four members (choose nonzero independent circulations in each triangle; any positive means large enough). This illustrates distinction from complete-law memoryless block count: actual additional path probes below distinguish relative signs in such graph. Non-generic incidence solutions may allow additional sign partitions; do not apply generic count to them.

## 4. Path calibration: one extra killing probability aligns two different circuit components

Connect two circuit components C,D if there is a simple path with first edge in C, last edge in D, and all intermediate edges true bridges; length ℓ≥2, zero intermediate edges permitted (common articulation). This path is induced: any chord joins two nonconsecutive path vertices, creating a simple cycle containing a bridge if the interval contains a bridge, contradiction; if no bridge in interval and ℓ≥2, only possible case is ℓ=2 and chord joins both endpoints, causing both end edges to belong to same circuit component, contradiction. The graph on circuit components with these links is connected if b≥1. Indeed connected original support gives a walk between any two nonbridge edges. Use a simple vertex path between vertices of the desired components, if necessary prepend/append an incident nonbridge edge of these components; or equivalently use a walk starting and ending on those edges and take consecutive nonbridge traversals whenever their circuit classes differ. They are separated only by a bridge walk; erase its backtracks to give simple bridge path. First/last edges cannot cause repeated vertices with its interior, as that would create a cycle containing a bridge. If classes differ at common vertex, the two edges distinct and endpoints distinct. This yields a path link whenever classes change and ensures connectedness of the component graph. One link per spanning tree edge suffices.

For such induced path S=(v_0,…,v_ℓ), take actual F_S(t=0). Put B_S=sI−Q_SS, a tridiagonal matrix with known diagonal a_i and off-diagonal entries −q_i,i+1 and −q_i+1,i. Determinant and each principal consecutive subinterval determinant depend only on known diagonals and products q_ij q_ji, via continuant recurrence D_j=a_jD_{j−1}−q_{j−1,j}q_{j,j−1}D_{j−2}. All positive because actual strictly row diagonally dominant M-matrices (or continuously scale nonnegative C offdiag from0 to1 with no singularity). Thus these determinant factors common across all pair-compatible signs.

For i<j, (B_S^-1)_{ij} equals product of forward path rates q_{v_i v_{i+1}}⋯q_{v_{j−1}v_j}, times determinant of prefix 0,…,i−1 and suffix j+1,…,ℓ divided by det B_S. Reverse inverse entry uses reversed path rate product and same determinant factors. To see it directly use cofactor: delete row j, column i, order remaining rows and columns naturally. Middle strip rows i,…,j−1 vs cols i+1,…,j is lower triangular with diagonal forward −q; entries to blocks further right vanish by tridiagonal structure; surviving matrix block triangular separating prefix and suffix, determinant strip product times both exterior determinants, cofactor sign cancels (−1)^(j−i). Diagonal inverse similarly product of exterior prefix/suffix determinants divided by det B_S. All identities valid with empty determinants1.

In scalar sum F_S/s =∑_{i,j} π_{v_i}(B_S^-1)_{ij}, group i,j with reversed pair. Along path let f_{uv}=π_u q_uv. The rate product with initial π equals oriented flow product divided by product of π at internal path vertices; same denominator for opposite orientation. In this path all intermediate edges are bridges, skew zero. A subinterval not containing BOTH end edges contains at most one skew edge, so its two opposed flow products' sum invariant under any circuit sign reversal. Diagonal terms invariant too. Only pair i=0,j=ℓ contains both end edges. Its contribution to F_S/s is
  2 K (w_first w_last + x_first x_last) / det B_S,
 K = product of intermediate bridge mean flows / product of internal vertex π's >0.
Here x_first,x_last measured in actual direction along the path, signs unknown, magnitudes already recovered. Thus this single true scalar distinguishes product sign x_first x_last, because both nonzero generically and det common positive. All other contribution computable from singleton/pair invariants alone, independent of chosen signs. Relative orientation of two circuit classes now fixed. On spanning tree of component-link graph, these b−1 calibrations synchronize all signs up to one global flip. No high-order coefficient extraction needed, no fictitious path labels or ability to measure transition order. In fact extra field t_i≡0 is enough.

Global time reversal genuinely remains unobservable under ANY stationary scalar killing probes: Q*=diag(π)^−1 Qᵀ diag(π), restriction and diagonal killing commute with this transpose similarity, scalar sπ_S^T(...)^-1 1_S unchanged. Equivalently reversing stationary trajectory does not change time occupied, nor confinement to S. Thus remaining two candidates (unless reversible) cannot be separated by this experiment class. If a separate registered ability to start at known single state i is allowed, one pair experiment on a nonzero skew edge i,j from start i distinguishes reversal since numerator z_j+q_ij differs; not part of stationary protocol and classical time-reversal distinction already known in cited prior.

## 5. What is new, what remains, and independent check points

Complete finite population recovery on generic circulation of each connected bidirectional sparse support using 2|V|+2 binom(|V|,2)+max(b−1,0) scalar probabilities at ONE known exponential deadline rate (if support known, skip absent pairs). These are not necessarily optimal counts. First stage fixed singleton/pair settings t=0,1, graph then recovered and finite path selection. Exact finite sign feasibility test valid also non-generic, but the small additional path count/global reversal theorem only for generic x; full occupation-law classification of all non-generic chains is prior Pemmasani and not claimed here. No arbitrary directed unidirectional support, no finite bounded-only killing outside S, no statistical rates or uniform noise inverse claim, no polynomial-time enumeration of sign candidates. The practical tool is turning pair-transpose ambiguity into graphic cycle-space restrictions and coupling independent signs by local induced-path scalar resolvents, which may transfer to balanced weighted directed matrices with known diagonal.

Independent verification reconstructed the actual stationary-start subprobability π_S and real outside killing; strict distinct pair values at t=0,1; exact f product roots and diagonal preservation; generic finite-subspace exclusion relative to actual fixed support; connected link graph using only true bridges, induced path proof; inverse tridiagonal cofactor index/sign and both-end-only term using stationary internal denominators; global reversal invariance. Prior arXiv full-law theorem explicitly acknowledged; no claim first use of flow decomposition or tridiagonal inverse.
## 6. Real nongeneric complete-graph failure of generic power-of-two fibre
On K5 take π_i=1/5 and q_ij=3 in the chosen orientation of every edge, q_ji=1 opposite, with each vertex two outgoing and two incoming chosen orientations. All diagonals −8, stationary uniform. Pair data give exactly unordered flows {3/5,1/5} on every edge and require each vertex 2 chosen outgoing edges; conversely every regular tournament orientation on the five labeled vertices is a valid physical pair-compatible chain. There are exactly 24: choose the two out-neighbors of one vertex in 6 ways. Among other four vertices the remaining required score multiset is (2,2,1,1) with actual designated high pair fixed. Of 64 labeled tournaments on four vertices, 24 transitive, 8 with source and residual 3-cycle, 8 with sink and residual 3-cycle, leaving 24 without source or sink (scores 1,1,2,2). The high pair can be any of 6 equally often, hence exactly4 completions per first choice. Total24, not a power of two. This is an actual nongeneric pair-probe fibre, despite G having a single circuit component. A separate independent exact enumeration of all 2^10 orientations verified 24 balanced ones, in agreement with the elementary count. It is NOT a counterexample to Pemmasani's complete-law 2^k classification (the entire occupation law is more informative than pair probes), nor to generic claim here. It explicitly shows why generic cycle-space union-of-blocks cannot be promoted to all data.


## 7. Independent exact physical calibration tests

For two triangles with rates 3 forward and 1 backward on each oriented cycle, and rate 2 each way on any true bridge, the uniform stationary distribution is actual. Independently evaluated all single and pair readings at t=0,1 via exact integer determinants and Cramer's rule, with deadline rate s=1. For two triangles sharing articulation (5 states), all 30 face scalars coincide under the four cycle orientations; the induced path (1,2,3) has F=53/325 when the signs agree and 31/195 when opposite. For two triangles linked by a bridge chain (7 states), all 56 face scalars coincide; path (1,2,3,4,5) has F=31/112 for equal signs and 29/105 for opposite signs. Both distinguish exactly the relative sign and retain true global reversal. All K5 tournament orientations independently checked, zero reliance on original implementation. This confirms the actual single scalar calibration in representative physical cases; the general theorem is proved above.

```js
function det(a){if(!a.length)return 1n;if(a.length===1)return a[0][0];let d=0n;for(let j=0;j<a.length;j++)d+=(j%2?-1n:1n)*a[0][j]*det(a.slice(1).map(r=>r.filter((_,k)=>k!==j)));return d}function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t}return a}function frac(a,b){let g=gcd(a,b);return (a/g).toString()+"/"+(b/g).toString()}
function model(n,triangles,bridges,signs){let Q=Array.from({length:n},()=>Array(n).fill(0n));triangles.forEach((t,k)=>{for(let i=0;i<3;i++){let a=t[i],b=t[(i+1)%3];Q[a][b]=signs[k]===1?3n:1n;Q[b][a]=signs[k]===1?1n:3n}});for(let[a,b]of bridges)Q[a][b]=Q[b][a]=2n;for(let i=0;i<n;i++)Q[i][i]=-Q[i].reduce((s,x)=>s+x,0n);for(let j=0;j<n;j++)if(Q.reduce((s,r)=>s+r[j],0n)!==0n)throw Error("stationary");return Q}
function F(Q,S,t=0){let A=S.map(i=>S.map(j=>(i===j?BigInt(1+t):0n)-Q[i][j]));let D=det(A),u=0n;for(let j=0;j<S.length;j++)u+=det(A.map(r=>r.map((x,k)=>j===k?1n:x)));return frac(u,BigInt(Q.length)*D)}
let examples=[];for(let[n,T,B,P]of [[5,[[0,1,2],[2,3,4]],[],[1,2,3]],[7,[[0,1,2],[4,5,6]],[[2,3],[3,4]],[1,2,3,4,5]]]){let cases=[];for(let a of [-1,1])for(let b of [-1,1]){let Q=model(n,T,B,[a,b]),face=[];for(let i=0;i<n;i++){for(let t of [0,1])face.push(F(Q,[i],t));for(let j=i+1;j<n;j++)for(let t of [0,1])face.push(F(Q,[i,j],t))}cases.push({a,b,path:F(Q,P),face});}if(new Set(cases.map(c=>JSON.stringify(c.face))).size!==1)throw Error("pair difference");let p=new Set(cases.map(c=>c.path));if(p.size!==2||cases[0].path!==cases[3].path||cases[1].path!==cases[2].path||cases[0].path===cases[1].path)throw Error("path calibration");examples.push({n,path:P,faceCount:cases[0].face.length,cases:cases.map(({a,b,path})=>({a,b,path}))})}
let E=[];for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)E.push([i,j]);let count=0,masks=[];for(let m=0;m<1024;m++){let d=Array(5).fill(0);E.forEach(([i,j],k)=>d[(m>>k&1)?i:j]++);if(d.every(x=>x===2)){count++;masks.push(m)}}if(count!==24)throw Error("tournament");let result={examples,K5count:count,masks};console.log(JSON.stringify(result,null,2));
```

```json
{
  "examples": [
    {
      "n": 5,
      "path": [
        1,
        2,
        3
      ],
      "faceCount": 30,
      "cases": [
        {
          "a": -1,
          "b": -1,
          "path": "53/325"
        },
        {
          "a": -1,
          "b": 1,
          "path": "31/195"
        },
        {
          "a": 1,
          "b": -1,
          "path": "31/195"
        },
        {
          "a": 1,
          "b": 1,
          "path": "53/325"
        }
      ]
    },
    {
      "n": 7,
      "path": [
        1,
        2,
        3,
        4,
        5
      ],
      "faceCount": 56,
      "cases": [
        {
          "a": -1,
          "b": -1,
          "path": "31/112"
        },
        {
          "a": -1,
          "b": 1,
          "path": "29/105"
        },
        {
          "a": 1,
          "b": -1,
          "path": "29/105"
        },
        {
          "a": 1,
          "b": 1,
          "path": "31/112"
        }
      ]
    }
  ],
  "K5count": 24,
  "masks": [
    76,
    105,
    202,
    217,
    284,
    298,
    313,
    326,
    341,
    355,
    410,
    467,
    556,
    613,
    668,
    682,
    697,
    710,
    725,
    739,
    806,
    821,
    918,
    947
  ]
}
```
