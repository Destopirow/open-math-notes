'use strict';
const F=[6,1,1,0,1,0,0,0,1,0,0,0,0,0,0,1], chi=[14,13,11,7,15];
function sign(x) {let b=0; while(x){b^=1; x&=x-1;} return b?-1:1;}
const counts=[0,0,0,0];
for(let large=-1;large<5;large++) for(let phase=0;phase<32;phase++){
 const K=F.map((_,x)=>(20+chi.reduce((v,c,i)=>v+(i===large?12:4)*sign((phase>>i)&1)*sign(c&x),0))/16);
 if(K.some(k=>k<0||k%1))continue;
 counts[0]++;
 const S=K.map(k=>k+2), base=S.map(s=>s%2);
 const weight=base.reduce((x,y)=>x+y);
 if(weight>8)continue;
 if(weight!==6)throw Error('wrong parity universe');
 counts[1]++;
 for(let j=0;j<16;j++){
  const a=base.map((x,i)=>x+2*(i===j)), q=a.map((x,i)=>(S[i]-x)/2);
  if(q.some(x=>x<0))continue;
  counts[2]++;
  const z=F.map((_,t)=>F.reduce((z,f,i)=>z+f*F[i^t]+a[i]*a[i^t]+4*a[i]*q[i^t]+q[i]*q[i^t],0)-(64+37*(t===0)));
  if(z.every(z=>z>=0&&z%6===0))counts[3]++;
 }
}
console.log(counts);
if(counts[3])throw Error('unexpected survivor');