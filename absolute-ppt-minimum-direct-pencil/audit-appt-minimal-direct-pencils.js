// Independent exact finite APPT replay. Node.js, no dependencies.
"use strict";
const assert=(v,msg)=>{if(!v)throw Error(msg);};
const range=n=>Array.from({length:n},(_,i)=>i);
function perms(a,fn,k=0){
  if(k===a.length){fn(a);return;}
  for(let j=k;j<a.length;j++){
    [a[k],a[j]]=[a[j],a[k]];perms(a,fn,k+1);[a[k],a[j]]=[a[j],a[k]];
  }
}
const q3spec=a=>[...a.map(x=>x*x),a[0]*a[1],-a[0]*a[1],a[0]*a[2],-a[0]*a[2],a[1]*a[2],-a[1]*a[2]];
const pairs=[[3,4],[5,6],[7,8]];
const sum=a=>a.reduce((x,y)=>x+y,0);
const sq=x=>x*x;
function m3values(lambda,p){
 const a=2*lambda[p[0]],b=2*lambda[p[1]],c=2*lambda[p[2]];
 const x=lambda[p[3]]-lambda[p[4]],y=lambda[p[5]]-lambda[p[6]],z=lambda[p[7]]-lambda[p[8]];
 return [a,b,c,x,y,z,a*b-x*x,a*c-y*y,b*c-z*z,a*b*c+2*x*y*z-a*z*z-b*y*y-c*x*x];
}
// All terms in det: abc; nonzero coefficients -2 on d_i times the
// square of either slot at its opposite edge; square cross terms;
// 2 times triangle product. One selected triangle coefficient fixes the others.
function exactMonomialSignature(p){
 let s="";
 for(const i of range(9)){
  const v=p.indexOf(i);
  if(v<3) {
   const w=v===0?2:v===1?1:0;
   const [a,b]=pairs[w].map(j=>p[j]).sort((a,b)=>a-b);
   s+="d"+a+b;
  } else s+=".";
 }
 let parity=0;
 for(const [a,b] of pairs) parity^=+(p[a]>p[b]);
 return s+parity;
}
function sortedWitness(a,N){
 const h=q3spec(a);
 while(h.length<N)h.push(0);
 const S=sum(a.map(sq));
 const order=range(N).sort((u,v)=>h[u]-h[v]);
 const p=range(9).map(i=>order.indexOf(i));
 const lambda=order.map(j=>S-h[j]);
 assert(sum(lambda)===(N-1)*S && sum(lambda.map(sq))===(N-1)*S*S,"exact inscribed ball");
 const own=m3values(lambda,p);
 assert(own[0]===2*(S-a[0]**2)&&own[1]===2*(S-a[1]**2)&&own[2]===2*(S-a[2]**2)
  &&own[3]===-2*a[0]*a[1]&&own[4]===-2*a[0]*a[2]&&own[5]===-2*a[1]*a[2]&&own[9]===0,"scaled projection");
 return {lambda,p};
}
const a0=sortedWitness([7,2,1],9), a1=sortedWitness([5,3,1],9);
assert(exactMonomialSignature(a0.p)!==exactMonomialSignature(a1.p),"two different sorted classes");
const rows=[a0,a1];
const all=new Map();
const npt=[0,0], nps=[0,0], unique=rows.map(()=>new Set());
let permutations=0;
perms(range(9),p=>{
 const k=exactMonomialSignature(p);
 all.set(k,(all.get(k)||0)+1);
 for(let j=0;j<2;j++){
  const c=m3values(rows[j].lambda,p);
  assert(c[0]>0 && Math.min(...c.slice(6,9))>0 && c[9]>=0,"positive leading minors and PSD");
  if(c[9]===0){nps[j]++;unique[j].add(k);}
  else npt[j]++;
 }
 permutations++;
});
assert(permutations===362880&&all.size===15120&&[...all.values()].every(x=>x===24),"qutrit determinant counts");
assert(npt.every(x=>x===362856)&&nps.every(x=>x===24)&&unique.every((s,j)=>s.size===1&&s.has(exactMonomialSignature(rows[j].p))),"unique contact");
for(const a of [[7,2,1],[5,3,1]]){
 const {lambda,p}=sortedWitness(a,12);
 const strict=lambda.map((z,i)=>2*z+(i===3?1:i===5?-1:0));
 assert(sum(strict)===2*sum(lambda)&&strict.every((x,i)=>i===0||x<strict[i-1]),"change only three middle slots");
 const p1=sortedWitness(a[0]===7?[5,3,1]:[7,2,1],12).p;
 assert(m3values(strict,p)[9]===0&&m3values(strict,p1)[9]>0,"rectangular chamber");
}
for(let t=0;t<8;t++){
 const v=range(9).map(j=>8-j-+(j<=t));
 const a=v.map(x=>900+9*x-sum(v));
 assert(sum(a)===8100&&a[t]===a[t+1]&&range(8).filter(i=>a[i]>a[i+1]).length===7,"chamber facet");
 assert(2*Math.min(...a)>2*(Math.max(...a)-Math.min(...a)),"uniform strict diagonal dominance in every block");
}
let p2=0,ps2=0,k2=new Set();
perms(range(4),p=>{
 // a=(3,1): S=10, and sorted witness h=(-3,1,3,9).
 const v=[13,9,7,1];
 const d=4*v[p[0]]*v[p[1]]-(v[p[2]]-v[p[3]])**2;
 assert(d>=0,"qubit PSD"); if(!d)ps2++;p2++;
 k2.add([p[0],p[1]].sort().join(""));
});
assert(p2===24&&ps2===4&&k2.size===6,"qubit order classes");
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const defined=(v)=>v.some(x=>x>0)&&v.some(x=>x<0);
function form(v) {
 const g=v.reduce((a,b)=>gcd(a,b),0);
 return v.map(x=>x/(g*Math.sign(v.find(x=>x))));
}
const key=a=>a.join(",");
function arrangements(m){
 const d=m-1;
 const D=[],P=[];
 for(let i=0;i<m;i++)for(let j=i;j<m;j++){
  if (i!==j) D.push(range(d).map(k=>+(i<=k&&k<j)));
  P.push(range(d).map(k=>+(i<=k)+ +(j<=k)));
 }
 const family=(A)=>{
  const H=new Map();
  for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++){
   const v=A[i].map((x,k)=>x-A[j][k]);
   if(defined(v)){const u=form(v); H.set(key(u),u);}
  }
  return H;
 };
 const dH=family(D),pH=family(P);
 assert(dH.size===pH.size&&[...dH.keys()].every(k=>pH.has(k)),"same arrangement");
 return [...dH.values()];
}
// Strict homogeneous constraints can each be scaled simultaneously to >=1.
// Integer Fourier-Motzkin projected by positive multiplication, with
// exact integer-content normalization; no enumeration of chamber vertices.
function feasible(rows,d){
 let A=rows;
 while(d--){
  const positive=[],negative=[],zeros=[];
  for(const v of A) (v[d]>0?positive:v[d]<0?negative:zeros).push(v);
  const B=new Map();
  const take=(v)=>{
   if(v.slice(0,d).every(x=>x===0))return v[d]<=0;
   assert(v.every(Number.isSafeInteger),"exact FM row");
   const g=v.reduce((a,b)=>gcd(a,b),0);
   const w=v.map(x=>x/g);
   B.set(key(w),w);return true;
  };
  for(const v of zeros) if(!take(v.slice(0,d).concat(v[d+1]))) return false;
  for(const v of positive)for(const w of negative){
   const x=v[d],y=-w[d],g=gcd(x,y);
   if(!take(range(d).map(i=>(y/g)*v[i]+(x/g)*w[i]).concat((y/g)*v[d+1]+(x/g)*w[d+1]))) return false;
  }
  A=[...B.values()];
 }
 return true;
}
const results=[];
for(let m=2;m<=5;m++){
 const d=m-1,H=arrangements(m);
 let tests=0;
 function count(R,i){
  if(i===H.length)return 1;
  let z=0;
  for(const sign of [1,-1]){
   const next=R.concat([H[i].map(x=>sign*x).concat(1)]);
   tests++;
   if(feasible(next,d))z+=count(next,i+1);
  }
  return z;
 }
 const n=count(range(d).map(i=>range(d).map(j=>+(i===j)).concat(1)),0);
 assert(n===[1,2,10,114][m-2],"exact region count");
 results.push([m,H.length,n,tests]);
}
console.log(JSON.stringify({
  permutations, classes:all.size, each:24, positiveDefinitePerContact:npt, corankOnePerContact:nps,
  contacts:rows.map(x=>x.lambda), qubit:{permutations:p2,classes:k2.size,active:ps2},
  facetChecks:8, rectangularContacts:2, arrangements:results,
  qutritSizes:[3*all.size,3*results[1][2]+8,3*results[1][2]]
}));