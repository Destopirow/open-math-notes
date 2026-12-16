// Node.js, no packages. Exact independent coefficient checks.
const assert=require("node:assert/strict");
const Z=0n,O=1n,Q=4n;
const I=[O,Z,Z,O], A=[4n,Z,Z,4n], X=[Z,4n,4n,Z],
      H=[4n,Z,2n,2n], Y=[2n,2n,4n,Z], R=[3n,1n,3n,1n];
const mul=([a,b,c,d],[e,f,g,h])=>[a*e+b*g,a*f+b*h,c*e+d*g,c*f+d*h];
const id=(n)=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?O:Z));
const product=(A,B)=>A.map(row=>B[0].map((_,j)=>row.reduce((a,z,k)=>a+z*B[k][j],Z)));
const tracePower=(A,n)=>{let M=id(A.length);while(n-->0)M=product(M,A);return M.reduce((a,r,i)=>a+r[i],Z)};
const nth=(G,w,n)=>{const F=id(G.N).map(row=>row.map(()=>Z));
 for(const [u,v,M] of G.edges)F[v][u]+=w(M);
 return tracePower(F,n);
};
const sum=(X)=>X.reduce((a,b)=>a+b,Z);
function check(G,n){
 const direct=Array(8).fill(Z), hist=new Map();
 for(let root=0;root<G.N;root++)walk(root,0,I,root);
 function walk(v,l,M,root){
  if(l===n){if(v!==root) return;
   const [a,b,c,d]=M,L=Q**BigInt(n);
   assert.equal(a+b,L);assert.equal(c+d,L);
   const det=a*d-b*c,tr=a+d,key=String(det/L);
   hist.set(key,(hist.get(key)??Z)+O);
   let x=Z,y=O;
   for(let k=0;k<8;k++){direct[k]+=y;[x,y]=[y,tr*y-det*x];}
   return;
  }
  for(const [i,j,A] of G.edges)if(i===v)walk(j,l+1,mul(A,M),root);
 }
 return [direct,hist];
}
const fixed={N:4,edges:[[0,0,X],[0,0,A],[0,1,H],[1,0,R],[1,1,A],[1,1,X],[0,2,H],[2,3,Y],[3,2,R]]};
const recurrent={N:4,edges:fixed.edges.concat([[1,0,Y]])};
for(const [i,G] of [fixed,recurrent].entries()){
 let minLog=[];
 for(let n=1;n<=8;n++){
  const [co,hist]=check(G,n),L=Q**BigInt(n);
  const weights=Array.from({length:8},(_,j)=>nth(G,M=>(M[0]-M[2])**BigInt(j),n));
  for(let k=0;k<8;k++)assert.equal(co[k],sum(weights.slice(0,k+1).map((v,j)=>v*L**BigInt(k-j))));
  assert.equal(co[0],nth(G,()=>O,n));
  const nz=[...hist.keys()].map(BigInt).filter(x=>x!==Z);
  minLog.push(nz.map(x=>x<0n?-x:x).reduce((a,b)=>a<b?a:b,L));
  if(i===0){
   const B=nth(G,()=>O,n),C=nth(G,M=>M[0]===M[2]?Z:O,n),
     D=nth(G,M=>M[0]<M[2]?-O:M[0]===M[2]?Z:O,n);
   assert.equal(hist.get("0")??Z,B-C);
   assert.equal(hist.get(String(L))??Z,(C+D)/2n);
   assert.equal(hist.get(String(-L))??Z,(C-D)/2n);
   assert.equal(hist.size,[B-C,(C+D)/2n,(C-D)/2n].filter(x=>x!==Z).length);
  }else{
   assert.equal(minLog.at(-1),L/(2n**BigInt(2*Math.floor(n/2))));
  }
 }
 console.log(i===0?"zero-return version":"nonzero-return version","64 bidegrees;",
 minLog.map((v,i)=>String(Q**BigInt(i+1)/v)).join(","));
}
