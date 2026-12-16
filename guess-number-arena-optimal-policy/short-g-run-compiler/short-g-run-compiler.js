'use strict';
const A=require('node:assert/strict');
// Input A[i][j]: vector coefficient for assigning support[j] to position i.
function compile(mat,S,neutral,paid){
 const k=S.length,d=mat[0][0].length;
 A(k>=3&&k<=9&&!S.includes(neutral));
 const sub=(x,y)=>x.map((z,i)=>z-y[i]),eq=(x,y)=>x.every((z,i)=>z===y[i]);
 const zero=Array(d).fill(0),q=[],amp=[];
 let bias=Array(d).fill(0);
 const plus=x=>{bias=bias.map((v,j)=>v+x[j])};
 for(const v of mat[k-1])plus(v);
 for(let i=0;i<k-1;i++){
  const D=mat[i].map((v,j)=>sub(v,mat[k-1][j]));
  const j=D.findIndex(v=>!eq(v,D[0]));
  if(j<0){plus(D[0]);q.push(neutral);amp.push(zero);continue;}
  let j0=-1,base=null;
  for(let h of [0,j]){
   const X=D.map((x,t)=>eq(x,D[h])?-1:t).filter(t=>t>=0);
   if(X.length===1){j0=X[0];base=D[h];break}
  }
  if(j0<0)return {status:'row',row:i+1,D};
  plus(base);q.push(S[j0]);amp.push(sub(D[j0],base));
 }
 const J=amp.flatMap((v,i)=>eq(v,zero)?[]:[i]);
 if(!J.length)return {status:'constant',bias};
 const r=J.at(-1)+1, runs=[];
 for(let j of J)if(!runs.length||!eq(amp[j],amp[runs.at(-1)]))runs.push(j);
 if(runs.length>2)return {status:'runs',needed:runs.length,indices:runs.map(x=>x+1),q:q.join(''),amp};
 let w=r;
 for(let t=r;t<k;t++){if(!(paid>>t&1)){w=t;break}}
 const c=w===1?0:runs.length===2?runs[1]:1;
 const vs=[zero,zero];for(let j of J)vs[c===0||j<c?0:1]=amp[j];
 return {status:'ok',r,w,c,word:q.slice(0,w).join(''),bias,vs,fee:1+(paid>>w&1)};
}
function matrix(S,a,J){
 return [...S].map((_,i)=>[...S].map(x=>[Number(i===S.length-1&&x===a),Number(J.includes(i)&&x===a)]));
}
function perm(s){return s.length?[...s].flatMap((x,i)=>perm(s.slice(0,i)+s.slice(i+1)).map(y=>x+y)):['']}
function g(q,c,s){let b=[0,0];for(let i=0;i<q.length;i++)if(s[i]===q[i])b[c===0||i<c?0:1]++;return b}
function f(M,S,s){return [...s].reduce((x,a,i)=>x.map((v,j)=>v+M[i][S.indexOf(a)][j]),M[0][0].map(()=>0))}
function recover(h,y){return h.bias.map((v,j)=>v+h.vs[0][j]*y[0]+h.vs[1][j]*y[1])}
const S='02345679', paid=(1<<8)|(1<<9);
const test=matrix(S,'2',[5,6]),p=compile(test,S,'8',paid);
A.deepEqual([p.r,p.w,p.c,p.word,p.fee],[7,7,5,'2222222',1]);
const other=matrix(S,'2',[1,3,6]),no=compile(other,S,'8',paid);
A.deepEqual([no.status,no.needed],['runs',6]);
for(const s of perm(S)){
 A.deepEqual(recover(p,g(p.word,p.c,s)),f(test,S,s));
 A.deepEqual(g('82828822',7,s).reverse(),f(other,S,s));
}
// Fully brute compare width/cut existence to compiler for finite examples under k=4.
const V='0123', T=perm(V);
function any(M){
 const y=T.map(s=>String(f(M,V,s)));
 for(let r=1;r<V.length;r++){
  for(let z=0;z<5**r;z++){
   const q=z.toString(5).padStart(r,'0');
   for(let c=r===1?0:1;c<r;c++){
    let good=true;const m={};
    for(let j=0;j<T.length;j++){
     const a=String(g(q,c,T[j],T[j]));
     if(m[a]!==undefined&&m[a]!==y[j]){good=false;break;}
     m[a]=y[j];
    }
    if(good)return r;
   }
  }
 }
 return -1;
}
let seed=19477;function rnd(q){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>12)%q}
for(let j=0;j<140;j++){
 const z=Array.from({length:4},()=>[rnd(3)-1,rnd(3)-1]);
 const M=Array.from({length:4},(_,i)=>Array.from({length:4},(_,a)=>[
  z[a][0]+(i!==3&&a===i?rnd(5)-2:0),
  z[a][1]+(i!==3&&a===i?(j%4):0),
 ]));
 if(j%5===3)M[0][3][0]+=2;
 const x=compile(M,V,'4',0);
 A.equal(any(M),x.status==='ok'?x.r:x.status==='constant'?1:-1);
}
console.log('40320 worlds in the known support; 140 exhaustive all-short-G test cases');
