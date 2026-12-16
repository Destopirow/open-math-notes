"use strict";
// Integer verification of the incidence proof and selected exact codes.
const assert=(x,y)=>{if(!x)throw Error(y)};
const dot=(a,b)=>a.reduce((s,x,j)=>s+x*b[j],0);
const pow=(q,r)=>q**r;
function vec(q,r,i){return Array.from({length:r},(_,j)=>Math.floor(i/(q**j))%q)}
function classes(q,r){
  const A=[];
  for(let i=1;i<q**r;++i){
    const a=vec(q,r,i);const neg=a.reduce((s,x,j)=>s+((q-x)%q)*q**j,0);
    if(i<=neg)A.push(a);
  }
  return A;
}
const proportional=(a,b,q)=>Array.from({length:q-1},(_,i)=>i+1).some(c=>b.every((x,j)=>x===c*a[j]%q));
function detBareiss(A){
  const B=A.map(a=>a.map(BigInt)), n=B.length;let old=1n, sg=1n;
  for(let k=0;k<n-1;k++){
    if(B[k][k]===0n){
      let j=k+1;while(j<n&&B[j][k]===0n)j++;
      if(j===n)return 0n;
      [B[k],B[j]]=[B[j],B[k]]; sg=-sg;
    }
    const p=B[k][k];
    for(let i=k+1;i<n;i++)for(let j=k+1;j<n;j++){
      const t=p*B[i][j]-B[i][k]*B[k][j];
      assert(t%old===0n,"Bareiss reduced determinant");B[i][j]=t/old;
    }
    for(let i=k+1;i<n;i++)B[i][k]=0n;
    old=p;
  }
  return sg*B[n-1][n-1];
}
let gramEntries=0, weightProfiles=0;const profiles=[];
for(const [q,r] of [[2,1],[2,3],[2,6],[3,1],[3,2],[3,4],[5,1],[5,2],[5,3],[7,2],[11,2]]){
  const a=q===2?1:2,G=classes(q,r),t=pow(q,r-1);
  const M=G.map(x=>G.map(y=>{const z=dot(x,y)%q;return +(z===1||z===q-1)}));
  assert(M.every(row=>row.reduce((s,x)=>s+x,0)===t),"constant row sum");
  assert(detBareiss(M)!==0n,"incidence invertible");
  for(let i=0;i<G.length;i++)for(let j=0;j<G.length;j++){
    assert(M.reduce((s,row)=>s+row[i]*row[j],0)===(i===j?t:proportional(G[i],G[j],q)?0:a*pow(q,r-2)),"Gram entries");
    ++gramEntries;
  }
  for(let i=1;i<pow(q,r);i++){
    const x=vec(q,r,i), h=Array(Math.floor(q/2)+1).fill(0);
    for(const y of G){const k=dot(x,y)%q;++h[Math.min(k,q-k)]}
    assert(h[0]===(t-1)/a&&h.slice(1).every(v=>v===t),"full distance multiset");
    ++weightProfiles;
  }
  profiles.push([q,r,G.length]);
}
function cyclicSpectrum(q,cs,x){
  return cs.map(c=>{const z=x*c%q;return Math.min(z,q-z)}).sort((x,y)=>x-y);
}
for(const [p,C] of [[1,[1,1,2]],[2,[1,1,1,1,2,2,2]]]){
  const a=cyclicSpectrum(4,C,1),b=cyclicSpectrum(4,C,2);
  assert(a.join(",")!==b.join(",")&&a.reduce((s,x)=>s+x**p,0)===b.reduce((s,x)=>s+x**p,0),"C4 exception");
}
assert(cyclicSpectrum(6,[1],2)[0]===2&&cyclicSpectrum(6,[1],3)[0]===3,"mixed prime order spectra");
const prim=classes(9,2).filter(a=>a.some(x=>x%3!==0));
assert(prim.length===36,"Guo primitive pairs C9^2 length");
let c9=0;
for(let i=1;i<81;i++){
  const x=vec(9,2,i),h=Array(5).fill(0);
  for(const y of prim){const k=dot(x,y)%9;h[Math.min(k,9-k)]++}
  const s=h.reduce((a,v,j)=>a+v*j,0),t=h.reduce((a,v,j)=>a+v*j*j,0);
  assert(s===81&&t===243,"Guo Lee and squared Lee");
  if(h.join(",")==="3,9,9,6,9")c9++;
}
assert(c9===72,"C9^2 unequal spectra split 72 primitive vs 8 order three");
console.log(JSON.stringify({profiles,gramEntries,weightProfiles,c9Primitive:c9}));
