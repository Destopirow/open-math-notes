"use strict";const assert=require("node:assert/strict");const T=[0,1,2,4,8,16],B=Array.from({length:32},(_,x)=>T.reduce((s,t)=>s^(1<<(x^t)),0)),cnt=x=>{let r=0;while(x){x&=x-1;r++}return r};
let m=0,H=[],kern=0;function f(i,n,mask){if(!n){let c=cnt(mask);H[m][c]=(H[m][c]||0)+1;return;}for(let j=i;j<32-n+1;j++)f(j+1,n-1,mask^B[j]);}
for(m=1;m<=6;m++){H[m]={};f(0,m,0);}
assert.deepEqual(H.slice(1,6).map(x=>Math.min(...Object.keys(x).map(Number))),[6,8,10,8,6]);
assert.equal(H[6][0],32);assert.equal(Math.min(...Object.keys(H[6]).map(Number).filter(x=>x>0)),8);
assert.equal(new Set(B).size,32);assert(B.every(x=>T.reduce((s,v)=>s^Array.from({length:32},(_,j)=>j).reduce((a,j)=>a|(((x>>>j)&1)<<(j^v)),0),0)===0));
console.log(H);