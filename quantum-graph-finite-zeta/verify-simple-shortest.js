"use strict";
// Unit subdivision and directed-arc propagation. Exact BigInt power traces
// and Newton identities, rather than a cycle expansion or sampled spectra.
const E=[[0,1],[1,2],[2,0],[0,3],[1,4],[2,5],[3,6],[3,7],[6,8],[6,9]];
function coefficients(lengths) {
  let n=10,F=[];
  for(let i=0;i<E.length;i++) {
    let [u,v]=E[i];
    for(let j=1;j<lengths[i];j++){F.push([u,n]);u=n++;}
    F.push([u,v]);
  }
  const B=F.flatMap(([u,v])=>[[u,v],[v,u]]), m=B.length;
  const d=Array(n).fill(0);
  for(let [v] of B)d[v]++;
  if(m!==40||d.some(v=>6%v))throw Error("bad subdivision");
  // X=3S, with integer entries since every degree is 1, 2 or 3.
  const X=B.map(([u],i)=>B.map(([,v],j)=>u===v?
    6n/BigInt(d[u])-(i===(j^1)?3n:0n):0n));
  let Q=X,c=[1n],tr=[0n];
  for(let k=1;k<=m;k++) {
    tr[k]=Q.reduce((s,row,i)=>s+row[i],0n);
    let z=0n;
    for(let j=1;j<=k;j++)z-=tr[j]*c[k-j];
    if(z%BigInt(k))throw Error("Newton division");
    c[k]=z/BigInt(k);
    if(k<m)Q=X.map(row=>row.map((_,j)=>row.reduce((s,t,i)=>s+t*Q[i][j],0n)));
  }
  return c.map((z,k)=>{
    const y=243n*z,b=3n**BigInt(k);
    if(y%b)throw Error("scaling");
    return Number(y/b);
  });
}
const a=coefficients(Array(10).fill(2));
const b=coefficients([1,4,1,1,2,2,4,2,1,2]);
const half=[243,0,270,-144,183,-368,104,-336,86,-176,276];
for(let i=0;i<=40;i++) {
  if(a[i]!==b[i]||a[i]!==((i%2)?0:half[Math.min(i,40-i)/2]))throw Error("mismatch at "+i);
}
console.log(JSON.stringify(a));
