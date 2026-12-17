'use strict';
// node audit-pvertex-threaded-union.js  (Node 18+, no package dependencies)
function ck(ok,msg){if(!ok)throw Error(msg);}
function det(A){
 const n=A.length;if(n===0)return 1n;const M=A.map(r=>r.slice());let prev=1n,s=1n;
 for(let k=0;k<n-1;k++){
  let i=k;while(i<n&&M[i][k]===0n)i++;if(i===n)return 0n;
  if(i!==k){[M[k],M[i]]=[M[i],M[k]];s=-s;}const a=M[k][k];
  for(let i=k+1;i<n;i++){
   for(let j=k+1;j<n;j++){
    const z=a*M[i][j]-M[i][k]*M[k][j];ck(z%prev===0n,'exact Bareiss');M[i][j]=z/prev;
   }
   M[i][k]=0n;
  }
  prev=a;
 }return s*M[n-1][n-1];
}
const z=n=>Array.from({length:n},()=>Array(n).fill(0n));
const set=(A,i,j,x)=>{A[i][j]=A[j][i]=BigInt(x);};
const sub=(A,V)=>V.map(i=>V.map(j=>A[i][j]));
function cofactorMatrix(A){return A.map((r,i)=>r.map((v,j)=>{
 const M=A.filter((_,k)=>k!==i).map(row=>row.filter((_,k)=>k!==j));
 return ((i+j)%2===0?1n:-1n)*det(M);
}));}
const key=(i,j)=>Math.min(i,j)+','+Math.max(i,j);
function verify(A,expected){
 const d=det(A),n=A.length,C=cofactorMatrix(A);ck(d!==0n,'witness nonsingular');
 const edges=[];
 for(let i=0;i<n;i++){
  ck(C[i][i]===0n,'principal cofactor');
  for(let j=0;j<n;j++){
   if(i<j&&A[i][j]!==0n)edges.push(key(i,j));
   ck(A[i].reduce((acc,v,k)=>acc+v*C[j][k],0n)===(i===j?d:0n),'adjugate identity');
  }
 }
 ck(edges.length===expected.size&&edges.every(e=>expected.has(e)),'support exact');
 return {det:String(d),vertices:n,edges:edges.length,zeroPrincipalCofactors:n};
}
// Mixed K4 one-port thread: inactive K2 (roots 0,2), active rooted P3 (roots 4,7).
// Independently assembled literal integer witness with signed, unequal supplied thread weights.
const A=z(10), internal=[[0,1,2],[2,3,-4],[4,5,3],[5,6,1],[7,8,-2],[8,9,1]],
 weights=[[0,2,-11],[0,4,2],[0,7,-3],[2,4,5],[2,7,7],[4,7,1]];
for(const [i,j,w] of [...internal,...weights])set(A,i,j,w);
A[0][0]=-12n;A[2][2]=70n;
const expected=new Set([...internal,...weights].map(([i,j])=>key(i,j)));
const mixed=verify(A,expected);
const locals=[[1],[3],[5,6],[8,9]].map(V=>String(det(sub(A,V))));
ck(JSON.stringify(locals)==='["0","0","-1","-1"]','both types of interior realized');
// Effect of isolated inactive-module removal: active matrix is literally unchanged.
const Aact=sub(A,[4,5,6,7,8,9]),act=verify(Aact,new Set(['0,1','1,2','3,4','4,5','0,3']));
ck(mixed.det==='-64'&&act.det==='-1','mixed determinant product');
// Old rank-5 bipartite example, Arunkumar--Samanta 2608.09869v2 §4.2.
// Rational witness [3I B;B^T I] is congruent up to scalar to [sqrt(3)I B;B^T sqrt(3)I].
const B=[[1,1,0,0,0],[1,1,0,0,0],[1,1,0,0,0],[1,0,1,1,1],[0,1,1,1,1]];
const E=z(10),bEdges=new Set();
for(let i=0;i<5;i++){
 E[i][i]=3n;E[i+5][i+5]=1n;
 for(let j=0;j<5;j++)if(B[i][j]){set(E,i,j+5,1);bEdges.add(key(i,j+5));}
}
const old=verify(E,bEdges);
let seen=new Set([0]),Q=[0];for(const i of Q)for(let j=0;j<10;j++)if(i!==j&&E[i][j]&&!seen.has(j)){seen.add(j);Q.push(j);}
ck(seen.size===10&&old.edges-10+1===5,'connected rank 5');
const neighbors=new Set();for(let i=0;i<3;i++)for(let j=0;j<5;j++)if(B[i][j])neighbors.add(j+5);
ck(neighbors.size===2,'Hall obstruction');
console.log(JSON.stringify({mixed,interiorDets:locals,activeReduced:act,knownRankFive:{...old,rank:5,HallSet:[1,2,3],HallNeighbors:[...neighbors].map(i=>i+1)}}));
