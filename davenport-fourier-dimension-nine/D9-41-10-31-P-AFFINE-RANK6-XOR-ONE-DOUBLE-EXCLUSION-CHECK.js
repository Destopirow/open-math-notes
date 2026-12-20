'use strict';
const assert=require('node:assert/strict');
const S=[0,1,2,3,4,5,6,7], small=[-4,-2,0,2,4], odd=[-5,-3,-1,1,3,5];
function chi(x){return 1-2*((x^(x>>1)^(x>>2))&1)}
let physical=0, energy=0, ambient=0, evenOuter=0;
function visit(c){
 if(c.length<8){for(const x of c.length===1?odd:small)visit([...c,x]);return}
 physical++;
 if(c.reduce((a,b)=>a+b*b,0)!==61)return;
 energy++;
 for(const j of S){
  const q=c.reduce((a,b,i)=>a+b*chi(i&j),0),w=(217+24*q-q*q)/12;
  if(!Number.isInteger(w)||w<0||w>36||[1,2,32,36].includes(w))return;
 }
 ambient++;
 for(const x of S.slice(1)){
  let rhs=-10*c[x];
  for(let i=1;i<8;i++){const j=i^x;if(j>i)rhs+=c[i]*c[j]}
  if(rhs%6||Math.abs(rhs)>3*(x===1?10:4))return;
 }
 evenOuter++;
}
visit([2]);
assert.deepEqual([physical,energy,ambient,evenOuter],[93750,8120,560,0]);
console.log(JSON.stringify({physical,energy,ambient,evenOuter}));
