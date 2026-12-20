'use strict';
const assert=require('node:assert/strict');
const W=[...Array(32).keys()], A0=[0,1,2,4,8,16],B=W.filter(x=>!A0.includes(x));
function parity(x){x^=x>>4;x^=x>>2;x^=x>>1;return x&1}
const X=W.map(a=>W.map(b=>1-2*parity(a&b)));
const allowed=new Map();
for(let m=0;m<32768;m++){
 const a=W.slice(1,16).filter(i=>m>>(i-1)&1),k=a.length, pairs=[], h=new Int8Array(16), v=new Int8Array(16),sgn=new Int8Array(16);
 for(let i=0;i<k;i++)for(let j=0;j<i;j++){let x=a[i]^a[j];h[x]++;pairs.push([i,j,x])}
 if(h.some((n,x)=>x&&!(m>>(x-1)&1)&&(n&1)))continue;
 for(let b=0;b<1<<k;b++){
  v.fill(0);for(let i=0;i<k;i++)sgn[a[i]]=b>>i&1?-1:1;
  for(let [i,j,x] of pairs)v[x]+=sgn[a[i]]*sgn[a[j]];
  if(v.some((n,x)=>x&&!sgn[x]&&n))continue;
  for(let p=-10;p<=10;p+=2)
   if(a.every(x=>Math.abs(2*p+1+2*sgn[x]*v[x])===3))
    {if(!allowed.has(p))allowed.set(p,new Set());allowed.get(p).add(k)}
 }
}
function histPossible(p,k){
 const qs=[];for(let q=-31;q<=31;q+=2){const w=(253-p*p-4*p*q-q*q)/12;if(Number.isInteger(w)&&w>=0&&w<=36&&![1,2,32,36].includes(w)&&(q-1-2*k)%4===0)qs.push(q)}
 function f(i,n,s,t){if(i===qs.length)return !n&&!s&&!t;const q=qs[i];for(let j=0;j<=n&&j*q*q<=t;j++)if(f(i+1,n-j,s-j*q,t-j*q*q))return true;return false}
 return f(0,16,16,16*(1+4*k));
}
const byP=new Map();for(let [p,ks] of allowed)byP.set(p,new Set([...ks].filter(k=>{const z=(4*k+(p+2)**2-40)/6;return Number.isInteger(z)&&Math.abs(z)<=6&&z%2===0&&histPossible(p,k)})));
const expected=new Map([[-6,[0,15]],[-4,[0]],[-2,[1,4,7]],[0,[0,3,9,15]],[2,[0,3,9,15]],[4,[7]],[6,[0]]]);
for(let p=-8;p<=8;p+=2)assert.deepEqual([...(byP.get(p)||[])].sort((a,b)=>a-b),expected.get(p)||[]);
const U=new Set(), reps=[];
function combinations(xs,i){if(xs.length===4){U.add(xs.join(','));return}for(let j=i;j<=B.length-(4-xs.length);j++)combinations([...xs,B[j]],j+1)} combinations([],0);
function basisNormalize(xs){let L=Array(32).fill(-1);for(let i=0;i<32;i++){let x=xs[0];for(let j=0;j<5;j++)if(i>>j&1)x^=xs[j+1]^xs[0];if(L[x]>=0)return null;L[x]=i}return xs.slice(6).map(x=>L[x]).sort((a,b)=>a-b).join(',')}
while(U.size){let seed=U.values().next().value, queue=[seed];U.delete(seed);for(let i=0;i<queue.length;i++){let xs=[...A0,...queue[i].split(',').map(Number)];for(let a=0;a<6;a++)for(let b=a+1;b<10;b++)if(b>=6||b===a+1){[xs[a],xs[b]]=[xs[b],xs[a]];let n=basisNormalize(xs);if(U.delete(n))queue.push(n);[xs[a],xs[b]]=[xs[b],xs[a]]}}reps.push([seed,queue.length])}
assert.equal(reps.length,12);assert.equal(reps.reduce((a,b)=>a+b[1],0),14950);
let kept=0;
for(let [seed] of reps){
 const P=[...A0,...seed.split(',').map(Number)],d=Array(32).fill(0);for(let i=0;i<10;i++)for(let j=0;j<i;j++)d[P[i]^P[j]]++;
 const p=X.map(row=>P.reduce((a,b)=>a+row[b],0));
 for(let t=0;t<32;t++){
  if(P.includes(t))continue;
  const K=d.map((x,i)=>Math.max(0,Math.ceil((x+2*P.includes(i^t)-2)/3))), rem=6-K.reduce((a,b)=>a+b,0);if(rem<0)continue;
  const z=X.map(row=>K.reduce((a,b,i)=>a+b*row[i],0));
  const mask=X.map((r,j)=>Array.from({length:13},(_,l)=>(byP.get(p[j]*r[t])||new Set()).has((40+6*(l-6)-(p[j]*r[t]+2)**2)/4)));
  const chars=W.slice(1).sort((a,b)=>mask[a].filter(x=>x).length-mask[b].filter(x=>x).length);
  function visit(start,r){
   for(let j of chars){let ok=false;for(let u=-r;u<=r;u+=2)ok||=mask[j][z[j]+u+6];if(!ok)return}
   if(!r){
    kept++;assert.equal(seed,'3,5,9,17');assert(t===30||t===31);
    const n=W.slice(1).map(i=>2+3*K[i]-d[i]-2*P.includes(i^t));assert(n.every(x=>x>=0));assert.equal(n.reduce((a,b)=>a+b,0),15);assert.equal(n.filter(x=>x===15).length,1);return;
   }
   for(let i=start;i<32;i++){K[i]++;for(let j=1;j<32;j++)z[j]+=X[j][i];visit(i,r-1);K[i]--;for(let j=1;j<32;j++)z[j]-=X[j][i]}
  }
  visit(1,rem);
 }
}
assert.equal(kept,62);console.log('PASS 12 affine shapes, 62 genuine-capacity records, all 15 directions equal');
