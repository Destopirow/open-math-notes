'use strict';
// Entirely self-written independent verifier. Node.js >=18, offline, no eval/vm/import of evidence.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const loc=process.argv[2]||'.';
function readBounded(name,n,sha){
 const fd=fs.openSync(path.join(loc,name),'r');try{let st=fs.fstatSync(fd);assert(st.isFile());assert.equal(st.size,n);
 const a=Buffer.alloc(n);let p=0;while(p<n){let z=fs.readSync(fd,a,p,n-p,p);assert(z>0);p+=z;}
 assert.equal(crypto.createHash('sha256').update(a).digest('hex'),sha);return a;
 }finally{fs.closeSync(fd);}
}
const shaArgs={"LITERAL-HISTOGRAM-SKYLINE-PART1.json":[2729,"32ef53227d619746e215895a51ae072bc5239235221c161729388daecec6acbf"],"LITERAL-HISTOGRAM-SKYLINE-PART2.json":[26270,"8519d25126b4cae4481a297db03a49cf9db6b29b4e979e054394331fc69e74a4"],"LITERAL-HISTOGRAM-SKYLINE-PART3.json":[29254,"e642bf0bd18b93ed2cc14dc903eea0e762511c926e627d606b050c2959dcb8fd"],"LITERAL-ROOT-MANIFEST-Y7.json":[22140,"bca6608e0eb06e8102b2b5cc5928eb9a37dcf7f34ab1fe7fe8b53e229f13337b"],"LITERAL-ROOT-MANIFEST-Y8.json":[39637,"2884f1007cbe94f6f75564ae81f03ac21a33adc38ae50ebdf72fb0601a8b5178"],"ANCESTOR_PUB":[9719,"433c37924ac7b6cea185231ca24958d213344c497551c5fa61593aaf6c36962e"],"RECURSIVE-CENSUS-CERT.js":[9719,"433c37924ac7b6cea185231ca24958d213344c497551c5fa61593aaf6c36962e"],"game_rules":[6336,"ab46e3c51ad65016421eed0a1a13b86140cd286d2b5f3fb1c905a1b8a733cb28"],"LEGACY-ROOT-RESULTS.json":[12031,"cd0d684f43560d2c1ef91be634daafe3b40e2ac24a87c9f406dbbcb5df3c22cb"]};
function inJSON(name){return JSON.parse(readBounded(name,...shaArgs[name]).toString('utf8'));}
const data=[1,2,3].flatMap(i=>inJSON(`LITERAL-HISTOGRAM-SKYLINE-PART${i}.json`));
const fixed=inJSON('LEGACY-ROOT-RESULTS.json');
const rule=readBounded('PINNED-ARENA-GAME.py',7120,shaArgs.game_rules[1]); // inert bytes only
assert.equal(fixed.denominator,3628800);
assert.deepEqual([fixed.submit,...fixed.y.slice(0,2),Math.max(...fixed.g),Math.max(...fixed.l),Math.max(...fixed.r)],[362880,21020472,21444199,21745702,21747620,21191303]);

function makeEngine(sky) {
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
 function table(mult,e,k,m){
  let j=0,A=Array.from({length:k+1},()=>Array(m+1).fill(0));A[0][0]=1;
  for(const x of mult){if(x===e&&j===0){j++;continue;}for(let i=k;i>=1;i--)for(let y=m;y>=x;y--)A[i][y]+=A[i-1][y-x];}
  return A[k].map(x=>x*F[k]);
 }
 function assignment(M) {
  let n=M.length;const vals=Array(1<<n).fill(null);vals[0]=0n;const pc=[0];for(let i=1;i<1<<n;i++)pc[i]=pc[i>>1]+(i&1);
  for(let mask=1;mask<1<<n;mask++){let row=M[pc[mask]-1];for(let i=0;i<n;i++)if(mask>>i&1){const total=vals[mask^(1<<i)]+row[i];if(vals[mask]===null||vals[mask]<total)vals[mask]=total;}}
  return vals.at(-1);
 }
 function root(m,base,manifest=null,optional=null){
   let best=-1n,win=null,count=0;
   const listing=manifest??[...partitions(m)].map(p=>({p,groups:[{A:[],P:base}]}));
   for(const {p,groups} of listing){
     const x=p.concat(Array(10-p.length).fill(0)),ns=N.map((_,k)=>new Map([...new Set(x)].map(e=>[e,table(x,e,k,m)])));
     for(const {A,P} of groups){count++;let remain=x.slice(),other=[...N.keys()],adjusted=0n;
      const weight=(k,e)=>ns[k].get(e).reduce((sum,n,r)=>{if(!n)return sum;let y=value(k,m,P[r],n);if(optional)y=optional({k,m,p:P[r],n,r,e,prof:p,y});return sum+y;},0n);
      if(A.length){for(let j=0;j<A.length;j++){let i=remain.indexOf(A[j]);if(i<0)throw Error('manifest');remain.splice(i,1);const k=[2,8,9][j];other=other.filter(k0=>k0!==k);adjusted+=weight(k,A[j]);}}
      const v=adjusted+assignment(other.map(k=>remain.map(e=>weight(k,e))))+as(P.reduce((a,b)=>a+b,0))*SCALE;
      if(v>best){best=v;win={p,A,P};}
     }
   }
   return {raw:Number(best/SCALE),exact:String(best),win,count,hullCount};
 }
 return {root,partitions,N,W,F,kraft,value};
}
function catalogAudit(sky,only=0) {
 const N=[],F=[1];for(let j=1;j<=10;j++)F.push(F.at(-1)*j);for(let k=0;k<=9;k++)N[k]=F[9]/F[9-k];
 const C=(n,k)=>n<0||k<0||k>n?0:F[n]/F[k]/F[n-k];
 const pc=[0];for(let i=1;i<1024;i++)pc[i]=pc[i>>1]+(i&1);
 const calc=new Map,expected=new Map,front=Array.from({length:10},()=>Array.from({length:9},()=>new Map));
 let counts={L:Array(10).fill(0),R:Array(10).fill(0),Y:Array(10).fill(0),G:Array(10).fill(0)},distinct=0;
 function pref(h){let a=[],s=0;for(let x of h){s+=x;a.push(s);}return a;}
 function sub(p,q){for(let j=0;j<Math.max(p.length,q.length);j++)if((p[j]??p.at(-1))>(q[j]??q.at(-1)))return false;return true;}
 function check(raw,k,a,mode,q,implicit=false){const H=[...raw].filter(v=>v>0).sort((a,b)=>a-b),key=H.join();if(raw.some(v=>!Number.isInteger(v)||v<0)||H.reduce((a,b)=>a+b,0)!==N[k])throw Error('mass '+[k,a,mode,q,raw]);
  const MK=k*10+a;let M=calc.get(MK);if(!M){M=new Set();calc.set(MK,M);expected.set(MK,sky[k][a-1].map(H=>pref([...H].sort((a,b)=>b-a))));}
  if(M.has(key))return;M.add(key);distinct++;
  const P=pref(H.slice().reverse());
  if(!expected.get(MK).some(Q=>sub(Q,P)))throw Error('UNSAFE '+[k,a,mode,q,H]);
  if(!implicit)front[k][a-1].set(key,H);
 }
 const q=[];
 function words(a,ban,visit,r=0){if(q.length===a){visit(q,r);return;}
  if(ban){q.push(-1);words(a,ban,visit,r);q.pop();}
  for(let i=0;i<=r&&i<9;i++){q.push(i);words(a,ban,visit,Math.max(r,i+1));q.pop();}
 }
 function lcount(q,r,a) {
  counts.L[a]++;const w=Array.from({length:r+1},()=>Array(a+1).fill(0));
  const rows=Array.from({length:r+1},()=>new Uint8Array(a+1));
  function rec(mask,d){
   const H=rows[d];w[d][H[a]]++;
   for(let j=0;j<r;j++)if(!(mask>>j&1)){const A=rows[d+1];for(let i=0;i<a;i++)A[i+1]=q[i]===j?H[i]+1:Math.max(A[i],H[i+1]);rec(mask|1<<j,d+1);}
  }
  rec(0,0);
  for(let k=0;k<10;k++){const h=Array(a+1).fill(0);for(let d=0;d<=Math.min(r,k);d++){let mult=C(9-r,k-d)*F[k]/F[d];for(let j=0;j<=a;j++)h[j]+=w[d][j]*mult;}
   for(let width=Math.max(1,a);width<=9;width++)if(!only||width===only)check(h,k,width,'L',q);
  }
 }
 function rcount(q,r,a){
   counts.R[a]++;
   const edges=[],jids=[];for(let j=0;j<a-1;j++){
    const [x,y]=[q[j],q[j+1]];if(x<0||y<0||x===y){jids.push(-1);continue;}
    const v=9*x+y;let c=edges.indexOf(v);if(c<0){c=edges.length;edges.push(v);}jids.push(c);
   }
   const d=edges.length,sz=1<<d,meta=Array(sz).fill(0),labels=[],T=Array(sz);let L=0;
   for(let b=0;b<sz;b++){
    let heads=0,tails=0,V=0,ok=true;const next=Array(r).fill(-1);
    for(let i=0;i<d;i++)if(b>>i&1){
     let z=edges[i],u=Math.floor(z/9),v=z%9;
     if(heads>>v&1||tails>>u&1){ok=false;break;} heads|=1<<v;tails|=1<<u;next[u]=v;
    }
    if(!ok){meta[b]=-1;continue;}
    // Count reachable tails from genuine starts; a cycle has no such start.
    let z=tails&~heads,seen=0;
    for(let j=0;j<r;j++)if(z>>j&1){let u=j;while(next[u]>=0){seen++;u=next[u];}}
    if(seen!==pc[b]){meta[b]=-1;continue;}
    meta[b]=pc[heads|tails];
    let last=0,zs=Array(a).fill(0);
    for(let j of jids){if(j>=0&&(b>>j&1))last++;else if(last){zs[last]++;last=0;}}
    if(last)zs[last]++;const key=zs.join();let id=labels.indexOf(key);if(id<0){id=L++;labels.push(key);}T[b]=id;
   }
   for(let k=0;k<10;k++){
    const t=meta.map((v,b)=>v<0||v>k?0:C(9-v,k-v)*F[k-pc[b]]);
    for(let j=0;j<d;j++)for(let b=sz-1;b>=0;b--)if(!(b>>j&1))t[b]-=t[b|1<<j];
    const h=Array(L).fill(0);
    for(let b=0;b<sz;b++){if(t[b]<0||t[b]&&meta[b]<0)throw Error('bad inverse');if(t[b])h[T[b]]+=t[b];}
    if(!only||a===only)check(h,k,a,'R',q);
   }
 }
 function gcount(a,k,x,y){
  // Independent select/match recurrence: binomial moments then triangular subtraction.
  const pairs=[];for(let l=0;l<=x;l++)for(let r=0;r<=y;r++)if(l+r)pairs.push([l,r]);
  function visit(mult){
   counts.G[a]++;
   let P=Array.from({length:x+1},()=>Array(y+1).fill(0));P[0][0]=1;
   for(let [u,v] of mult){const Q=P.map(row=>row.slice());
    for(let i=0;i<=x;i++)for(let j=0;j<=y;j++){if(i<x)Q[i+1][j]+=u*P[i][j];if(j<y)Q[i][j+1]+=v*P[i][j];}
    P=Q;
   }
   const h=Array.from({length:x+1},()=>Array(y+1).fill(0));
   for(let i=x;i>=0;i--)for(let j=y;j>=0;j--){
    let v=P[i][j]*(F[9-i-j]/F[9-k]);
    for(let l=i;l<=x;l++)for(let r=j;r<=y;r++)if(l!==i||r!==j)v-=C(l,i)*C(r,j)*h[l][r];
    h[i][j]=v;
   }
   check(h.flat(),k,a,'G',mult);
  }
  function rec(i,u,v,p){visit(p);if(p.length===9)return;for(let j=i;j<pairs.length;j++){let [s,t]=pairs[j];if(s<=u&&t<=v)rec(j,u-s,v-t,[...p,pairs[j]]);}}
  rec(0,x,y,[]);
 }
 function* part(n,l=1){if(!n){yield [];return;}for(let j=l;j<=n;j++)for(let p of part(n-j,j))yield[j,...p];}
 for(let a=1;a<=9;a++)if(!only||only===a) {
  for(let t=0;t<=a;t++)for(let p0 of part(t)){
   counts.Y[a]++;let p=p0.concat(Array(9-p0.length).fill(0)),P=Array.from({length:10},()=>Array(a+1).fill(0));P[0][0]=1;
   for(let v of p)for(let k=9;k>=1;k--)for(let j=a;j>=v;j--)P[k][j]+=P[k-1][j-v];
   for(let k=0;k<=9;k++)check(P[k].map(x=>x*F[k]),k,a,'Y',p);
  }
  for(let k=0;k<10;k++)for(let cut=1;cut<=Math.max(1,a-1);cut++)gcount(a,k,Math.min(k,cut),Math.max(0,Math.min(k,a)-cut));
  words(a,true,(q,r)=>rcount(q,r,a));
 }
 for(let a=0;a<=(only||9);a++)words(a,false,(q,r)=>lcount(q,r,a));
 let missing=[],total=0;
 for(let a=1;a<=9;a++)if(!only||a===only)for(let k=0;k<10;k++){
  const map=front[k][a-1];for(let h of sky[k][a-1]){total++;if(!map.has([...h].sort((a,b)=>a-b).join()))missing.push([k,a,h]);}
 }
 return {counts,distinct,missing,total};
}

const E=makeEngine(data);
assert.equal(data.length,10);
for(let k=0;k<10;k++){assert.equal(data[k].length,9);for(const F of data[k])for(const H of F){assert(H.every(x=>Number.isSafeInteger(x)&&x>0));assert.equal(H.reduce((a,b)=>a+b),E.N[k]);}}
function manifest(m){
 const list=inJSON(`LITERAL-ROOT-MANIFEST-Y${m}.json`),all=new Set([...E.partitions(m)].map(p=>p.join()));
 assert.equal(list.length,all.size);let count=0;
 for(const {p,groups} of list){assert(all.delete(p.join()));let b=p.concat(Array(10-p.length).fill(0)),K=new Set;
  for(let i=0;i<10;i++)for(let j=0;j<10;j++)if(j!==i)for(let l=0;l<10;l++)if(l!==i&&l!==j)K.add([b[i],b[j],b[l]].join());
  assert.equal(groups.length,K.size);
  for(const {A,P} of groups){assert(K.delete(A.join()));assert.equal(P.length,m+1);assert(P.every(x=>Number.isSafeInteger(x)&&x>=0));count++;}
  assert.equal(K.size,0);
 }
 assert.equal(all.size,0);assert.equal(count,m===7?291:477);return list;
}
const m7=manifest(7),m8=manifest(8);
const cate=catalogAudit(data);
assert.deepEqual(cate.missing,[]);assert.equal(cate.total,1077);assert.equal(cate.distinct,55357);assert.equal(cate.counts.R[9],115975);assert.equal(cate.counts.L[9],21147);
console.log(JSON.stringify({catalog:cate,legacy:[fixed.submit,...fixed.y.slice(0,2),Math.max(...fixed.g),Math.max(...fixed.l),Math.max(...fixed.r)]}));
const pure=[],grouped=[];
for(let m=3;m<=9;m++){let P=Array(m+1).fill(100000);if(m===4)P=[375000,220000,220000,230000,220000];P[0]=375000;if(m===6)P[5]=115000;let r=E.root(m,P);pure.push(r);console.log(JSON.stringify({width:m,pure:r}));}
for(let m of [7,8]){let r=E.root(m,null,m===7?m7:m8);grouped.push(r);console.log(JSON.stringify({width:m,grouped:r}));}
assert.deepEqual(pure.map(r=>r.raw),[21183036,21616789,21620630,21686370,21806400,21807201,21756873]);
assert.deepEqual(grouped.map(r=>r.raw),[21730330,21747340]);assert.equal(pure[6].exact,'21756873393260');
const nominee=[fixed.submit,...fixed.y.slice(0,2),Math.max(...fixed.g),Math.max(...fixed.l),Math.max(...fixed.r),...pure.slice(0,4).map(r=>r.raw),...grouped.map(r=>r.raw),pure[6].raw];
assert.equal(Math.max(...nominee),21756873);
console.log(JSON.stringify({certifiedNumerator:21756873,denominator:3628800,marginBelowSix:15927}));
