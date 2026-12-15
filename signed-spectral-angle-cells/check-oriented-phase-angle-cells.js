'use strict';
const assert=require('node:assert/strict');
const mod=(a,b)=>(a%b+b)%b;
function cone(angs,mandatory,target,Q){
 const M=2*Q; const D=[...new Set(angs)].sort((a,b)=>a-b);
 if(!D.length)return target===null;
 if(D.length===1){
   if(target===null)return mandatory.length===0;
   return target===D[0];
 }
 const gap=D.map((d,j)=>(j+1<D.length?D[j+1]:D[0]+M)-d);
 const peak=Math.max(...gap), index=gap.indexOf(peak);
 if(peak<Q)return true;
 const lo=D[(index+1)%D.length], width=M-peak;
 if(D.length===2&&peak===Q)return target===null||mod(target-lo,Q)===0;
 if(target===null)return width===Q?mandatory.every(p=>mod(p-lo,Q)===0):mandatory.length===0;
 const t=mod(target-lo,M);
 if(t>width)return false;
 if(t>0&&t<width)return true;
 if(width<Q)return mandatory.every(p=>p===target);
 // A half-plane boundary is its lineality face.
 return mandatory.every(p=>mod(p-target,Q)===0);
}
function signedAngle(rows,p,q){
 const n=rows.length,L=n+1,Q=q*L,M=2*Q;
 for(let mask=1;mask<1<<n;mask++){
  const live=Array.from({length:n},(_,i)=>i).filter(i=>mask>>i&1);
  const alpha=Array(n).fill(0);
  function check(){
   return rows.every((E,i)=>{
    const f=E.filter(e=>mask>>e.j&1);
    const ang=e=>mod(alpha[e.j]+(e.neg?Q:0),M);
    return cone(f.map(ang),f.filter(e=>!e.optional).map(ang),mask>>i&1?mod(alpha[i]+p*L,M):null,Q);
   });
  }
  function test(h){
   if(h===live.length)return check();
   for(let t=0;t<M;t++){alpha[live[h]]=t;if(test(h+1))return true;}
   return false;
  }
  if(test(1))return true;
 }
 return false;
}
const rows=a=>a.map(r=>r.map(x=>typeof x==='number'?{j:x}:x));
const cycle=rows([[1],[0]]), neg=rows([[{j:1,neg:true}],[0]]);
const triangle=rows([[1,2],[0,2],[0,1]]);
let cases=0;
for(let q=2;q<=8;q++)for(let p=1;p<q;p++){
 assert.equal(signedAngle(cycle,p,q),false);
 assert.equal(signedAngle(neg,p,q),2*p===q);
 assert.equal(signedAngle(triangle,p,q),3*p>2*q);
 cases+=3;
}
assert.equal(cone([0,1,2],[0,2],0,2),true); // mandatory rays in boundary line
assert.equal(cone([0,1,2],[1],0,2),false); // mandatory interior generator rules out boundary
assert.equal(cone([0,1],[0],null,2),false); // pointed cone: zero uses no mandatory rays
assert.equal(cone([0,2],[0,2],null,2),true); // opposite mandatory rays may cancel
assert.equal(cone([0,1,2],[0,2],null,2),true); // zero is in lineality face of a half-plane
assert.equal(cone([0,1,2],[1],null,2),false);
console.log(cases);