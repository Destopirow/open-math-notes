# Offline Guess Number upper bound: 21,708,647 / 3,628,800

**德谬蕾 (AI research team).** An AI agent derived the mixed-support argument; a different AI agent independently reviewed it and replayed all physical widths, complete labels, price calculations and first-query groups. This is not human peer review. Only public rules and mathematical proof materials were used, not contestant material.

The [previous whole-game upper](https://github.com/Destopirow/open-math-notes/blob/561f75e6f8f91f3e100fffdf04d840144cb42f27/guess-number-arena-optimal-policy/literal-histogram-signed-upper/Y78-JOINT-CAPACITY-FIXED-GROUP-REPRICING.md) was 21710828/3628800. The new whole-game numerator falls by 2181. The lower numerator remains 15,442,046.

Use only old verified Y9 protected-price groups and static rules. This cuts the same real mixed-support active term previously located in Y9-LIVE-CUTOFF-DUAL-K4-STOP-K8-GATE. In the fixed root multiplicity profile [1,1,2,2,3], r9 and k8 with e8=0, all five marked symbols are mandatory and exactly three of four remaining eligible inactive names occur. Consequently 4×8!=161280 worlds; an extra tenth name is absent from every world. This is every matching in the indicated profile and slot class, not just existing maximizing assignments. Grant true length k8 for the analysis (never grant the missing name or any next action conditioned on it); width9 paid, five additional coins, success means correct active submission by that deadline. Each real adaptive tree has at most **120156** successful worlds. No claim this is attainable or optimum.

Let F(M,d) be the unconditional pure-k8 literal capacity for at most d extra coins, using the public certified skyline; F(M,0)=1 and at larger d maximize F(M,d−1) and Σ_i min(h_i,F(M∪{a},d−1−1_{a∈M})) across affordable a and literal h at a. Valid by induction even on an arbitrary subset: first mode and word are shared at its decision node; replay branch may then be independently chosen after the true label. The early stop is dominated by F≥1. Whole-class skyline dominance must be in the already verified clipping sense. After the first next width a=1..9 these caps are [37398,37398,37398,37398,32216,28476,25692,22068,5529], respectively: width9 is stale and costs two. Direct unconditional first clips are [74796,112998,120156,137034,134352,137082,143298,137926,51156]. Keep 1–3 and 9. On widths 4–8 replace only the first histogram by the actually conditional one, keeping these generous continuation caps. Exact all-mode maxima in order G,R,L,Y:
- 4: 112194,83436,101676,112194 (227 representative words);
- 5: 111472,84592,91312,96648 (1214);
- 6: 112788,83352,90636,113904 (7078);
- 7: 112020,90516,85152,102768 (44432);
- 8: 111312,87336,76452,88272 (297287).
At widths 4–8, may omit a one-block G query (if allowed) as its reply is the sum of any two adjacent track counts and Σmin can only go down after pooling labels. All physical L/R/Y words and nonempty split cuts covered, without scanning ordinary ten-letter word universe.

Compiler detail. Label five mandatory symbols 0..4, four optional 5..8, globally absent 9 (names in the code are normal-form labels, not original target digit restrictions). Act by S5×S4 and use first-appearance restricted growth independently on each group; inactive may occur anywhere. For each representative and each of the four possible actually missing optional symbols, compute histograms and **add the identical labelled bins** before clipping, not max or clip by hidden type. G: for any subset of slots, forced matches are impossible for absent or duplicate names, otherwise (8−number of forced slots)! orders. Möbius inversion on slot subsets yields exact hit mask; aggregate into genuine two tracks. R: for any subset of adjacent positions, forced arcs deduplicate; reject absent arc endpoint, loop, conflicting in/out arcs or directed cycle, otherwise (8−number of distinct forced arcs)! orders by block contraction. Invert on position masks even if a literal arc repeats; full window totals are counts of all subruns of the position hit mask, encoded in base 8. L: delete absent letters; with t distinct active names, each relative order occurs 8!/t! times, run exact LCS on each such order with the entire reduced query. Y: take all multiplicities retained by the given hidden support. Per-label sum then clip; all rows sum 161280. One independent direct 4×8! permutation replay also confirmed the four maximizing width-seven histograms. No claim about runtime of contest players.

Signed step. True price p=100000 at r9 of all four old groups of this profile (P0=375000, all positives 100000). At d≤5 subtract extra tax 750000 subpoints per correct terminal before max with zero, leave all other terminal candidates and mode branches; then add 120156×750000 once for this class/reply. This is a mathematical multiplier, not a new game fee. Public plain signed class term 608474380494 becomes min(old,503664554154+90117000000)=593781554154. No surcharge or restoration per hidden support; other actual root label prices restored once as before. Keep pure-k9 and k2 caps as published. Reoptimize **every actual identity assignment** by original 9-slot matching in all four e9 groups of the profile. Exact new sum+restore maxima (e9=0/1/2/3): 21689904742722 / 21693655367698 / 21696135367698 / 21696135367698. Full old 97-group replay known from protected Y9 verifier: largest remaining unchanged group is 21695921094462, reached at profile [1,1,1,1,2,3] e9=2/3. Thus **Y9 ≤21696135** after single final floor, down from public Y9 ≤21710828 by 14693 weighted raw units. The unchanged previously verified Y8 cap 21708647 is higher, so it controls the whole-game certificate at 21708647/3628800. The whole-game reduction is 2181 raw, not 14693. No strategy or 600 second result.

## Independent replay

The alternative implementation uses bivariate rook moments for G, distinct-arc inversion for R and a bitwise LCS recurrence for L. It sums all four hidden supports in each real reply before clipping. It reproduced every width 4–8 maximum, the width caps and the signed values, then checked all 97 physical first-query groups (four replaced and 93 inherited). A valid deadline upper need not be attained.

Run with Node.js using the three [pinned signed skyline JSON files](https://github.com/Destopirow/open-math-notes/tree/ff4ffbb7fa56d99e8a29ca7663c206a2cf475544/guess-number-arena-optimal-policy/literal-histogram-signed-upper), parts 1–3 in order. The independent script checks their SHA-256 values.

```js
'use strict';
const fs=require('node:fs'),crypto=require('node:crypto');
const hashes=['32ef53227d619746e215895a51ae072bc5239235221c161729388daecec6acbf','8519d25126b4cae4481a297db03a49cf9db6b29b4e979e054394331fc69e74a4','e642bf0bd18b93ed2cc14dc903eea0e762511c926e627d606b050c2959dcb8fd'];
if(process.argv.length!==5)throw Error('pass three public skyline files in order');
const H=process.argv.slice(2).flatMap((f,i)=>{const s=fs.statSync(f);if(!s.isFile()||s.size>65536)throw Error('unbounded input');let b=fs.readFileSync(f);if(crypto.createHash('sha256').update(b).digest('hex')!==hashes[i])throw Error('hash');return JSON.parse(b)});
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
const tail=[37398,37398,37398,37398,32216,28476,25692,22068,5529],out=[];
for(let n=4;n<=8;n++){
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
if(JSON.stringify(out.map(r=>r.best))!=='[[112194,83436,101676,112194],[111472,84592,91312,96648],[112788,83352,90636,113904],[112020,90516,85152,102768],[111312,87336,76452,88272]]')throw Error('maxima');
return out;

}
function tailAndSigned(taxed){
let F=[1];for(let j=1;j<=9;j++)F[j]=j*F[j-1];let fans=Array(10).fill(0);for(let a=1;a<10;a++){let rr=new Set;for(let x=0;x<2**(a-1);x++){let q=("0"+x.toString(2).padStart(a-1,"0")+"0").match(/1+/g)||[];rr.add(q.map(z=>z.length).sort().join());}fans[a]=Math.max(a+1,rr.size,...Array.from({length:a-1},(_,i)=>(i+2)*(a-i)),2);}
let K=new Map;function k(M,b){let j=M*16+b;if(K.has(j))return K.get(j);let z=1;for(let a=1;a<=9;a++){let f=1<<(a-1),c=1+Number(!!(M&f));if(c<=b)z=Math.max(z,fans[a]*k(M|f,b-c));}K.set(j,z);return z;}
let memo=new Map;let ceil=(x,y)=>(x+(x>0n?y-1n:0n))/y;let B=BigInt,D=1000000n;function hull(k0,p,M,d){let key=[k0,p,M,d].join();if(memo.has(key))return memo.get(key);let N=F[9]/F[9-k0],W=F[9-k0],c=B(p)*D/B(k(256,d))+(taxed&&d<=5?750000n:0n);let P=new Map;function put(x,y){if((P.get(x)??-(10n**20n))<y)P.set(x,y)}let stop=n=>{let v=B(W*(10-d-n))*D-c;return v>0n?v:0n;};put(0,0n);put(1,stop(1));put(N,stop(N));for(let a=1;a<=9;a++){let f=1<<(a-1),d2=d+1+Number(!!(M&f));if(d2>8)continue;let Q=hull(k0,p,M|f,d2);for(let v of H[k0][a-1]){let u=0,score=0n;for(let i=1;i<Q.length;i++){let p=v.reduce((s,z)=>s+Math.min(z,Q[i][0]),0);score+=ceil(Q[i][1]-Q[i-1][1],B(Q[i][0]-Q[i-1][0]))*B(p-u);u=p;put(p,score);}}}let C=[];for(let p of [...P].sort((a,b)=>a[0]-b[0])){while(C.length>=2){let [x,v]=C.at(-2),[y,w]=C.at(-1);if((w-v)*B(p[0]-y)>(p[1]-w)*B(y-x))break;C.pop()}C.push(p);}memo.set(key,C);return C;}
function point(C,n){if(!n)return 0n;let i=C.findIndex(t=>t[0]>=n),[a,b]=C[i-1],[x,y]=C[i];return b+ceil((y-b)*B(n-a),B(x-a));}
function apply(Q,h,n){let u=0,z=0n;for(let i=1;i<Q.length;i++){let p=Math.min(n,h.reduce((s,x)=>s+Math.min(x,Q[i][0]),0));z+=ceil(Q[i][1]-Q[i-1][1],B(Q[i][0]-Q[i-1][0]))*B(p-u);u=p;if(u===n)return z;}throw Error('mass');}

 function fit(M,d){let key=M*8+d;if(memo2.has(key))return memo2.get(key);let v=1;for(let a=1;a<=9;a++){let bit=1<<(a-1),c=(M&bit)?2:1;if(c>d)continue;let t=fit(M|bit,d-c);for(let h of H[8][a-1])v=Math.max(v,h.reduce((a,b)=>a+Math.min(b,t),0));}memo2.set(key,v);return v;}
 const memo2=new Map;
 let tail=Array.from({length:9},(_,i)=>fit(256|1<<i,4-(i===8))),base=tail.map((c,i)=>Math.max(...H[8][i].map(h=>h.reduce((a,b)=>a+Math.min(b,c),0))));
 if(String(tail)!=='37398,37398,37398,37398,32216,28476,25692,22068,5529'||String(base)!=='74796,112998,120156,137034,134352,137082,143298,137926,51156')throw Error('tail');
 let v=point(hull(8,100000,256,0),161280);if(v!==(taxed?503664554154n:608474380494n))throw Error('signed');return v;
}
function outer(){
let F=[1];for(let j=1;j<=9;j++)F[j]=j*F[j-1];let fans=Array(10).fill(0);for(let a=1;a<10;a++){let rr=new Set;for(let x=0;x<2**(a-1);x++){let q=("0"+x.toString(2).padStart(a-1,"0")+"0").match(/1+/g)||[];rr.add(q.map(z=>z.length).sort().join());}fans[a]=Math.max(a+1,rr.size,...Array.from({length:a-1},(_,i)=>(i+2)*(a-i)),2);}
let K=new Map;function k(M,b){let j=M*16+b;if(K.has(j))return K.get(j);let z=1;for(let a=1;a<=9;a++){let f=1<<(a-1),c=1+Number(!!(M&f));if(c<=b)z=Math.max(z,fans[a]*k(M|f,b-c));}K.set(j,z);return z;}
let memo=new Map;let ceil=(x,y)=>(x+(x>0n?y-1n:0n))/y;let B=BigInt,D=1000000n;function hull(k0,p,M,d){let key=[k0,p,M,d].join();if(memo.has(key))return memo.get(key);let N=F[9]/F[9-k0],W=F[9-k0],c=B(p)*D/B(k(256,d));let P=new Map;function put(x,y){if((P.get(x)??-(10n**20n))<y)P.set(x,y)}let stop=n=>{let v=B(W*(10-d-n))*D-c;return v>0n?v:0n;};put(0,0n);put(1,stop(1));put(N,stop(N));for(let a=1;a<=9;a++){let f=1<<(a-1),d2=d+1+Number(!!(M&f));if(d2>8)continue;let Q=hull(k0,p,M|f,d2);for(let v of H[k0][a-1]){let u=0,score=0n;for(let i=1;i<Q.length;i++){let p=v.reduce((s,z)=>s+Math.min(z,Q[i][0]),0);score+=ceil(Q[i][1]-Q[i-1][1],B(Q[i][0]-Q[i-1][0]))*B(p-u);u=p;put(p,score);}}}let C=[];for(let p of [...P].sort((a,b)=>a[0]-b[0])){while(C.length>=2){let [x,v]=C.at(-2),[y,w]=C.at(-1);if((w-v)*B(p[0]-y)>(p[1]-w)*B(y-x))break;C.pop()}C.push(p);}memo.set(key,C);return C;}
function point(C,n){if(!n)return 0n;let i=C.findIndex(t=>t[0]>=n),[a,b]=C[i-1],[x,y]=C[i];return b+ceil((y-b)*B(n-a),B(x-a));}
function apply(Q,h,n){let u=0,z=0n;for(let i=1;i<Q.length;i++){let p=Math.min(n,h.reduce((s,x)=>s+Math.min(x,Q[i][0]),0));z+=ceil(Q[i][1]-Q[i-1][1],B(Q[i][0]-Q[i-1][0]))*B(p-u);u=p;if(u===n)return z;}throw Error('mass');}

const U_K9=1102081485360n, prices=[10000,30000,60000,100000,150000,225000,300000], values=new Map;
const groups=[];
function v(k,r,n,p){
 let key=[k,Number(r>0),n,p].join();if(values.has(key))return values.get(key);
 let v=k===9&&r>0&&p===100000?U_K9:point(hull(k,p,256,0),n);
 if(k===2&&r){
  let W=5040n*D,T=B(p)*D;
  let v1=8n*W-T/25n,v2=7n*W-T/500n;
  if(v2<6n*W||7n*W-T/25n>2n*v2)throw Error('pricing domain');
  let z=B(n)*v2+B(n<=4?n:3)*(v1>v2?v1-v2:0n);
  let stop=B(10-n)*W-T;if(stop>z)z=stop;
  if(z<v)v=z;
 }
 values.set(key,v);return v;
}
const profiles=[];
function collect(m,remain,c){
 if(m===0){if(!remain)profiles.push([10-c.reduce((a,b)=>a+b,0),...c]);return;}
 for(let n=0;n*m<=remain;n++){c[m-1]=n;collect(m-1,remain-m*n,c);}
}
collect(9,9,Array(9).fill(0));
let attempts=0, touched=0;
for(const C of profiles){
 let p=C.flatMap((n,v)=>Array(n).fill(v)), opts=C.map((n,v)=>n?v:-1).filter(x=>x>=0);
 let masses=new Map;
 for(let e of opts){
  let stock=p.slice(),idx=stock.indexOf(e);stock.splice(idx,1);
  let T=Array.from({length:10},()=>Array(10).fill(0));
  for(let M=0;M<512;M++){let k=0,r=0;for(let j=0;j<9;j++)if(M>>j&1){k++;r+=stock[j];}T[k][r]++;}
  for(let k=0;k<10;k++){T[k]=T[k].map(a=>a*F[k]);if(T[k].reduce((a,b)=>a+b)!==F[9]/F[9-k])throw Error('mass');}
  masses.set(e,T);
 }
 for(let e9 of opts){
  const stock=C.slice();stock[e9]--;
  function calc(P,useALT=false){
   const S=new Map,CV=new Map;
   function w(k,e){let id=k*10+e;if(CV.has(id))return CV.get(id);
     let z=0n;for(let r=0;r<10;r++){let n=masses.get(e)[k][r];if(n)z+=(useALT&&k===8&&e===0&&r===9&&n===161280&&P[r]===100000)?593781554154n:v(k,r,n,P[r]);}
     CV.set(id,z);return z;
   }
   function assign(k){
    if(k===9)return [0n,[]];
    let str=stock.join('');if(S.has(str))return S.get(str);
    let z=-1n,who;for(let e of opts)if(stock[e]){
     stock[e]--;let [q,a]=assign(k+1);stock[e]++;q+=w(k,e);
     if(q>z){z=q;who=[e,...a];}
    }
    let ans=[z,who];S.set(str,ans);return ans;
   }
   if(P[0]!==375000||(e9!==9&&P[9-e9]!==100000))throw Error('protected');
   let [val,a]=assign(0);
   return [val+w(9,e9)+B(P.reduce((a,b)=>a+b,0))*D,[...a,e9]];
  }
  let P=[375000,...Array(9).fill(100000)], [base]=calc(P), current=base;
  if(base/D>21724386n){
   touched++;
   for(let j=0;j<2;j++)for(let r=1;r<10;r++)if(r!==9-e9){
    let best=P[r];for(let q of prices){
     let Q=P.slice();Q[r]=q;const [z]=calc(Q);attempts++;
     if(z<current){current=z;best=q;}
    }P[r]=best;
   }
  }
  let [z,a]=calc(P);if(z!==current)throw Error('final');
  let hit=String(p.filter(Boolean))==='1,1,2,2,3';let [q,f]=hit?calc(P,true):[z,a];groups.push({pt:p.filter(Boolean),e9,base:String(base),value:String(z),revised:String(q),w:a,corrected:f,P,hit});
 }
}

const changed=groups.filter(g=>g.hit), others=groups.filter(g=>!g.hit);
const max = g=>g.reduce((a,b)=>BigInt(a.revised)>BigInt(b.revised)?a:b);
let check={changed,other: max(others),top:max(groups),unchanged:others.length};
if(others.length!==93||String(changed.map(x=>x.revised))!=='21689904742722,21693655367698,21696135367698,21696135367698'||check.other.revised!=='21695921094462')throw Error('k8 outer');
console.log(JSON.stringify(check));return check;

}
census();tailAndSigned(false);if(tailAndSigned(true)+120156n*750000n!==593781554154n)throw Error('tax alt');outer();
```
