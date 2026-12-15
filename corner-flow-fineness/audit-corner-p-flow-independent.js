"use strict";
// Independent exact corner and full finite lattice-flow checks.
const ok=(b,m)=>{if(!b)throw Error(m)};
const abs=n=>n<0n?-n:n;
const gcd=(a,b)=>b?gcd(b,a%b):abs(a);
const frac=(a,b=1n)=>{const d=gcd(a,b);return[a/d,b/d];};
const add=([a,b],[c,d])=>frac(a*d+b*c,b*d);
const neg=([a,b])=>[-a,b];
const eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const Z=[0n,1n],I=[1n,1n];
function addto(m,k,x){const v=add(m.get(k)||Z,x);if(v[0])m.set(k,v);else m.delete(k);}
const same=(a,b)=>a.size===b.size&&[...a].every(([k,v])=>eq(v,b.get(k)||Z));
const G=[[0,0],[0,1],[1,1],[1,2],[2,0],[1,0],[2,2],[2,3],[3,0]];
const dirs=G.flatMap(([u,v],i)=>[[u,v,2*i,2*i+1],[v,u,2*i+1,2*i]]);
let state=11041,rnd=m=>(state=(Math.imul(1664525,state)+1013904223)>>>0)%m;
let cornerTests=0;
for(let r=0;r<307;r++){
 const product=new Map(),cellBoundary=new Map();
 for(let f=0;f<7;f++){
  const start=rnd(4),walk=[];let v=start;
  for(let i=0,max=rnd(36)+1;i<max;i++){
   const choices=dirs.filter(x=>x[0]===v),e=choices[rnd(choices.length)];
   walk.push(e);v=e[1];
  }
  if(v!==start&&v!==0){const e=dirs.find(x=>x[0]===v&&x[1]===0);walk.push(e);v=0;}
  if(v!==start)walk.push(dirs.find(x=>x[0]===v&&x[1]===start));
  const w=frac(BigInt(rnd(31)-15),BigInt(1+rnd(53)));
  // Giving each link edge a single canonical orientation aggregates
  // antiparallel occurrences before taking the link boundary.
  walk.forEach(([u,v,a,b],i)=>{
   const next=walk[(i+1)%walk.length];
   ok(v===next[0],"cyclic continuously oriented word");
   const c=next[2];
   if(b!==c)addto(product,[Math.min(b,c),Math.max(b,c)].join(','),b<c?w:neg(w));
   addto(cellBoundary,Math.floor(a/2),a%2?neg(w):w);
  });
 }
 const linkBoundary=new Map(),target=new Map();
 for(const [e,w] of product){const [a,b]=e.split(',').map(Number);addto(linkBoundary,a,neg(w));addto(linkBoundary,b,w);}
 for(const [e,w] of cellBoundary){addto(target,2*e,w);addto(target,2*e+1,neg(w));}
 ok(same(linkBoundary,target),"rational aggregate corner identity");cornerTests++;
}
let powers=0, integerMasses=0;
for(let i=1n;i<=34n;i++){
 const n=1n<<i;
 for(let s=-6n;s<=6n;s++){
  const R=2n*abs(s);let opt=R+1n;
  for(let y=-R;y<=R;y++){const p=s-(n+1n)*y;if(p%n===0n){const z=abs(p/n)+abs(y);if(z<opt)opt=z;}}
  ok(opt<=R,"integral witness");
  if(abs(s)===1n)ok(opt===2n,"integral unit optimum");
  const val=frac(s,n+1n);ok(eq(frac(val[0]*(n+1n),val[1]),frac(s)),"exact rational numerator");
  integerMasses++;
 }
 powers++;
}
const key=x=>x.join(','),vec=s=>s.split(',').map(Number);
function arc(F,a,b,w){
 const i=a.findIndex((v,j)=>v!==b[j]);ok(Math.abs(a[i]-b[i])===1,"unit lattice edge");
 if(a[i]<b[i])addto(F,i+":"+key(a),w);else addto(F,i+":"+key(b),neg(w));
}
function flow(d,N,h){
 const F=new Map(),origin=Array(d).fill(0);
 function urn(a,sign){
  let P=new Map([[key(origin),I]]);
  for(let j=0;j<N;j++){
   const Q=new Map();
   for(const [s,w] of P){
    const x=vec(s),tail=x.map((v,i)=>v+a[i]);
    for(let i=0;i<d;i++){
     const y=x.slice();y[i]++;
     const mass=frac(w[0]*BigInt(x[i]+1),w[1]*BigInt(j+d));
     addto(Q,key(y),mass);arc(F,tail,y.map((v,i)=>v+a[i]),sign?mass:neg(mass));
    }
   }
   for(const w of Q.values())ok(eq(w,frac(1n,BigInt(Q.size))),"actual shell mass");
   P=Q;
  }
  return P;
 }
 const A=urn(origin,true),B=urn(h,false),M=new Map();
 ok(same(A,B),"translated offset shells");
 for(const [s,w] of A){
  const at=vec(s);
  for(let i=0;i<d;i++){
   const z=Math.sign(h[i]);for(let a=0;a<Math.abs(h[i]);a++){
    const next=at.slice();next[i]+=z;arc(M,at,next,w);at[i]+=z;
   }
  }
  ok(at.every((x,i)=>x===vec(s)[i]+h[i]),"offset translation");
 }
 const steps=h.reduce((a,b)=>a+Math.abs(b),0);
 ok(M.size===A.size*steps&&[...M.values()].every(w=>eq(frac(abs(w[0]),w[1]),frac(1n,BigInt(A.size)))),"actual middle-flow arc mass and distinctness");
 for(const [e,w] of M)addto(F,e,w);
 const div=new Map();
 for(const [e,w] of F){
  const [a,k]=e.split(':'),x=vec(k),y=x.slice();y[+a]++;
  addto(div,k,w);addto(div,key(y),neg(w));
 }
 ok(div.size===2&&eq(div.get(key(origin))||Z,I)&&eq(div.get(key(h))||Z,neg(I)),"complete finite rational two-terminal divergence");
 return {num:F.size,middle:M.size};
}
let flowCases=0,finalSupport=0,middleArcs=0;
for(let d=2;d<=5;d++)for(let n=1;n<=5;n++)for(const g of [1,-1,2]){
 const h=Array.from({length:d},(_,i)=>(i%2?-1:1)*g*(i%3+1));
 const q=flow(d,n,h);flowCases++;finalSupport+=q.num;middleArcs+=q.middle;
}
console.log(JSON.stringify({cornerTests,powers,integerMasses,flowCases,finalSupport,middleArcs}));
