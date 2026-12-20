'use strict';
const I=n=>Array.from({length:n},(_,i)=>i);
const inc=(M,k,v)=>M.set(k,(M.get(k)??0)+v);
const pcs=x=>{let z=0;for(;x;x&=x-1)z++;return z};
const F=[1];for(let i=1;i<=9;i++)F.push(F[i-1]*i);
const R=I(10).map(m=>{
 if(m<=1)return 1;
 const P=new Set;
 for(let b=0;b<1<<(m-1);b++){
  let runs=[],p=0;
  for(let i=0;i<m;i++){if(b>>i&1)p++;else if(p){runs.push(p);p=0;}}
  P.add(runs.sort((a,b)=>a-b).join(','));
 }return P.size;
});
function arity(k,m){
 const z=Math.min(k,m),G=Math.floor((z+2)**2/4);
 return Math.max(k>=5?m+1:z+1,G,R[m]);
}
const A=I(10).slice(1).map(m=>arity(9,m));
if(A.join()!=='2,4,6,9,12,16,20,25,30'||R.slice(2).join()!=='2,3,5,7,11,15,22,30')throw Error('wrong mode upper');
const Ucache=new Map();
function U(k,p,d){
 if(d===0)return 1;
 const key=(k<<14)|(p<<4)|d;
 if(Ucache.has(key))return Ucache.get(key);
 let v=1;
 for(let m=1;m<=9;m++){
  const bit=1<<m, f=p&bit?2:1;
  if(f<=d)v=Math.max(v,arity(k,m)*U(k,p|bit,d-f));
 }
 Ucache.set(key,v);return v;
}
const frac=(n,d=1n)=>{if(d<0n){n=-n;d=-d;}return [n,d];};
const fsub=(a,b)=>frac(a[0]*b[1]-b[0]*a[1],a[1]*b[1]);
const fadd=(a,b)=>frac(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);
const mult=(a,n)=>frac(a[0]*BigInt(n),a[1]);
const cmp=(a,b)=>a[0]*b[1]-b[0]*a[1];
const zero=[0n,1n];
function pareto(A){
 let m=new Map;for(const [v,u] of A)m.set(u,Math.max(m.get(u)??0,v));
 let z=-1,out=[];
 for(const [u,v] of [...m].sort((a,b)=>b[0]-a[0]))if(v>z){out.push([v,u]);z=v;}
 return out;
}
function dual(V){
 const lines=V.map(({n,L})=>[n,pareto(L).map(([v,u])=>[BigInt(v),BigInt(u)])]);
 const crossings=[zero];
 for(const [,rows] of lines){
  for(const [v,u] of rows)crossings.push([v*u,1n]); // each clip line crosses the zero floor
  for(let i=0;i<rows.length;i++)for(let j=i+1;j<rows.length;j++){
   const [a,u]=rows[i],[b,v]=rows[j], f=frac((a-b)*u*v,v-u);
   if(f[0]>=0n)crossings.push(f);
  }
 }
 let best,bestZ,bestP;
 for(const z of crossings){
  let x=z, prices=[];
  for(const [n,rows] of lines){
   let p=zero;
   for(const [v,u] of rows){
    const t=fsub([v,1n],[z[0],z[1]*u]);if(cmp(t,p)>0n)p=t;
   }
   prices.push(p);
   x=fadd(x,mult(p,n));
  }
  if(best===undefined||cmp(x,best)<0n){best=x;bestZ=z;bestP=prices;}
 }
 return {bound:Number(best[0]/best[1]),majorant:bestZ.map(String),prices:bestP.map(p=>p.map(String))};
}
const tally=Array.from({length:10},()=>new Map),support=Array.from({length:10},()=>new Map);
const masks=[];
for(let M=0;M<1024;M++){
 const k=pcs(M);if(k>9||M>>k&1)continue;
 const r=k-(M>>1&1);
 masks.push({k,M,r});
 inc(tally[r],F[9-k],F[k]);inc(support[r],k,1);
}
const rows=(k,w,b,P)=>I(b).map(d=>[(b-d)*w,U(k,P,d)]);
const room=(k,w,n,b,p)=>b>0?dual([{n,L:rows(k,w,b,p)}]).bound:0;
const C=tally.map(t=>dual([...t].map(([w,n])=>({n,L:rows(9,w,9,512)}))));
const paid=I(9).map(d=>U(9,512,d));
const old=[3265920,2993760,2128320,1873560,1521504,882864,330764,66064,69826,0],
 whole=old.reduce((x,y)=>x+y), target=15442046,delta=target-whole;
const gaps=C.map((p,i)=>p.bound-old[i]);
const pairs=(u)=>I(9).flatMap(i=>I(9).slice(i+1).map(j=>[i,j,u[i]+u[j]]));
const sorted=x=>x.slice().sort((a,b)=>b[2]-a[2]), surviving=pairs(gaps).filter(x=>x[2]>=delta),
 excluded=sorted(pairs(gaps).filter(x=>x[2]<delta))[0];
if(gaps.some(x=>x>=delta)||surviving.some(([i,j])=>j<=5)||excluded.join()!=='2,6,2305648')throw Error('wrong branch rewrite ledger');
// A support is one leaf of a true Y-only history. Carry both mask and date.
const states=I(10).map(()=>new Map),cache=new Map;
states[9].set(512,1);
for(let b=9;b>1;b--)for(const [P,v] of states[b])for(let m=1;m<=9;m++){
 const bit=1<<m, nb=b-(P&bit?2:1);
 if(nb<=0)continue;
 const q=P|bit;states[nb].set(q,Math.max(states[nb].get(q)??0,v*(m+1)));
}
function order(k,b,P){
 const key=[k,b,P].join('/');
 if(!cache.has(key))cache.set(key,room(k,F[9-k],F[k],b,P));return cache.get(key);
}
const profile={};
for(let k=5;k<=9;k++)profile[k]=pareto(states.flatMap((L,b)=>[...L].map(([P,v])=>[order(k,b,P),v])));
const serial=[];
for(let r=5;r<=7;r++)serial.push(dual([...support[r]].map(([k,n])=>({n,L:profile[k]}))).bound);
const r8serial=I(10).slice(1).map(m=>{
 const b=9-(m===9?2:1), p=512|1<<m;
 return [m,order(8,b,p),order(9,b,p)];
});
serial.push(Math.max(...r8serial.map(([,a,b])=>a+b)));
const sg=gaps.slice();serial.forEach((v,i)=>sg[i+5]=v-old[i+5]);
const sf=pairs(sg).filter(x=>x[2]>=delta);
// True shared first labels; one width/option per observed label only.
const aperture=[], apertureRows=[];
for(const r of [5,6,7]){
 let by=[];
 for(let cut=1;cut<r;cut++){
  const labels=[0,10,1].map(first=>{
   let opts=[];
   for(const digit of first===0?[1,2,r,r+1]:[-1]){
    let cells=new Map;
    for(const {k,M} of masks.filter(x=>x.r===r)){
     const short=k===r;
     const n=short?(first===0?F[r]:0):F[r]*({0:1,10:cut,1:r-cut}[first]);
     if(!n)continue;
     const root2=first===0? ((short?0:10)+(digit===1?0:(M>>digit&1))) : 4*(M&1)+2*(M>>2&1)+(M>>3&1);
     inc(cells,[k,root2].join('/'),n);
    }
    for(let w=(first===0?r+1:7);w<=9;w++){
     const cost=(w===r||w===9)?2:1, b=8-cost, mask=512|1<<r|1<<w;
     let v=0;
     for(const [key,n] of cells){const k=Number(key.split('/')[0]);v+=room(k,F[9-k],n,b,mask);}
     opts.push({digit,w,v});
    }
   }
   return {first,v:Math.max(...opts.map(x=>x.v)),choices:opts};
  });
  const a=labels.reduce((s,x)=>s+x.v,0);by.push({cut,v:a,labels:labels.map(x=>[x.first,x.v])});
 }
 aperture.push(Math.max(...by.map(x=>x.v)));apertureRows.push(by);
}
if(C.map(x=>x.bound).join()!=='3265920,3548160,2895612,2671360,2364741,2122821,1869120,1715760,1670400,0'||paid.join()!=='1,25,500,8000,96000,864000,5184000,25920000,155520000'||surviving.length!==14||serial.join()!=='1681975,1568998,1518418,1317621'||sf.map(([i,j])=>[i,j].join()).join(';')!=='6,7;6,8;7,8'||aperture.join()!=='1572737,1213521,801172')
 throw Error(JSON.stringify({C,paid,surviving,serial,sf,aperture,apertureRows,excluded}));
console.log(JSON.stringify({A,R,paid,caps:C.map(x=>x.bound),r8dual:C[8],r8free:[room(8,1,40320,9,512),room(9,1,362880,9,512)],whole,delta,surviving,excluded,serial,r8serial,sf,aperture,apertureRows}));
