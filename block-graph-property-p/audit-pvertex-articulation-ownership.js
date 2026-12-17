'use strict';
// node audit-pvertex-articulation-ownership.js (Node 18+, no dependencies)
const ck=(b,m)=>{if(!b)throw Error(m);};
function det(A){
 const n=A.length;if(n===0)return 1n;const M=A.map(r=>r.slice());let prev=1n, s=1n;
 for(let k=0;k<n-1;k++){
  let p=k;while(p<n&&M[p][k]===0n)p++;if(p===n)return 0n;
  if(p!==k){[M[k],M[p]]=[M[p],M[k]];s=-s;}
  const v=M[k][k];
  for(let i=k+1;i<n;i++){
   for(let j=k+1;j<n;j++){const x=M[i][j]*v-M[i][k]*M[k][j];ck(x%prev===0n,'Bareiss');M[i][j]=x/prev;}M[i][k]=0n;
  }prev=v;
 }return s*M[n-1][n-1];
}
const sub=(A,i,j)=>A.filter((_,k)=>i!==k).map(r=>r.filter((_,k)=>j!==k));
const key=(i,j)=>Math.min(i,j)+','+Math.max(i,j);
function audit(A,blocks){
 const n=A.length,d=det(A);ck(d!==0n,'invertibility');
 const edges=new Set();for(const b of blocks)for(const i of b)for(const j of b)if(i!==j)edges.add(key(i,j));
 const B=A.map((r,i)=>r.map((x,j)=>((i+j)%2?-1n:1n)*det(sub(A,j,i))));
 for(let i=0;i<n;i++){
  ck(B[i][i]===0n,'zero principal cofactor');
  for(let j=0;j<n;j++){
   if(i!==j)ck((A[i][j]!==0n)===edges.has(key(i,j)),'exact graph');
   ck(A[i].reduce((s,a,k)=>s+a*B[k][j],0n)===(i===j?d:0n),'adjugate identity');
  }
 }
 const scaled=det(B.map(r=>r.map(v=>v*v)));ck(scaled!==0n,'physical diagonal regularity');
 // determinant of the Hadamard square of the actual inverse
 return {n,d,scaled,den:d**BigInt(2*n)};
}
function str({n,d,scaled,den}){return {n,det:String(d),scaledJacobian:String(scaled),scale:String(den)};}
const A3=[[-1n,1n,1n],[1n,-1n,1n],[1n,1n,-1n]], Q2=[[0n,1n],[1n,0n]];
function weldTriangle(A,at,x,y){
 const n=A.length;A=A.map(r=>r.concat(0n,0n));
 A.push(Array(n+2).fill(0n),Array(n+2).fill(0n));
 A[at][at]+=2n*x*y;
 A[at][n]=A[n][at]=x;A[at][n+1]=A[n+1][at]=y;A[n][n+1]=A[n+1][n]=1n;return A;
}
function product(X,Y,Z){
 ck(Z.d===X.d*Y.d,'determinant product');
 ck(Z.scaled*X.den*Y.den===Z.den*X.scaled*Y.scaled,'physical-diagonal Jacobian factorization');
}
const bow=weldTriangle(A3,0,1n,2n), chain=weldTriangle(bow,1,2n,3n);
const base=audit(A3,[[0,1,2]]),edge=audit(Q2,[[0,1]]),B=audit(bow,[[0,1,2],[0,3,4]]),C=audit(chain,[[0,1,2],[0,3,4],[1,5,6]]);
product(base,edge,B);product(B,edge,C);

function adjacency(n,blocks){
 const G=Array(n).fill(0);
 for(const b of blocks)for(const v of b)for(const w of b)if(v!==w)G[v]|=1<<w;
 return G;
}
function factor(G){
 function f(U){
  if(!U)return true;
  const v=31-Math.clz32(U&-U),N=G[v]&U,W=U^(1<<v);
  for(let S=N;S;S&=S-1){
   const b=S&-S,w=31-Math.clz32(b);if(f(W^b))return true;
   for(let T=(S^b)&G[w];T;T&=T-1)if(f(W^b^(T&-T)))return true;
  }return false;
 }return f((1<<G.length)-1);
}
function bruteOwner(n,blocks){
 const locations=Array.from({length:n},(_,v)=>blocks.map((b,i)=>b.includes(v)?i:-1).filter(i=>i>=0));
 const counts=Array(blocks.length).fill(0),shared=[];
 for(const ll of locations)if(ll.length===1)counts[ll[0]]++;else if(ll.length>1)shared.push(ll);
 function s(i){
  if(i===shared.length)return counts.every(x=>x!==1);
  for(const b of shared[i]){counts[b]++;if(s(i+1))return true;counts[b]--;}
  return false;
 }
 return s(0);
}
const limit=7,seen=new Set(),counts=Array.from({length:limit+1},()=>[0,0]);
function build(n,blocks){
 const G=adjacency(n,blocks),signature=JSON.stringify(G);
 if(seen.has(signature))return;seen.add(signature);
 const f=factor(G),o=bruteOwner(n,blocks);ck(f===o,'factor/owner disagreement');
 counts[n][0]++;if(f)counts[n][1]++;
 for(let k=1;n+k<=limit;k++){
  const next=Array.from({length:k},(_,j)=>n+j);
  build(n+k,blocks.concat([next]));
  for(let v=0;v<n;v++)build(n+k,blocks.concat([[v,...next]]));
 }
}
build(0,[]);
const D=adjacency(7,[[0,1,2],[0,1,3],[0,4,5],[0,4,6]]);
ck(D.every(d=>d&&(d&(d-1))),'double-diamond minimum degree at least 2');
const halves=[[1,2,3],[4,5,6]];
ck(halves.every(([v,x,y])=>Boolean(D[v]&(1<<x))&&Boolean(D[v]&(1<<y))&&!(D[x]&(1<<y))), 'both deleted diamond branches are P3');
console.log(JSON.stringify({matrices:[base,edge,B,C].map(str),orderCountAndFactorCount:counts,doubleDiamondNonownerBranches:'P3,P3'}));
