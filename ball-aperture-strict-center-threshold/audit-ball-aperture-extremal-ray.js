'use strict';
function ck(v){if(!v)throw Error('extremal ray regression');}
const A=8,F=r=>(2*Math.floor(r/A)+1)*A-r;
let integers=0,totalCenters=0;
for(let r=0;r<=256;r++){
  const j=Math.floor(r/A),s=r-j*A;
  ck(0<=s&&s<A&&r-2*(j+1)*A < -r);
  let max=0;
  for(let i=0;i<=j;i++){max=Math.max(max,Math.abs(r-(2*i+1)*A));totalCenters++;}
  ck(max===F(r));
  if(s===0){integers++;ck(F(r)===(j+1)*A);if(r>0)ck(F(r)-F(r-1)===2*A-1);}
}
for(let R=1;R<=256;R++){const J=Math.floor(R/A);
 const a=Array.from({length:R+1},(_,r)=>F(r));
 ck(Math.max(...a)===(J+1)*A&&a[J*A]===(J+1)*A);
 const d=R*R+(2*J+1)*A*A-((J+1)*A)**2;
 ck(d===R*R-(J*A)**2);
}
ck(17/8>2&&289n<336n);
console.log(JSON.stringify({actualRadiusTests:257,exactIntegers:integers,totalCenters,upperRadiusTests:256}));
