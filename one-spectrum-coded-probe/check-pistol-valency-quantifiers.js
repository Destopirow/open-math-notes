
"use strict";
function ok(x,m){if(!x)throw Error(m);}
function gcd(a,b){while(b)[a,b]=[b,a%b];return a;}
function det(M){
 M=M.map(r=>r.slice());let sign=1n,p=1n;
 for(let k=0;k<M.length-1;k++){
  if(M[k][k]===0n){const j=M.findIndex((r,i)=>i>k&&r[k]!==0n);if(j<0)return 0n;[M[k],M[j]]=[M[j],M[k]];sign=-sign;}
  for(let i=k+1;i<M.length;i++)for(let j=k+1;j<M.length;j++){
   const h=M[k][k]*M[i][j]-M[i][k]*M[k][j];ok(h%p===0n,"exact Bareiss");M[i][j]=h/p;
  }
  for(let i=k+1;i<M.length;i++)M[i][k]=0n;p=M[k][k];
 }
 return sign*M.at(-1).at(-1);
}
function graph(s){
 const c=s.reduce((x,y)=>x+y,0),n=c+s.length,A=Array.from({length:n},()=>Array(n).fill(0n));
 for(let i=0;i<c;i++)for(let j=0;j<c;j++)if(i!==j)A[i][j]=1n;
 let k=0;for(let i=0;i<s.length;i++)for(let j=0;j<s[i];j++){A[c+i][k]=A[k][c+i]=1n;k++;}
 const d=A.map(r=>r.reduce((x,y)=>x+y,0n));
 return {c,n,t:s.length,A,d,E:d.reduce((x,y)=>x+y,0n)/2n};
}
const out=[];
for(const [s,t] of [[[2,2],[1,3]],[[4,4],[3,5]],[[3,4,4,4,5],[3,3,4,5,5]]]){
 const A=graph(s),B=graph(t);
 ok(A.c===B.c&&A.n===B.n&&A.E===B.E,"graph sizes");
 let L=[...A.d,...B.d].reduce((x,y)=>x*y/gcd(x,y),1n),n=A.n,c=BigInt(A.c);
 let discrete=0,metric=0,uniformSeparated=0;
 for(let j=0;j<=n;j++){
  const x=BigInt(j-n), want=(x-L)*(x+L/c)**BigInt(A.c-A.t+1)*(x*x+(L/c)*x-L*L/c)**BigInt(A.t-1);
  for(const G of [A,B]){
   const M=G.A.map((r,i)=>r.map((v,j)=>(i===j?x:0n)-v*(L/G.d[i])));
   ok(det(M)===want,"scaled normalized adjacency polynomial");discrete++;
  }
 }
 const pd=G=>G.d.reduce((x,y)=>x*y,1n),da=pd(A),db=pd(B);
 for(const q of [2n,3n,5n])for(const z of [-4n,-1n,0n,1n,3n]){
  const D=q*q-1n,C=q*q+1n,S=2n*q;
  const rate=G=>det(G.A.map((r,i)=>r.map((v,j)=>(i===j?(C+D*z)*G.d[i]:0n)-S*v)));
  ok(rate(A)*db===rate(B)*da,"degree-proportional metric characteristic");metric++;
  if(z!==0n){
   const unif=G=>det(G.A.map((r,i)=>r.map((v,j)=>(i===j?C*G.d[i]+D*z:0n)-S*v)));
   if(unif(A)*db!==unif(B)*da)uniformSeparated++;
  }
 }
 out.push({s,t,n,E:String(A.E),L:String(L),discrete,metric,uniformSeparated});
}
console.log(JSON.stringify(out));
