'use strict';
const assert=require('node:assert/strict');
const A=[[369269n,77839n,24809n],[30449n,511439n,54151n],[66841n,17477n,621461n]];
const prod=L=>L.reduce((a,b)=>a*b,1n);
const n=prod(A.flat()), rows=A.map(prod), cols=A[0].map((_,j)=>prod(A.map(r=>r[j])));
const F=L=>L.reduce((s,d)=>s+n/d,0n);
assert.equal(F(rows),F(cols));
let signatures=0;
for(let b=1;b<=3;b++)for(let r=0;r<3;r++){
 const M=20n**BigInt(b), B=Array.from({length:b},(_,j)=>20n**BigInt(j));
 function go(j,sum,tags,good,z0){
  if(j===b){
   assert.equal(sum+BigInt(z0)*M===M,good&&tags+z0===1);
   signatures++;return;
  }
  for(let x=0;x<=9;x++)for(let z=0;z<=3;z++)go(j+1,sum+BigInt(x)*B[j]+BigInt(z)*(M-3n*B[j]),tags+z,good&&x===3*z,z0);
 }
 for(let z0=0;z0<=r;z0++)go(0,0n,0,true,z0);
}
console.log({signatures,n:String(n),equalBaseHalfSurface:String(F(rows))});