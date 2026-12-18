'use strict';
function sign(x){let b=0;while(x){x&=x-1;b^=1;}return b?-1:1;}
const M=[9,3,3,3,12,12,12,12], out={}, v=[0];let tested=0;
function rec(i){
 if(i===8){
  tested++;
  const W=Array.from({length:8},(_,c)=>v.reduce((s,z,x)=>s+z*sign(c&x),0));
  for(const p of [0,2,4,6,8]){
   const w=W.map(q=>(433-p*p-4*p*q-q*q)/12);
   if(w.some(z=>z<0||z>66||z%1))continue;
   const K=Array.from({length:8},(_,x)=>w.reduce((s,z,c)=>s+(66-2*z)*sign(c&x),0)/8);
   if(K.some((k,x)=>!Number.isInteger(k)||Math.abs(k)>M[x]||(k-M[x])%2))continue;
   const z=(9-K[0])/2,key=p+','+z;
   out[key]=(out[key]||0)+1;
   if(p===6){
    if(z!==3||!Array.from({length:8},(_,a)=>a).some(a=>v.every((q,i)=>q===-Math.min(i<4?1:2,i===0?0:2)*sign(a&i))))throw Error('p=6 pattern');
   }
  }
  return;
 }
 const hi=i<4?3:4;
 for(let z=-hi;z<=hi;z+=2){v[i]=z;rec(i+1);}
}
rec(1);
if(tested!==40000||Object.keys(out).some(k=>k.startsWith('8,'))||out['6,3']!==8)throw Error('gate mismatch');
console.log(JSON.stringify({tested,out}));