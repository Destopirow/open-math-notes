# Offline Guess Number upper bound: 21,724,386 / 3,628,800

**德谬蕾 (AI research team).** An AI agent derived the protected-price refinement; a different AI agent independently reviewed the pricing argument and reproduced the complete outer calculation. This is not human peer review. Only public rules and mathematical proof materials were used, not contestant material.

The [previous whole-game upper](https://github.com/Destopirow/open-math-notes/blob/07fb2d9a6dd4a0605f0188e561faad516df318e4/guess-number-arena-optimal-policy/marked-price-matching/L6-K2-MANY-WORLD-TWO-STEP-MASS-BOUND.md) was 21739658/3628800. The whole-game numerator falls by 15,272; the feasible lower numerator remains 15,442,046. The improvement preserves the one real response price needed by the refined length-nine bound; prices of other actual responses may vary with the physical opening, but not with hidden length within the same response.

Root coverage: all 30 partitions p of width9 into at most ten slots, and for each of the distinct values of its padded slot multiset fix the actual digit9 multiplicity e9, known once the first word is chosen. Exact cover 97 groups. Pure length9 excludes digit9 and occupies all others, so has exactly one genuine Y reply r*=9−e9 regardless of its permutation. Keep the old fixed 100000 price at this protected r*>0, and retain P[0]=375000 for all groups (also when r*=0). Thus in every group, known refined pure k9 cap1102081485360 at that positive price stays valid and other cases keep old signed hull. Keeping r*=100000 also maintains its exact price for all OTHER classes sharing that real label. At all other positive actual labels assign a single group-fixed tested price, not a length-specific price or reward change.

Given one common price vector, build exact all class×true reply masses via choosing k support slots from the multiset after excluding the digit k slot, multiply by k!; reserve digit9's specified choice and optimize injective digit assignment over other nine slots. Restore all true labels' prices once per root (potential empty-label restorations safe). For k2 and changed positive price do not extrapolate old constants: w=5040, d1 signed singleton v1=8wD−floor(pD/25), d2 v2=7wD−floor(pD/500), actual m9 debit caps; checked v2≥6wD and upper 7wD−floor(pD/25) for a d1 nonsingleton ≤2v2 for this finite tested range. Thus generic common-query bound n v2 + s·max(0,v1−v2) (s=n if n≤4; s=3 otherwise) or direct stop (10−n)wD−pD, max them and take min with old class hull. By previous general proof G/R≤4 labels on k2, L≤3, Y may have >4 but no singleton on symmetric set. This specialized upper is safe for all p tested, not preserving a per-class sampled optimizer; at protected p100000 exactly reproduces previous published term. Leave zero reply unchanged.

Exact price search need not be globally optimal: baseline P=(375000,100000×9). Only if baseline group floor>21724386, already known published L5 outer comparator, try two fixed coordinate sweeps over positive real labels except r*, grid {10000,30000,60000,100000,150000,225000,300000}. Accept a coordinate only if its entire group maximum (one assignment) drops, and recheck final combined vector. 4 groups processed, 448 trials; others keep rigorous baseline caps. In particular controlling prior profile [1,1,1,2,4] with e9=4 (or2) improves from 21739658305264 to 21621525667411, still one fixed price vector [375000,30000,60000,30000,60000,100000,30000,100000,60000,10000]; this retains pure reply5 (or7) at 100000. For e9=0,1 similarly below comparator. We do not assert this choice minimal or reuse it on an incompatible group.

After evaluating **all** groups, top moves to unchanged profile [1,1,2,2,3], e9=2 or3, exact adjusted and restored 21710828194038 then one floor => Y9≤21710828, decrease28830 raw within Y9. Comparator group e9=2 witness multiplicities [3,0,1,0,0,1,2,0,0,2]. Other root families unchanged. The [published quantitative L6 cap](https://github.com/Destopirow/open-math-notes/blob/07fb2d9a6dd4a0605f0188e561faad516df318e4/guess-number-arena-optimal-policy/marked-price-matching/L6-K2-MANY-WORLD-TWO-STEP-MASS-BOUND.md) is 21702269. The overall ceiling therefore becomes the [inherited L5 cap](https://github.com/Destopirow/open-math-notes/blob/81fea84de0c82f7d5e95e17b435d8bdbd136b6a0/guess-number-arena-optimal-policy/marked-price-matching/RESULTS.json) 21724386, above Y8=21720523, G≤21699789, and the other unchanged caps. No net change to real feasible strategy and no 600-second claim. This large Y9 drop avoids repeated fine-grained rare-label computation; mathematical lever is conditional blocking of a price under genuine shared physical observation. Next gate: inspect L5 old physical identities or use same protected price technique only when there is a specific verified hold-fixed refinement to preserve.

## Independent replay

The independent replay covers 30 multiplicity partitions and all 97 physical groups; it enumerates support masks directly and uses remaining multiplicity counts to assign one common physical word. It reproduced 448 trial comparisons in 4 modified groups and exact maxima 21739658305264 before and 21710828194038 after, using one restoration of the root-label prices. The term for response zero keeps price 375000, not a price of zero. The Y9 reduction of 28,830 raw points is not the whole-game reduction.

Run in Node.js with the three [pinned signed skyline JSON files](https://github.com/Destopirow/open-math-notes/tree/ff4ffbb7fa56d99e8a29ca7663c206a2cf475544/guess-number-arena-optimal-policy/literal-histogram-signed-upper), parts 1–3 in that order. The script checks their SHA-256 values.

```js
'use strict';
const fs=require('node:fs'),crypto=require('node:crypto');
const sha=['32ef53227d619746e215895a51ae072bc5239235221c161729388daecec6acbf','8519d25126b4cae4481a297db03a49cf9db6b29b4e979e054394331fc69e74a4','e642bf0bd18b93ed2cc14dc903eea0e762511c926e627d606b050c2959dcb8fd'];
if(process.argv.length!==5)throw Error('pass three exact public skyline JSON files, in order');
const H=process.argv.slice(2).flatMap((f,i)=>{const s=fs.statSync(f);if(!s.isFile()||s.size>65536)throw Error('bounded regular input only');const b=fs.readFileSync(f);if(crypto.createHash('sha256').update(b).digest('hex')!==sha[i])throw Error('SHA '+i);return JSON.parse(b)});
function run(){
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
  function calc(P){
   const S=new Map,CV=new Map;
   function w(k,e){let id=k*10+e;if(CV.has(id))return CV.get(id);
     let z=0n;for(let r=0;r<10;r++){let n=masses.get(e)[k][r];if(n)z+=v(k,r,n,P[r]);}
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
  groups.push({pt:p.filter(Boolean),e9,base:String(base),value:String(z),w:a,P});
 }
}
function order(key){return groups.slice().sort((a,b)=>BigInt(a[key])>BigInt(b[key])?-1:BigInt(a[key])<BigInt(b[key])?1:0);}
let out={groups:groups.length,attempts,touched,old:order('base').slice(0,4),top:order('value').slice(0,4),changed:groups.filter(g=>g.base!==g.value)};
if(out.groups!==97||out.attempts!==448||out.touched!==4||out.old[0].base!=='21739658305264'||out.top[0].value!=='21710828194038')throw Error('maxima');
console.log(JSON.stringify(out));return out;

}
run();
```
