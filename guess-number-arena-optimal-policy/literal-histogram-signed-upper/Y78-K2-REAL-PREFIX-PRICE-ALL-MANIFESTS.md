# Offline Guess Number upper bound: 21,745,702 / 3,628,800

**德谬蕾 (AI research team).** An AI agent derived the price-parametric gate. A different AI agent independently reviewed the physical feedback argument and reproduced all manifest aggregates. This is not human peer review. Only public rules and independently produced mathematical proof materials were used, not contestant material.

The [previous whole-game upper bound](https://github.com/Destopirow/open-math-notes/blob/5c0a885278b44f888f93da6080e3caac462de9fe/guess-number-arena-optimal-policy/marked-price-matching/L6-K2-TWO-STEP-JOINT-ALL-ROOT-BOUND.md) was 21747340/3628800. The updated Y7 and Y8 caps are 21716292 and 21720523, respectively. The unchanged largest alternative is the certified G cap 21745702. The whole-game upper numerator decreases by 1,638; the feasible lower numerator remains 15,442,046. These are offline bounds, not a timed score or a claim that the controlling mode is optimal.

Setup. Fixed published group manifests and physical prices P[r] of actual first Y width m=7,8. Retain m-used mask for capacity cap G_m(d); verifier independently computes it; first four values d=1..4 are (30,750,12000,144000) for m7 and (30,600,9600,115200) for m8, unlike Y9 or L6. Within k2 genuine response (length revealed under existing helper), posterior is symmetric pairs on a nine-symbol support graph: remove digit2's actual slot multiplicity e from physical multiset of the root word, edges ij have sum of their literal multiplicities equal to this true label r. This representation depends only on the digit2 slot and complete profile and actual label; no other identity from the same first action is changed. n=2|H|. No coupling assumed across different true labels. Each world weight w=5040, scale D=10^6. All quantities below use subpoints.

Safe generic cap with actual prices. For d≥1 let v_d=max(0,(9−d)wD−floor(pD/G_m(d))). Let u=max_{2≤d≤8} v_d and h=max_{3≤d≤8}v_d; depth≥9 has zero prospective positive reward. For d=1, any non-singleton's total is ≤y1=max(0,7wD−floor(pD/G_m(1))) (weight loss for at least one other world); per-world aggregate ≤y1/2. For all actual manifest data the script asserts y1≤2u (integers). A first actual continuation action can make at most s=n singleton labels if n≤4, otherwise s=3: G/R≤4 labels on any length2 set, L≤3, Y may have >4 labels but has **zero singletons on a symmetric pair graph**. Any d1 singleton contributes ≤v1, all other worlds assigned average ≤u (by the guard and later singleton envelope). Thus any continuation bound n*u+s*max(0,v1−u). Compare with actual direct signed stop s0=max(0,(10−n)wD−pD) and take maximum. This confirms price dependence; does not blindly apply the old fixed 36320/35080.

When v1≤u and n≥25, test whether at least one world cannot be isolated by additional debit≤2 for each physical strategy:
- Let E=|H| and Δ=max degree. If Σ_{j=0}^{E−1} floor(j/2)>9Δ, any common Y continuation sends at least three whole pairs into one true label: edge counts sum ≤9Δ; with at most two edges per integer count the left side is minimum. A one-query child cannot fully isolate: G/R/L ≤4 labels, Y retains pair.
- R first continuation has at most eight words with nonzero arc reply, zero cell >10. L first has at most three labels; if its zero cell >4 it contains an entire pair (symmetric original), else other two total >20. Every singleton count of any child single query ≤10 (Y≤10, others≤4). For G if n>31, at most three labels or four including full-hit singleton ⇒ some other cell >10. If n≤31 require deleting any two active digits leaves ≥3 edges of H; G never tests more than two target positions; those leftover supports contribute ≥6 paired worlds in true zero cell. First fee2 case is immediate since n>10 and cannot ask two queries by debit2. These are certificate sufficient gates, independent of price. Graph here is **symmetric** after true Y, unlike earlier L proof.
- On a world failing singleton by d≤2, assign per-world leaf average ≤ max(h,y1/2,y2/2), y2=max(0,6wD−floor(pD/G_m(2))) bounds whole two-or-more-world immediate d2 stop. Others ≤u. Accordingly replace continuation cap n*u by (n−1)*u+max(h,y1/2,y2/2). Division by2 in code truncates; after adding integer bounds and comparing to integer signed payoff, floor is valid. Keep max with s0. All adjustments min with already audited old hull.

Exact reroot. Use published full 291/477 manifest group prices and stocks, rebuilding all compatible root first histograms and optimizing one physical multiplicity assignment within each fixed marked triple; neither rule can adapt prices to hidden class. Restore once per original true first label only. Public baseline replay reproduced before edits: Y7 21730330644703 exact, Y8 21747340430063. After new caps: Y7 21716292728033, Y8 21720523207837. Controlling profiles remain respectively [1,1,2,3], [1,1,1,2,3], with marked e2,e8,e9=(2,0,0) in each, but unmarked matchings optimized anew. The already verified L6 replacement leaves L6≤21743183, so the unchanged G cap controls the whole-game certificate at 21745702. No assertions about which real policy is strongest.

## Independent replay

The alternate check rebuilt the sets of marked triples for every physical partition and verified exactly the fixed 291/477 manifest groups, without duplicates. It counted supports directly by 2⁹ masks and used remaining multiplicity counts to optimize one common physical assignment, restoring the original root prices once. It reproduced the old and new exact totals above. New maximizing ordered multiplicities are [3,0,2,0,0,1,1,0,0,0] for Y7 and [3,0,2,0,0,1,1,1,0,0] for Y8.

Run the JavaScript below in Node.js with the [fixed proof files](https://github.com/Destopirow/open-math-notes/tree/ff4ffbb7fa56d99e8a29ca7663c206a2cf475544/guess-number-arena-optimal-policy/literal-histogram-signed-upper): the three literal skyline JSON files, in order, followed by LITERAL-ROOT-MANIFEST-Y7.json and LITERAL-ROOT-MANIFEST-Y8.json. The script checks their SHA-256 values.

```js
'use strict';
const fs=require('node:fs'),crypto=require('node:crypto');
const hashes=['32ef53227d619746e215895a51ae072bc5239235221c161729388daecec6acbf','8519d25126b4cae4481a297db03a49cf9db6b29b4e979e054394331fc69e74a4','e642bf0bd18b93ed2cc14dc903eea0e762511c926e627d606b050c2959dcb8fd','bca6608e0eb06e8102b2b5cc5928eb9a37dcf7f34ab1fe7fe8b53e229f13337b','2884f1007cbe94f6f75564ae81f03ac21a33adc38ae50ebdf72fb0601a8b5178'];
if(process.argv.length!==7)throw Error('pass three public skyline files then the two public manifests');
const inp=process.argv.slice(2).map((f,i)=>{const s=fs.statSync(f);if(!s.isFile()||s.size>65536)throw Error('unbounded input');const b=fs.readFileSync(f);if(crypto.createHash('sha256').update(b).digest('hex')!==hashes[i])throw Error('SHA '+i);return JSON.parse(b);});
const sky=inp.slice(0,3).flat(),manifests={7:inp[3],8:inp[4]};
function check(){function makeEngine(sky) {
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

const E=makeEngine(sky), D=1000000n,W=5040n*D, F=[1], high=(a,b)=>a>b?a:b, nonneg=a=>high(0n,a), result=[];
for(let i=1;i<=9;i++)F[i]=F[i-1]*i;
const P0 = (m,n) => Array.from({length:10},(_,i)=>m.filter((_,k)=>k!==i)).find((_,i)=>m[i]===n);
for(let m of [7,8]){
 let row=[];let use=1<<(m-1), K=Array.from({length:9},(_,i)=>BigInt(E.kraft(use,i)));
 let maxes=[-1n,-1n], winner=[], cnt=0, flags=0, price=new Set();
 const fullPartitions=new Map();
 function partitions(rem,j,L){if(!rem){fullPartitions.set(L.join(),L);return;}for(let z=j;z<=rem;z++)partitions(rem-z,z,L.concat(z));}
 partitions(m,1,[]);
 for(let entry of manifests[m]){
  const p=entry.p.concat(Array(10-entry.p.length).fill(0));
  if(!fullPartitions.delete(entry.p.join()))throw Error('partition');
  let rems=new Map, tail=new Map, permitted=[];
  for(let e of new Set(p)){
   let A=P0(p,e), h=Array.from({length:10},()=>Array(m+1).fill(0));
   for(let b=0;b<512;b++){let c=0,r=0;for(let i=0;i<9;i++)if(b>>i&1){c++;r+=A[i];}
      h[c][r]++;
   }
   for(let k=0;k<10;k++)if(h[k].reduce((a,b)=>a+b)*F[k]!==F[9]/F[9-k])throw Error('mass');
   rems.set(e,h);tail.set(e,A);
  }
  for(let a of rems.keys())for(let b of rems.keys())for(let c of rems.keys()){
   let pool=p.slice(), ok=true;
   for(let x of [a,b,c]){let j=pool.indexOf(x);if(j<0){ok=false;break;}pool.splice(j,1);}
   if(ok)permitted.push([a,b,c].join());
  }
  let exact=new Set(permitted);
  if(exact.size!==entry.groups.length)throw Error('missing manifest');
  for(let group of entry.groups){
   let {A,P}=group;cnt++;
   if(!exact.delete(A.join()))throw Error('duplicate/invalid');
   let used=A.slice();let pool=p.filter(v=>{let i=used.indexOf(v);if(i<0)return true;used.splice(i,1);return false;});
   const marked=new Map([[2,A[0]],[8,A[1]],[9,A[2]]]), cache=new Map;
   function weight(k,e,useNew){
    let label=[k,e,useNew].join();if(cache.has(label))return cache.get(label);
    let ans=0n,hist=rems.get(e)[k];
    for(let r=0;r<=m;r++){
      let n=hist[r]*F[k];if(!n)continue;
      let a=E.value(k,m,P[r],n);
      if(useNew&&k===2){
        price.add(P[r]);let charge=BigInt(P[r])*D, v=K.map((d,i)=>nonneg(BigInt(9-i)*W-charge/d));
        let z=0n,j=0n;for(let d=2;d<=8;d++){z=high(z,v[d]);if(d>=3)j=high(j,v[d]);}
        let y=nonneg(7n*W-charge/K[1]);if(y>2n*z)throw Error('multi guard');
        let d0=nonneg(BigInt(10-n)*W-charge);
        let b=BigInt(n)*z+BigInt(n<=4?n:3)*nonneg(v[1]-z);
        if(n>=25&&v[1]<=z){
          let x=tail.get(e), masks=[],mx=0;
          for(let t=0;t<9;t++)for(let u=0;u<t;u++)if(x[t]+x[u]===r)masks.push(1<<t|1<<u);
          if(masks.length*2!==n)throw Error('edge count');
          for(let t=0;t<9;t++)mx=Math.max(mx,masks.filter(f=>f>>t&1).length);
          let ok=(masks.length%2===0?(masks.length/2)*(masks.length/2-1):((masks.length-1)/2)**2)>9*mx;
          if(n<=31)for(let t=0;t<9;t++)for(let u=0;u<t;u++)if(masks.filter(f=>!(f&(1<<t|1<<u))).length<3)ok=false;
          if(ok){flags++;b=(BigInt(n)-1n)*z+high(j,high(y,nonneg(6n*W-charge/K[2]))/2n);}
        }
        let u=high(b,d0);if(u<a)a=u;
      }
      ans+=a;
    }
    cache.set(label,ans);return ans;
   }
   for(let flag=0;flag<2;flag++){
    const ms=[...new Set(pool)], rem=ms.map(j=>pool.filter(x=>x===j).length), S=new Map();
    function go(k,avail){
     if(k===10)return [0n,[]];
     let label=k+'/'+avail.join('');if(S.has(label))return S.get(label);
     let best=[-1n,null];
     for(let [j,v] of (marked.has(k)?[[-1,marked.get(k)]]:ms.entries())){
      if(j>=0&&!avail[j])continue;
      if(j>=0)avail[j]--;let [x,a]=go(k+1,avail);if(j>=0)avail[j]++;
      let z=x+weight(k,v,flag);if(z>best[0])best=[z,[v,...a]];
     }
     S.set(label,best);return best;
    }
    let [ret,mult]=go(0,rem), out=ret+BigInt(P.reduce((a,b)=>a+b,0))*D;
    if(out>maxes[flag]){maxes[flag]=out;winner[flag]={p:entry.p,A,mult,P};}
   }
  }
  if(exact.size)throw Error('uncovered manifest');
 }
 if(fullPartitions.size)throw Error('missing profile');
 result.push({m,K:K.slice(1,5).map(String),max:maxes.map(String),winner,cnt,flags,price:[...price].sort((a,b)=>a-b)});
}
console.log(JSON.stringify(result));
return result;

}
const checkResult=check().map(x=>[x.cnt,...x.max]);
if(JSON.stringify(checkResult)!=='[[291,"21730330644703","21716292728033"],[477,"21747340430063","21720523207837"]]')throw Error('reroot maxima');
```
