"use strict";
const out=(function(LEN){
const T=Array.from({length:LEN},(_,i)=>i), G=T.map(t=>+(t===0)),C=T.map(t=>8*(t===0)),cv=(a,b,t)=>T.reduce((s,x)=>s+a[x]*b[t^x],0), h=(n,k)=>k===1?[[n]]:Array.from({length:n+1},(_,x)=>h(n-x,k-1).map(z=>[x,...z])).flat();let out=[];
const allU=h(7,LEN), extras=Array.from({length:6},(_,n)=>h(n,LEN));
let seen=new Set(), reps=[], aut=[];
for(let a of [1,2,3])for(let b of [1,2,3])if(a!==b)for(let y of T)aut.push([y,y^a,y^b,y^a^b]);
for(let F of h(12,LEN)){if(![0,2].includes(F.filter(x=>x%2).length))continue;let key=F.join(",");if(seen.has(key))continue;let dirs=[];let z=F.findIndex(v=>v);let W=new Set([0]);for(let t of T)if(F[t]&&!W.has(t^z))for(let j of [...W])W.add(j^t^z);if(W.size!==LEN)continue;for(let g of aut)seen.add(g.map(i=>F[i]).join(","));reps.push(F);}
let scope=[0,0],nums=[0,0,0,0],surv=[];
const cf=(u,c)=>cv(u,c,0)
for(let F of reps){let type=F.filter(x=>x%2).length/2;scope[type]++;let nF=0;for(let U of allU){let R=U.map((v,t)=>v+4*(t===0)),M=T.map(t=>cv(F,R,t));if(T.reduce((n,t)=>n+Math.max(0,Math.ceil((M[t]-(128/LEN+1))/3)),0)>5)continue;for(let a of T){let D=T.map(t=>+(t===a));let low=T.map(t=>Math.max(0,Math.ceil((M[t]-(128/LEN)-D[t])/3))),n=low.reduce((a,b)=>a+b,0);if(n>5)continue;
for(let extra of extras[5-n]){let J=extra.map((x,t)=>x+low[t]),V=T.map(t=>(128/LEN)+D[t]+3*J[t]-M[t]);nums[0]++;let X=T.map(t=>(cv(U,V,t)+cv(C,D,t)+F[t]+2*(cv(U,D,t)+cv(V,C,t))-(256/LEN))/3);if(X.some(v=>v%1||v<0))continue;nums[1]++;let K=T.map(t=>(cv(U,U,t)+cv(V,V,t)+cv(C,C,t)+cv(D,D,t)+cv(F,F,t)+cv(G,G,t)+4*(cv(U,C,t)+cv(V,D,t))-(512/LEN)-37*(t===0))/6);if(K.some(v=>v%1||v<0))continue;nums[2]++;const cost=n=>n===1?8:n===2?4:n===3||n===5?6:n%2?4:0;if(T.some(t=>J[t]<cost(F[t])/2-(t===a)))continue;nF++;surv.push([F,U,V,a,J,X,K]);}}}nums[3]+=+(nF>0);}
return {scope,nums,surv};})(4);

const assert=require("node:assert/strict");assert.deepEqual(out.scope,[5,17]);assert.deepEqual(out.nums,[19731,376,47,2]);
const key=JSON.stringify;const A=[[0,4,4,4],[0,1,2,4],[4,2,2,4],1,[0,3,2,0],[8,0,0,10],[3,0,4,14]],B=[[2,2,4,4],[0,1,3,3],[2,4,3,3],0,[1,2,1,1],[0,8,5,5],[1,2,9,9]],target=new Set();
for(let row of [A,B])for(let a of [1,2,3])for(let b of [1,2,3])if(a!==b&&(row===A||a===1)){let g=[0,a,b,a^b];target.add(key(row.map((v,k)=>k===3?g[v]:g.map((_,x)=>v[g.indexOf(x)]))));}
target.add(key([[2,2,4,4],[0,1,3,3],[4,2,3,3],1,[2,1,1,1],[8,0,5,5],[1,2,9,9]]));
assert.deepEqual(new Set(out.surv.map(key)),target);assert.equal(out.surv.length,8);console.log(JSON.stringify(out));
