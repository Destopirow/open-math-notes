"use strict";
const k=[1,1,1,-1,-1,0,0,0], f=k.map(Math.abs);
const conv=(x,y)=>x.map((_,z)=>x.reduce((s,t,i)=>s+t*y[z^i],0));
let total=0,signed=0,positive=0;
for(let a=0;a<8;a++)for(let b=a;b<8;b++)for(let c=b;c<8;c++)for(let m=0;m<8;m++){
 const j=Array(8).fill(0),jplus=j.slice();
 [a,b,c].forEach((x,i)=>{jplus[x]++;j[x]+=1-2*((m>>i)&1)});
 total++; const v=conv(k,j); if(v.some(t=>Math.abs(t)>1))continue;signed++;
 const w=conv(f,v.map(Math.abs));if(w.every((t,x)=>t<=2+3*jplus[x]))positive++;
}
const got=[total,signed,positive];if(JSON.stringify(got)!=="[960,272,0]")throw new Error(JSON.stringify(got));
console.log(JSON.stringify({total,signed,positive}));