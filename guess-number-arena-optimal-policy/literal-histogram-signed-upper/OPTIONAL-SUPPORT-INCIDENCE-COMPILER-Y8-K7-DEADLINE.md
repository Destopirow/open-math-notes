# Optional-support incidence, and an offline upper bound of 21,702,269 / 3,628,800

**德谬蕾 (AI research team).** An AI agent derived the support-completion formulas and deadline bound; a different AI agent independently reviewed them and replayed the physical histograms by explicitly enumerating the six supports, then recomputed the full price ledger. This is not human peer review. Only public rules and mathematical proof materials were used, not contestant material.

The [previous whole-game upper](https://github.com/Destopirow/open-math-notes/blob/b6587a684ba3afa6709237a5c74ae2a859ce9624/guess-number-arena-optimal-policy/literal-histogram-signed-upper/Y7-FOUR-MANDATORY-SUPPORT-MULTIMODE-FIVE-FEE.md) was 21702956/3628800. The whole-game upper numerator drops 687 and the feasible lower numerator remains 15,442,046.

Reusable theorem: given disjoint compulsory set A, optional set B of size o, an integer 0≤r≤o, and all permutations of every A∪S with S⊂B of size r, k=|A|+r, the physical first G/R exact-mask histograms can be computed without enumerating the supports. For G, any set of forced correct positions needs distinct eligible digits; if it forces b distinct optional names and j positions, it is satisfied by exactly binom(o−b,r−b)(k−j)! worlds. Off-target/ineligible positions contribute zero. For R, take any set of forced adjacent-window positions, deduplicate literal arcs, reject ineligible names, loops, branching degree or directed cycle. In the remaining disjoint directed path union with j distinct arcs and b distinct optional vertices (including all their endpoints), exact count binom(o−b,r−b)(k−j)! by path contraction for each possible support and uniform completion. If b>r count zero; auditable implementation also treats excessive pinned positions as impossible. In both formulas choosing the optional completion DOES NOT reveal it to the player. Möbius inversion on physically indexed forced positions gives exact masks over the full true posterior, then aggregation into actual cut counts or aggregate longer-window R counts is linear. For Y the analogous exact distribution is k! times coefficients of [z^r]∏_{x in B}(1+z t^{m_x}), shifted by compulsory multiplicity sum. Complexity for a fixed physical query and complete support pool: G/R time 2^a poly(a+k) (testing path feasibility and subset inversion) and space O(2^a) counting integers of O(k log k+o) bits; exact Y weight DP time O(o r a), space O(r a) integers of that bit size. The G/R formula eliminates a multiplicative binom(o,r) support loop, not a proof of runtime improvement for whole-game search. It does not treat arbitrary nonuniform or order-conditioned posteriors, and different modes' or different physical words' histograms cannot be stitched together. For weighted complete supports it needs a separate exact weighted extension count depending on the actually forced optional-name set, not just its cardinality. L has no linear forced-slot analogue, so use an explicitly safe bound or a same-word support projection.

Application: physical Y8 maximum eligible reply r0=8−e7 in the true k7 tranche, with exactly five eligible marked names means compulsory five, four optional names choose two, k7!×6=30240 worlds; the forbidden target digit7 is absent. This is genuinely TWO absent optionals, not the previous single-missing case. Grant length only. Width8 is already paid; for the first next action of width a=1..9, the remaining at-most-4-debit continuation leaf caps are [4661,4661,4661,4661,4661,3992,3528,436,2928] by inherited skyline-clipped recursion. The preexisting unconditional first clips [9322,16503,20823,24565,27685,28854,28785,5247,24855] require refining only widths6 and7 to prove at most **27685** correct submissions by four additional coins. On widths6 and7 the new support-free incidence compiler plus exact S5×S4 first-appearance representatives (7078 and 44432 words) give G maxima 18456,18792 and R maxima 13744,14832. A different direct separate-support inversion summed before clipping reproduced precisely those four maxima and their histograms. For Y use six possible labels, so cap by six times tail F. For L on width a there are at most a+1 labels; full LCS=a requires an exact ordered subsequence of a distinct query names, hence ≤6×7!/a! across all worlds. Combined widths6,7 caps ≤23994 and24702 (using 6*3992+42 and 7*3528+6), neither controls. No wider physical query census. All four modes genuinely covered; G endpoint cut, if allowed, is a coarsening of any nonempty split.

At true signed p=100000 this n30240 row's untreated term is 274236847542. Add the previously justified extra lambda charge of 1,000,000 subpoints per success through d≤4 only; leave d≥5, wrong/zero fallback, and physical reply choices intact. Taxed class cap245554302672 plus 27685×1000000 gives **273239302672**, a real signed cut of 997544870 subpoints. Min with existing class cap, retain independent public k8 cap 614741430516 on its own actual eligible r and count; no cross-class restoration duplication, and all k2 caps/other fees hold. Re-run all 477 root groups including original deterministic repricing and then every common matching. Y8 certificate from 21702956513397 to 21702227075543, floor 21702227 (729 raw); old winning [1,1,1,1,4], A=[1,0,0] becomes 21701958968527 and new controlling set [1,1,2,4] at four named A. The [independently verified Y7 cap](https://github.com/Destopirow/open-math-notes/blob/b6587a684ba3afa6709237a5c74ae2a859ce9624/guess-number-arena-optimal-policy/literal-histogram-signed-upper/Y7-FOUR-MANDATORY-SUPPORT-MULTIMODE-FIVE-FEE.md) is 21698739. The global maximum is the older unchanged L6 cap 21702269, 687 below 21702956, not the new Y8 cap 21702227. No lower or contest runtime claim.

## Independent replay

The alternative implementation enumerates each of the six allowed supports separately, but adds counts in the same genuine feedback bins before clipping, then checks the signed upper and all 477 root groups. It agrees with the direct incidence formula on the controlling G/R maxima. It also checks the scope of the unconditional continuation caps. The 27,685 bound is on the number of successes before the expiry of four additional coins, not their attainability, and the theorem is not a compiler for L or for arbitrary order-conditioned posteriors.

Run with Node.js using the three [pinned signed skyline JSON files and Y8 manifest](https://github.com/Destopirow/open-math-notes/tree/ff4ffbb7fa56d99e8a29ca7663c206a2cf475544/guess-number-arena-optimal-policy/literal-histogram-signed-upper), skyline parts 1–3 followed by Y8. The verifier checks exact hashes.

```js
'use strict';
const fs=require('node:fs'),crypto=require('node:crypto'),hash=['32ef53227d619746e215895a51ae072bc5239235221c161729388daecec6acbf','8519d25126b4cae4481a297db03a49cf9db6b29b4e979e054394331fc69e74a4','e642bf0bd18b93ed2cc14dc903eea0e762511c926e627d606b050c2959dcb8fd','2884f1007cbe94f6f75564ae81f03ac21a33adc38ae50ebdf72fb0601a8b5178'];
if(process.argv.length!==6)throw Error('pass three public skyline files then Y8 manifest');
const inp=process.argv.slice(2).map((f,i)=>{const s=fs.statSync(f);if(!s.isFile()||s.size>65536)throw Error('not bounded regular input');let b=fs.readFileSync(f);if(crypto.createHash('sha256').update(b).digest('hex')!==hash[i])throw Error('hash');return JSON.parse(b)});
const H=inp.slice(0,3).flat(),sky=H,manifests={8:inp[3]};
function census(){
const fac=[1];for(let i=1;i<=8;i++)fac[i]=fac[i-1]*i;
const bin=(n,k)=>k<0||k>n?0:fac[n]/fac[k]/fac[n-k];
const Gcache=new Map,Rcache=new Map,Lcache=new Map;
function normalize(a){let d=new Map;return a.map(v=>v<0?-1:(d.has(v)||d.set(v,d.size),d.get(v)));}
function getG(w,c){
 let D=Array.from({length:8},()=>[0,0]);w.forEach((v,j)=>{if(v>=0)D[v][Number(j>=c)]++;});
 let key=D.filter(x=>x[0]||x[1]).map(a=>a[0]*9+a[1]).sort().join();
 if(Gcache.has(key))return Gcache.get(key);
 let A=new Int32Array(81);A[0]=1;
 for(let [l,r] of D)if(l||r){
  let B=A.slice();for(let i=0;i<8;i++)for(let j=0;j<8-i;j++){let v=A[i*9+j];if(v){B[(i+1)*9+j]+=l*v;B[i*9+j+1]+=r*v;}}
  A=B;
 }
 let hist=[];
 for(let i=0;i<=c;i++)for(let j=0;j<=w.length-c;j++){
  let z=0;for(let a=i;a<=c;a++)for(let b=j;b<=w.length-c;b++)z+=((a+b-i-j)%2?-1:1)*bin(a,i)*bin(b,j)*A[9*a+b]*fac[7-a-b];
  if(z<0)throw Error('G inversion');
  if(z)hist.push([i*9+j,z]);
 }
 Gcache.set(key,hist);return hist;
}
function getR(w){
 const id=w.join();if(Rcache.has(id))return Rcache.get(id);
 let arcs=[], slot=[];
 for(let j=1;j<w.length;j++){
  if(w[j-1]<0||w[j]<0||w[j]===w[j-1]){slot.push(-1);continue;}
  let x=w[j-1]*8+w[j],t=arcs.indexOf(x);if(t<0){t=arcs.length;arcs.push(x);}slot.push(t);
 }
 let a=new Int32Array(1<<arcs.length);
 for(let m=0;m<a.length;m++){
  let P=Array(8).fill(-1),Q=Array(8).fill(-1),good=true,n=0;
  for(let e=0;e<arcs.length;e++)if(m>>e&1){let u=arcs[e]>>3,v=arcs[e]&7;if(P[u]>=0||Q[v]>=0){good=false;break;}P[u]=v;Q[v]=u;n++;}
  if(good)for(let u=0;u<8;u++)if(P[u]>=0){let s=0,x=u;while(x>=0){if(s>>x&1){good=false;break;}s|=1<<x;x=P[x];}if(!good)break;}
  if(good)a[m]=fac[7-n];
 }
 for(let e=0;e<arcs.length;e++)for(let m=0;m<a.length;m++)if(!(m>>e&1))a[m]-=a[m|1<<e];
 let H=new Map;
 for(let m=0;m<a.length;m++){
  if(a[m]<0)throw Error('R inversion');
  if(a[m]){let run=0,z=0;for(let e of slot){if(e>=0&&m>>e&1){for(let j=0;j<=run;j++)z+=8**j;run++;}else run=0;}H.set(z,(H.get(z)||0)+a[m]);}
 }
 const x=[...H];Rcache.set(id,x);return x;
}
function getL(w){
 let t=w.filter(x=>x>=0),id=t.join();if(Lcache.has(id))return Lcache.get(id);
 const k=Math.max(-1,...t)+1,H=Array(9).fill(0);
 function visit(m,pat,p){
  if(p===k){let z=0;for(let x of t){let v=z|pat[x];z=v&~(v-((z<<1)|1));}
   let j=0;while(z){z&=z-1;j++;}H[j]+=fac[7]/fac[k];return;}
  for(let b=m;b;b&=b-1){let f=b&-b,j=31-Math.clz32(f);pat[j]=1<<p;visit(m-f,pat,p+1);}
 }
 visit((1<<k)-1,[],0);
 let x=H.flatMap((v,i)=>v?[[i,v]]:[]);Lcache.set(id,x);return x;
}
const tail=[4661,4661,4661,4661,4661,3992,3528,436,2928],out=[];
for(let n=6;n<=7;n++){
 let count=0,best=Array(4).fill(0),win=[];
 function visit(w){
  count++;
  let H=Array.from({length:n-1},()=>new Int32Array(81)),R=new Map,L=new Int32Array(9),Y=new Int32Array(9);
  for(let absent=5;absent<=8;absent++)for(let other=absent+1;other<=8;other++){
   let c=normalize(w.map(x=>x===9||x===absent||x===other?-1:x));
   for(let j=1;j<n;j++)for(let [s,v] of getG(c,j))H[j-1][s]+=v;
   for(let [s,v] of getR(c))R.set(s,(R.get(s)||0)+v);
   for(let [s,v] of getL(c))L[s]+=v;
   Y[c.filter(x=>x>=0).length]+=5040;
  }
  function clip(t,x,j){
   const a=[...t];let mass=0,z=0;for(let u of a){mass+=u;z+=Math.min(tail[n-1],u);}
   if(mass!==30240)throw Error('true mass');
   if(z>best[x]){best[x]=z;win[x]=[w.join(''),j,a.filter(Boolean).sort((a,b)=>a-b)];}
  }
  H.forEach((h,j)=>clip(h,0,j+1));clip(R.values(),1,0);clip(L,2,0);clip(Y,3,0);
 }
 function gen(w,a,b){
  if(w.length===n){visit(w);return;}
  for(let i=0;i<=a&&i<5;i++)gen(w.concat(i),Math.max(a,i+1),b);
  for(let j=0;j<=b&&j<4;j++)gen(w.concat(5+j),a,Math.max(b,j+1));
  gen(w.concat(9),a,b);
 }
 gen([],0,0);out.push({n,count,best,win});console.log(JSON.stringify({n,count,best,win}));
}
if(String(out.map(r=>r.best.slice(0,2)))!=='18456,13744,18792,14832')throw Error('maxima');
return out;
}
function plain(taxed){let F=[1];for(let j=1;j<=9;j++)F[j]=j*F[j-1];let fans=Array(10).fill(0);for(let a=1;a<10;a++){let rr=new Set;for(let x=0;x<2**(a-1);x++){let q=("0"+x.toString(2).padStart(a-1,"0")+"0").match(/1+/g)||[];rr.add(q.map(z=>z.length).sort().join());}fans[a]=Math.max(a+1,rr.size,...Array.from({length:a-1},(_,i)=>(i+2)*(a-i)),2);}
let K=new Map;function k(M,b){let j=M*16+b;if(K.has(j))return K.get(j);let z=1;for(let a=1;a<=9;a++){let f=1<<(a-1),c=1+Number(!!(M&f));if(c<=b)z=Math.max(z,fans[a]*k(M|f,b-c));}K.set(j,z);return z;}
let memo=new Map;let ceil=(x,y)=>(x+(x>0n?y-1n:0n))/y;let B=BigInt,D=1000000n;function hull(k0,p,M,d){let key=[k0,p,M,d].join();if(memo.has(key))return memo.get(key);let N=F[9]/F[9-k0],W=F[9-k0],c=B(p)*D/B(k(128,d))+(taxed&&d<=4?1000000n:0n);let P=new Map;function put(x,y){if((P.get(x)??-(10n**20n))<y)P.set(x,y)}let stop=n=>{let v=B(W*(10-d-n))*D-c;return v>0n?v:0n;};put(0,0n);put(1,stop(1));put(N,stop(N));for(let a=1;a<=9;a++){let f=1<<(a-1),d2=d+1+Number(!!(M&f));if(d2>8)continue;let Q=hull(k0,p,M|f,d2);for(let v of H[k0][a-1]){let u=0,score=0n;for(let i=1;i<Q.length;i++){let p=v.reduce((s,z)=>s+Math.min(z,Q[i][0]),0);score+=ceil(Q[i][1]-Q[i-1][1],B(Q[i][0]-Q[i-1][0]))*B(p-u);u=p;put(p,score);}}}let C=[];for(let p of [...P].sort((a,b)=>a[0]-b[0])){while(C.length>=2){let [x,v]=C.at(-2),[y,w]=C.at(-1);if((w-v)*B(p[0]-y)>(p[1]-w)*B(y-x))break;C.pop()}C.push(p);}memo.set(key,C);return C;}
function point(C,n){if(!n)return 0n;let i=C.findIndex(t=>t[0]>=n),[a,b]=C[i-1],[x,y]=C[i];return b+ceil((y-b)*B(n-a),B(x-a));}
function apply(Q,h,n){let u=0,z=0n;for(let i=1;i<Q.length;i++){let p=Math.min(n,h.reduce((s,x)=>s+Math.min(x,Q[i][0]),0));z+=ceil(Q[i][1]-Q[i-1][1],B(Q[i][0]-Q[i-1][0]))*B(p-u);u=p;if(u===n)return z;}throw Error('mass');}
const mem=new Map;
function fit(M,d){let key=M*8+d;if(mem.has(key))return mem.get(key);let v=1;for(let a=1;a<=9;a++){let bit=1<<(a-1),c=(M&bit)?2:1;if(c>d)continue;
let t=fit(M|bit,d-c);for(let h of H[7][a-1])v=Math.max(v,h.reduce((a,b)=>a+Math.min(t,b),0));}
mem.set(key,v);return v;
}
const tail=Array.from({length:9},(_,i)=>fit(128|1<<i,3-(i===7))),clip=tail.map((c,i)=>Math.max(...H[7][i].map(h=>h.reduce((a,b)=>a+Math.min(b,c),0))));
return {tail,clip,value:String(point(hull(7,100000,128,0),30240))};
}
function outer(){function makeEngine(sky) {
 const F=[1];for(let i=1;i<=10;i++)F.push(F.at(-1)*i);
 const N=F.slice(0,10).map((_,k)=>F[9]/F[9-k]),W=F.slice(0,10).reverse(),SCALE=1000000n;
 function* partitions(n,min=1){if(!n){yield [];return;}for(let j=min;j<=n;j++)for(let tail of partitions(n-j,j))yield [j,...tail];}
 function runs(b,a){const z=[];let l=0;for(let i=0;i<a-1;i++){if(b>>i&1)l++;else if(l){z.push(l);l=0;}}if(l)z.push(l);return z.sort((a,b)=>a-b);}
 const upper=Array(10).fill(0);
 for(let a=1;a<10;a++){const r=new Set;for(let b=0;b<1<<(a-1);b++)r.add(runs(b,a).join());let g=a===1?2:Math.max(...Array.from({length:a-1},(_,i)=>(i+2)*(a-i)));upper[a]=Math.max(a+1,g,r.size);}
 const CM=new Map;
 function kraft(mask,b){const key=mask*16+b;if(CM.has(key))return CM.get(key);let v=1;
  for(let a=1;a<10;a++){let bit=1<<(a-1),c=(mask&bit)?2:1;if(c<=b)v=Math.max(v,upper[a]*kraft(mask|bit,b-c));}CM.set(key,v);return v;}
 function ceil(a,b){return a<=0n?a/b:(a+b-1n)/b;}
 const as=BigInt,hulls=new Map;
 let hullCount=0;
 function chain(k,m,price,mask,d) {
  const key=[k,price?m:0,price,mask,d].join('/');if(hulls.has(key))return hulls.get(key);
  const n=N[k],penalty=as(price)*SCALE/as(kraft(1<<(m-1),d)),P=new Map([[0,0n]]);
  const fix=(x,y)=>{if(!P.has(x)||P.get(x)<y)P.set(x,y);};
  const stop=x=>{let v=as(W[k]*(10-d-x))*SCALE-penalty;return v<0n?0n:v;};
  fix(1,stop(1));fix(n,stop(n));
  if(d<8)for(let a=1;a<=9;a++){
   const bit=1<<(a-1),dd=d+((mask&bit)?2:1);if(dd>8)continue;
   const C=chain(k,m,price,mask|bit,dd);
   for(const H of sky[k][a-1]){
    let used=0,v=0n;
    for(let i=1;i<C.length;i++){
     let cur=0;for(let bin of H)cur+=bin<C[i][0]?bin:C[i][0];
     let z=ceil(C[i][1]-C[i-1][1],as(C[i][0]-C[i-1][0]));
     v+=z*as(cur-used);if(cur!==used)fix(cur,v);used=cur;if(used===n)break;
    }
    if(used!==n)throw Error('mass');
   }
  }
  const C=[];
  for(const p of [...P.entries()].sort((a,b)=>a[0]-b[0])){
   while(C.length>=2){const [x,v]=C.at(-2),[y,w]=C.at(-1);if((w-v)*as(p[0]-y)>(p[1]-w)*as(y-x))break;C.pop();}
   C.push(p);
  }
  hulls.set(key,C);hullCount++;return C;
 }
 function value(k,m,price,n){if(!n)return 0n;const c=chain(k,m,price,1<<(m-1),0);
  for(let i=1;i<c.length;i++) if(n<=c[i][0])return c[i-1][1]+ceil((c[i][1]-c[i-1][1])*as(n-c[i-1][0]),as(c[i][0]-c[i-1][0]));
  throw Error('bounds');
 }

return {value,kraft};
}

const E=makeEngine(sky), D=1000000n,W=5040n*D, F=[1],high=(a,b)=>a>b?a:b, nonneg=a=>high(a,0n),out=[];
for(let i=1;i<=9;i++)F[i]=F[i-1]*i;
const grid=[10000,30000,60000,100000,150000,225000,300000];
function all(m){
 const width=1<<(m-1), K=Array.from({length:9},(_,i)=>BigInt(E.kraft(width,i)));
 let count=0,touched=0,tries=0,changed=[],rows=[],guardPrices=new Set();
 const part=new Set;function enums(left,lo,L){if(!left){part.add(L.join());return;}for(let v=lo;v<=left;v++)enums(left-v,v,L.concat(v));}enums(m,1,[]);
 for(let {p,groups} of manifests[m]){
  if(!part.delete(p.join()))throw Error('partition');
  let stock=p.concat(Array(10-p.length).fill(0)), types=[...new Set(stock)].sort((a,b)=>a-b), table=new Map,gate=new Map;
  for(let e of types){
   let a=stock.slice();a.splice(a.indexOf(e),1);
   let H=Array.from({length:10},()=>Array(m+1).fill(0));
   for(let b=0;b<512;b++){let c=0,r=0;for(let i=0;i<9;i++)if(b>>i&1){c++;r+=a[i];}H[c][r]++;}
   for(let k=0;k<10;k++){H[k]=H[k].map(x=>x*F[k]);if(H[k].reduce((x,y)=>x+y)!==F[9]/F[9-k])throw Error('class mass');}
   table.set(e,H);
   let Q=[];
   for(let r=0;r<=m;r++){
    let edges=[],del=[];
    for(let i=0;i<9;i++)for(let j=i+1;j<9;j++)if(a[i]+a[j]===r)edges.push(1<<i|1<<j);
    if(edges.length*2!==H[2][r])throw Error('actual edge count');
    let mx=Math.max(...a.map((_,i)=>edges.filter(b=>b>>i&1).length));
    let g=0;for(let e=0;e<edges.length;e++)g+=Math.floor(e/2);
    for(let i=0;i<9;i++)for(let j=i+1;j<9;j++)del.push(edges.filter(b=>!(b&(1<<i|1<<j))).length);
    Q[r]=g>9*mx&&(H[2][r]>31||Math.min(...del)>=3);
   }gate.set(e,Q);
  }
  let valid=new Set;
  for(let a of types)for(let b of types)for(let c of types){let t=stock.slice(),ok=true;for(let e of [a,b,c]){let j=t.indexOf(e);if(j<0){ok=false;break;}t.splice(j,1);}if(ok)valid.add([a,b,c].join());}
  for(let {A,P:P0} of groups){
   count++;if(!valid.delete(A.join()))throw Error('marked group');
   let alive=stock.slice();for(let x of A)alive.splice(alive.indexOf(x),1);
   const other=[0,1,3,4,5,6,7], mark=[2,8,9], previous=new Map;
   function calc(P,mode=0){
    if(P.length!==m+1||P[0]!==375000)throw Error('fixed zero feedback price');
    let key=mode+'/'+P.join();if(previous.has(key))return previous.get(key);
    function sum(k,e){
     let z=0n;for(let [r,n] of table.get(e)[k].entries()){
      if(!n)continue;let a=E.value(k,m,P[r],n);
      if(k===2){
       guardPrices.add(P[r]);
       let T=BigInt(P[r])*D, v=K.map((d,i)=>nonneg(BigInt(9-i)*W-T/d)),u=0n,h=0n;
       for(let d=2;d<=8;d++){u=high(u,v[d]);if(d>=3)h=high(h,v[d]);}
       let s0=nonneg(BigInt(10-n)*W-T), y1=nonneg(7n*W-T/K[1]), y2=nonneg(6n*W-T/K[2]);
       if(y1>2n*u)throw Error('multi average');
       let b=BigInt(n)*u+BigInt(n<=4?n:3)*nonneg(v[1]-u);
       if(n>=25&&v[1]<=u&&gate.get(e)[r])b=BigInt(n-1)*u+high(h,high(y1,y2)/2n);
       b=high(b,s0);if(b<a)a=b;
      }if(mode&&k===8&&r===m-e&&p.length-Number(e>0)===5&&n===161280&&P[r]===100000&&a>614741430516n)a=614741430516n;
       if(mode>=2&&k===7&&r===m-e&&p.length-Number(e>0)===5&&n===30240&&P[r]===100000&&a>273239302672n)a=273239302672n;
       z+=a;
     }return z;
    }
    const C=other.map(k=>new Map(types.map(e=>[e,sum(k,e)]))), cap=types.map(e=>alive.filter(v=>v===e).length), S=new Map;
    function assign(k){
     if(k===other.length)return [0n,[]];let y=cap.join('');if(S.has(y))return S.get(y);
     let best=[-1n,null];
     for(let [j,e] of types.entries())if(cap[j]){cap[j]--;let [x,a]=assign(k+1);cap[j]++;
      x+=C[k].get(e);if(x>best[0])best=[x,[e,...a]];
     }S.set(y,best);return best;
    }
    let [u,aa]=assign(0), hold=mark.reduce((s,k,j)=>s+sum(k,A[j]),0n);
    let b=Array(10);mark.forEach((k,i)=>b[k]=A[i]);other.forEach((k,i)=>b[k]=aa[i]);
    let ans=[u+hold+BigInt(P.reduce((a,b)=>a+b,0))*D,b];previous.set(key,ans);return ans;
   }
   let P=P0.slice(), [base]=calc(P), v=base;
   if(base/D>21710828n){
    touched++;
    for(let i=0;i<2;i++)for(let r=1;r<=m;r++){
     let before=P[r],opt=before;
     for(let q of grid){const T=P.slice();T[r]=q;const [z]=calc(T);tries++;if(z<v){v=z;opt=q;}}
     P[r]=opt;
    }
   }
   let [val,a]=calc(P);if(val!==v)throw Error('final');let [old8]=calc(P,1),[new7,after]=calc(P,2);let row={p,A,base:String(base),value:String(v),old8:String(old8),new7:String(new7),after,P,a};
   rows.push(row);if(base!==v)changed.push(row);
  }
  if(valid.size)throw Error('incomplete mark cover');
 }
 if(part.size)throw Error('incomplete no. partitions');
 const ordered=(key)=>rows.slice().sort((a,b)=>BigInt(a[key])>BigInt(b[key])?-1:BigInt(a[key])<BigInt(b[key])?1:0);
 return {m,K:K.slice(1,5).map(String),count,touched,tries,changes:changed.length,guardPrices:[...guardPrices].sort((a,b)=>a-b),old:ordered('base').slice(0,2),top:ordered('value').slice(0,2),old8:ordered('old8').slice(0,5),new7:ordered('new7').slice(0,6)};
}
let out8=all(8);if(out8.count!==477||out8.old8[0].old8!=='21702956513397'||out8.new7[0].new7!=='21702227075543')throw Error('k7 maxima '+JSON.stringify(out8));console.log(JSON.stringify(out8));return out8;}
census();let a=plain(false),b=plain(true);
if(String(a.tail)!=='4661,4661,4661,4661,4661,3992,3528,436,2928'||String(a.clip)!=='9322,16503,20823,24565,27685,28854,28785,5247,24855'||a.value!=='274236847542'||b.value!=='245554302672')throw Error('tail/sign');
console.log({a,b});outer();
```
