"use strict";const assert=require("node:assert/strict");const wt=x=>{let r=0;while(x){x&=x-1;r++}return r};
for(const T of [[0,1,2,3,4,8],[0,1,2,4,8,15]]){const V=Array.from({length:16},(_,x)=>T.reduce((s,t)=>s^(1<<(x^t)),0));let odd=16,active=16,inactive=16;
for(let mask=1;mask<65536;mask++){let n=wt(mask);if(n>13)continue;let y=0;for(let i=0;i<16;i++)if(mask>>i&1)y^=V[i];let p=wt(y);if(n%2)odd=Math.min(odd,p);else if(p)active=Math.min(active,p);else inactive=Math.min(inactive,n);}
assert.equal(odd,6);assert(active>=4);assert.equal(inactive,4);console.log(T,{odd,active,inactive});}