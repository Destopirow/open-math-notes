
"use strict";
function ok(x,msg){if(!x)throw Error(msg);}
function gcd(a,b){if(a<0n)a=-a;while(b)[a,b]=[b,a%b];return a;}
function Q(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b;}if(!a)return [0n,1n];const g=gcd(a,b);return[a/g,b/g];}
function add(a,b){return Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);}
function mul(a,b){return Q(a[0]*b[0],a[1]*b[1]);}
function sub(a,b){return add(a,[-b[0],b[1]]);}
function div(a,b){return Q(a[0]*b[1],a[1]*b[0]);}
function eq(a,b){return a[0]===b[0]&&a[1]===b[1];}
function prod(a){return a.reduce(mul,Q(1));}
function factorial(n){let a=1n;for(let i=2;i<=n;i++)a*=BigInt(i);return a;}
function bareiss(M){
 M=M.map(a=>a.slice());
 let p=1n, sign=1n;
 for(let k=0;k<M.length-1;k++){
  if(M[k][k]===0n){const i=M.findIndex((a,i)=>i>k&&a[k]!==0n);if(i<0)return 0n;[M[k],M[i]]=[M[i],M[k]];sign=-sign;}
  for(let i=k+1;i<M.length;i++)for(let j=k+1;j<M.length;j++){
   const x=M[k][k]*M[i][j]-M[i][k]*M[k][j];ok(x%p===0n,"Bareiss exact");M[i][j]=x/p;
  }
  for(let i=k+1;i<M.length;i++)M[i][k]=0n;
  p=M[k][k];
 }
 return sign*M.at(-1).at(-1);
}
function graph(n,edges,t){
 const V=Array.from({length:n},()=>[]), U=edges.map(e=>BigInt(t)**BigInt(e[2]));
 for(const [e,[a,b]] of edges.entries()){V[a].push([e,false]);V[b].push([e,true]);}
 const N=2*edges.length,F=U.reduce((p,u)=>p*(u*u-1n),1n), zero=()=>Array(N).fill(0n);
 function ins(v,[e,right], coeff, der){
  const u=U[e];v[2*e]+=coeff*(right?u:1n)*(der&&right?-1n:1n);
  v[2*e+1]+=coeff*(right?1n:u)*(der&&!right?-1n:1n);
 }
 function raw(y,top=false){
  const A=[], den=[];
  for(const [i,inc] of V.entries()){
   ok(inc.length,"no isolated graph vertex");
   for(const a of inc.slice(1)){const v=zero();ins(v,a,1n,false);ins(v,inc[0],-1n,false);A.push(v);}
   const v=zero();if(!top)for(const a of inc)ins(v,a,y[i][1],true);ins(v,inc[0],-y[i][0],false);A.push(v);den.push(y[i][1]);
  }
  return Q(bareiss(A),den.reduce((a,b)=>a*b,1n));
 }
 const orient=raw(V.map(()=>Q(1)),true);
 ok(orient[0]===F||orient[0]===-F,"endpoint determinant magnitude");
 const H=y=>mul(Q(orient[0]/F),raw(y));
 const K=Array.from({length:n},()=>Array.from({length:n},()=>Q(0)));
 for(const [e,[a,b]] of edges.entries()){
  const u=U[e];
  if(a===b)K[a][a]=sub(K[a][a],Q(2n*(u-1n),u+1n));
  else{
   const coth=Q(u*u+1n,u*u-1n),csch=Q(2n*u,u*u-1n);
   K[a][a]=sub(K[a][a],coth);K[b][b]=sub(K[b][b],coth);
   K[a][b]=add(K[a][b],csch);K[b][a]=add(K[b][a],csch);
  }
 }
 return {H,F,K};
}
function rationalDet(M){
 const d=M.map(r=>r.reduce((a,v)=>a*v[1],1n));
 return Q(bareiss(M.map((r,i)=>r.map(v=>v[0]*(d[i]/v[1])))),d.reduce((a,b)=>a*b,1n));
}
function lagrange(f){
 const out=Array.from({length:f.length},()=>Q(0));
 for(let i=0;i<f.length;i++){
  let b=[f[i]], d=1n;
  for(let j=0;j<f.length;j++)if(j!==i){
   const v=Array.from({length:b.length+1},()=>Q(0));d*=BigInt(i-j);
   for(let k=0;k<b.length;k++){v[k]=sub(v[k],mul(Q(j),b[k]));v[k+1]=add(v[k+1],b[k]);}b=v;
  }
  for(let j=0;j<b.length;j++)out[j]=add(out[j],div(b[j],Q(d)));
 }
 return out;
}
function exponent(N,i){return BigInt(2*N*N*i+i*i);}
function signedDigits(x,B){const m=new Map();for(let i=0n;x!==0n;i++){let d=x%B;if(d>B/2n)d-=B;if(d< -B/2n)d+=B;if(d)m.set(i,d);x=(x-d)/B;}return m;}
const simple=[[0,1],[1,2],[2,0],[0,3],[1,4],[2,5],[3,6],[3,7],[6,8],[6,9]];
const gA=simple.map(e=>[...e,2]),gB=simple.map((e,i)=>[...e,[1,4,1,1,2,2,4,2,1,2][i]]);
const rich=[[0,0,1],[0,1,1],[0,1,2],[0,1,2],[1,1,3],[1,2,2],[2,2,4]];
const leaf=[[0,1,1],[1,2,3],[2,3,2]];
let identities=0,labeled=0,dde=0;
for(const [n,E] of [[10,gA],[10,gB],[3,rich],[4,leaf],[2,[[0,0,1],[1,1,2]]]])for(const t of [2,3,5]){
 const G=graph(n,E,t);
 for(let c=0;c<5;c++){
  const y=Array.from({length:n},(_,i)=>Q(c+2*i,1+c+i));
  ok(eq(G.H(y),mul(Q(G.F),rationalDet(G.K.map((r,i)=>r.map((v,j)=>sub(i===j?y[i]:Q(0),v)))))),"DtN determinant identity");
  identities++;
 }
}
const pair=[];
for(const t of [2,3,5]){
 const A=graph(10,gA,t),B=graph(10,gB,t),u=c=>Array.from({length:10},()=>Q(c));
 ok(eq(A.H(u(0)),B.H(u(0))),"Kirchhoff comparison");
 ok(!eq(A.H(u(1)),B.H(u(1))),"nonzero symbolic slice separated");
 ok(A.F!==B.F,"Dirichlet products differ");
 pair.push({t,A:A.H(u(1))[0].toString().slice(0,20),B:B.H(u(1))[0].toString().slice(0,20)});
}
for(const [n,E] of [[3,rich],[4,leaf]]){
 const M=E.length,B=2n*factorial(2*M)*3n**BigInt(2*M)+3n,N=2*M;
 const e=Array.from({length:n},(_,i)=>exponent(N,i+1)), w=e.map(v=>Q(1,B**v)), norm=prod(w),G=graph(n,E,2);
 const coeff=lagrange(Array.from({length:n+1},(_,j)=>G.H(w.map(a=>mul(a,Q(j))))));
 ok(eq(coeff[n],mul(Q(G.F),norm)),"coded top coefficient");
 const p1=div(coeff[n-1],norm),p2=div(coeff[n-2],norm);
 ok(p1[1]===1n&&p2[1]===1n,"multiplexed coefficients integral after normalization");
 const d1=signedDigits(p1[0],B),d2=signedDigits(p2[0],B);
 for(let i=0;i<n;i++){
  ok(eq(Q(d1.get(e[i])??0n),mul(Q(-G.F),G.K[i][i])),"exact code singleton");labeled++;
  for(let j=i+1;j<n;j++){
   ok(eq(Q(d2.get(e[i]+e[j])??0n),mul(Q(G.F),sub(mul(G.K[i][i],G.K[j][j]),mul(G.K[i][j],G.K[i][j])))),"exact code pair");labeled++;
  }
 }
 ok(d1.size<=n&&d2.size<=n*(n-1)/2,"no proprietary digits");
}
const star=[[0,1],[0,2],[0,3],[0,4]],cycle=[[0,1],[1,2],[2,3],[3,0]];
function ddeC(E,t,y){
 const A=Array.from({length:5},()=>Array.from({length:5},()=>Q(0)));
 for(const [u,v,tau=1] of E){A[u][v]=Q(1,BigInt(t)**BigInt(tau));A[v][u]=A[u][v];}
 return lagrange(Array.from({length:6},(_,z)=>rationalDet(A.map((r,i)=>r.map((a,j)=>sub(Q(i===j?1:0),mul(Q(z),mul(y[i],a))))))));
}
for(const t of [2,3,5]){
 const uniform=Array.from({length:5},()=>Q(1));
 const A=ddeC(star,t,uniform),C=ddeC(cycle,t,uniform);
 ok(A.every((x,i)=>eq(x,C[i])),"uncoded DDE collision");
 ok(eq(A[2],Q(-4,t*t))&&A.every((x,i)=>i===0||i===2||x[0]===0n),"DDE star factorization");
 const e=Array.from({length:5},(_,i)=>exponent(5,i+1)),B=263n,w=e.map(x=>Q(1,B**x)),maxE=e[4]+e[3];
 for(const E of [star,cycle]){
  const p2=ddeC(E,t,w)[2],v=mul(p2,Q(BigInt(t*t)*B**maxE));
  ok(v[1]===1n,"DDE coefficient integral");const ds=signedDigits(v[0],B);
  for(let i=0;i<5;i++)for(let j=i+1;j<5;j++){
   const edge=E.some(([u,v])=>u===i&&v===j||u===j&&v===i);
   ok((ds.get(maxE-e[i]-e[j])??0n)===(edge?-1n:0n),"decoded DDE adjacency");dde++;
  }
 }
}
console.log(JSON.stringify({identities,labeled,dde,pair}));
