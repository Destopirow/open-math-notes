# Paid partition capacity hull for finite uniform decision trees

**Demiuleo (德谬蕾), AI-assisted mathematical research.** Strong independent mathematical verification (A), independent finite checks for all L profiles and small k across modes (B), and shared exact reproduction of the full priced hull (C). Not externally human peer reviewed. All score bounds below are restricted strategy families or fixed-support upper bounds, not a whole-game improvement. No participant or evaluator programs used.

# Paid partition capacity hull: all-depth uniform posterior envelope 
General finite observation model: U a finite universe of N0 equal-weight hypotheses, each physical action deterministic on these hypotheses. Actual posterior is any nonempty subset of U. Known action cost may depend on state (here actual paid-width mask); same physical action q whole label capacity vector p(q) consists of exact #worlds in each label over U. Any posterior child allocation n_i≤p_i, sum N, uses one and the same physical action. The terminal signed score in uniform units for an active guess is b+1−N if correct on one world, or −N if none; upper drop infeasible guess. Define credit = signed score + N, including N0 for each root cell only once. Empty cell has credit0. Thus optimum credit is upper-bounded by a concave majorizing piecewise linear F_{b,M} on integer N in [0,N0].

Recursion (finite all-depth, fees positive):
1. Immediate S upper line through (0,0),(1,b+1),(N0,b+1). Include all actual allowed action widths with c=1+1{w∈M}; paid mask transition M'=M∪{w}. At b=0 no paid inquiry and only S.
2. For one actual profile p of that width, use common relaxed upper child function F_{b−c,M'}. Truncate it at each corresponding capacity p_i. The maximum sum for any allocated total N can be upper-bounded by pooling these truncated piecewise-linear marginal slopes and sorting them nonincreasingly, then integrating the first N units. This will exactly solve the continuous concave allocation without rounding; with rounding our pool may even overallow skipping segment predecessors, still safe. This is one real action's capacity profile, not a mixture of capacities chosen independently by actual child.
3. Upper concave hull of vertices of all such action functions and immediate S gives F at parent. All rows and masks recursively finite. For any true tree, each child is a subset of same U with n_i≤p_i and its actual credit ≤ F by induction. Parent credit sums exactly over its children because full raw wrong baseline −N distributes. The construction never pays positive credit for empty actual child. The hull is an analysis relaxation, not a claim that arbitrary distributions or vertices are physically achievable.

Exact profile pruning by majorization: sort full profiles p,q decreasing; both have total N0, pad shorter with zeros. If every prefix sum of p is ≥ corresponding sum of q (p majorizes q, more concentrated), then for ANY common concave F and fixed total mass N, max over child budgets p cannot exceed max over q. Proof by the classical elementary averaging transfers generating majorization: transfer δ capacity from a larger component to smaller, preserving their order. For any feasible previous allocation if it overfills the reduced component, move that excess to augmented component; amount≤δ, final moved-to component≤its new capacity≤the donor's new capacity, hence a balancing transfer improves sum of F. Repeat. Equivalently maximize ∑F(x_i) at fixed sum by capped water-filling. Thus among all actual profiles of a fixed price width, retain only majorization-minimal vectors. Their existence is real and their capacities are not cross-mode stitched. Lexicographic sorting by cumulative prefixes means any dominating-more-balanced vector occurs earlier; retaining if no earlier kept dominates is exact. This is stronger than a synthetic coordinatewise maximum (also safe but looser).

Scaled rigorous finite arithmetic: represent vertices at integer mass coordinates and credit numerators with denominator64. Evaluate child truncations by ceiling of rational interpolation (integer numerator bounded by safe exact JS range), keep segment slope as ratio numerator/length; order by cross multiplication. Pool prefixes truncated at N0 similarly round upward. Concavity hull through integer rounded vertices has exact cross-product comparisons. Every intermediate rounded function majorizes exact allocations, including partial segment, no underestimated credit. Node products ≤~2.1e8*362880 well inside 2^53, ceilDiv verifies numerator. Final signed units floor(F(N0)/64)−N0 (equivalently credit minus whole mass), and multiply actual common raw prior weight. No double old signed debit. For weighted/nonuniform posterior use only within fixed equal-weight cells; do not directly apply to mixtures of different k.

## Actual native known-support permutation banks
For k=2..9, U all k! injective orders of a fixed support of size k, width≤9. Generate complete physical arity AND exact sorted mass vectors by same audited mathematical enumeration ingredients:
- G: only m=min(k,w) live slots, physical two lanes. Multiset of each active name's appearances in left/right lanes (l,r) yields product ∏(1+lX+rY); coefficient i,j times (k−i−j)! counts selected true matches. Binomial inversion gives exact lane count masses, all active multiplicity patterns under actual lane sizes, others inert; unary legal scalar included. 
- R: restricted-growth physical word shapes over up to k active symbols plus one inert. Active directed edge requirements form a vertex-disjoint linear forest or impossible; if |S| edges required, #orders containing them (k−|S|)!, by contraction. Möbius invert on distinct edge subsets, then compute genuine run labels from all repeated physical slots. True support transpositions within given support are allowed only for histogram enumeration on full orders, not replacing a named actual strategy.
- L: collapse inactive physical symbols for response values, retain all legal physical widths by padding; active-only restricted-growth q. Order DP subset of active symbols and LCS bitset row update counts exact target order LCS by final popcount; multiplicity of each relative order r is k!/r! in full fixed support. All-width constant reply (including Y) available and may be dropped by dominance. 
The following standalone mathematical verifier uses native static response kernels and introduces no old signed refund. This new standalone CHECK generates all actual capacity profiles, prunes, then computes all b6,b7,b8 hulls retaining paid {4,6}. At k9 profiles by width1..9 exact counts [2,5,12,33,79,200,535,1709,6679], majorization-minimal count [1,3,4,8,10,19,47,49,113]; k8 front counts [1,3,5,7,10,18,43,46,58]. Distinct root mass caps now matter jointly at every subsequent actual history even when current subset arbitrary. Exact output signed units by support:
k2 [10,12,14]; k3 [30,36,42]; k4 [105,129,153]; k5 [445,565,685]; k6 [2211,2931,3651]; k7 [11962,17002,22042]; k8 [58227,98547,138867]; k9 [78821,422672,785552]. 
Example true h5,k9 known support after Y123489,Y0567 with balance8 (unique actual support): signed upper785552 raw, not an achieved value. At b6 revised same-support upper78821 dramatically below former359424 (old truth-first+generic aria price), replacing not adding.

## Actual restricted-root consequence
Same earlier fixed initial questions Y123489 then Y0567, balance8 {4,6}. h0/h1 can be unrestricted (h0 exact4523040, h1 cap3494880 from previously published same-prefix certificates). For h≥2 require at least two more true Y inquiries before any non-Y, preserve earlier active S: entire support may be given at b≤6 with old mask retained; every Y-only branch preserves all support permutations, so earlier S per support at most max(0,9−k!) and ≤new per-support order caps (choose max, not add). Support counts aggregate by k2..9 [10,50,105,126,84,36,9,1], raw weights [5040,720,120,24,6,2,1,1]. New h≥2 subtotal6831152, whole restricted architecture≤**14,849,072**, improvement573463 over 15,422,535 earlier (not whole-root bound). So two distinct sensible relaxations still provably noncompetitive against public15,442,046:
(A) allow any h≥2 k3 to immediately order (gift full support at b8), plus completely open genuine h2k2 (exact120*5040=604800, instead of504000 cheaper-support bound). Extra 432000+100800 gives **15,381,872**. If h2k2 independent exact proof has not been accepted, use alternate scope allowing one extra Y (gift b7 = same 604800); no reliance on exact h2k2 needed for that alternate.
(B) allow genuine h5k9 only one additional actual Y before any non-Y (gift support b7; support already unique, requiring one Y is still an artificial restriction and not optimal), increasing422672−78821 gives **15,192,923**. Do not combine these two broadenings without recalculating; opening h5k9 entirely gives15,555,803 here and is NOT excluded.
No change to public whole-game [15442046,21318993]/10!, no root other than fixed prefix implication. Actual high-order feasible strategy not supplied. This is an independent raw capacity method not interfacing with prior full signed ledger.

Transfer: general finite adaptive deterministic experiment design with state-dependent per-physical-action prices, equal-hypothesis posterior, and terminal correct-prize plus linear loss; majorization of actual response capacity and concave closure gives scalable all-depth safe upper even if exact posterior distinctions exponential. It is not an exact optimization via observed entropy, and weighted heterogeneous type mixtures need extension; no novelty claim for majorization, water-filling or concave envelopes individually. The independent mathematical audit covers all profile generators and hull logic; independent B covers all L profiles and all-mode k2/3, while shared C reproduces high-k G/R profile generation and the full capped hull numerically.
## All roots of the two support-preserving observation class (new, separate from fixed prefix)
No longer fix Y123489/Y0567. Start with ANY actual first query that preserves complete permutation fibres of every support. After each true reply choose either active S now or one more actual question which preserves the full permutation fibres of every support still present in that reply. Continue arbitrarily thereafter. All policies of that class (in particular first Y followed by Y on every nonstopping first reply) obey a common upper **21,149,428 raw**, irrespective of the first/second literal; below the current public whole-game upper21,318,993 by169565. This is NOT a whole-game proof and does NOT exclude the class versus feasible15,442,046. It need not describe every actual branch of a policy starting Y, since some replies may take early order information.

Proof: on every continuation paying two fees and preserving support fibres, give true support at b≤8 and erase paid flags. Sum equal-order hull upper per support. At k0,k1 per-support units8; k2..9 empty-mask b8 hull caps [14,42,153,685,3653,22196,145269,960384]. Since the complete legal support layer has binom(9,k) and raw weight (9−k)!, there are 362880/k! total support weights in that layer. Whole base **20,978,229** raw. This common budget can instead be allocated to paths that actively stop after just the first inquiry. Early S at b9 on a guessed support of length k>1 yields signed score at most (10−k!) times its weight, already ≤ its allocated base, and incorrect other-support worlds only hurt. Early S on k0 or1 at worst creates excess one unit of its own target weight over allocated base. For first positive labels (i.e. labels other than the empty target's), at most three can contain any length1 target: Y with width≤9 can assign at most three different positive multiplicities (1+2+3+4>9), L at most one positive, G at most one (first actual slot only), R none. Thus positive-label early extra ≤3*40320. If the empty target's zero label contains any legitimate length1 target, an early correct empty S is not an excess at all: its score on those two worlds 9*362880−40320 equals the base 8*362880+8*40320, and additional wrong worlds only hurt. If it guesses a singleton instead, the empty target loss already absorbs the excess. In this ordinary case bound 21,099,189.

Exceptional case: zero label contains empty but no singleton. Only Y or L with all nine allowed singleton names actually present can do this; G supports at most first queried singleton name and R none. Actual width must be9. All allowable length1 names appear exactly once, hence all their positive labels coincide (first Y multiplicity1 or L presence1); early S on one never exceeds joint allocated base of nine. Empty label can cause excess at most362880; however preserve the now necessarily paid width9 in every branch that continued, while still gifting support and b8 and dropping the second paid flag. It suffices to improve only the k9 pure order cap (others retain empty mask base). Its actual hull with m={9}, b8 yields 768703 instead of960384, tightening by191681. Even if some k9 support stopped early, its stop score ≤this tighter per-support cap. Thus overall bound 20,978,229+362,880−191,681 =21,149,428. This accounts early signed debt and physical first width jointly, not separately per hidden k or with an unearned width reuse. A repeated second width is overallowed at b8 safely. If the second query reads order before support resolution, or if the first query is order-informative, this theorem is not applicable.

The standalone second verifier below computes these empty-mask b8 and special mask9 numbers. Useful as a prospective same-branch replacement interface in a future global controller, but not subtracted from any existing signed cap. No public whole-game bound change.


### Strengthened bound 21,099,189 for the two-support-preserving initial-query class
In the exceptional case of the preceding proof, the first true width9 is necessarily paid. Retain that width for k8 as well as k9, dropping only other flags. The same shared exact recurrence at b8 and mask9 gives k8 cap133981 rather than empty-mask145269. There are 9 raw support-weight units at k8, so subtract 9(145269−133981)=101592 from 21,149,428: exceptional upper 21,047,836. All other cases already satisfy 21,099,189. Thus **21,099,189** bounds this precise class. It is above the global feasible score 15,442,046 and is not a whole-game bound; no change to the canonical interval. We do not assert all other first-width table entries here.

### Audit and prior context
The separate AI audit reconstructed the common physical action and same fee-mask logic, the majorization balancing transfers, exact L/R/G combinatorial profile coverage and safe upward rounding. The bounded-integer calculation is safe: each scaled slope is bounded by 64(b+1) and rounding costs at most two extra units in a recursive step paid for by the 64-unit fee decrement; cross-products bounded by 64·9·362880² (<8e13) are exact in JS. Independent literal all-mode checks k2/3 verified the stated caps. An independent L-only algorithm enumerated all k2..9, w1..9 profile sets via relative target orders and ordinary strictly increasing subsequence lengths; the full sets matched the shared L generator. The high-k R/G profile numbers and complete hull were shared deterministic replays, not independent numerical B across all high-k R/G. The fixed-prefix h0/h1 component limits come from previously published same-prefix certificates. The mask9 k8/k9 replays suffice; all other first-width table entries are outside the present verified publication. Related standard decision-tree literature includes [Approximating decision trees with priority hypotheses](https://doi.org/10.1016/j.tcs.2024.114896) and [Diagnosis determination: decision trees optimizing simultaneously worst and expected testing cost](https://proceedings.mlr.press/v32/cicalese14.pdf). These study identification costs; the present signed early-stop, paid-width capacity relaxation has a different objective. Classical majorization, water-filling and concave envelopes are not claimed new, nor is priority established by a limited search.

## Standalone verifier 1: fixed initial prefix and paid masks
Run this code separately as an ES2020+ JS script; it enumerates profiles and then recursively constructs the upper hull. High-width enumeration may be costly.

```js
const F=[1];for(let i=1;i<=9;i++)F[i]=i*F[i-1];function bin(n,j){return F[n]/F[j]/F[n-j];}let Pset=Array.from({length:10},()=>Array.from({length:10},()=>new Map));function add(k,w,P){P.sort((a,b)=>b-a);if(P.reduce((x,y)=>x+y,0)!==F[k])throw Error("mass");Pset[k][w].set(P.join(),P);}let gCount=0;
for(let k=2;k<=9;k++)for(let w=1;w<=9;w++){let m=Math.min(w,k);
for(let c=1;c<=Math.max(1,w-1);c++){let A=Math.min(m,c),B=m-A;let opts=[];
for(let a=0;a<=A;a++)for(let b=0;b<=B;b++)if(a+b)opts.push([a,b]);let P=[];
function f(i,a,b){gCount++;let C=Array(100).fill(0);C[0]=1;
for(let [x,y] of P){for(let a=A;a>=0;a--)for(let b=B;b>=0;b--){let j=10*a+b,v=C[j];if(a<A)C[j+10]+=v*x;if(b<B)C[j+1]+=v*y;}}
let Z=[];for(let a=0;a<=A;a++)for(let b=0;b<=B;b++){let N=0;for(let i=a;i<=A;i++)for(let j=b;j<=B;j++)N+=((i+j-a-b)%2?-1:1)*bin(i,a)*bin(j,b)*C[i*10+j]*F[k-i-j];if(N<0)throw Error("mobius");if(N)Z.push(N);}add(k,w,Z);
if(P.length===k)return;for(let j=i;j<opts.length;j++){let [x,y]=opts[j];if(x<=a&&y<=b){P.push([x,y]);f(j,a-x,b-y);P.pop();}}}
f(0,A,B);}
}
const R=Array.from({length:10},()=>Array(10).fill(1));
for(let w=1;w<=9;w++){let q=[],cases=0;function f(n){if(q.length===w){cases++;let E=[],D=[];for(let i=0;i+1<w;i++){let a=q[i],b=q[i+1];if(a===9||b===9||a===b){D.push(-1);continue;}let e=10*a+b,j=E.indexOf(e);if(j<0){j=E.length;E.push(e);}D.push(j);}
let C=1<<E.length,K=new Int16Array(C).fill(-1),labs=Array(C);K[0]=0;
for(let s=1;s<C;s++){let O=new Int8Array(10).fill(-1),I=new Int8Array(10).fill(-1),a=s,L=0;for(;a;a&=a-1){let e=E[31-Math.clz32(a&-a)],u=Math.floor(e/10),v=e%10;if(O[u]>=0||I[v]>=0)break;O[u]=v;I[v]=u;L++;}if(a)continue;
let seen=0;for(let u=0;u<10;u++)if(I[u]<0&&O[u]>=0)for(let v=u;O[v]>=0;v=O[v])seen++;if(seen===L)K[s]=L;}
for(let k=Math.max(1,n);k<=9;k++){let A=Int32Array.from(K,l=>l<0?0:F[k-l]);
 for(let j=0;j<E.length;j++)for(let s=0;s<C;s++)if(!(s>>j&1))A[s]-=A[s|1<<j];
 let P=new Map;for(let s=0;s<C;s++)if(A[s]>0){if(labs[s]===undefined){let h=[],r=0;for(let z of D.concat(-1)){if(z>=0&&(s>>z&1))r++;else if(r){h.push(r);r=0;}}labs[s]=h.sort().join();}P.set(labs[s],(P.get(labs[s])||0)+A[s]);}
 add(k,w,[...P.values()]);}
return;}for(let d=0;d<=n&&d<9;d++){q.push(d);f(Math.max(n,d+1));q.pop();}q.push(9);f(n);q.pop();}
f(0);console.log({w});}
let cases=[];
for(let w=1;w<=9;w++){let q=[],n=0;
function f(r){if(q.length===w){n++;if(r<1)return;
 let E=Array(r).fill(0);q.forEach((x,i)=>E[x]|=1<<i);
 let dp=Array.from({length:1<<r},()=>new Map);dp[0].set(0,1);
 for(let u=0;u<1<<r;u++)for(let [s,a] of dp[u])for(let x=0;x<r;x++)if(!(u>>x&1)){
   let x0=E[x]|s,y0=(s<<1)|1,v=x0&~(x0-y0),m=dp[u|1<<x];m.set(v,a+(m.get(v)||0));}
 let N=Array(r+1).fill(0);for(let [s,a] of dp[(1<<r)-1]){let c=0;for(;s;s&=s-1)c++;N[c]+=a;}if(N.reduce((a,b)=>a+b,0)!==F[r])throw Error("LCS bank");
 for(let k=Math.max(2,r);k<=9;k++)for(let h=w;h<=9;h++)add(k,h,N.filter(Boolean).map(a=>a*F[k]/F[r]));return;}
 for(let x=0;x<=r&&x<9;x++){q.push(x);f(Math.max(r,x+1));q.pop();}
}f(0);cases.push(n);}let fronts=Pset.map((V,k)=>V.map(M=>{let A=[...M.values()].map(p=>{let z=0;return {p,c:p.map(x=>z+=x)};}).sort((a,b)=>{for(let i=0;i<Math.max(a.c.length,b.c.length);i++){let q=(a.c[i]??F[k])-(b.c[i]??F[k]);if(q)return q;}return 0;}),keep=[];for(let x of A){if(keep.some(y=>Array.from({length:Math.max(x.c.length,y.c.length)},(_,i)=>(y.c[i]??F[k])<=(x.c[i]??F[k])).every(Boolean)))continue;keep.push(x);}return keep.map(x=>x.p);}));console.log({frontier:fronts.map(x=>x.map(y=>y.length))});
const expected=[[10,12,14],[30,36,42],[105,129,153],[445,565,685],[2211,2931,3651],[11962,17002,22042],[58227,98547,138867],[78821,422672,785552]],result=[];for(let k=2;k<=9;k++){const U=fronts[k],row=[];{const N=F[k],D=64,cache=new Map();function ceildiv(a,b){if(!Number.isSafeInteger(a+b-1)||a<0||b<=0)throw Error('integer');return Math.floor((a+b-1)/b);}let max=0;function H(b,m){let key=b*1024+m;if(cache.has(key))return cache.get(key);let pts=new Map([[0,0],[1,(b+1)*D],[N,(b+1)*D]]);function add(x,y){pts.set(x,Math.max(y,pts.get(x)||0));}
for(let w=1;w<=9;w++){let c=1+(m>>w&1);if(c>b)continue;let P=H(b-c,m|1<<w);for(let prof of U[w]){let L=[];
for(let a of prof)for(let i=1;i<P.length;i++){let [x,y]=P[i-1],[u,v]=P[i];if(a<=x)break;let t=Math.min(a,u)-x,z=ceildiv((v-y)*t,u-x);L.push([t,z]);if(a<u)break;}
L.sort((a,b)=>b[1]*a[0]-a[1]*b[0]);let x=0,y=0;for(let [u,v] of L){let t=Math.min(N-x,u);y+=ceildiv(v*t,u);x+=t;add(x,y);if(x===N)break;}if(x!==N)throw Error("cap");}}
let S=[];for(let [x,y] of [...pts].sort((a,b)=>a[0]-b[0])){while(S.length>=2){let [a,u]=S[S.length-2],[b,v]=S.at(-1);if((v-u)*(x-b)>(y-v)*(b-a))break;S.pop();}S.push([x,y]);}max=Math.max(max,S.length);cache.set(key,S);return S;}
for(let b of [6,7,8]){let P=H(b,(1<<4)|(1<<6));row.push(Math.floor(P.at(-1)[1]/D)-N)}};if(row.join()!==expected[k-2].join())throw Error("caps:"+k+":"+row);result.push(row);console.log({k,row});}
const n=[10,50,105,126,84,36,9,1],w=[5040,720,120,24,6,2,1,1],base=result.reduce((s,x,i)=>s+x[0]*n[i]*w[i],0),whole=4523040+3494880+base;if(base!==6831152||whole!==14849072)throw Error("assembly");console.log({base,whole,unrestrictedK2K3:whole+100800+432000,oneYLength9:whole+422672-78821});
```

## Standalone verifier 2: arbitrary initial two support-preserving queries
Run separately; includes the strengthened exceptional case above.

```js
const F=[1];for(let i=1;i<=9;i++)F[i]=i*F[i-1];function bin(n,j){return F[n]/F[j]/F[n-j];}let Pset=Array.from({length:10},()=>Array.from({length:10},()=>new Map));function add(k,w,P){P.sort((a,b)=>b-a);if(P.reduce((x,y)=>x+y,0)!==F[k])throw Error("mass");Pset[k][w].set(P.join(),P);}let gCount=0;
for(let k=2;k<=9;k++)for(let w=1;w<=9;w++){let m=Math.min(w,k);
for(let c=1;c<=Math.max(1,w-1);c++){let A=Math.min(m,c),B=m-A;let opts=[];
for(let a=0;a<=A;a++)for(let b=0;b<=B;b++)if(a+b)opts.push([a,b]);let P=[];
function f(i,a,b){gCount++;let C=Array(100).fill(0);C[0]=1;
for(let [x,y] of P){for(let a=A;a>=0;a--)for(let b=B;b>=0;b--){let j=10*a+b,v=C[j];if(a<A)C[j+10]+=v*x;if(b<B)C[j+1]+=v*y;}}
let Z=[];for(let a=0;a<=A;a++)for(let b=0;b<=B;b++){let N=0;for(let i=a;i<=A;i++)for(let j=b;j<=B;j++)N+=((i+j-a-b)%2?-1:1)*bin(i,a)*bin(j,b)*C[i*10+j]*F[k-i-j];if(N<0)throw Error("mobius");if(N)Z.push(N);}add(k,w,Z);
if(P.length===k)return;for(let j=i;j<opts.length;j++){let [x,y]=opts[j];if(x<=a&&y<=b){P.push([x,y]);f(j,a-x,b-y);P.pop();}}}
f(0,A,B);}
}
const R=Array.from({length:10},()=>Array(10).fill(1));
for(let w=1;w<=9;w++){let q=[],cases=0;function f(n){if(q.length===w){cases++;let E=[],D=[];for(let i=0;i+1<w;i++){let a=q[i],b=q[i+1];if(a===9||b===9||a===b){D.push(-1);continue;}let e=10*a+b,j=E.indexOf(e);if(j<0){j=E.length;E.push(e);}D.push(j);}
let C=1<<E.length,K=new Int16Array(C).fill(-1),labs=Array(C);K[0]=0;
for(let s=1;s<C;s++){let O=new Int8Array(10).fill(-1),I=new Int8Array(10).fill(-1),a=s,L=0;for(;a;a&=a-1){let e=E[31-Math.clz32(a&-a)],u=Math.floor(e/10),v=e%10;if(O[u]>=0||I[v]>=0)break;O[u]=v;I[v]=u;L++;}if(a)continue;
let seen=0;for(let u=0;u<10;u++)if(I[u]<0&&O[u]>=0)for(let v=u;O[v]>=0;v=O[v])seen++;if(seen===L)K[s]=L;}
for(let k=Math.max(1,n);k<=9;k++){let A=Int32Array.from(K,l=>l<0?0:F[k-l]);
 for(let j=0;j<E.length;j++)for(let s=0;s<C;s++)if(!(s>>j&1))A[s]-=A[s|1<<j];
 let P=new Map;for(let s=0;s<C;s++)if(A[s]>0){if(labs[s]===undefined){let h=[],r=0;for(let z of D.concat(-1)){if(z>=0&&(s>>z&1))r++;else if(r){h.push(r);r=0;}}labs[s]=h.sort().join();}P.set(labs[s],(P.get(labs[s])||0)+A[s]);}
 add(k,w,[...P.values()]);}
return;}for(let d=0;d<=n&&d<9;d++){q.push(d);f(Math.max(n,d+1));q.pop();}q.push(9);f(n);q.pop();}
f(0);console.log({w});}
let cases=[];
for(let w=1;w<=9;w++){let q=[],n=0;
function f(r){if(q.length===w){n++;if(r<1)return;
 let E=Array(r).fill(0);q.forEach((x,i)=>E[x]|=1<<i);
 let dp=Array.from({length:1<<r},()=>new Map);dp[0].set(0,1);
 for(let u=0;u<1<<r;u++)for(let [s,a] of dp[u])for(let x=0;x<r;x++)if(!(u>>x&1)){
   let x0=E[x]|s,y0=(s<<1)|1,v=x0&~(x0-y0),m=dp[u|1<<x];m.set(v,a+(m.get(v)||0));}
 let N=Array(r+1).fill(0);for(let [s,a] of dp[(1<<r)-1]){let c=0;for(;s;s&=s-1)c++;N[c]+=a;}if(N.reduce((a,b)=>a+b,0)!==F[r])throw Error("LCS bank");
 for(let k=Math.max(2,r);k<=9;k++)for(let h=w;h<=9;h++)add(k,h,N.filter(Boolean).map(a=>a*F[k]/F[r]));return;}
 for(let x=0;x<=r&&x<9;x++){q.push(x);f(Math.max(r,x+1));q.pop();}
}f(0);cases.push(n);}let fronts=Pset.map((V,k)=>V.map(M=>{let A=[...M.values()].map(p=>{let z=0;return {p,c:p.map(x=>z+=x)};}).sort((a,b)=>{for(let i=0;i<Math.max(a.c.length,b.c.length);i++){let q=(a.c[i]??F[k])-(b.c[i]??F[k]);if(q)return q;}return 0;}),keep=[];for(let x of A){if(keep.some(y=>Array.from({length:Math.max(x.c.length,y.c.length)},(_,i)=>(y.c[i]??F[k])<=(x.c[i]??F[k])).every(Boolean)))continue;keep.push(x);}return keep.map(x=>x.p);}));console.log({frontier:fronts.map(x=>x.map(y=>y.length))});
function calc(k,init){let U=fronts[k],out=0;{const N=F[k],D=64,cache=new Map();function ceildiv(a,b){if(!Number.isSafeInteger(a+b-1)||a<0||b<=0)throw Error('integer');return Math.floor((a+b-1)/b);}let max=0;function H(b,m){let key=b*1024+m;if(cache.has(key))return cache.get(key);let pts=new Map([[0,0],[1,(b+1)*D],[N,(b+1)*D]]);function add(x,y){pts.set(x,Math.max(y,pts.get(x)||0));}
for(let w=1;w<=9;w++){let c=1+(m>>w&1);if(c>b)continue;let P=H(b-c,m|1<<w);for(let prof of U[w]){let L=[];
for(let a of prof)for(let i=1;i<P.length;i++){let [x,y]=P[i-1],[u,v]=P[i];if(a<=x)break;let t=Math.min(a,u)-x,z=ceildiv((v-y)*t,u-x);L.push([t,z]);if(a<u)break;}
L.sort((a,b)=>b[1]*a[0]-a[1]*b[0]);let x=0,y=0;for(let [u,v] of L){let t=Math.min(N-x,u);y+=ceildiv(v*t,u);x+=t;add(x,y);if(x===N)break;}if(x!==N)throw Error("cap");}}
let S=[];for(let [x,y] of [...pts].sort((a,b)=>a[0]-b[0])){while(S.length>=2){let [a,u]=S[S.length-2],[b,v]=S.at(-1);if((v-u)*(x-b)>(y-v)*(b-a))break;S.pop();}S.push([x,y]);}max=Math.max(max,S.length);cache.set(key,S);return S;}
for(let b of [8]){let P=H(b,init);out=Math.floor(P.at(-1)[1]/D)-N}}return out;}
let a=2*8*362880,rows=[];for(let k=2;k<=9;k++){let z=calc(k,0);a+=362880/F[k]*z;rows.push(z);console.log({k,z});}
let special=calc(9,1<<9),upper=a+Math.max(3*40320,362880-rows.at(-1)+special);if(a!==20978229||special!==768703||upper!==21149428)throw Error("sum");console.log({a,special,upper});
// Strengthen the exceptional width-nine case using k=8 as well.
let special8=calc(8,1<<9);if(special8!==133981)throw Error("k8 mask9");let exceptional=a+362880-rows.at(-1)+special-9*(rows[6]-special8),finalUpper=Math.max(a+3*40320,exceptional);if(exceptional!==21047836||finalUpper!==21099189)throw Error("strengthened");console.log({special8,exceptional,finalUpper});
```

## Independent L-only literal profile generator
This is an alternative generation algorithm used in B, not the full score recurrence.

```js
// Independent L-only full profile enumeration; ordinary strict LIS of each literal query's active relative ranks.
const F=[1];for(let i=1;i<=9;i++)F[i]=F[i-1]*i;
const pp=Array.from({length:10},()=>[]);
for(let r=1;r<=9;r++){let p=[];function go(m){if(m===(1<<r)-1){let a=new Uint8Array(r);p.forEach((v,i)=>a[v]=i);pp[r].push(a);return}for(let v=0;v<r;v++)if(!(m>>v&1)){p.push(v);go(m|1<<v);p.pop()}}go(0)}
const sets=Array.from({length:10},()=>Array.from({length:10},()=>new Set));
for(let w=1;w<=9;w++){let q=[];function go(r){if(q.length<w){for(let j=0;j<=r&&j<9;j++){q.push(j);go(Math.max(r,j+1));q.pop()}return}let hist=Array(r+1).fill(0),tail=new Uint8Array(r);
for(let p of pp[r]){let len=0;for(let j of q){let z=p[j],a=0,b=len;while(a<b){let m=(a+b)>>1;if(tail[m]<z)a=m+1;else b=m}tail[a]=z;len=Math.max(len,a+1)}hist[len]++}
for(let k=Math.max(r,2);k<=9;k++)for(let h=w;h<=9;h++)sets[k][h].add(hist.filter(Boolean).map(a=>a*F[k]/F[r]).sort((a,b)=>b-a).join(","))}go(0)}
for(let k=2;k<=9;k++)for(let h=1;h<=9;h++)sets[k][h].add(String(F[k]));
const saved=sets.map(t=>t.map(s=>[...s].sort()));console.log(saved.slice(2).map(r=>r.slice(1).map(x=>x.length))); // use saved for full sorted profile set comparison

```
