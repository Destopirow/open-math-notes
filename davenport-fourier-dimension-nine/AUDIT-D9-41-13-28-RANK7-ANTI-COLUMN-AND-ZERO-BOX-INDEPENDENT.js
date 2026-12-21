'use strict';
// node AUDIT-D9-41-13-28-RANK7-ANTI-COLUMN-AND-ZERO-BOX-INDEPENDENT.js
function assert(v,s){if(!v)throw Error(s);}
function sgn(a,b){let v=a&b,s=1;while(v){v&=v-1;s=-s;}return s;}
function W(a){return a.map((_,t)=>a.reduce((h,v,x)=>h+sgn(t,x)*v,0));}
function admiss(v,m){return Number.isInteger(v)&&Math.abs(v)<=m&&(v-m)%2===0;}
const sig=[[],[]],models=[];
for(let q=-28;q<=28;q+=2){const k=(169+52*q+q*q-37)/6;if(admiss(k,54))sig[((28-q)/2)%2].push([q,k]);}
for(let omega=0;omega<4;omega++){
 for(const a of sig[sgn(1,omega)<0?1:0])for(const b of sig[sgn(2,omega)<0?1:0])for(const c of sig[sgn(3,omega)<0?1:0]){
   const qh=[28,a[0],b[0],c[0]],kh=[54,a[1],b[1],c[1]];
   const Q=W(qh).map(v=>v/4),K=W(kh).map(v=>v/4);
   if([...Q,...K].every(v=>Number.isInteger(v)&&v>=0)&&Q.reduce((d,w,x)=>w%2?d^x:d,0)===omega)models.push({omega,Q,K,qh,kh});
 }
}
const lookup=(q,k)=>models.find(r=>r.Q.join(',')===q&&r.K.join(',')===k);
const anti=lookup('3,6,8,11','1,2,14,37'),zero=lookup('5,6,7,10','15,0,7,32'),adj=lookup('6,6,8,8','22,0,16,16');
assert(anti&&zero&&adj,'true positive quotient pairs and actual XOR');
function constraints(p,c,K){
 const k=W(c).map(q=>(p*p+4*p*q+q*q-37)/6);
 if(!k.every(v=>admiss(v,54)))return [0,null];
 const h=W(k).map(x=>x/4);
 return h.every((v,i)=>admiss(v,K[i]))?[2,h]:[1,h];
}
const antiCounts={tested:0,ambient:0,trueBoxes:0,hist:{},pByK0:{}};
for(let p=-13;p<=13;p+=2)for(let x=-6;x<=6;x+=2)for(let y=-8;y<=8;y+=2)for(let z=-11;z<=11;z+=2){
  antiCounts.tested++;
  const [step,h]=constraints(p,[3,x,y,z],anti.K);
  if(step>0)antiCounts.ambient++;if(step<2)continue;
  antiCounts.trueBoxes++;
  assert((2*p+3)*x+y*z===3*h[1],'independent signed anti cross-check');
  antiCounts.hist[p]=(antiCounts.hist[p]||0)+1;
  const key=p+':'+h[0];antiCounts.pByK0[key]=(antiCounts.pByK0[key]||0)+1;
}
assert(Object.keys(antiCounts.hist).map(Number).sort((a,b)=>a-b).join(',')==='-13,-9,-7,-5,-3,-1,1','actual signed column');
const fineBox=[];
for(let t=1;t<32;t++){
 const Q=[0,1,2],h=3, same=new Uint8Array(32);
 for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)same[Q[i]^Q[j]]++;
 const room=Array.from({length:8},(_,u)=>8+3*((t>>2)===u));
 assert(room.slice(1).every(v=>v<12),'two P in same nonzero coset exceed actual capacity');
 const bad=Q.map(x=>h^x).filter(y=>same[y]+2>2+3*(y===t));
 assert(bad.length>=2,'unique remaining central P point would exceed capacity');
 fineBox.push({t,bad});
}
const fold=[];
for(let a=0;a<16;a++)for(let b=0;b+a<16;b++)if(4*a+2*b===6)fold.push({a,b,squaredMassTimes16:36+16*a+4*b});
assert(fold.length===2&&fold.every(v=>v.squaredMassTimes16<16*6),'folded true F squared mass < integer mass');
const e0Counts=[];
for(let a=0;a<32;a++)for(let b=0;b+a<32;b++)if(13+31-8*a-4*b===0&&169+31+48*a+8*b===32*13)e0Counts.push([a,b]);
assert(e0Counts.length===1&&e0Counts[0].join(',')==='4,3','M actual pair moment bucket counts');
const triplePlanes=new Map();
for(let a=1;a<32;a++)for(let b=a+1;b<32;b++){
 const T=[a,b,a^b].sort((a,b)=>a-b);triplePlanes.set(T.join(','),T);
}
let parityTested=0,parityOK=0;
for(const T of triplePlanes.values())for(let d=0;d<32;d++){
 parityTested++;
 if(Array.from({length:31},(_,i)=>i+1).every(t=>(2*(sgn(d,t)<0)+T.filter(c=>sgn(c,t)<0).length)%4===0))parityOK++;
}
assert(triplePlanes.size===155&&parityTested===4960&&parityOK===0,'real linear parity cannot be negative on all 3 restriction classes');
const zeroCount={tested:0,zeroBox:0,firstDivisible:0,firstActualMass:0,lastInteger:0,passedRows:0,afterFirstBound:new Set()};
for(let p=-13;p<=13;p+=2)for(let a=-5;a<=5;a+=2)for(let u=-7;u<=7;u+=2)for(let j=-5;j<=5;j++){
 const d=2*p+a;zeroCount.tested++;
 if(6*d+2*u*j===0){
   zeroCount.zeroBox++;
   const k2=(d*u+12*j)/3,k3n=2*d*j+6*u;
   assert(k2===j*(36-u*u)/9,'true zero-box substitution');
   if(Number.isInteger(k2)){
      zeroCount.firstDivisible++;
      if(admiss(k2,7)){
         zeroCount.firstActualMass++;
         zeroCount.afterFirstBound.add([u,j,k2,k3n+'/3'].join(','));
         if(k3n%3===0)zeroCount.lastInteger++;
      }
   }
 }
 const [step,h]=constraints(p,[a,6,u,2*j],zero.K);
 if(step===2)zeroCount.passedRows++;
}
assert(zeroCount.tested===7392&&zeroCount.firstActualMass>0&&zeroCount.lastInteger===0&&zeroCount.passedRows===0,'zero box actual maximal character impossible');
zeroCount.afterFirstBound=[...zeroCount.afterFirstBound].sort();
assert(zeroCount.afterFirstBound.length===4,'signed real exterior residue obstruction');
let adjacent={tested:0,actual:0,shapes:new Set(),p:new Set()};
for(let p=-13;p<=13;p+=2)for(let a=-6;a<=6;a+=2)for(let v=-4;v<=4;v++)for(let w=-4;w<=4;w++){
 adjacent.tested++;
 const [step,k]=constraints(p,[a,6,2*v,2*w],adj.K);if(step<2)continue;
 adjacent.actual++;
 assert((v===0)!==(w===0)&&2*p+a===0&&Math.abs(p)<=3,'adjacent necessary sign facts only');
 adjacent.shapes.add([v,w].join(','));adjacent.p.add(p);
}
adjacent.shapes=[...adjacent.shapes].sort();adjacent.p=[...adjacent.p].sort((a,b)=>a-b);
assert(adjacent.actual>0,'adjacent model not excluded by this sign check');
console.log(JSON.stringify({profile:{sig,n:models.length,anti,zero,adj},anti:{antiCounts,fineBox,fold,e0Counts,planes:triplePlanes.size,parityTested,parityOK},zeroCount,adjacent}));
