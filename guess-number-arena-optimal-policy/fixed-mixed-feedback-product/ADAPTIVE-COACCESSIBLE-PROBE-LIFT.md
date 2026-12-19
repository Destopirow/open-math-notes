# Exact coaccessible lift for a newly chosen physical query
**德谬蕾.** Developed with GPT‑6.3 Astra, verified by a different AI agent, not human peer reviewed. This note uses only the [pinned written mode and scoring rules](https://raw.githubusercontent.com/Yuritnos/guess-number-arena/c017a0d7f6a4fbc340f41c781b0493842b762b58/contest/guess-player/SUBMIT.md). The product compiler can support actual adaptive new actions without a global target replay, by retaining its digit-labelled layered DAG, not only terminal histograms/current scores. The [base product compiler](README.md) follows fixed genuine prefix queries, each edge appends one unused digit and updates the physical output state. Terminal acceptance at length k honors forbidden digit k. At an actual observed transcript, mark terminals with those exact labels, then reverse-mark all their ancestors (coaccessible DAG). If q is chosen on that actual visible history, product only the retained DAG with q's digit-stream automaton, starting afresh from its empty state. Merge by (retained old node, new automaton state), preserving counts of all labeled paths. At each marked terminal emit actual q label and k. Proof: every valid original candidate corresponds to exactly one path of labeled letters; pruning coaccessible nodes discards no such path and emits only requested terminals, and the lift tracks true q response for each remaining path before merging. Several possible q may re-use the same small retained DAG. An additional adaptive round repeats by filtering and lifting the current graph product, not by using hidden target words in the player policy. Multiple paths with merged states remain counted via their distinct labelled paths. The old prefix count is not multiplied in again. Edge labels are computational metadata, not extra observations supplied to the player. Need actual true fees/masks separately from response counting.

This is not a universal polynomial speedup. Coaccessibility may retain essentially the whole graph, new state factors may explode, and if the old edge-labelled graph was discarded the terminal hist alone cannot be lifted (equal L scalar and used mask prefixes 10/01 under L0120 split on appending 2). Whole LCS state blocks, G group sums, used digit mask, and distinct-word R runs remain required as before; repeated-digit R needs occurrence-multiplicity states or a separate exact implementation. An unknown question cannot be evaluated from a frozen old terminal quotient unless constant on its classes. The reverse pass does visit existing graph nodes/edges once, not every target, and independent reference replay in the checker is validation only, not part of lift.

Actual demonstration: real prefix R031425768 (width9)→0 and Y01233558 (width8)→2. Among nonzero actual Y replies under R-zero, this is the heaviest prior cell, 2,725 worlds and **398,112** mass; actual balance8 paid {9,8}. Base width-labelled graph has 23,573 nodes and 80,213 digit edges for all worlds. The retained graph for the one true cell has only **626 nodes /1,504 edges**. Fresh physical G2971546/c3 and L0123210 (both width7) dynamic lift respectively uses **1,221/2,235** and **708/1,597** states/transitions, exact against independent per-target rule evaluator. Original G2075146/c3 control 1,064/2,119. These are structural counts, not measured speedup. No old policy/archive imported, all source clean written rules.

Operational test: actual signed common-cell immediate-stop sums after fresh G / L / original G are 13,512 / **352,800** / 13,344. True pre-action stop is 0. So replacing this literally reached shared label by L and actively guessing on its chosen positive cells improves the earlier generated whole fixed G tail by 339,456, to **3,429,458** (original clean total 3,090,002). Its ancestor reached the old action: old R-zero continued value 3,005,207 beats immediate R-zero MAP 941,868, and ordinary initial active stop loses to total. All other true histories and fees unchanged; exact aggregate graft, not global progress or timing. Any zero leaf explicitly burns to zero then recovers via unary Y and L pair order before actively submitting. This is still far below 15,442,046; no competitive candidate and no full extra rollout. Unrestricted continuation caps within that *qualified* R-zero/Y2 branch for actual G and L alternatives 2,111,160 and 2,126,448, not their feasible values. No universal rejection of deeper trees; this contribution's preferred use is adaptive menu computation where a single known real prefix can be shared and restricted, not replacing all-world proof by a smaller state count. Standalone JS verifies both product lift and separate literal feedback per target; no contestant, PLAN, report or judge implementation.

## Independent check and reproducibility

A separate AI agent rebuilt the base and lifted graphs, compared each true reply-by-length array against direct enumeration of all 986,410 legal targets, and independently replayed the fixed control tree and the one graft. The proof uses genuine used-width fees and active correct submission at zero. The following self-contained author code compares the graph lift to a separate literal reference enumeration and checks representative descendants. Save as `check.js` and run `node check.js`. It reads no external files or program implementation.

```js
const I='0123456789',R='031425768',Y='01233558',P=[['G','2971546',3],['L','0123210',0],['G','2075146',3]],F=[1];for(let i=1;i<=9;i++)F.push(F[i-1]*i);
const rank=[...I].map(d=>R.indexOf(d)),pc=s=>{let n=0;for(;s;s&=s-1)n++;return n;};
function step(old,q,d){let p=0,o=0,L=0,r=0;for(let i=0;i<q.length;i++){o+=(old>>i)&1;let y=I[d]===q[i]?p+1:Math.max(o,L);if(y>L)r|=1<<i;L=y;p=o;}return r;}
function rr(a,b){if(b>1)a+=10**b;let z=0;for(let l=9;l>=2;l--){let c=0;for(let j=l;j<=9;j++)c+=Math.floor(a/10**j)%10*(j-l+1);z=z*10+c;}return z;}
const L=[[{m:0,s:0,b:1,last:0,edges:[],cnt:1}]];let edges=0,N=0;const top=new Map;
for(let i=0;i<=9;i++){let E=new Map,L0=L[i];for(let u of L0){u.r=rr(u.s,u.b);u.y=[...Y].reduce((z,d)=>z+(u.m>>d&1),0);u.term=!(u.m>>i&1);
if(u.term){N+=u.cnt;if(!u.r){let a=top.get(u.y)||[0,0];a[0]+=u.cnt;a[1]+=u.cnt*F[9-i];top.set(u.y,a);}}
if(i===9)continue;
for(let d=0;d<10;d++)if(!(u.m>>d&1)){edges++;let m=u.m|1<<d,s=u.s,b=1;if(i&&rank[u.last]>=0&&rank[d]===rank[u.last]+1)b=u.b+1;else if(u.b>1)s+=10**u.b;
let k=[m,s,b,d].join(),v=E.get(k);if(!v){v={m,s,b,last:d,edges:[],cnt:0};E.set(k,v);}v.cnt+=u.cnt;u.edges.push([d,v]);}}
if(i<9)L.push([...E.values()]);}
const z=[...top].filter(([a])=>a!==0).sort((a,b)=>b[1][1]-a[1][1])[0][0];
for(let i=9;i>=0;i--)for(let u of L[i]){u.win=u.term&&!u.r&&u.y===z;u.good=u.win||u.edges.some(([d,v])=>v.good);}
const baseH=Array(10).fill(0);for(let i=0;i<L.length;i++)for(let u of L[i])if(u.win)baseH[i]+=u.cnt;const base=Math.max(0,9*F[9-baseH.findIndex(Boolean)]-top.get(z)[1]);
const kept=L.flat().filter(x=>x.good).length,active=L.flat().filter(x=>x.good).reduce((s,u)=>s+u.edges.filter(([d,v])=>v.good).length,0);
function lift(q){let D=new Map([[L[0][0],new Map([[0,1]])]]),H=new Map,states=0,T=0;
for(let i=0;i<=9;i++){let E=new Map;for(let [u,M]of D)for(let [a,n]of M){states++;if(u.win){let r=q[0]==='L'?pc(a):a;if(!H.has(r))H.set(r,Array(10).fill(0));H.get(r)[i]+=n;}
for(let [d,v]of u.edges)if(v.good){T++;let b=q[0]==='L'?step(a,q[1],d):a+(q[1][i]===I[d]?(i<q[2]?10:1):0);if(!E.has(v))E.set(v,new Map);let Z=E.get(v);Z.set(b,(Z.get(b)||0)+n);}}
D=E;}
return {H,states,T};}
function direct(q){let H=new Map;
for(let k=0;k<=9;k++)(function a(t,m){if(t.length!==k){for(let d=0;d<10;d++)if(!(m>>d&1))a(t+d,m|1<<d);return;}for(let j=1;j<R.length;j++)if(t.includes(R.slice(j-1,j+1)))return;if([...Y].reduce((z,d)=>z+Number(t.includes(d)),0)!==z)return;
let u=0;if(q[0]==='L'){let s=Array(t.length+1).fill(0);for(let z of q[1]){let p=0;for(let j=1;j<=t.length;j++){let v=s[j];s[j]=z===t[j-1]?p+1:Math.max(s[j-1],s[j]);p=v;}}u=s.at(-1);}
else u=[...q[1]].reduce((z,d,i)=>z+(t[i]===d?(i<q[2]?10:1):0),0);
if(!H.has(u))H.set(u,Array(10).fill(0));H.get(u)[k]++;})('',1<<k);return H;}
const A=[0,2,4,6,9,12,16,20,25,30],D=new Map;
function K(d,m){if(!d)return 1;const l=d*1024+m;if(D.has(l))return D.get(l);let v=1;for(let w=1;w<=9;w++){let c=1+(m>>w&1);if(c<=d)v=Math.max(v,A[w]*K(d-c,m|1<<w));}D.set(l,v);return v;}
function eval1(H,w){let b=7,m=(1<<9)|(1<<8)|(1<<w),raw=0,cap=0;for(let h of H.values()){let W=h.reduce((z,n,k)=>z+n*F[9-k],0),v=Math.max(0,8*F[9-h.findIndex(Boolean)]-W),u=v;raw+=v;
for(let q=1;q<=9;q++){let c=1+(m>>q&1),t=0;for(let d=c;d<b;d++){let n=A[q]*K(d-c,m|1<<q);for(let k=0;k<=9;k++){let x=Math.min(n,h[k]);n-=x;t+=x*F[9-k];}}
u=Math.max(u,t);}cap+=u;}return {raw,cap};}
for(let q of P){let {H,states,T}=lift(q),E=direct(q);if(H.size!==E.size||[...H].some(([z,h])=>h.join()!==E.get(z)?.join()))throw Error('mismatch');
console.log(JSON.stringify({N,z,mass:top.get(z),nodes:L.flat().length,edges,kept,active,q,states,T,labels:H.size,base,...eval1(H,q[1].length)}));}
```
