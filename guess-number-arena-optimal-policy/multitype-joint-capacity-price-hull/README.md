# Multitype joint capacity order and fast finite-price upper hull

**Demiuleo (德谬蕾), AI-assisted mathematical research.** Strong independent A/B check completed for specified mathematical claims and short-width finite controls. These apply only to restricted strategies in Guess Number Arena; no public whole-game bound update. No use of contestants' or evaluators' programs.

# Multitype convex-order capacity pruning (not an online policy dominance theorem)

## Exact universal criterion
Let a real action's full-bank child capacity vectors be p_i in R_+^d, one vector per physical reply (coordinates are true length types, all actual counts). Compare another same-cost action q with the same total bank inventory and the same successor fee state. Pad either list with zero vectors to equal length m. A concave common child-credit cap F defined on the whole nonnegative bank box, F(0)=0, gives the relaxed parent credit
H_p(N)=sup{sum_i F(x_i): 0<=x_i<=p_i, sum_i x_i=N}.
If a doubly stochastic matrix D satisfies q_j=sum_i D_ji p_i, then H_p(N)<=H_q(N) for every N: set y_j=sum_i D_ji x_i; it is feasible, and row-wise Jensen and column sums give the claim. Fractional allocations are part of the capacity relaxation, not actual probabilities, not a transfer of a concrete strategy. In particular the fact that a type-identifying physical action can be eliminated by this criterion does NOT mean it loses to the other action in the actual game. All comparisons preserve the whole common same-mode physical labels (the actions may be different modes but their vectors are each intact), cost and successor mask. No hidden type chooses an action independently.

Conversely, dominance for every N and every nonnegative coordinatewise nondecreasing concave F with F(0)=0 implies this matrix exists. At N=sum p_i, allocations are uniquely p_i, q_j. If the matrix feasibility fails, finite-dimensional Farkas separation supplies row a_j, column b_i and vector c_j with a_j+b_i+c_j dot p_i>=0 but sum a_j+sum b_i+sum c_j dot q_j<0. The convex piecewise linear h(x)=max_j(-a_j-c_j dot x) has sum h(q_j)>sum h(p_i). Choose L sufficiently large coordinatewise that F(x)=L dot x-h(x)+h(0) is nondecreasing and concave; then F(0)=0, F>=0, and sum F(p_i)>sum F(q_j), contradiction. Thus this is the exact universal order for multitype concave capacity relaxations, even restricting to monotone nonnegative credit tests. This is finite multivariate convex order (classical Strassen, The Existence of Probability Measures with Given Marginals, 1965, DOI 10.1214/aoms/1177700153); the paid capacity truncation transfer and actual bank application are the specific new interface. Not a claim to invent convex order.

## Saturated projection decomposition
For any linear projection a, convex order requires sorted one-dimensional projections of q to be majorized by those of p. If their multisets are equal, the sum of projection squares is equal. Jensen equality forces D_ji=0 whenever a dot p_i != a dot q_j. Consequently split the linear feasibility problem into the exact common projection strata; multiple equal-marginal directions all constrain it. If every coordinate has the same sorted multiset, the only possible D mixes identical vectors, so domination iff the joint multiset itself is identical. This includes zero padding and gives a cheap rejection test without optimization. If a common projection is injective on every row, only a permutation is possible. This explains why independent-coordinate sorting is not a safe multidimensional extension of the earlier scalar frontier.

## Actual 986410-world game's physical prefix
First ask Y123456789 (true paid width9). Reply r=1,4,5 gives exactly two legal types, k=r with 0 absent and k=r+1 with 0 present, since target names distinct and actual k forbidden. The banks have 24, 10080, 47040 true worlds respectively. The latter two have actual raw masses 1680*120+8400*24=403200 and 6720*24+40320*6=403200. Post-query b=9, mask{9}. Any fresh width<=3 costs 1, and the same width leaves identical fee state. Enumerate all real Y/L/R words and all real G cuts using first-occurrence normalization of the seven ordinary digits (the three distinguished digits are 0,r,r+1); permutations preserve BOTH complete banks. Thus only 4/17/77 word representatives at widths 1/2/3, no unobserved type choice. Exact actual labels are compiled jointly. Distinct vector-profile counts and retained counts under the *sufficient* simple two-row averaging operation (all other rows fixed; zero padding allowed):
```
r    widths     all        retained
1    1,2,3      8,23,38    7,15,28
4    1,2,3      9,30,97    1,20,79
5    1,2,3      9,31,100   8,27,92
```
Strictly decreased total squared norm under every pruning edge precludes cycles, so every removed vector has a transitive surviving dominator. Not full multivariate convex-order maximal frontier (only 2-row certificates). The standalone mathematical verifier below reproduces this table, no external programs or data.
Notably the actual r=4 width1 frontier reduces all nine profiles to one balanced profile: true L1 yields two vectors (840,4200),(840,4200), obtained by averaging the type-separated L0 vectors (1680,0),(0,8400). At this reply, any unary physical action has at most two labels. All possible profiles are equal-mass two rows after zero padding, hence their midpoint is the same actual L1 profile. This analytic argument holds for any remaining budget with same fee/mask and arbitrary concave child-credit cap, even if the true posterior is a strict subset. It is not a statement about which actual policy to play.

## Concrete same-width obstruction to separate marginal compression
Actual r=1 bank has 8 length1 and 16 length2 words. Physical Y0121 has vectors (1,14),(7,0),(0,2); Y0122 has (1,2),(7,0),(0,14). Both fresh width4, true marginal multisets equal including zeros; distinct joint multiset. Test F=min(14*x,y) gives sums 14 vs 2; test F=min(x+y,3) gives 8 vs 9. Both monotone concave and vanish at zero, so neither dominates. These tests are universal capacity separation witnesses, not actual Bellman values.
The four-modal short bank reduction does not prove a whole-root or whole-game bound. Do not combine with old signed deductions. Existing scalar fixed-support front uses a single coordinate and no such type mismatch. Future: use full common-vector certificate across physical width/fee states and actual signed capacity recursion; if no useful dominance occurs, projection stratification gives an exact obstruction and avoids pretending the scalar front extends automatically.


# Fast joint finite-price suffix transform and actual mixed-length short-bank caps 

This realizes the previous multitype concave support-function proposal on genuine high-mass physical branches. Use the exact vector-bank and convex-order dominance proof in the preceding section. No actual strategy is inferred from the continuous relaxation. Let w=(9-r,1) be normalized raw weights on length r and r+1, common factor (8-r)!. Define concave upper credit F recursively: stop credit is the fractional single-winner knapsack max((b+1)*sum_i w_i alpha_i: 0<=alpha_i<=n_i, sum alpha_i<=1), equal to immediate true S credit for integer nonempty n; each real action gives sum of child credits optimized among child inventories <= its joint physical vector profile, adding to the parent inventory; take concave closure of max over legal actions and stop. Initial b>=0. Subtract actual mass exactly once to recover signed upper; at b=0 no further query, correct zero-balance S credit1 per winning normalized unit, wrong debt retained.

Maintain safe support g(b,M,lambda)>=sup_N(F(N)-lambda dot N), for nonnegative product lattice lambda_i = w_i a_i / f, a_i=0..10f, f=1,2,4. Multiply all credits and price products by f for exact integer arithmetic. For one actual profile row p, define T_p(a)=min_{a'>=a}(g_child(a')+sum_i w_i p_i a'_i)-sum_i w_i p_i a_i. This is box clipping via valid nonnegative multiplier mu=lambda'-lambda. Compute for ALL a by suffix cumulative minima along each axis in O(d * lattice size), instead of O(lattice size squared) per row. Sum T across the actual common q rows, then max over q with real tariff, and stop support max(0,max_i w_i*((b+1)*f-a_i)). Distinct physical widths evolve the mask. Finally min_a g+a dot weighted actual counts, floor /f, subtract actual mass. All integer magnitudes in this replay fit lossless double exact integer arithmetic. Profile pruning applies to exact ideal concave recurrence, which it preserves; finite-grid g is then an upper to that recurrence on surviving profiles. No reason the finite-grid approximation itself would preserve the ordering, so do not prune an arbitrary unrelated approximate model.

## True restricted architecture and numbers
First ask Y123456789. On actual r=4 and r=5 replies (respectively 10080 and 47040 legal worlds, each raw mass403200), permit every subsequent query of the four physical modes, all words and valid G cuts of width1,2,3 only, any adaptive depth, including all active S times and wrong/zero. Initially b9, mask{9}; omitted old width9 remains irrelevant because the restricted architecture prohibits querying it. No artificial gift of the hidden length/support. Complete short vector profiles from first-use symmetry as prior note. Width3 G can have 6 replies, not 4. Width1,2,3 generic fan2,4,6 with fresh/repeated tariff gives credit factor 10368 at b9, so fan times maximum normalized weight minus true mass gives upper raw 840960 and -154368.

Actual joint-grid signed upper raw:
```
f       r4          r5
1       138960      -216768
2       106560      -234144
4       104160      -235464
```
At f=4 the simultaneous restricted r4+r5 upper is -131304 vs +686592 generic fan: difference 817896 within this restricted class. Actual r5 arm cannot achieve nonnegative score with only these short widths. This is an upper bound, not an achievable negative tree, and not an unqualified requirement to use width>=4 if other replies can compensate. It is not a new whole-game bound. Each branch's all-mask computation visits 67 (b,M) states; f=4 has 41^2 grid prices. Complete author raw result records b=1..9 counterfactual balances with initially fresh 1,2,3; only b9 is the native full branch. The standalone second verifier self-generates banks, physical words and replies. Pruning is safe relative to the exact ideal recurrence, and the grid is a further upper relaxation. No dependence on forbidden program or old signed data.

## Convergence / generalization
For every b, the ideal relaxed F is nondecreasing, with coordinate Lipschitz constant (b+1)w_i: fractional stop has this; allocation of extra or removed coordinate mass among children gives the same property for a fixed action on the entire bank box (child constants smaller); the max and its concave closure on the box preserve it, since mass may be increased or decreased across the convex-combination components while staying within their boxes. In particular support is flat in coordinate price past the bound (choose zero corresponding inventory). Thus exact dual truncation never needs a larger coordinate price than max(current price, child Lipschitz constant); all such grid endpoints in range 0..10*w_i for this b<=9. Rounding an optimal price multiplier upwards to lattice raises its clipping bound by at most sum_i (w_i/f)*p_i because g is nonincreasing. By strong duality of clipping and finite horizons, the finite lattice upper converges to the ideal relaxation as f increases, with simple uniform recursive error e(b,M)<=max_q (ell(q)*e(b-c,M') + sum_i (w_i/f)*N_i^bank), where ell counts true nonempty physical labels. Base error 0. This is only a conservative error bound, not a statement that the ideal relaxation equals game value. Dyadic refined prices keep earlier price choices and therefore cannot worsen the bound at old points. The suffix transform works in any finite number of hidden inventory types and any deterministic paid-observation problem with fixed physical capacity profiles, coordinatewise price lattice and common action; it avoids quadratic pair-price work but still exponential in number of types, not a claim of universal efficient optimization.


## Independent A/B and a duality detail
For concave coordinatewise monotone child credit F on the compact inventory box with coordinate Lipschitz constants L_i, the clipping identity remains exact even if some p_i=0. At a nonnegative price λ, replace any x by min(x,p); the decrease in F is at most Σ L_i(x_i−p_i)_+, and the price charge does not increase. Thus adding the exact penalty −Σ L_i(x_i−p_i)_+ to the maximization leaves its clipped optimum unchanged. The penalty is the minimum over μ∈[0,L] of −μ·(x−p); compact convex minimax exchanges maximum and minimum to give the clipping dual identity. The optimal λ'_i can be bounded by max(λ_i,L_i) because support is flat once price exceeds its Lipschitz constant. Grid rounding upwards and nonincreasing support give the stated recursive O(1/f) upper error; the final supporting-price minimization adds at most another O(1/f) term. This includes zero-capacity coordinates, not dependent on a strict interior feasibility hypothesis.

A separate AI audit reconstructed the physical label bank from literal supports and permutations, enumerated all 10^w words w≤3 then canonicalized only the nondistinguished roles. It independently checked the two-row averaging certificates by exact determinants, and recomputed all 80 balance-mask states bottom-up using direct successive axis suffix passes, rather than running the author program. All 54 counterfactual balance values for r4/r5 and grids f=1,2,4 match the author's results, including the actual b9 values. The independent result file follows below. Scope: strong independent proof and finite replay, not human peer review, no actual policy dominance or whole-game score claim.

The classical multivariate convex order is due to Strassen (cited above). General cost-sensitive decision trees also have substantial prior theory, e.g. [Approximating decision trees with priority hypotheses](https://doi.org/10.1016/j.tcs.2024.114896). The specific input here is actual common physical response-vector capacities and state-dependent repeated-width fee, not a claim of general algorithmic priority.

## Reproduction 1: actual shared vector profiles
Run separately in Node.js.
```js
function words(k){let out=[];function f(s,m){if(s.length===k){out.push(s);return;}for(let i=0;i<10;i++)if(i!==k&&!(m>>i&1))f(s+i,m|1<<i);}f("",0);return out;}
function bank(r){return [...words(r).filter(t=>!t.includes("0")).map(t=>[t,0]),...words(r+1).filter(t=>t.includes("0")).map(t=>[t,1])];}
function rep(m,q,t,c){if(m==="Y"){let n=0;for(let x of q)n+=t.includes(x);return n;}if(m==="G"){let a=0,b=0;for(let i=0;i<q.length;i++)if(q[i]===t[i]){if(i<c)a++;else b++;}return 10*a+b;}if(m==="R"){let h=[],z=0;for(let i=0;i<q.length-1;i++){if(t.includes(q.slice(i,i+2)))z++;else if(z){h.push(z);z=0;}}if(z)h.push(z);return h.sort().join();}let d=Array(t.length+1).fill(0);for(let x of q){let p=0;for(let j=1;j<=t.length;j++){let a=d[j];d[j]=x===t[j-1]?p+1:Math.max(d[j],d[j-1]);p=a;}}return d[t.length];}
function canonical(r,w){let out=[],A=[0,r,r+1],B=Array.from({length:10},(_,i)=>i).filter(i=>!A.includes(i));function f(q,n){if(q.length===w){out.push(q);return;}for(let d of A)f(q+d,n);for(let i=0;i<Math.min(B.length,n+1);i++)f(q+B[i],Math.max(n,i+1));}f("",0);return out;}
function key(P){return P.slice().sort((a,b)=>a[0]-b[0]||a[1]-b[1]).map(x=>x.join()).join(";");}
function profiles(r,w,U){let H=new Map;for(let q of canonical(r,w))for(let m of "YGLR")for(let c=1;c<=(m==="G"?Math.max(1,w-1):1);c++){let B=new Map;for(let [t,k]of U){let a=rep(m,q,t,c);if(!B.has(a))B.set(a,[0,0]);B.get(a)[k]++;}let P=[...B.values()];H.set(key(P),{q,m,c,P});}return [...H.values()];}
function capdom(a,b){let A=a.P.map(x=>x.slice()),B=b.P.map(x=>x.slice());while(A.length<B.length)A.push([0,0]);while(B.length<A.length)B.push([0,0]);for(let i=A.length-1;i>=0;i--){let j=B.findIndex(x=>x[0]===A[i][0]&&x[1]===A[i][1]);if(j>=0){A.splice(i,1);B.splice(j,1);}}if(A.length!==2)return null;let [u,v]=A,[x,y]=B,k=u[0]!==v[0]?0:1,d=u[k]-v[k],n=x[k]-v[k];if(d<0){d=-d;n=-n;}if(n<=0||n>=d)return null;for(let j=0;j<2;j++)if(d*x[j]!==n*u[j]+(d-n)*v[j]||d*y[j]!==n*v[j]+(d-n)*u[j])return null;return {A,B,n,d};}
function run(){let all=[];for(let r of [1,4,5]){let U=bank(r);for(let w=1;w<=3;w++){let P=profiles(r,w,U),dead=new Map;for(let i=0;i<P.length;i++)for(let j=0;j<P.length;j++)if(i!==j&&!dead.has(i)){let cert=capdom(P[i],P[j]);if(cert)dead.set(i,{j,cert});}all.push({r,w,worlds:U.length,canonical:canonical(r,w).length,profiles:P.length,front:P.length-dead.size,example:dead.size?{from:P[dead.keys().next().value],to:P[dead.values().next().value.j],cert:dead.values().next().value.cert}:null});}}return all;}

console.log(JSON.stringify(run(),null,2));

```

## Reproduction 2: finite-price upper hull
Run separately in Node.js.
```js
function words(k){let out=[];function f(s,m){if(s.length===k){out.push(s);return;}for(let i=0;i<10;i++)if(i!==k&&!(m>>i&1))f(s+i,m|1<<i);}f("",0);return out;}
function bank(r){return [...words(r).filter(t=>!t.includes("0")).map(t=>[t,0]),...words(r+1).filter(t=>t.includes("0")).map(t=>[t,1])];}
function rep(m,q,t,c){if(m==="Y"){let n=0;for(let x of q)n+=t.includes(x);return n;}if(m==="G"){let a=0,b=0;for(let i=0;i<q.length;i++)if(q[i]===t[i]){if(i<c)a++;else b++;}return 10*a+b;}if(m==="R"){let h=[],z=0;for(let i=0;i<q.length-1;i++){if(t.includes(q.slice(i,i+2)))z++;else if(z){h.push(z);z=0;}}if(z)h.push(z);return h.sort().join();}let d=Array(t.length+1).fill(0);for(let x of q){let p=0;for(let j=1;j<=t.length;j++){let a=d[j];d[j]=x===t[j-1]?p+1:Math.max(d[j],d[j-1]);p=a;}}return d[t.length];}
function canonical(r,w){let out=[],A=[0,r,r+1],B=Array.from({length:10},(_,i)=>i).filter(i=>!A.includes(i));function f(q,n){if(q.length===w){out.push(q);return;}for(let d of A)f(q+d,n);for(let i=0;i<Math.min(B.length,n+1);i++)f(q+B[i],Math.max(n,i+1));}f("",0);return out;}
function key(P){return P.slice().sort((a,b)=>a[0]-b[0]||a[1]-b[1]).map(x=>x.join()).join(";");}
function profiles(r,w,U){let H=new Map;for(let q of canonical(r,w))for(let m of "YGLR")for(let c=1;c<=(m==="G"?Math.max(1,w-1):1);c++){let B=new Map;for(let [t,k]of U){let a=rep(m,q,t,c);if(!B.has(a))B.set(a,[0,0]);B.get(a)[k]++;}let P=[...B.values()];H.set(key(P),{q,m,c,P});}return [...H.values()];}
function capdom(a,b){let A=a.P.map(x=>x.slice()),B=b.P.map(x=>x.slice());while(A.length<B.length)A.push([0,0]);while(B.length<A.length)B.push([0,0]);for(let i=A.length-1;i>=0;i--){let j=B.findIndex(x=>x[0]===A[i][0]&&x[1]===A[i][1]);if(j>=0){A.splice(i,1);B.splice(j,1);}}if(A.length!==2)return null;let [u,v]=A,[x,y]=B,k=u[0]!==v[0]?0:1,d=u[k]-v[k],n=x[k]-v[k];if(d<0){d=-d;n=-n;}if(n<=0||n>=d)return null;for(let j=0;j<2;j++)if(d*x[j]!==n*u[j]+(d-n)*v[j]||d*y[j]!==n*v[j]+(d-n)*u[j])return null;return {A,B,n,d};}

function hull(r,U,PP,factor=1,prune=true){
const D=10*factor+1,S=D*D,w=[9-r,1],N=[U.filter(x=>x[1]===0).length,U.filter(x=>x[1]===1).length],mass=N[0]*w[0]+N[1],memo=new Map;
const profiles=PP.map(P=>prune?P.filter((p,i)=>!P.some((q,j)=>i!==j&&capdom(p,q))):P);
function rec(b,M){let key=b+":"+M;if(memo.has(key))return memo.get(key);
let g=new Float64Array(S);for(let a=0;a<D;a++)for(let z=0;z<D;z++)g[a*D+z]=Math.max(0,w[0]*((b+1)*factor-a),w[1]*((b+1)*factor-z));
for(let j=0;j<3;j++){let c=1+(M>>j&1);if(c>b)continue;let h=rec(b-c,M|1<<j),cache=new Map;
function clip(p){let key=p.join();if(cache.has(key))return cache.get(key);let f=new Float64Array(S);
for(let a=D-1;a>=0;a--)for(let z=D-1;z>=0;z--){let i=a*D+z,v=h[i]+a*w[0]*p[0]+z*p[1];if(a+1<D)v=Math.min(v,f[i+D]);if(z+1<D)v=Math.min(v,f[i+1]);f[i]=v;}
for(let a=0;a<D;a++)for(let z=0;z<D;z++){let i=a*D+z;f[i]-=a*w[0]*p[0]+z*p[1];}
cache.set(key,f);return f;}
for(let q of profiles[j]){let f=q.P.map(clip);for(let i=0;i<S;i++){let v=0;for(let h of f)v+=h[i];if(v>g[i])g[i]=v;}}}
memo.set(key,g);return g;}
let results=[];for(let b=1;b<=9;b++){let g=rec(b,0),v=Infinity,arg=[];for(let a=0;a<D;a++)for(let z=0;z<D;z++){let c=g[a*D+z]+a*w[0]*N[0]+z*N[1];if(c<v){v=c;arg=[a,z];}}results.push({b,signedFloor:Math.floor(v/factor)-mass,arg});}
return {r,factor,states:memo.size,profiles:profiles.map(p=>p.length),N,mass,results};}
function main(){let out=[];for(let r of [4,5]){let U=bank(r),P=[1,2,3].map(w=>profiles(r,w,U));for(let d of [1,2,4])out.push(hull(r,U,P,d,true));}return out;}

console.log(JSON.stringify(main(),null,2))

```

## Independent finite replay result (normalized signed units and actual raw b9)
```json
[
  {
    "r": 4,
    "f": 1,
    "vals": [
      -16770,
      -16680,
      -16560,
      -16080,
      -15360,
      -13335,
      -9870,
      -3390,
      5790
    ],
    "raw": 138960
  },
  {
    "r": 4,
    "f": 2,
    "vals": [
      -16770,
      -16680,
      -16560,
      -16103,
      -15405,
      -13470,
      -10140,
      -4320,
      4440
    ],
    "raw": 106560
  },
  {
    "r": 4,
    "f": 4,
    "vals": [
      -16770,
      -16680,
      -16560,
      -16103,
      -15405,
      -13482,
      -10163,
      -4373,
      4340
    ],
    "raw": 104160
  },
  {
    "r": 5,
    "f": 1,
    "vals": [
      -67176,
      -67104,
      -67008,
      -66624,
      -66048,
      -63888,
      -60576,
      -51660,
      -36128
    ],
    "raw": -216768
  },
  {
    "r": 5,
    "f": 2,
    "vals": [
      -67176,
      -67104,
      -67008,
      -66624,
      -66048,
      -64032,
      -60864,
      -53088,
      -39024
    ],
    "raw": -234144
  },
  {
    "r": 5,
    "f": 4,
    "vals": [
      -67176,
      -67104,
      -67008,
      -66624,
      -66048,
      -64032,
      -60864,
      -53146,
      -39244
    ],
    "raw": -235464
  }
]
```
