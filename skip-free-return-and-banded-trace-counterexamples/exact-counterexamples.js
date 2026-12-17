'use strict';
const assert=require('node:assert/strict');
let a=new Map([[0,1n]]);
const weights=[[-1,711n],[0,124n],[3,30n],[6,135n]];
const margins=[];
for(let n=1;n<=8;n++){
 const b=new Map();
 for(const [x,v] of a)for(const [j,w] of weights)b.set(x+j,(b.get(x+j)??0n)+v*w);
 a=b;const m=8n*a.get(0)-1000n**BigInt(n);
 assert(n<=7?m<0n:m>0n);margins.push(String(m));
}
function tracePowers(matrix){
 const n=matrix.length,b=matrix.map(r=>r.map(BigInt));
 let x=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>BigInt(i===j)));
 return Array.from({length:4},()=>{x=x.map(r=>b[0].map((_,j)=>r.reduce((s,z,k)=>s+z*b[k][j],0n)));return x.reduce((s,r,i)=>s+r[i],0n);});
}
const a3=tracePowers([[33,66,0],[0,33,66],[66,0,33]]);
const a4=tracePowers([[330,660,0,0],[0,330,660,0],[660,0,330,1],[0,0,1,0]]);
for(const [ts,d] of [[a3,100n],[a4,1000n]])ts.forEach((v,i)=>assert(i<3?v<d**BigInt(i+1):v>d**BigInt(i+1)));
console.log({margins,traceNumerators3:a3.map(String),traceNumerators4:a4.map(String)});
