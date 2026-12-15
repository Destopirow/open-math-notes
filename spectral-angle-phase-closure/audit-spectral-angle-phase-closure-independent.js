// Independent finite replay: true determinant/rank tests over the two-dimensional vector space F_p^2.
'use strict';
const ck=(v,t)=>{if(!v)throw Error(t)};
const mod=(v,m)=>((v%m)+m)%m;
const ar=(n,f)=>Array.from({length:n},(_,i)=>f(i));
function field(q){
 const p={2:19,3:29,4:19,5:149,6:29}[q], M=5*q;
 const residues=new Set(ar(p,x=>x*x%p));
 const D=ar(p,x=>x).find(x=>!residues.has(x));
 const multiply=([a,b],[c,d])=>[mod(a*c+D*b*d,p),mod(a*d+b*c,p)];
 let vectors=null;
 for(let a=0;a<p&&!vectors;a++)for(let b=0;b<p&&!vectors;b++){
  if(!a&&!b)continue;const line=[[1,0]];
  for(let k=1;k<=M;k++){
   let x=multiply(line[k-1],[a,b]);
   if(x[1]===0){if(k===M)vectors=line;break;}
   line.push(x);
  }
 }
 ck(vectors&&vectors.length===M,'cyclic projective phase grid');
 return {M,p,vectors};
}
const grids={};for(const q of [2,3,4,5,6])grids[q]=field(q);
function brute(G,S,q,exact,gamma){
 const {p,M,vectors}=grids[q], n=G.length,work=[], x=ar(n,()=>-1);
 const rows=G.map((r,i)=>({
  i, L:r.filter(([j])=>S>>j&1),
  live:Boolean(S>>i&1)
 }));
 for(let i=0;i<n;i++)if(S>>i&1)work.push(i);
 x[work[0]]=0;let checked=0;
 function det(a,b){return mod(a[0]*b[1]-a[1]*b[0],p);}
 const rank=(L)=>{
  const v=L.find(w=>w[0]||w[1]);
  return v?(L.some(w=>det(v,w)!==0)?2:1):0;
 };
 function rowOK({i,L,live}){
  if((live&&x[i]<0)||L.some(([j])=>x[j]<0))return true;
  if(!live&&!exact)return true;checked++;
  const cols=L.map(([j,d])=>vectors[mod(x[j]+5*d,M)]);
  const v=live?vectors[mod(x[i]+5*gamma,M)]:[0,0];
  const r=rank(cols);
  if(rank(cols.concat([v]))>r)return false;
  if(exact)for(let b=0;b<cols.length;b++){
   const B=cols.filter((_,i)=>i!==b), s=rank(B);
   if(s<r&&rank(B.concat([v]))===s)return false;
  }
  return true;
 }
 function solve(j){
  if(!rows.every(rowOK))return false;
  if(j===work.length)return true;
  for(let t=0;t<M;t++){x[work[j]]=t;if(solve(j+1))return true;}
  x[work[j]]=-1;return false;
 }
 return [solve(1),checked];
}
function closure(G,S,q,exact,gamma){
 const n=G.length, links=ar(n,()=>[]);
 const rows=G.map(r=>r.filter(([j])=>S>>j&1));
 const alive=i=>Boolean(S>>i&1);
 restart:for(;;){
  const D=ar(n,u=>{
   const A=ar(n,()=>null), queue=[u];A[u]=0;
   for(let t=0;t<queue.length;t++) for(const [i,d] of links[queue[t]])if(A[i]===null){
    A[i]=mod(A[queue[t]]+d,q);queue.push(i);
   }
   return A;
  });
  const same=([a,u],[b,v])=>D[a][b]===mod(u-v,q);
  let proposals=[];
  for(let i=0;i<n;i++){
   const L=rows[i], T=[i,gamma];
   if(alive(i)){
    if(!L.length)return false;
    if(L.every(x=>same(L[0],x)))proposals.push([L[0],T]);
    if(exact)L.forEach((e,j)=>{if(L.every((h,k)=>j===k||same(h,T)))proposals.push([e,T]);});
   }else if(exact){
    if(L.length===1)return false;
    for(let j=0;j<L.length;j++) {
     const B=L.filter((_,k)=>j!==k);
     if(B.every(h=>same(B[0],h)))proposals.push([L[j],B[0]]);
    }
   }
  }
  for(const [[a,u],[b,v]] of proposals.reverse()){
   if(D[a][b]===null){
    links[a].push([b,u-v]);links[b].push([a,v-u]);continue restart;
   }
   if(D[a][b]!==mod(u-v,q))return false;
  }
  return true;
 }
}
let count=0, rows=0, good=0;
function comp(G,S,q,exact,gamma=1){
 const [b,c]=brute(G,S,q,exact,gamma), a=closure(G,S,q,exact,gamma);
 ck(a===b,JSON.stringify({G,S,q,exact,gamma,a,b}));count++;rows+=c;if(a)good++;
 return a;
}
for(let n=1;n<=3;n++)for(let mask=0;mask<1<<(n*n);mask++){
 const G=ar(n,i=>ar(n,j=>j).filter(j=>mask>>(i*n+j)&1).map(j=>[j,0]));
 for(let S=1;S<1<<n;S++)for(let q=2;q<=n+1;q++)for(const e of [false,true])comp(G,S,q,e);
}
let seed=4751;function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed>>>8;}
for(let t=0;t<64;t++){
 const n=4, mask=rand()&0xffff;
 const G=ar(n,i=>ar(n,j=>j).filter(j=>mask>>(i*n+j)&1).map(j=>[j,0]));
 for(let S=1;S<16;S++)for(const q of [2,3,4,5])for(const e of [false,true])comp(G,S,q,e);
}
for(let t=0;t<160;t++){
 const n=4, G=ar(n,i=>ar(rand()%7,()=>[rand()%n,(rand()%11)-5]));
 const S=1+rand()%15,q=2+rand()%5, gamma=(rand()%9)-4;
 for(const e of [false,true])comp(G,S,q,e,gamma);
}
const W=[[[1,0],[2,0]],[[2,0],[3,0]],[[0,0]],[[0,0]]];
ck(comp(W,13,2,true)&&!comp(W,15,2,true),'four-vertex dead support required');
const A=[[0,1,-1,0],[0,0,1,-1],[1,0,0,0],[1,0,0,0]], R=[1,0,0,0], I=[0,0,-1,-1];
for(let k=0;k<4;k++){
 ck(A[k].reduce((v,a,j)=>v+a*R[j],0)===-I[k],'exact witness real');
 ck(A[k].reduce((v,a,j)=>v+a*I[j],0)===R[k],'exact witness imag');
}
const L=[[ [1,-1] ],[ [0,0] ]],L0=[[[1,0]],[[0,0]]];
ck(comp(L,3,3,true)&&!comp(L0,3,3,true),'discrete-delay angle π/3 vs undelayed');
console.log(JSON.stringify({finiteFieldRankComparisons:count,trueComparisons:good,rowRanksChecked:rows,explicitWitnessCoordinates:8}));
// Cross-check the earlier TrureTuring exact support class without floating sines.
let anchor=0;
for(let n=2;n<=8;n++)for(let mask=0;mask<1<<(n-1);mask++){
 const extra=ar(n-1,i=>i).filter(i=>mask>>i&1), deficits=extra.map(i=>n-i-1);
 const G=ar(n,i=>i?[[i-1,0]]:[[n-1,0],...extra.map(j=>[j,0])]);
 for(let q=2;q<=n+1;q++){
  const nonzero=deficits.filter(d=>d%q).length,S=Boolean(n%q);
  const wanted=!nonzero?!S:!((!S&&nonzero===1)||deficits.every(d=>mod(d-n,q)===0));
  ck(closure(G,(1<<n)-1,q,true,1)===wanted,'anchor exact prior replay');anchor++;
 }
}
console.log(JSON.stringify({commonAnchorPriorComparisons:anchor}));