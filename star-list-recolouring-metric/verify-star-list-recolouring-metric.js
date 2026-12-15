// Independent BFS, ordered-penalty DP, and SAT construction check for stars.
'use strict';
const assert=require("node:assert/strict");
const R=(n)=>Array.from({length:n},(_,i)=>i);
function Qof(k,L){
 const Q=Array.from({length:k},()=>new Uint8Array(k).fill(1));
 for(let i=0;i<k;++i)Q[i][i]=0;
 for(const [a,b] of L)if(a<k&&b<k)Q[a][b]=Q[b][a]=0;
 return Q;
}
function types(k,s,t,L){
 const stay=new Int32Array(k),ord=Array.from({length:k},()=>new Int32Array(k));let baseline=0;
 for(const [a,b,u,v] of L){
  assert(a!==b&&[a,b].includes(u)&&[a,b].includes(v)&&u!==s&&v!==t);
  if(u===v){if(u<k)++stay[u];}
  else {++baseline;if(u<k&&v<k)++ord[u][v];}
 }
 return {Q:Qof(k,L),stay,ord,baseline};
}
function orderedPrice(P,Z){
 let dist=Z.baseline+P.length-1;
 for(let j=0;j<P.length;++j){
  const b=P[j];dist+=2*Z.stay[b];
  for(let i=0;i<j;++i)dist+=2*Z.ord[P[i]][b];
 }
 return dist;
}
function subsetDP(k,s,t,Z){
 const K=1<<k,F=new Float64Array(K*k).fill(Infinity);
 F[(1<<s)*k+s]=2*Z.stay[s];
 // Pre-compute ordered pair charges for appending the new colour to a set.
 const S=Array.from({length:k},()=>new Int32Array(K));
 for(let b=0;b<k;++b)for(let A=1;A<K;++A){
  const v=A&-A,a=31-Math.clz32(v);S[b][A]=S[b][A-v]+2*Z.ord[a][b];
 }
 let opt=Infinity;
 for(let A=1;A<K;++A)if(A&(1<<s)){
  if(A&(1<<t)){opt=Math.min(opt,F[A*k+t]);continue;}
  for(let a=0;a<k;++a)if(F[A*k+a]<Infinity)for(let b=0;b<k;++b)if(!(A&(1<<b))&&Z.Q[a][b]){
   const j=(A|(1<<b))*k+b,v=F[A*k+a]+1+2*Z.stay[b]+S[b][A];
   if(v<F[j])F[j]=v;
  }
 }
 return Z.baseline+opt;
}
function exactBFS(k,s,t,L){
 const m=L.length,U=1<<m,enc=(c,f)=>c*U+f;
 const bit=(P,j)=>P[0]===L[j][1]?1:0;
 const sv=L.reduce((x,P,j)=>x|((P[2]===P[1]?1:0)<<j),0),tv=L.reduce((x,P,j)=>x|((P[3]===P[1]?1:0)<<j),0);
 const d=new Int32Array(k*U).fill(-1),Q=[enc(s,sv)];d[Q[0]]=0;
 for(let q=0;q<Q.length;++q){
  const u=Q[q],c=Math.floor(u/U),f=u%U;
  if(u===enc(t,tv))return d[u];
  function visit(v){if(d[v]<0){d[v]=d[u]+1;Q.push(v);}}
  const marked=new Set();
  for(let j=0;j<m;++j){
   const b=(f>>j)&1;marked.add(L[j][b]);
   if(L[j][1-b]!==c)visit(enc(c,f^(1<<j)));
  }
  for(let v=0;v<k;++v)if(v!==c&&!marked.has(v))visit(enc(v,f));
 }
 return Infinity;
}
function twin(r,flip){
 const L=[[0,2,2,2],[0,3,3,3],[0,4,4,0],[1,4,1,1],[2,4,2,2],
  ...R(r).map(()=>flip?[1,3,3,1]:[1,3,1,3])];
 return L;
}
function satStar(n,F,reverse=false){
 const m=F.length,k=n+m,L=[],H=R(k+1),B=[];let z=k+1;
 for(const a of [...Array(n).fill(2),...F.map(C=>C.length)])B.push(R(a).map(()=>z++));
 const dummy=z,edge=Array.from({length:z},()=>new Uint8Array(z));
 for(let i=0;i<k;++i)for(const v of B[i])edge[H[i]][v]=edge[v][H[i]]=edge[H[i+1]][v]=edge[v][H[i+1]]=1;
 const beg=H[0],end=H[k],weight=new Int32Array(z);
 for(let a=0;a<z;++a)for(let b=a+1;b<z;++b)if(!edge[a][b]){
  if(a===beg&&b===end)L.push([a,b,b,a]);
  else for(const c of [a,b])if(c!==beg&&c!==end){L.push([a,b,c,c]);++weight[c];}
 }
 const M=Math.max(...weight);
 for(let a=0;a<z;++a)if(a!==beg&&a!==end)for(let t=weight[a];t<M;++t)L.push([a,dummy,a,a]);
 let nLit=0;
 for(let i=0;i<m;++i)for(let j=0;j<F[i].length;++j){
  const l=F[i][j],a=B[Math.abs(l)-1][l>0?0:1],b=B[n+i][j];
  assert(!edge[a][b]);++nLit;L.push(reverse?[a,b,b,a]:[a,b,a,b]);
 }
 const T=types(z,beg,end,L);
 for(let a=0;a<z;++a)for(let b=0;b<z;++b)if(a!==b)assert.equal(T.Q[a][b],edge[a][b]);
 const C=2*k+2*M*(2*k-1)+1+nLit;
 return {z,B,H,T,L,C};
}
function minStages(R){
 let best=Infinity;
 function rec(i,P){
  if(i===R.B.length){best=Math.min(best,orderedPrice(P,R.T));return;}
  for(const a of R.B[i])rec(i+1,P.concat(a,R.H[i+1]));
 }
 rec(0,[R.H[0]]);return best;
}
function minUnsat(n,F){
 let best=F.length;for(let a=0;a<1<<n;++a){
  let z=0;for(const C of F)if(!C.some(l=>!!(a&(1<<(Math.abs(l)-1)))===(l>0)))++z;
  best=Math.min(best,z);
 }
 return best;
}
let seed=20261215;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n;}
let trials=0;
for(let g=0;g<160;++g){
 const k=3+rnd(3),m=1+rnd(7),s=rnd(k),t=rnd(k),L=[];
 for(let i=0;i<m;++i){
  const a=rnd(k+1),b=(a+1+rnd(k))%(k+1),sopts=[a,b].filter(x=>x!==s),topts=[a,b].filter(x=>x!==t);
  L.push([a,b,sopts[rnd(sopts.length)],topts[rnd(topts.length)]]);
 }
 const Z=types(k,s,t,L);
 assert.equal(subsetDP(k,s,t,Z),exactBFS(k,s,t,L));++trials;
}
for(let r=1;r<=16;++r)for(const flip of [false,true]){
 const L=twin(r,flip),Q=Qof(5,L);
 assert.equal(L.filter(P=>P[2]!==P[3]).length+1,r+2);
 for(let i=0;i<5;++i)for(let j=0;j<5;++j)assert.equal(Q[i][j],Math.abs(i-j)===1?1:0);
 let count=0;for(let c=0;c<5;++c)count+=2**L.filter(([a,b])=>a!==c&&b!==c).length;
 assert.equal(count,2**(r+4)+32);
 const want=13+(flip?r:3*r);
 assert.equal(subsetDP(5,0,4,types(5,0,4,L)),want);
 if(r<=6)assert.equal(exactBFS(5,0,4,L),want);
}
const input=[[1,[[1],[-1]]],[2,[[1,-2],[-1,2]]],[2,[[1,2],[1,-2],[-1,2],[-1,-2]]],[3,[[1,2,3],[-1,-2,-3]]]];
for(const [n,F] of input){
 for(const reverse of [false,true]){
  const X=satStar(n,F,reverse),want=X.C+2*(reverse?0:minUnsat(n,F));
  assert.equal(minStages(X),want);
  if(X.z<=14)assert.equal(subsetDP(X.z,0,n+F.length,X.T),want);
 }
}
console.log(JSON.stringify({randomBFS:trials,twinThrough:16,SATExamples:input.length}));
console.log("PASS");
