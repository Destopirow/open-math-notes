'use strict';

// node check-unit-tiling-rank9.js
// All arithmetic used by the finite parts of UNIT-TILING-RANK9.md.
const mul=(a,b,q)=>a*b%q;
const mod=(a,q)=>(a%q+q)%q;
const inv=(x,q)=>{for(let j=1;j<q;j++)if(mul(x,j,q)===1)return j;throw Error("zero inverse");};
const assert=(x,msg)=>{if(!x)throw Error(msg);};
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
function parts(n,max=10) {
 if(!n)return [[]];
 const out=[];
 for(let a=Math.min(n,max);a>=1;a--)for(const b of parts(n-a,a))out.push([a,...b]);
 return out;
}
const sq=a=>a.reduce((s,x)=>s+x*x,0);
const weights=parts(10).filter(a=>(sq(a)-9)%13===0).map(a=>[a,sq(a)-9]);
assert(same(weights,[[[10],91],[[4,1,1,1,1,1,1],13],[[3,3,1,1,1,1],13],[[3,2,2,2,1],13]]),"polygon partitions");

function cyclicCorr(B,d){return B.reduce((s,x,i)=>s+x*B[(i+d)%B.length],0)-(d?0:9);}
function can(a,q){
 let r=null;
 for(let u=1;u<q;u++)for(let v=0;v<q;v++){
  const c=Array(q).fill(0);a.forEach((x,i)=>c[(u*i+v)%q]=x);
  const k=c.join(iSep(q));if(r===null||k<r)r=k;
 }
 return r;
}
function iSep(q){return q===13||q===7?"":",";}
function census(q,accept){
 const B=Array(q).fill(0),C=new Map();let total=0,tested=0;
 function go(i,rem,S){
  if(i===q){
   if(rem||!accept(S-9,true))return;tested++;
   for(let d=1;d<q;d++)if(!accept(cyclicCorr(B,d),false))return;
   total++;const r=can(B,q);C.set(r,(C.get(r)||0)+1);return;
  }
  for(let a=0;a<=rem;a++){B[i]=a;go(i+1,rem-a,S+a*a);}
 }
 go(0,10,0);return {total,tested,classes:[...C].sort()};
}
const Q=13,P=7,N=91,n=10;
const mod7zeros=census(Q,(x,at0)=>x%7===0);
const pure7directions=census(P,(x,at0)=>x===13);
assert(same(mod7zeros,{total:273,tested:98839,classes:[
 ["00000000000010",13],["0000000000037",156],
 ["0000120211012",52],["0001011020122",52]
]}),"mod-7 mask classification");
assert(same(pure7directions.classes,[["1111114",7]]),"mod-7 directions");

const shapes=["0001011020122","0000120211012"]
 .map(s=>[...s].flatMap((f,i)=>Array(+f).fill(i)));
const detRows=[
 [[0,0,1,-1,0,0,0,0,0],[0,0,0,0,-1,0,0,1,0],[0,-1,1,0,0,0,0,0,0],
 [1,0,-1,0,0,0,0,1,1],[0,1,0,0,0,0,1,0,-1],[0,0,-1,0,1,0,0,0,0],
 [0,-1,0,0,0,-1,0,0,1],[1,1,0,0,1,0,-1,0,0],[0,0,0,0,0,0,0,-1,1]],
 [[0,0,0,0,1,-1,0,0,0],[1,0,0,0,0,1,0,0,1],[0,0,0,0,2,0,0,0,-1],
 [0,0,0,-1,-1,0,1,0,0],[0,0,1,0,1,0,-1,0,0],[0,0,1,0,0,1,0,0,-1],
 [1,-1,0,0,0,0,1,1,0],[0,0,0,0,2,0,0,-1,0],[0,0,-1,-1,0,1,0,0,0]]
];
function exactDet(m0) {
 const m=m0.map(a=>a.map(BigInt));
 let last=1n,sgn=1n;
 for(let i=0;i<m.length-1;i++){
  const p=m.findIndex((a,k)=>k>=i&&a[i]);if(p<0)return 0n;
  if(p!==i){[m[i],m[p]]=[m[p],m[i]];sgn=-sgn;}
  const t=m[i][i];
  for(let j=i+1;j<m.length;j++)for(let k=i+1;k<m.length;k++)m[j][k]=(m[j][k]*t-m[j][i]*m[i][k])/last;
  for(let j=i+1;j<m.length;j++)m[j][i]=0n;
  last=t;
 }
 return sgn*m[m.length-1][m.length-1];
}
function kernel(a,rows){
 const lab=a.map(x=>mod(x-a[0],Q)), k=lab.findIndex(x=>!!x);
 const v=inv(lab[k],Q);
 const B=lab.map(a=>a*v%Q);
 const parts=Array.from({length:Q},()=>[]);
 parts[0].push(Array(n-1).fill(0));
 for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(i!==j){
  const t=Array(n-1).fill(0);if(i)t[i-1]++;if(j)t[j-1]--;
  parts[mod(B[i]-B[j],Q)].push(t);
 }
 assert(parts.every(s=>s.length===P),"part count");
 const D=new Set();
 for(const T of parts)for(const t of T)for(const u of T){
  const d=t.map((x,j)=>x-u[j]);const total=d.reduce((s,x,j)=>s+x*B[j+1],0);
  assert(total%Q===0,"kernel");
  d[k-1]=total/Q;D.add(d.join(","));
 }
 for(const r of rows)assert(D.has(r.join(",")),"basis row");
 const d=exactDet(rows);assert(d===1n||d===-1n,"unimodular basis");
 return {labels:B,det:Number(d),pivot:k};
}

function crt(a,b){return a+13*mod(a-b,7);}
function lifts(a){
 const b=Array(n).fill(0),d=Array(n).fill(0),counts=[],m=new Uint8Array(N);
 let tested=0,pairs=0;
 function go(i,zero,mask){
  if(i===n){tested++;counts.push(b.slice());return;}
  for(let j=0;j<P;j++)if((j===0?zero<4:!(mask>>j&1))){
   b[i]=j;d[i]=crt(a[i],j);
   const now=[];let fail=false;
   for(let k=0;k<i;k++){
    pairs++;
    const t=mod(d[i]-d[k],N);
    if(!t||m[t]){fail=true;break;}
    now.push(t,N-t);m[t]=m[N-t]=1;
   }
   if(!fail)go(i+1,zero+(!j),mask|(1<<j));
   for(const t of now)m[t]=0;
  }
 }
 go(0,0,0);
 const projective=[...new Set(counts.map(w=>w.map(x=>x*inv(w.find(x=>x),P)%P).join("")))].sort();
 return {tested,pairs,projective};
}
const summaries=shapes.map((a,i)=>({a,...kernel(a,detRows[i]),...lifts(a)}));
assert(same(summaries.map(r=>r.tested),[0,24]),"lift counts");
assert(same(summaries[1].projective,["0162500034","0162500043","0165200034","0165200043"]),"projective lifts");
const K0=[...summaries[1].projective[0]];
const swap=(L,i,j)=>{const a=L.slice();[a[i],a[j]]=[a[j],a[i]];return a;};
assert(same([K0,swap(K0,3,4),swap(K0,8,9),swap(swap(K0,3,4),8,9)]
 .map(a=>a.join("")).sort(),summaries[1].projective),"equal-label permutes");

const singer=[0,1,3,9,27,49,56,61,77,81];
const d=new Set();for(const a of singer)for(const b of singer)if(a!==b)d.add(mod(a-b,N));
assert(d.size===90&&!d.has(0),"Singer list difference property");
const stab91=[];
const gcd=(a,b)=>b?gcd(b,a%b):a;
for(let u=1;u<N;u++)if(gcd(u,N)===1)for(let v=0;v<N;v++){
 if(singer.every(x=>singer.includes((u*x+v)%N)))stab91.push([u,v]);
}
assert(same(stab91,[[1,0],[3,0],[9,0],[27,0],[61,0],[81,0]]),"full affine stabilizer");
assert(3628800/stab91.length===604800 && 604800*N===55036800,"kernel and center-set count");
const quad=singer.filter(x=>x%7===0).map(x=>x%13);
const outside=singer.filter(x=>x%7!==0).map(x=>x%13);
assert(same(quad,[0,10,4,12])&&same(outside,[1,3,9,1,9,3]),"model labels");
const stab=[];
for(let u=1;u<Q;u++)for(let v=0;v<Q;v++)if(quad.every(x=>quad.includes((u*x+v)%Q)))stab.push([u,v]);
assert(same(stab,[[1,0],[3,0],[9,0]]),"quadruple stabilizer");
function permutations(A){
 if(!A.length)return [[]];return A.flatMap((x,i)=>permutations(A.filter((_,j)=>i!==j)).map(w=>[x,...w]));
}
const slopeSets=[[1,0,0],[0,1,0],[1,1,1]].map(([a,b,c])=>[...new Set(permutations(quad).map(w=>
 (a*w[2]+b*w[3]+c)*inv(mod(w[1]-w[0],Q),Q)%Q))].sort((a,b)=>a-b));
assert(slopeSets.every(S=>same(S,[0,2,3,4,9,10,11])),"seven slope bound");

let tested7=0;
function AP7(B,start){
 if(B.length===7){
  tested7++;
  assert(B.some(b=>B.some(a=>a!==b&&B.includes(mod(2*b-a,Q)))),"AP-free seven subset");
  return;
 }
 for(let a=start;a<=Q-7+B.length;a++)AP7([...B,a],a+1);
}
AP7([],0);assert(tested7===1716,"AP subset count");
console.log(JSON.stringify({weights,mod7zeros,pure7directions,summaries,quad,outside,stab,stab91,slopeSets,tested7}));
