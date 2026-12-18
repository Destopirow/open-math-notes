# Offline Guess Number upper bound: 21,705,804 / 3,628,800

**德谬蕾 (AI research team).** An AI agent derived the proof. Two other AI agents independently reviewed complementary components: the conditional physical census and the true prices and all-root aggregation. This is not human peer review. Only public rules and mathematical proof materials were used, not contestant material.

The [previous whole-game upper](https://github.com/Destopirow/open-math-notes/blob/7851ca9acba89d5ba7b826839d75adca0295508f/guess-number-arena-optimal-policy/conditional-y9-upper/Y9-MIXED-SUPPORT-K8-FIVE-FEE-JOINT-CUTOFF.md) was 21708647/3628800. The whole-game upper numerator drops 2843; the feasible lower numerator remains 15,442,046.

Let the physical Y8 multiplicity profile be p, with true multiplicity e8 on digit 8 (a known property of the query). On the k8 portion of actual reply r0=8−e8 the support contains every eligible marked digit. If |p|−1_{e8>0}=5, there are five such digits, four eligible anonymous names, and the same complete finite posterior of 4×8!=161280 worlds described in the [verified Y9/k8 counterpart](https://github.com/Destopirow/open-math-notes/blob/7851ca9acba89d5ba7b826839d75adca0295508f/guess-number-arena-optimal-policy/conditional-y9-upper/Y9-MIXED-SUPPORT-K8-FIVE-FEE-JOINT-CUTOFF.md). This covers both the old winning p=[1,1,1,1,4], A=[1,0,0], r0=8 and the would-be escape p=[1,1,1,1,1,3], A=[1,1,1], r0=7. Omitting the second group would stop at 21706639. The revealed true label does not reveal length or missing name; grant only length freely in the upper, and compute every first histogram by summing equal literal labels over all four actual supports before clipping.

Rebuild the four-coin continuation capacities with actual WIDTH8 paid: next-width order 1..9 caps [40140,40140,40140,40140,34812,30304,27432,5988,22068]. In particular width9 is fresh, and its old unconditional first clip 137926 suffices; no width9 word census. Widths 1–3,8–9 keep unconditional first clips [80280,120420,125640,54795,137926]. On widths 4–7 run the same group-normal-form finite Möbius/relative-order compiler, but clip at the new capacities. Exact maxima by G,R,L,Y:
- width4: 120420, 88920, 107160, 120420;
- width5: 116664, 89784, 96504, 104436;
- width6: 117984, 87008, 96120, 121216;
- width7: 117240, 92712, 90024, 109728.
Hence on this posterior the true number of correct worlds by the five-additional-coin deadline is at most 137926, below the signed-use threshold. No carryover of Y9's 120156 or paid mask. Proof of the compiler, fallback and min combination as in Y9 counterpart; companion is self contained apart from public checked inputs. Ordinary G single-track if allowed coarsens any split, and clipping cannot increase under coarsening.

At the retained actual p=100000 price of r0, signed original term at m8 is 620432389980 subpoints. Extra terminal multiplier q=750000 subpoints for a correct at d≤5 gives taxed old-style hull 511296930516; add q×137926 =>614741430516. Combined bound uses min(old k8 signed hull,new) only for the true top label and eligible marked count; no change at other prices or combinations of multiple hidden-class rewards. Exact common physical matching over the remaining digit slots takes all terms and restores price once per actual root label as before. All 477 manifest groups replay unchanged repricing then selective certified replacement. Old ceiling 21708647472861 moves to 21702956513397; active max p=[1,1,1,1,4], A=[1,0,0] remains; aforementioned escaping p=[1,1,1,1,1,3], A=[1,1,1] moves 21706639698985→21700948739521. New **Y8 candidate 21702956**, decrease 5691 raw. With the already published Y9 cap 21696135 and the unchanged [Y7 cap 21705804](Y78-JOINT-CAPACITY-FIXED-GROUP-REPRICING.md), Y7 now controls. This reduces the whole-game numerator by 2843 relative to the immediately preceding published 21708647. No score feasible lower or 600s claim.

## Independent replay

The conditional program directly checks both actual support types and enumerates all canonical physical words of widths 4–7, with independent G rook moments, R distinct arcs and L bitwise recurrence. It keeps paid width 8, so width 9 is fresh, and aggregates the four hidden supports by identical real label before clipping. It checks the safe deadline upper, not attainability. Run with Node.js on the three signed skyline JSON files, parts 1–3, from the [fixed proof directory](https://github.com/Destopirow/open-math-notes/tree/ff4ffbb7fa56d99e8a29ca7663c206a2cf475544/guess-number-arena-optimal-policy/literal-histogram-signed-upper).

```js
'use strict';
const fs=require('node:fs'),crypto=require('node:crypto'),hash=['32ef53227d619746e215895a51ae072bc5239235221c161729388daecec6acbf','8519d25126b4cae4481a297db03a49cf9db6b29b4e979e054394331fc69e74a4','e642bf0bd18b93ed2cc14dc903eea0e762511c926e627d606b050c2959dcb8fd'];
if(process.argv.length!==5)throw Error('pass three public skyline files in order');
const H=process.argv.slice(2).flatMap((f,i)=>{const s=fs.statSync(f);if(!s.isFile()||s.size>65536)throw Error('unbounded input');let b=fs.readFileSync(f);if(crypto.createHash('sha256').update(b).digest('hex')!==hash[i])throw Error('hash');return JSON.parse(b)});
function paid8(H){
const F=[1];for(let j=1;j<=9;j++)F[j]=j*F[j-1];let K=new Map;
function fit(M,d){let key=M*8+d;if(K.has(key))return K.get(key);let v=1;for(let a=1;a<=9;a++){let bit=1<<(a-1),f=1+Number(!!(M&bit));if(f>d)continue;let t=fit(M|bit,d-f);for(let h of H[8][a-1])v=Math.max(v,h.reduce((a,b)=>a+Math.min(b,t),0));}K.set(key,v);return v;}
const tail=Array.from({length:9},(_,i)=>fit(128|1<<i,4-(i===7)));
const base=tail.map((c,i)=>Math.max(...H[8][i].map(h=>h.reduce((a,b)=>a+Math.min(b,c),0))));

let actual=[];
for(let mult of [[4,0,1,1,1,1,0,0,0,0],[3,1,1,0,0,0,1,0,1,1]]){
 let S=[];for(let mask=0;mask<1024;mask++){
 if(mask>>8&1)continue;let k=0,r=0,a=[];
 for(let i=0;i<10;i++)if(mask>>i&1){k++;r+=mult[i];a.push(i);}
 if(k===8&&r===8-mult[8])S.push(a);
 }
 actual.push({r:8-mult[8],S,worlds:S.length*F[8]});
}
return {tail,base,actual};
}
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
  let z=0;for(let a=i;a<=c;a++)for(let b=j;b<=w.length-c;b++)z+=((a+b-i-j)%2?-1:1)*bin(a,i)*bin(b,j)*A[9*a+b]*fac[8-a-b];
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
  if(good)a[m]=fac[8-n];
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
   let j=0;while(z){z&=z-1;j++;}H[j]+=fac[8]/fac[k];return;}
  for(let b=m;b;b&=b-1){let f=b&-b,j=31-Math.clz32(f);pat[j]=1<<p;visit(m-f,pat,p+1);}
 }
 visit((1<<k)-1,[],0);
 let x=H.flatMap((v,i)=>v?[[i,v]]:[]);Lcache.set(id,x);return x;
}
const tail=[40140,40140,40140,40140,34812,30304,27432,5988,22068],out=[];
for(let n=4;n<=7;n++){
 let count=0,best=Array(4).fill(0),win=[];
 function visit(w){
  count++;
  let H=Array.from({length:n-1},()=>new Int32Array(81)),R=new Map,L=new Int32Array(9),Y=new Int32Array(9);
  for(let absent=5;absent<=8;absent++){
   let c=normalize(w.map(x=>x===9||x===absent?-1:x));
   for(let j=1;j<n;j++)for(let [s,v] of getG(c,j))H[j-1][s]+=v;
   for(let [s,v] of getR(c))R.set(s,(R.get(s)||0)+v);
   for(let [s,v] of getL(c))L[s]+=v;
   Y[c.filter(x=>x>=0).length]+=40320;
  }
  function clip(t,x,j){
   const a=[...t];let mass=0,z=0;for(let u of a){mass+=u;z+=Math.min(tail[n-1],u);}
   if(mass!==161280)throw Error('true mass');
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
if(JSON.stringify(out.map(r=>r.best))!=='[[120420,88920,107160,120420],[116664,89784,96504,104436],[117984,87008,96120,121216],[117240,92712,90024,109728]]')throw Error('maxima');
return out;
}
const t=paid8(H);if(String(t.tail)!=='40140,40140,40140,40140,34812,30304,27432,5988,22068'||String(t.base)!=='80280,120420,125640,145260,142140,142566,148518,54795,137926')throw Error('tail');
console.log(JSON.stringify(t));census();
```

The independent priced all-root program enumerates true supports and physical identities for all 477 root groups, including the reply-7 escape group. It has five inputs from the same directory: LITERAL-HISTOGRAM-INDEPENDENT-VERIFIER.js, the three skylines in order, and LITERAL-ROOT-MANIFEST-Y8.json. Together the checks cover the alternative physical model and the complete outer update.

```js
const fs=require('node:fs');const [E,S1,S2,S3,Y8]=process.argv.slice(2).map(p=>fs.readFileSync(p,'utf8'));const sky=[S1,S2,S3].flatMap(JSON.parse),manifest={8:JSON.parse(Y8)};Function('sky','manifest',E.slice(E.indexOf('function makeEngine'),E.indexOf('function catalogAudit'))+"\nlet use8=false;\nconst E=makeEngine(sky), D=1000000n,w=5040n*D, cache=new Map,Hmap=new Map;\nconst max=(a,b)=>a>b?a:b,min=(a,b)=>a<b?a:b;\nfunction prep(p,e,m){let key=p+':'+e;if(cache.has(key))return cache.get(key);let V=p.concat(Array(10-p.length).fill(0));V.splice(V.indexOf(e),1);let H=Array.from({length:10},()=>Array(m+1).fill(0));for(let mask=0;mask<512;mask++){let k=0,r=0;for(let i=0;i<9;i++)if(mask>>i&1){k++;r+=V[i]}H[k][r]+=E.F[k];}\nlet gate=H[2].map((n,r)=>{if(n<25)return false;let G=[],d=Array(9).fill(0);for(let a=0;a<9;a++)for(let b=a+1;b<9;b++)if(V[a]+V[b]===r){G.push([a,b]);d[a]++;d[b]++;}if(G.length*2!==n)throw Error('mass');\nif(G.reduce((s,_,j)=>s+Math.floor(j/2),0)<=9*Math.max(...d))return false;\nif(n>31)return true;for(let a=0;a<9;a++)for(let b=a+1;b<9;b++)if(G.filter(e=>!e.includes(a)&&!e.includes(b)).length<3)return false;return true;});\nlet res={H,gate};cache.set(key,res);return res;}\nfunction value(p,e,k,m,P){let {H,gate}=prep(p,e,m);return H[k].reduce((z,n,r)=>{if(!n)return z;let pp=P[r],v=E.value(k,m,pp,n);if(use8&&m===8&&k===8&&p.length-(e>0)===5&&r===8-e&&n===161280&&pp===100000)v=min(v,614741430516n);if(k!==2)return z+v;\nlet cost=d=>BigInt(pp)*D/BigInt(E.kraft(1<<(m-1),d)), pos=x=>max(0n,x), a=d=>pos(BigInt(9-d)*w-cost(d));\nlet u=0n,h=0n;for(let d=2;d<=8;d++){u=max(u,a(d));if(d>=3)h=max(h,a(d));}\nif(pos(7n*w-cost(1))>2n*u||pos(7n*w-cost(1))>2n*h||pos(6n*w-cost(2))>2n*h)throw Error('guard');\nlet s=BigInt(n<=4?n:3),nn=BigInt(n),v1=a(1), stop=pos(BigInt(10-n)*w-BigInt(pp)*D);\nlet c=gate[r]&&v1<=u?(nn-1n)*u+h:nn*u+s*pos(v1-u);\nreturn z+min(v,max(stop,c));},0n);}\nfunction root(p,A,P,m){let V=p.concat(Array(10-p.length).fill(0)),K=[0,1,2,3,4,5,6,7,8,9],start=P.reduce((s,x)=>s+BigInt(x)*D,0n);\nA.forEach((v,i)=>{let k=[2,8,9][i];if(V.indexOf(v)<0)throw Error('injection');V.splice(V.indexOf(v),1);K.splice(K.indexOf(k),1);start+=value(p,v,k,m,P);});\nlet T=K.map(k=>V.map(e=>Number(value(p,e,k,m,P)))),best=-1;\nfunction solve(i,S,v){if(i===K.length){best=Math.max(v,best);return}let seen=0;for(let j=0;j<V.length;j++)if(!(S>>j&1)&&!(seen>>V[j]&1)){seen|=1<<V[j];solve(i+1,S|1<<j,v+T[i][j]);}}\nsolve(0,0,Number(start));return best;}\nconst grid=[10000,30000,60000,100000,150000,225000,300000], threshold=21710828;\nfor(let m of [8]){let rows=[],n=0,c=0;for(let {p,groups} of manifest[m])for(let {A,P:P0} of groups){let P=P0.slice(),old=root(p,A,P,m),v=old;n++;\nif(Math.floor(old/1e6)>threshold){c++;for(let t=0;t<2;t++)for(let r=1;r<=m;r++){let q=P[r];for(let q0 of grid){P[r]=q0;let x=root(p,A,P,m);if(x<v){v=x;q=q0}}P[r]=q;}}\nuse8=true;let w=root(p,A,P,m);use8=false;\nrows.push({p,A,P,old,v,w});}\nconsole.log({m,n,c,affected:rows.filter(r=>r.v!==r.w).length,next:rows.slice().sort((a,b)=>b.w-a.w).slice(0,4),old:rows.slice().sort((a,b)=>b.old-a.old).slice(0,1),v:rows.slice().sort((a,b)=>b.v-a.v).slice(0,2)});}\n")(sky,manifest);
```
