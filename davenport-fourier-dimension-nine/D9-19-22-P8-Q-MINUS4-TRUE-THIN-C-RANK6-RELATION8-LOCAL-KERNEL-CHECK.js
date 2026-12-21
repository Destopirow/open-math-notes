"use strict";const out=(function(){
const T0=[0,1,2,4,8,15], bits=Array.from({length:16},(_,i)=>T0.reduce((v,j)=>v^(1<<(i^j)),0)),pc=new Uint8Array(65536), cv=new Uint16Array(65536),image=Array.from({length:65536},()=>[]);
for(let x=1;x<65536;x++){let k=x&-x,u=x^k,j=31-Math.clz32(k);pc[x]=pc[u]+1;cv[x]=cv[u]^bits[j];}for(let x=0;x<65536;x++)image[cv[x]].push(x);
const cnt={},patterns={};let inputs=0, matching=0;
function go(i,k,n,s,u){if(!k){inputs++;if(cv[s])return;matching++;let p=cv[u]^((()=>{
let out=0;for(let i=0;i<16;i++)if(s&(1<<i))out^=1<<(i^15);return out})());let rhs=s;for(let j=0;j<16;j++)if(p&(1<<j))rhs^=1<<(j^15);
for(let v of image[rhs]){let m=pc[p^v]+pc[v];if(m<n||m+n<1||m+n>10)continue;let id=n+":"+m;cnt[id]=(cnt[id]??0)+1;let bank=patterns[id]??=[];bank.push([s^u,u,p^v,v]);}return;}for(let j=i;j<=32-k;j++){let v=1<<(j&15);go(j+1,k-1,n,s^v,j>=16?u^v:u);}}
for(let n=0;n<=5;n++)go(0,n,n,0,0);return {cnt,inputs,matching,patterns};})();
const assert=require("node:assert/strict");assert.equal(out.inputs,242825);assert.equal(out.matching,1097);assert.deepEqual(out.cnt,{"0:8":60,"2:6":32,"4:4":720});console.log(JSON.stringify({cnt:out.cnt,inputs:out.inputs,matching:out.matching}));
