"use strict";
let checked=0;
for(let k=4n;k<=64n;k++){
 const q=k*k, C=q*q-1n,S=2n*q;
 // At endpoint h=(2i-q)/q or (2i+2-q)/q of a grid cell, s=(2i+1-q)/q.
 // Unnormalised signed dot for R_{+/-delta}(s,1), projection (1,-h):
 // [C q(snum-hnum) -/+ S(q²+hnum*snum)] / [(q²+1)q²].
 for(let i=0n;i<q;i++){
  const s=2n*i+1n-q;
  for(const h of [s-1n,s+1n]){
   const M=C*q*(s-h),F=S*(q*q+h*s);
   const den=(q*q+1n)*q*q;
   // Each raw dot exceeds 3/(4q) in magnitude; dividing by sqrt(1+h²/q²)<=sqrt 2 preserves >1/(2q).
   if((M+F)*4n*q<=3n*den||(-M+F)*4n*q<=3n*den)throw Error("strict opposite projections");
   checked++;
  }
 }
}
console.log(checked);
