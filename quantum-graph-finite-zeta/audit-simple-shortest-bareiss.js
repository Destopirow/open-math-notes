"use strict";
// Unsubdivided 20x20 arc determinants at 41 integer samples.
// This is exact polynomial identity testing by degree, not sampling frequencies.
const edges = [[0,1],[1,2],[2,0],[0,3],[1,4],[2,5],[3,6],[3,7],[6,8],[6,9]];
const d = Array(10).fill(0);
const arcs = [];
for (let e=0;e<edges.length;e++) {
  const [u,v] = edges[e];
  d[u]++; d[v]++;
  arcs.push({u,v,e}, {u:v,v:u,e});
}
const a=Array(10).fill(2), b=[1,4,1,1,2,2,4,2,1,2];
for (const L of [a,b]) {
  if (L.reduce((r,x)=>r+x,0)!==20 || L[0]+L[1]+L[2]!==6) {
    throw Error("metric normalization");
  }
}
function det(M) {
  let s=1n, prev=1n;
  for (let k=0;k<M.length-1;k++) {
    let i=k;
    while(i<M.length && M[i][k]===0n) i++;
    if(i===M.length) return 0n;
    if(i!==k) {
      [M[k],M[i]]=[M[i],M[k]];
      s=-s;
    }
    const pivot=M[k][k];
    for(let h=k+1;h<M.length;h++) {
      for(let j=k+1;j<M.length;j++) {
        const num=M[h][j]*pivot-M[h][k]*M[k][j];
        if(num%prev!==0n) throw Error("nonexact Bareiss step");
        M[h][j]=num/prev;
      }
      M[h][k]=0n;
    }
    prev=pivot;
  }
  return s*M[M.length-1][M.length-1];
}
function scaled(L,t) {
  const M=arcs.map((x,i)=>arcs.map((y,j)=>{
    let w=i===j ? 3n : 0n;
    if(y.v===x.u) {
      const reverse=x.v===y.u && x.e===y.e;
      w-=t**BigInt(L[x.e])*(6n/BigInt(d[x.u])-(reverse?3n:0n));
    }
    return w;
  }));
  return det(M);
}
const half=[243n,0n,270n,-144n,183n,-368n,104n,-336n,86n,-176n,276n];
let checks=0;
for(let t=0n;t<=40n;t++) {
  const X=t*t;
  let prem=half[10]*X**10n;
  for(let j=0;j<10;j++) prem+=half[j]*(X**BigInt(j)+X**BigInt(20-j));
  for(const L of [a,b]) {
    const z=scaled(L,t);
    if(243n*z!==3n**20n*prem) throw Error("mismatch at t="+t);
    checks++;
  }
}
console.log("PASS: "+checks+" exact original-arc Bareiss evaluations; degree <=40 on each side.");
