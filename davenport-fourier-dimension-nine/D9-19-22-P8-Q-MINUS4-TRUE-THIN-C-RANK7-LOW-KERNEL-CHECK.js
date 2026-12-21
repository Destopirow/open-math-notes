"use strict";const out=(function(){
const A=[0,1,2,4,8,16,32], cnt={}, T=Array.from({length:64},(_,i)=>i);
const lo=T.map(i=>A.reduce((s,j)=>s^(((i^j)<32)?1<<((i^j)&31):0),0)),hi=T.map(i=>A.reduce((s,j)=>s^(((i^j)>=32)?1<<((i^j)&31):0),0));
const pc=x=>{x=x-((x>>>1)&0x55555555);x=(x&0x33333333)+((x>>>2)&0x33333333);return ((x+(x>>>4)&0x0F0F0F0F)*0x01010101)>>>24};
let inputs=0;
function go(i,k,n,b,v){if(!k){inputs++;let m=pc(b)+pc(v),l=n+m;if(l<=12&&m>=n){let id=n+":"+m;cnt[id]=(cnt[id]??0)+1;}return;}for(let j=i;j<=64-k;j++)go(j+1,k-1,n,b^lo[j],v^hi[j]);}
for(let n=1;n<=6;n++)go(0,n,n,0,0);return {cnt,inputs};})();
const assert=require("node:assert/strict");assert.deepEqual(out,{cnt:{"1:7":64,"2:10":672,"6:6":448},inputs:83278000});
const A=[0,1,2,4,8,16,32,64], m=Array.from({length:128},(_,x)=>A.reduce((s,j)=>s^(1n<<BigInt(x^j)),0n)), all=new Set();let wt=x=>x.toString(2).replaceAll("0","").length;for(let i=0;i<128;i++)for(let j=i+1;j<128;j++)if(wt(i^j)<=2){const z=m[i]^m[j];assert.equal(wt(z),12);all.add(z);}
assert.equal(all.size,1792);assert.equal(all.size,2*out.cnt["2:10"]+out.cnt["6:6"]);console.log(JSON.stringify({out,weight12:all.size}));
