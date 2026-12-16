'use strict';
// Independent exact replay of incidence, support and the iid second moment.
const assert=(b,m)=>{if(!b)throw Error(m)};
const max=(...a)=>a.reduce((x,v)=>x>=v?x:v),min=(...a)=>a.reduce((x,v)=>x<=v?x:v);
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n), neg=a=>a.map(x=>-x);
const add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>add(a,neg(b));
const K=[[0n,0n],[1n,0n],[0n,1n]],M=K.map(neg);
const support=(P,u)=>max(...P.map(p=>dot(p,u)));
const pts=P=>P.flatMap(x=>P.flatMap(y=>P.map(z=>[...sub(x,y),...sub(x,z)])));
const test=[K,M,K.map(x=>add(x,[7n,-3n])),[[0n,1n],[3n,7n]],[[19n,-20n]]];
let count=0;
for(const P of test){
 const d2=pts(P),expected=pts(P.map(x=>add(x,[5n,-8n])));
 assert(JSON.stringify(d2.map(x=>x.map(String)))===JSON.stringify(expected.map(x=>x.map(String))),'translation invariance');
 for(let a=-3n;a<=3n;a++)for(let b=-3n;b<=3n;b++)
  for(let c=-3n;c<=3n;c++)for(let d=-3n;d<=3n;d++){
   const u=[a,b],v=[c,d];
   assert(support(d2,[...u,...v])===support(P,add(u,v))+support(P,neg(u))+support(P,neg(v)),'product support');
   count++;
  }
}
const dif=P=>new Set(P.flatMap(x=>P.map(y=>sub(x,y).join(','))));
assert([...dif(K)].every(z=>dif(M).has(z))&&dif(K).size===dif(M).size,'pair data');
const u=[1n,0n],v=[0n,1n];
assert(support(pts(K),[...u,...v])===1n&&support(pts(M),[...u,...v])===2n,'reflection witness separator');
// Direct feasibility, irrespective of linear-image construction.
const shifts=[[0n,0n],u,v],xlow=max(...shifts.map(a=>a[0])),ylow=max(...shifts.map(a=>a[1]));
const upsum=min(...shifts.map(a=>1n+a[0]+a[1]));
assert(xlow+ylow>upsum,'K triple fails');
const xmax=min(...shifts.map(a=>a[0])),ymax=min(...shifts.map(a=>a[1]));
const lowsum=max(...shifts.map(a=>-1n+a[0]+a[1]));
assert(xmax+ymax>=lowsum,'minus-K triple succeeds');
for(let r=0n;r<=12n;r++){
 const Q=pts([[0n],[r]]);
 assert(max(...Q.map(x=>dot(x,x)))===2n*r*r,'interval D2 squared radius');
 assert(support(Q,[1n,1n])===2n*r,'interval shared sharp support direction');
}
const law=[[5n,0n,6n],[-3n,4n,5n],[-3n,-4n,5n]];
assert(law.reduce((s,[x,y,w])=>s+w*x,0n)===0n&&law.reduce((s,[x,y,w])=>s+w*y,0n)===0n,'mean zero');
let dist=new Map([['0,0',1n]]), out=[];
for(let n=1;n<=64;n++){
 const next=new Map();
 for(const [id,v] of dist){
  const [x,y]=id.split(',').map(BigInt);
  for(const [zx,zy,w] of law){const key=String(x+zx)+','+String(y+zy);next.set(key,(next.get(key)||0n)+w*v);}
 }
 dist=next;
 if((n&(n-1))!==0)continue;
 let mass=0n, moment=0n,g=0n;
 for(const [id,w] of dist){
  const x=id.split(',').map(BigInt);mass+=w;moment+=w*dot(x,x);g+=w*(support(K,x)-support(K,neg(x)));
 }
 assert(mass===16n**BigInt(n),'mass');
 assert(moment===25n*BigInt(n)*mass,'second moment');
 assert(n!==1||5n*g===75n,'nonzero odd expectation: 15/(16*5)');
 out.push({n,states:dist.size,exactVarianceDenominator:n,gNumer:String(g),gDenom:String(5n*BigInt(n)*mass)});
}
console.log(JSON.stringify({supportChecks:count,intervalChecks:13,triangleDisplacement:'(e1,e2)',out}));
