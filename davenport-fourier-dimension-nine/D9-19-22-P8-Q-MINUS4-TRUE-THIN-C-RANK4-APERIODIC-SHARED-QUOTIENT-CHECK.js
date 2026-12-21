"use strict";
const out=(function(){
const T=[0,1,2,3,4,5,6,7], G=[1,0,0,0,0,0,0,0],C=[8,0,0,0,0,0,0,0],cv=(a,b,t)=>T.reduce((s,x)=>s+a[x]*b[t^x],0), h=(n,k)=>k===1?[[n]]:Array.from({length:n+1},(_,x)=>h(n-x,k-1).map(z=>[x,...z])).flat();let out=[];
const allU=h(7,8), extras=Array.from({length:6},(_,n)=>h(n,8));
let seen=new Set(), reps=[], aut=[];
for(let a of T.slice(1))for(let b of T.slice(1))if(a!==b)for(let c of T.slice(1))if(c!==a&&c!==b&&c!==(a^b))for(let y of T)aut.push(T.map(x=>y^((x&1)?a:0)^((x&2)?b:0)^((x&4)?c:0)));
for(let F of h(12,8)){if(![0,2].includes(F.filter(x=>x%2).length))continue;let key=F.join(",");if(seen.has(key))continue;let dirs=[];let z=F.findIndex(v=>v);let W=new Set([0]);for(let t of T)if(F[t]&&!W.has(t^z))for(let j of [...W])W.add(j^t^z);if(W.size!==8)continue;for(let g of aut)seen.add(g.map(i=>F[i]).join(","));reps.push(F);}
let scope=[0,0],nums=[0,0,0,0],surv=[];
const cf=(u,c)=>cv(u,c,0)
for(let F of reps){let type=F.filter(x=>x%2).length/2;scope[type]++;let nF=0;for(let U of allU){let R=U.map((v,t)=>v+4*(t===0)),M=T.map(t=>cv(F,R,t));if(T.reduce((n,t)=>n+Math.max(0,Math.ceil((M[t]-17)/3)),0)>5)continue;for(let a of T){let D=T.map(t=>+(t===a));let low=T.map(t=>Math.max(0,Math.ceil((M[t]-16-D[t])/3))),n=low.reduce((a,b)=>a+b,0);if(n>5)continue;
for(let extra of extras[5-n]){let J=extra.map((x,t)=>x+low[t]),V=T.map(t=>16+D[t]+3*J[t]-M[t]);nums[0]++;let X=T.map(t=>(cv(U,V,t)+cv(C,D,t)+F[t]+2*(cv(U,D,t)+cv(V,C,t))-32)/3);if(X.some(v=>v%1||v<0))continue;nums[1]++;let K=T.map(t=>(cv(U,U,t)+cv(V,V,t)+cv(C,C,t)+cv(D,D,t)+cv(F,F,t)+cv(G,G,t)+4*(cv(U,C,t)+cv(V,D,t))-64-37*(t===0))/6);if(K.some(v=>v%1||v<0))continue;nums[2]++;nF++;if(nF===1)surv.push([F,U,V,a,J,X,K]);}}}nums[3]+=+(nF>0);}
return {scope,nums,surv};})();
const assert=require("node:assert/strict");assert.deepEqual(out,{scope:[5,29],nums:[155103,0,0,0],surv:[]});console.log(JSON.stringify(out));
