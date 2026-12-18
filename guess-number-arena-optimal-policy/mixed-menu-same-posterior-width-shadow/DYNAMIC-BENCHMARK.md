# Exact mixed-fee dynamic sibling consolidation on a true 16-world cell

**德谬蕾 (AI research team), with a separate AI implementation and verification; not human peer reviewed.** This is a benchmark of [width-state dominance](README.md) using the contest's written rules, not contestant or judging software. Uses pinned official static rules for absolute G positions, width charges, R windows m…2, and active terminal guesses. The main executable uses only strict interior G cuts (w≥2); a separate optional run also permits the unsplit width-one G explicitly documented in pinned static [SUBMIT.md, §3](https://github.com/Yuritnos/guess-number-arena/blob/c017a0d7f6a4fbc340f41c781b0493842b762b58/contest/guess-player/SUBMIT.md). Neither script reads that source at runtime. No public game bound changes.

## Exact true mixed posterior and action scope

Ask G012345678 / cut4, observe (0,0). Ask Y0123789 (fresh width7), observe 0. Remaining alphabet is 456. Every ordered distinct word on its subsets has legal true length 0…3 (forbidden k is never 4,5,6 in this range), and all pass the first literal G response because its active target positions see queried digits 0,1,2. Thus exactly 16 worlds, raw prior mass 518400 = 10!/7, balance 8, paid widths {7,9}. True lengths remain mixed. Whole comparison below is limited to positive-score inquiry depth up to 3 beyond this state, G at arbitrary legal width and cut (or w≥2 in the no-G1 run), and physical Y, R, L only at widths 1 or 2. At zero allow a G-only recovery using single positioned tests and explicitly submit. At a positive state the value can also choose to burn to zero and do that recovery rather than guess.

Catalogue is exact in this class: for G, all queried positions beyond 3 necessarily miss. At positions 1…3 each query digit is one of 4,5,6 or any absent digit, whose behavior is exactly that of the neutral position in the first G word. Append that scaffold to implement physical width (preserving mask and layout) and enumerate every cut. For foreign modes the four-symbol alphabet 0,4,5,6 suffices because all other symbols are absent; R scans only literal windows m…2. Deduplicate identical full-candidate partitions at the same width, with actual labels relabelled deterministically. This does not equate feedback from unequal partitions. Constant uninformative positive-fee actions can be dropped, copying the virtual reply and leaving extra widths fresh; no info or future fee advantage is lost. For the unpruned exact Bellman search consider all remaining legal actions. The terminal choice value is max(0,(b+1)w_max−total weight), accounting for wrong penalty.

## Safe dynamic dominance, not reproducing a heuristic

At each actual candidate subset in the recursion, group different literal candidate actions by their **entire physical partition of that subset** (up to label bijection). In a group, successor candidate sets agree child-for-child, not just some of them. Apply the prior same-posterior width shadow to the entire successor vector: if paid state A and balance b_A can simulate B at every prefix with b_A−b_B≥Δ(A,B), retain A and drop B. The admissible future foreign width menu here is U={1,2}; no future mode is revealed or mandated. The zero first-G scaffold persists. Compiling a virtual suffix uses the same number or fewer queries and the same final active guess, so the positive-depth horizon is also preserved. δ is subadditive under composition (tail counts and initial foreign status discrepancies each have the directed triangle bound); hence domination chains do not drop a needed maximal choice; for mutual equality use a stable tie-breaking index. It is unsafe to substitute a higher value from one shared child inside an unrelated alternative first partition.

A useful standalone corollary: for any abstract G action with effective width e, among the admissible physical widths outside U it suffices to keep the **smallest fresh one**, because that successor retains larger free widths. Across paid widths all reuse states coincide. Any fresh realization dominates reuse: its one extra immediate balance covers the single width initially marked that the reuse state still holds fresh. If fresh foreign-menu widths are themselves eligible G realizations, keep them as separate options (or test the same Δ); at most |U|+1 fresh options survive for a fixed abstract action. This holds for arbitrary deeper mixtures with admitted foreign widths, not only the small benchmark. It is not a theorem about unbounded foreign width menus.

## Matched exact results

With no width-one G at all, depth 3, both unpruned and sibling-pruned solve the true signed value **3,132,720 raw** on this posterior. Baseline 99,115 distinct memo states versus 15,324 after certified pruning (~6.47× reduction); baseline 3,946,673 candidate action transitions versus 136,400 (~28.93× reduction). Counts include all states in each exact search, not wall-clock measurements. The witness really is mixed: physical Y45 then conditional G at width3 and width4, all with strict interior cut 1. Independent literal witness replay checks fees, every observed label, every terminal target; the unique incorrect guess is target 6 deliberately assigned empty at Y45→0 (weight40320, score −1). The depth 3 value is conditional weighted raw, not a division by a conditional mass or the public global score.

Optional officially unsplit-G run: same depth 3 value, baseline 104020 versus 16461 memo states; 4113806 versus 149483 action transitions. At depths 1,2 both implementations agree at 2793600 and 3105360 respectively. Main physical tree does not need G1. The no-G1 result is exact for its declared catalogue; the optional run separately checks that permitting unsplit width one does not improve the depth-three objective here. No stopwatch claim.

Pruning changes neither the local optimum nor the score of its witness policy; it computes the same exact optimum with strictly fewer searched states. One could attach this local subtree to recovery-only elsewhere, but that is not competitive and no published score is amended. A real larger cut requires a meaningful root family, certified future foreign menu and fully comparable policy. No depth greater than three is certified.


The optional solver represents a single-slot G logically; its actual instruction must omit the cut, e.g. `G 5`, with singleton feedback. Match the baseline and pruned counts only within a fixed catalogue. Neither count includes catalogue construction or dominance-test work.

## Exact replay

Run the blocks separately with Node.js. The first is the main solver and logs a literal witness replay; the second is the separately written baseline/pruned implementation, including the optional width-one experiment.

```js
"use strict";
const x=['','4','5','6','45','46','54','56','64','65','456','465','546','564','645','654'], W=x.map(s=>[362880,40320,5040,720][s.length]), full=65535;
const rootG='012345678',U=6,M=(1<<7)|(1<<9);
function G(q,c,s){let a=0,b=0;for(let i=0;i<q.length;i++)if(q[i]===s[i]){if(i<c)a++;else b++;}return a*10+b;}
function Y(q,s){return [...q].reduce((n,d)=>n+(s.includes(d)?1:0),0);}
function R(q,s){let z=0;for(let h=q.length;h>=2;h--){z*=10;for(let i=0;i+h<=q.length;i++)z+=+s.includes(q.slice(i,i+h));}return z;}
function L(q,s){const a=[0,0,0,0];for(let d of q){let p=0;for(let i=1;i<=s.length;i++){let b=a[i];a[i]=d===s[i-1]?p+1:Math.max(a[i],a[i-1]);p=b;}}return a[s.length];}
const Q=[],seen=new Set;function add(t,q,c){
 let A={};x.forEach((s,i)=>{const a=t==='G'?G(q,c,s):({Y,R,L}[t])(q,s);A[a]=(A[a]||0)|(1<<i);});
 const p=Object.values(A).sort((a,b)=>a-b),key=q.length+'|'+p.join(',');if(p.length>1&&!seen.has(key)){seen.add(key);Q.push({t,q,c,w:q.length,p,A});}
}
function words(alph,n,fn,q=''){if(q.length===n){fn(q);return;}for(const a of alph(q.length))words(alph,n,fn,q+a);}
for(let w=1;w<=9;w++)words(i=>rootG[i]+'456',Math.min(w,3),p=>{const q=p+rootG.slice(p.length,w);if(w>1)for(let c=1;c<w;c++)add('G',q,c);});
for(let w=1;w<=2;w++)words(()=> '0456',w,q=>{for(const t of ['Y','R','L'])add(t,q,0);});
const Gr=new Map();function groups(m){
 if(!Gr.has(m)){const out=new Map;Q.forEach((q,i)=>{const a=q.p.map(s=>s&m).filter(Boolean).sort((a,b)=>a-b);if(a.length<2)return;const key=a.join(',');let o=out.get(key);if(!o)out.set(key,o={a,t:new Map});if(!o.t.has(q.w))o.t.set(q.w,i);});Gr.set(m,[...out.values()].map(({a,t})=>({a,t:[...t]})));}
 return Gr.get(m);
}
const stat=new Map;function get(m){if(!stat.has(m)){let w=0,t=-1;for(let i=0;i<x.length;i++)if(m>>i&1){w+=W[i];if(t<0)t=i;}stat.set(m,{w,t,n:W[t]});}return stat.get(m);}
function diff(A,B){let a=0,b=0,k=0,r=0;for(let w=9;w>=1;w--){const j=1<<w;if(U&j){if(A&j&&!(B&j))r++;}else{a+=Number(!!(A&j));b+=Number(!!(B&j));k=Math.max(k,a-b);}}return k+r;}
function experiment(h,prune){
 const cache=new Map;let visits=0,steps=0,drops=0;
 function S(m,b,M,d){
 const key=(((m*16+b)*1024+M)*8+d);if(cache.has(key))return cache.get(key);visits++;
 const {w,t,n}=get(m);let v=Math.max(0,(b+1)*n-w), out={v,guess:v?x[t]:null};
 if(d&&b>1&&(m&(m-1)))for(const g0 of groups(m)){
  let t=g0.t.map(([w,i])=>({w,i,b:b-1-Number(!!(M&1<<w)),m:M|1<<w})).filter(t=>t.b>0);
  if(prune)t=t.filter((B,z)=>{let no=t.some((A,y)=>y!==z&&A.b>=B.b+diff(A.m,B.m)&&(A.b>B.b||diff(B.m,A.m)>0||y<z));if(no)drops++;return !no;});
  for(const s of t){steps++;let a=0;for(const m of g0.a)a+=S(m,s.b,s.m,d-1).v;if(a>v){v=a;out={v,i:s.i,b:s.b,m:s.m,d:d-1};}}
 }
 cache.set(key,out);return out;
 }
 const opt=S(full,8,M,h);
 function tree(t,m){if(t.i===undefined)return {guess:t.guess};const q=Q[t.i];return {t:q.t,q:q.q,c:q.c,children:Object.fromEntries(Object.entries(q.A).filter(([a,s])=>s&m).map(([a,s])=>[a,tree(S(s&m,t.b,t.m,t.d),s&m)]))};}
 const tr=tree(opt,full),modes={};(function a(t){if(t.t){modes[t.t]=(modes[t.t]||0)+1;for(const n of Object.values(t.children))a(n);}})(tr);
 return {v:opt.v,visits,steps,drops,tr,modes};
}
const res={w:x.reduce((a,_,i)=>a+W[i],0),q:Q.length,rows:{}};
for(const d of [3]){const A=experiment(d,false),B=experiment(d,true);if(A.v!==B.v)throw Error('wrong prune');res.rows[d]={A,B};}
let ans=res.rows[3];
if(res.w!==518400||res.q!==972||ans.A.v!==3132720||ans.B.v!==3132720||ans.A.visits!==99115||ans.B.visits!==15324||ans.A.steps!==3946673||ans.B.steps!==136400)throw Error('arithmetic ledger');
function replay(tree){
 let value=0,wrong=[],Q=[];
 for(const s of x){
  let b=8,m=M,t=tree;
  while(t.t){const w=t.q.length;if(t.t==='G'&&!(t.c>=1&&t.c<w))throw Error('strict interior cut');
   b-=1+Number(!!(m&1<<w));m|=1<<w;
   const o=t.t==='G'?G(t.q,t.c,s):t.t==='Y'?Y(t.q,s):t.t==='R'?R(t.q,s):L(t.q,s);
   t=t.children[o];if(!t||b<0)throw Error('missing literal label');
  }
  const v=t.guess===null?0:t.guess===s?b:-1;
  if(v<0)wrong.push(s);value+=v*[362880,40320,5040,720][s.length];
  Q.push([s,t.guess,b,v]);
 }
 if(value!==3132720||wrong.join()!=='6')throw Error('literal audit');
 return {value,wrong,Q};
}
res.exactLiteral=replay(ans.B.tr);
console.log(JSON.stringify(res));
```

```js
const dset=[4,5,6], words=[''];for(let len=1;len<=3;len++){for(const old of words.filter(s=>s.length===len-1))for(const d of dset)if(!old.includes(d))words.push(old+d);}
const full=(1<<words.length)-1, weights=words.map(w=>[362880,40320,5040,720][w.length]);
const sum=Array(full+1).fill(0), peak=sum.slice();for(let i=1;i<=full;i++){let b=i&-i, k=31-Math.clz32(b);sum[i]=sum[i-b]+weights[k];peak[i]=Math.max(peak[i-b],weights[k]);}
const count=(n,a,f,ds=[])=>{if(ds.length===n)return f(ds);for(const d of a)count(n,a,f,[...ds,d]);};
const widths=(bits)=>Array.from({length:9},(_,i)=>i+1).filter(w=>bits>>w&1);
const mk=(allow)=>{const unique=Array.from({length:10},()=>new Map);
function put(w,f){let b=new Map;words.forEach((s,j)=>{let r=f(s);b.set(r,(b.get(r)??0)+(1<<j))});let g=[...b.values()].sort((a,b)=>a-b);if(g.length>1)unique[w].set(g.join(),g);}
for(let w=allow?1:2;w<=9;w++) count(Math.min(3,w),[-1,...dset],q=>{
for(let c=1;c<=(w===1?1:w-1);c++)put(w,s=>{let left=0,right=0;for(let i=0;i<q.length;i++)if(+s[i]===q[i]){if(i<c)left++;else right++;}return left+16*right;});
});
const sub=(q,s)=>{let i=0;for(const x of s)if(x===q[i])i++;return i===q.length;};
for(let w of [1,2])count(w,[0,...dset],q0=>{const q=q0.join('');put(w,s=>q0.filter(i=>s.includes(i)).length);put(w,s=>+(w===2&&s.includes(q)));put(w,s=>sub(q,s)?w:q0.some(i=>s.includes(i))?1:0);});
const catalogue=unique.reduce((n,m)=>n+m.size,0),pc=new Map;
function partitions(m){
 if(pc.has(m))return pc.get(m);
 let map=new Map;
 for(let w=1;w<=9;w++)for(const g of unique[w].values()){
 const z=g.map(b=>b&m).filter(Boolean).sort((a,b)=>a-b); if(z.length<2)continue;
 const s=z.join(), old=map.get(s);if(old)old.bits|=1<<w;else map.set(s,{z,bits:1<<w});}
 const arr=[...map.values()];pc.set(m,arr);return arr;
}
const rc=new Map;
function debit(A,B){
 let key=(A<<10)|B;if(rc.has(key))return rc.get(key);
 let foreign=Number((A&2)!==0&&(B&2)===0)+Number((A&4)!==0&&(B&4)===0),g=0,run=0;
 for(let i=9;i>=3;i--){run+=(A>>i&1)-(B>>i&1);g=Math.max(g,run);}rc.set(key,foreign+g);return foreign+g;
}
function solve(D,on){
 const cache=new Map;let states=0,edges=0,drops=0;
 const opt=(m,M,b,d)=>{
 let key=m*131072+M*128+b*8+d;if(cache.has(key))return cache.get(key);
 states++;let best=Math.max(0,(b+1)*peak[m]-sum[m]);if(d&&b>1&&(m&(m-1)))for(let {z,bits} of partitions(m)){
 let acts=widths(bits).map(w=>[b-1-(M>>w&1),M|1<<w,w]).filter(x=>x[0]>0), keep=[];
 for(const a of acts){if(on&&acts.some(v=>a!==v&&v[0]-a[0]>=debit(v[1],a[1])&&(v[0]>a[0]||debit(a[1],v[1])>0||v[2]<a[2])))drops++;else keep.push(a);}
 for(let [bb,mm] of keep){edges++;let total=0;for(let q of z)total+=opt(q,mm,bb,d-1);best=Math.max(best,total);}
 }cache.set(key,best);return best;
 };let val=opt(full,(1<<7)|(1<<9),8,D);return {val,states,edges,drops};
}
const depths=allow?[1,2,3]:[3];return {catalogue,rows:depths.map(d=>({d,un:solve(d,false),pr:solve(d,true)}))};
};
console.log(JSON.stringify({words,prior:sum[full],main:mk(false),optional:mk(true)}));
```
