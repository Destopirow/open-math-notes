'use strict';
const P=[0,5,9,15], centralQ=[1,6,12];
const source=[[[0,3],[1],[],[2,3]],[[1],[0,2],[3],[]],[[],[1,2],[0],[2]]];
const arr=n=>Array(n).fill(0);
function withZones(S){
 return centralQ.concat(S.flatMap((f,i)=>f.flatMap((X,j)=>X.map(x=>16*(i+1)+4*j+x))));
}
function load(P,Q){
 let F=arr(64);
 for(const A of [P,Q])for(let i=1;i<A.length;i++)for(let j=0;j<i;j++)F[A[i]^A[j]]++;
 for(let a of P)for(let b of Q)F[a^b]+=2;
 return F;
}
function profile(S){
 let H=arr(16);
 for(let j=0;j<4;j++){
  const X=S[j];
  for(let i=1;i<X.length;i++)for(let l=0;l<i;l++)H[X[i]^X[l]]++;
  for(let k=j+1;k<4;k++)for(let x of X)for(let y of S[k])H[4*(j^k)+(x^y)]++;
 }
 return H;
}
const old=load(P,withZones(source)), baseline=load(P,centralQ);
const known=old.slice(0,16).map((w,i)=>w-baseline[i]);
const sum=source.map(profile).reduce((a,b)=>a.map((x,i)=>x+b[i]),arr(16));
if(known.join()!==sum.join())throw Error('wrong H positive profiles');
const translate=(S,j)=>S.map((f,i)=>i===j?f.map(A=>A.map(x=>x^1)):f);
const shifted=load(P,withZones(translate(source,0)));
if(shifted.slice(0,16).join()!==old.slice(0,16).join()||shifted.slice(16).join()===old.slice(16).join())throw Error('wrong H-only invariance');
const unpaired=source.map((f,i)=>i===0?f.map((A,j)=>j===1?A.map(x=>x^1):A):f);
const diff=load(P,withZones(unpaired));
if(diff.slice(0,16).join()===old.slice(0,16).join())throw Error('separate phase must change coherent footprint');
console.log(JSON.stringify({directionBoxLoads:sum,commonSourceShiftPreservesH:true,commonSourceShiftChangesExterior:true,unpairedShiftChangesH:true}));
