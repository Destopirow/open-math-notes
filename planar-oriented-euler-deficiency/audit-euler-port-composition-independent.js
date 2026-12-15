'use strict';
const assert=require('node:assert/strict');
function pop(x){let n=0;while(x){n++;x&=x-1}return n;}
function fam(n){
  const A=[];
  for(let p=0;p<2;p++){
   const V=Array.from({length:1<<n},(_,x)=>x).filter(x=>pop(x)%2===p);
   for(let m=1;m<1<<V.length;m++)A.push(V.filter((_,i)=>m>>i&1));
  }
  return A;
}
function fundamental(F,x,n){
  const A=Array(n).fill(0);
  const S=new Set(F);
  for(let i=0;i<n;i++)for(let j=0;j<i;j++)if(S.has(x^(1<<i)^(1<<j))){A[i]|=1<<j;A[j]|=1<<i;}
  return A;
}
function matching(A,U=(1<<A.length)-1){
 if(!U)return 0;
 const e=U&-U,i=31-Math.clz32(e),V=U^e;
 let best=matching(A,V), S=A[i]&V;
 while(S){const d=S&-S;S^=d;best=Math.max(best,1+matching(A,V^d));}
 return best;
}
const beta=(F,n)=>Math.max(...F.map(x=>n-2*matching(fundamental(F,x,n))));
const mu=(F,n)=>Math.min(...F.flatMap(x=>F.map(y=>n-pop(x^y))));
function wordProduct(F,G,n,m,t){
 const A=new Map();
 for(const x of F)for(const y of G)if(((x&1)^(y&1))===t){
  const z=(x>>1)|((y>>1)<<(n-1));
  assert.equal(A.has(z),false);
  A.set(z,[x,y]);
 }
 return A;
}
let arbitraryMinPlus=0,arbitraryInvariant=0,independentSplitRows=0;
const F=fam(3),G=fam(4);
for(const f of F)for(const g of G)for(let t=0;t<2;t++){
 const P=wordProduct(f,g,3,4,t),W=[...P.keys()];
 if(!W.length)continue;
 const score=(A,n,a,b)=>Math.min(Infinity,...A.filter(x=>(x&1)===a).flatMap(x=>A.filter(y=>(y&1)===b).map(y=>n-pop(x^y))));
 let rhs=Infinity;
 for(let a=0;a<2;a++)for(let b=0;b<2;b++)rhs=Math.min(rhs,score(f,3,a,b)+score(g,4,a^t,b^t)-2*(a===b));
 assert.equal(mu(W,5),rhs);
 assert.equal(beta(W,5)<=beta(f,3)+beta(g,4),true);arbitraryMinPlus++;
 if(g.some(x=>g.includes(x^15))&&beta(g,4)===0){
  assert.equal(mu(W,5),mu(f,3));assert.equal(beta(W,5)<=beta(f,3),true);
  for(const [z,[x,y]] of P){
   const a=fundamental(f,x,3),b=fundamental(g,y,4),c=fundamental(W,z,5);
   const then=Array.from({length:5},(_,i)=>Array.from({length:5},(_,j)=>{
    if(i<2&&j<2)return a[i+1]>>(j+1)&1;
    if(i>=2&&j>=2)return b[i-1]>>(j-1)&1;
    return i<2?(a[i+1]&b[j-1]&1):(b[i-1]&a[j+1]&1);
   }).reduce((s,v,j)=>s+(v<<j),0));
   assert.deepEqual(c,then);independentSplitRows++;
  }
  arbitraryInvariant++;
 }
}
function fullRank(A,U){
 const rows=A.filter((_,i)=>U>>i&1).map(a=>a&U);
 for(let col=1;col<=U;col<<=1)if(U&col){
  const p=rows.findIndex(r=>(r&col)!==0);if(p<0)return false;
  const x=rows.splice(p,1)[0];for(let i=0;i<rows.length;i++)if(rows[i]&col)rows[i]^=x;
 }
 return true;
}
function graphs(n){
 const E=[];for(let i=0;i<n;i++)for(let j=0;j<i;j++)E.push([i,j]);
 return Array.from({length:1<<E.length},(_,s)=>{
  const A=Array(n).fill(0);
  E.forEach(([i,j],k)=>{if(s>>k&1){A[i]^=1<<j;A[j]^=1<<i;}});
  return A;
 });
}
const feas=A=>Array.from({length:1<<A.length},(_,i)=>i).filter(i=>fullRank(A,i));
let binaryPrincipal=0;
for(const A of graphs(3))for(const B of graphs(4)){
 const f=feas(A),g=feas(B);
 const C=fundamental([...wordProduct(f,g,3,4,0).keys()],0,5);
 const H=new Set(feas(C)),P=wordProduct(f,g,3,4,0);
 for(let z=0;z<32;z++){assert.equal(H.has(z),P.has(z));binaryPrincipal++;}
}
function cyc(n,a,b){return Array.from({length:n},(_,i)=>[[i,(i+a)%n],[i,(i+b)%n]]).flat();}
const H4=cyc(4,3,2),H6=cyc(6,1,2),H8=cyc(8,1,2);
function tours(E){
 const n=1+Math.max(...E.flat()),m=E.length,V=Array.from({length:n},()=>[]);
 E.forEach(([u],a)=>V[u].push(a));const order=[0],user=new Set([0]);
 const Q=[];
 function walk(last){
  const y=E[last][1];
  if(order.length===m){
   if(y===E[0][0]){
    const succ=[];order.forEach((a,i)=>succ[a]=order[(i+1)%m]);Q.push(succ);
   }
   return;
  }
  for(const a of V[y])if(!user.has(a)){user.add(a);order.push(a);walk(a);order.pop();user.delete(a);}
 }
 walk(0);
 return Q;
}
function certs(E,Q){
 const n=1+Math.max(...E.flat()),m=E.length;const B=[];
 for(const suc of Q){
  const v=Array.from({length:n},()=>[]);let a=0;
  for(let j=0;j<m;j++){v[E[a][0]].push(j);a=suc[a];}
  assert.equal(a,0);
  const H=v.map(([a,b])=>v.reduce((s,[c,d],j)=>s|((((c>a&&c<b)!==(d>a&&d<b))?1:0)<<j),0));
  assert.equal(2*matching(H),n);B.push(H);
 }
 let Mu=n;
 for(const a of Q)for(const b of Q) {
  const U=new Set();
  for(let i=0;i<m;i++)if(a[i]===b[i])U.add(E[i][1]);
  Mu=Math.min(Mu,U.size);
 }
 return {Q:Q.length,Mu,graphs:new Set(B.map(a=>String(a))).size};
}
const W=[[0,1,2],[3,4,5],[6,7,8],[9,10,11]];
const MW=[0,1,2,3,0,3,2,1].flatMap(i=>W[i]);
const macro=MW.map((v,i)=>[v,MW[(i+1)%MW.length]]);
const data=[H4,H6,H8,macro].map(E=>certs(E,tours(E)));
assert.deepEqual(data.map(a=>a.Q),[5,21,85,1024]);
assert.deepEqual(data.map(a=>a.Mu),[0,0,0,2]);
function exactAntiprism(E){
 const n=E.length/2;
 const ix=new Map();
 E.forEach(([u,v],i)=>{ix.set(u+":"+v,2*i);ix.set(v+":"+u,2*i+1);});
 const R=Array.from({length:n},(_,i)=>(i%2?[2,1,-1,-2]:[-2,-1,1,2]).map(d=>ix.get(i+":"+((i+d+n)%n))));
 const P=[];
 for(const a of R)for(let i=0;i<a.length;i++)P[a[i]]=a[(i+1)%a.length];
 const seen=new Set();let faces=0;
 for(let i=0;i<E.length*2;i++)if(!seen.has(i)){
  faces++;let j=i;do{seen.add(j);j=P[j^1];}while(j!==i);
 }
 assert.equal(n-E.length+faces,2);
 assert.equal(R.every(v=>v.filter((d,j)=>(d&1)!==(v[(j+1)%4]&1)).length===2),true);
 return {n,faces,atPort:R[0]};
}
const integerRotations=[exactAntiprism(H6),exactAntiprism(H8)];
console.log({arbitraryMinPlus,arbitraryInvariant,independentSplitRows,binaryPrincipal,data,integerRotations});
