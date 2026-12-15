"use strict";
function shells(d,n){if(d===1)return[[n]];const out=[];for(let i=0;i<=n;i++)for(const x of shells(d-1,n-i))out.push([i,...x]);return out;}
let points=0,edges=0;
for(let d=2;d<=6;d++)for(let n=0;n<=8;n++){
 const S=shells(d,n), T=shells(d,n+1), h=Array.from({length:d},(_,i)=>i%2?-(i+2):i+2);
 const seen=new Set();
 for(const x of S){
  const y=x.slice();
  for(let j=0;j<d;j++)for(let l=0;l<Math.abs(h[j]);l++){
   const next=y.slice();next[j]+=Math.sign(h[j]);const key=j+":"+((next[j]>y[j]?y:next).join(","));
   if(seen.has(key))throw Error("translated routes overlap");
   seen.add(key);for(let i=0;i<d;i++)y[i]=next[i];edges++;
  }
 }
 for(const y of T){
  const num=y.reduce((a,v)=>a+v,0);
  if(BigInt(num)*BigInt(T.length)!==BigInt(n+d)*BigInt(S.length))throw Error("shell recurrence");
  points++;
 }
}
console.log(JSON.stringify({points,edges}));