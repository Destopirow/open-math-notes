'use strict';
const assert=require('node:assert/strict');
const prod=(A,B)=>{
  const C=Array(A.length+B.length-1).fill(0n);
  for(let i=0;i<A.length;i++)for(let j=0;j<B.length;j++)C[i+j]+=A[i]*B[j];
  return C;
};
const poly=S=>S.reduce((a,x)=>prod(a,[-x,1n]),[1n]);
function det(A){
  const n=A.length;
  if(n===0)return 1n;
  return A[0].reduce((z,x,j)=>x===0n?z:z+(j%2?-1n:1n)*x*det(A.slice(1).map(row=>row.filter((_,k)=>j!==k))),0n);
}
const abs=x=>x<0n?-x:x;
let count=0, zero=0;
for(let n=2;n<=6;n++)for(let a=1;a<=n;a++)for(let t=0;t<12;t++){
  const b=n+1-a, n1=n+1;
  const roots=(k,mark)=>Array.from({length:k},(_,i)=>BigInt(((i*i*3+(i+1)*(t+2)+mark*(i+3))%13)-6));
  const A=roots(a,1),B=roots(b,2),C=roots(b-1,3),D=roots(a-1,4);
  const pa=poly(A),pb=poly(B),pc=poly(C),pd=poly(D);
  const p=prod(pa,pc),q=prod(pb,pd),err=p.map((v,j)=>v-q[j]);
  const Syl=Array.from({length:n1},(_,i)=>Array.from({length:n1},(_,j)=>
    j<b?(pa[i-j]??0n):-(pb[i-j+b]??0n)));
  const rep=Syl.map((row,i)=>row.map((v,j)=>j===b-1?err[i]:v));
  const res=A.flatMap(x=>B.map(y=>x-y)).reduce((z,x)=>z*x,1n);
  const dd=det(Syl);
  assert.equal(abs(dd),abs(res));assert.equal(det(rep),dd);
  count++;zero+=+(dd===0n);
}
console.log(JSON.stringify({determinantChecks:count,collisionCases:zero}));
