'use strict';
const assert=require('node:assert/strict');
const S=[...Array(16).keys()],D=[1,2,4], C=S.filter(x=>!D.includes(x));
const allowed={[-6]:[-6,0,8],[-4]:[-8,-4],[-2]:[-8,-6,-4,-2,0],0:[-4,-2,0,2,6],2:[0,4,8],4:[6]};
const chi=x=>1-2*((x^(x>>1)^(x>>2)^(x>>3))&1);
let counts=[0,0,0,0,0], acc=[];
function f(s,start){
 if(s.length<4){for(let i=start;i<=C.length-4+s.length;i++)f([...s,C[i]],i+1);return;}
 counts[0]++;
 const M=S.map(x=>2*D.includes(x)+s.includes(x)),p=S.map(t=>M.reduce((a,m,x)=>a+m*chi(x&t),0)),z0=S.map(t=>2*D.reduce((a,x)=>a+chi(x&t),0));
 for(let a=0;a<16;a++)for(let b=a;b<16;b++){
  counts[1]++;
  const ok=t=>allowed[p[t]]?.includes(z0[t]+chi(t&a)+chi(t&b));
  if(![7,8,15].every(ok))continue;counts[2]++;
  if(![1,2,3,4,5,6].every(ok))continue;counts[3]++;
  if(![9,10,11,12,13,14].every(ok))continue;counts[4]++;
 }
}
f([],0);
assert.deepEqual(counts,[715,97240,7296,132,0]);
console.log(JSON.stringify(counts));
