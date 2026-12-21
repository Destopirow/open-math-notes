"use strict";
// All possible binary signs on the actual 21 nonsingular ternary Walsh entries.
const hist=(function(){const T=Array.from({length:32},(_,i)=>i),wt=x=>x.toString(2).replaceAll("0","").length,act=T.filter(x=>x&&wt(x)!==3),hist={},mat=act.map(c=>T.map(t=>2*(-1)**wt(t&c)));let z=T.map((_,t)=>4+mat.reduce((j,v)=>j+v[t],0)),prev=0;
for(let i=0;i<2**act.length;i++){if(i){let g=i^(i>>>1),b=31-Math.clz32(g^prev),sign=(g>>b)&1?-2:2;for(let t of T)z[t]+=sign*mat[b][t];prev=g;}let R=T.map(t=>(z[t]%3+3)%3);let mass=R.reduce((a,b)=>a+b,0);hist[mass]=(hist[mass]??0)+1;}
return hist;})();
const assert=require("node:assert/strict");assert.deepEqual(hist,{14:1120,17:4064,20:33440,23:73504,26:207232,29:493536,32:471360,35:493536,38:207232,41:73504,44:33440,47:4064,50:1120});console.log(JSON.stringify(hist));
