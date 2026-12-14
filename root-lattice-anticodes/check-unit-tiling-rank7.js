"use strict";
const assert=(b,m="certificate mismatch")=>{if(!b)throw Error(m)};
const p=19,n=7;
const mod=(x,q=p)=>(x%q+q)%q, dot=(a,b)=>a.reduce((s,z,i)=>s+z*b[i],0);
const inv=Array.from({length:p},(_,i)=>Array.from({length:p},(_,j)=>j).find(j=>mod(i*j)===1));
const norm=v=>v.map(x=>mod(x*inv[v.find(z=>z!==0)]));
function counts(S,q) {
 const c=Array(q).fill(0);c[0]=1;
 for(let i=0;i<S.length;i++)for(let j=0;j<S.length;j++)if(i!==j)c[mod(S[i]-S[j],q)]++;
 return c;
}
const good=[];
let signcases=0;
function choosePairs(i,S) {
 if(S.length===6) {
  signcases++;
  if(counts([0,0,...S],p).every(x=>x===3))good.push([...S].sort((a,b)=>a-b).join(","));
  return;
 }
 if(i>9||S.length+10-i<6)return;
 choosePairs(i+1,S);
 choosePairs(i+1,[...S,i]);
 choosePairs(i+1,[...S,p-i]);
}
choosePairs(1,[]);
const beta=[0,1,11,5,16,7,17],mark=[0,...beta];
const scaleOrbit=new Set(Array.from({length:p-1},(_,j)=>mark.slice(2).map(x=>mod((j+1)*x)).sort((a,b)=>a-b).join(",")));
assert(signcases===5376&&good.length===6&&scaleOrbit.size===6&&good.every(s=>scaleOrbit.has(s)));

// All normal vectors modulo scalar, with label 0 fixed as reference.
const D=new Map();
let perms=0;
function perm(A,rest) {
 if(!rest.length){
  perms++;
  const v=norm(A.slice(1).map(x=>mod(x-A[0])));
  D.set(v.join(","),v);
  return;
 }
 const seen=new Set();
 for(let j=0;j<rest.length;j++)if(!seen.has(rest[j])){
  seen.add(rest[j]);perm([...A,rest[j]],rest.filter((_,i)=>i!==j));
 }
}
perm([],mark);
assert(perms===20160&&D.size===6720);
function pair(v) {
 const a=[0,...v], out=[];
 for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length;j++)if(a[i]===a[j])out.push([i,j].join(","));
 assert(out.length===1);
 return out[0];
}
const b0=beta.join(","), pair0=pair(beta);
assert(D.has(b0));
let triples=0,pairs=0;
const R=new Set();
for(const [key,v] of D) {
 if(pair(v)===pair0) {
  assert(v[1]!==0);
  R.add(mod(v[2]*inv[v[1]]));
 }
 if(key===b0)continue;
 for(let k=1;k<p;k++){
  pairs++;
  const a=D.get(norm(beta.map((b,i)=>mod(b+k*v[i]))).join(","));
  if(a) {
   triples++;
   assert(pair(a)===pair0&&pair(v)===pair0,"cross-cluster trisecant");
  }
 }
}
const ratios=[...R].sort((a,b)=>a-b);
assert(pairs===120942&&triples===26);
assert(JSON.stringify(ratios)===JSON.stringify([4,5,6,7,9,11,16,17]));

// The 19 triple tiles inside the index-19 lattice.
const T=[Array(n).fill(0)];
for(let i=0;i<=n;i++)for(let j=0;j<=n;j++)if(i!==j)
 T.push(Array.from({length:n},(_,k)=>Number(k+1===i)-Number(k+1===j)));
const U=[];
for(let s=0;s<p;s++){
 const t=T.filter(x=>mod(dot(beta,x))===s);
 assert(t.length===3);
 U.push(t.map(x=>{
  const w=x.map((a,i)=>a-t[0][i]),h=dot(beta,w);
  assert(h%p===0);
  return [w[0],...w.slice(2),h/p];
 }));
}
function det(A) {
 if(A.length===1)return A[0][0];
 return A[0].reduce((z,x,i)=>z+(i%2?-1:1)*x*
  (x?det(A.slice(1).map(row=>row.filter((_,j)=>j!==i))):0),0);
}
const witness=[[6,1],[8,2],[12,1],[16,2],[10,1],[6,2],[12,2]], m=det(witness.map(([s,i])=>U[s][i]));
assert(m===-1);
const normals=[];
for(let k=0;k<3**n;k++){
 let t=k;
 const v=Array.from({length:n},()=>{const z=t%3;t=(t-z)/3;return z;});
 if(v.find(x=>x!==0)!==1)continue;
 if(U.every(E=>new Set(E.map(x=>mod(dot(v,x),3))).size===3))normals.push(v);
}
assert(JSON.stringify(normals)===JSON.stringify([[1,1,0,2,0,0,2],[1,1,2,1,0,2,2]]));
const lists=[[0,19,20,11,43,16,26,55],[0,19,20,11,24,54,26,36]];
for(const a of lists)assert(counts(a,57).every(x=>x===1));
const orbitCheck = lists[0].map(x=>mod(11*x+19,57)).sort((a,b)=>a-b).join(",");
assert(orbitCheck===lists[1].slice().sort((a,b)=>a-b).join(","));
assert(12*8*5040/36===13440);
const lattices=D.size*normals.length, centers=lattices*57;
assert(lattices===13440&&centers===766080);
console.log(JSON.stringify({signcases,normalizedSets:good.length,perms,projectiveNormals:D.size,nonendpointTests:pairs,trisecantHits:triples,ratios,tripleCount:U.length,determinant:m,normals,lattices,centers}));
