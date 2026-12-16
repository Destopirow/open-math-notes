"use strict";
// BigInt diagnostic for the signed projected identities. Coordinates below
// are multiplied by the Pythagorean norm of the selected directional vector.
const assert=(b,msg)=>{if(!b)throw Error(msg)};
const abs=x=>x<0n?-x:x;
const X=[[-1n,-1n],[-1n,1n],[1n,-1n],[1n,1n],[0n,0n]];
const U=[[1n,0n,1n],[0n,1n,1n],[-1n,0n,1n],[0n,-1n,1n],
 ...[[3n,4n,5n],[4n,3n,5n],[5n,12n,13n],[8n,15n,17n]].flatMap(([a,b,c])=>
 [[a,b,c],[a,-b,c],[-a,b,c],[-a,-b,c]])];
const W=4n;
let count=0,outside=0,unit=0,duplicateProjection=0,tightMoment=0;
for(const [a,b,norm] of U){
 assert(a*a+b*b===norm*norm,"nonunit direction");
 ++unit;
 const y=X.map(([x,z])=>a*x+b*z);
 const H=abs(a)+abs(b);
 const edges=[...new Set([-H,H,...y].map(Number))].sort((x,z)=>x-z).map(BigInt);
 for(let u=-2n;u<=3n;u++)for(let v=-2n;v<=3n;v++)
 for(let r=-2n;r<=3n;r++)for(let s=-2n;s<=3n;s++){
  const w=[u,v,r,s,W-u-v-r-s];
  let pair=0n, M1=0n,M2=0n;
  for(let i=0;i<y.length;i++){
   M1+=w[i]*y[i]; M2+=w[i]*y[i]*y[i];
   for(let j=0;j<y.length;j++)pair+=w[i]*w[j]*abs(y[i]-y[j]);
  }
  let D4=0n, cumulative=0n, second=0n, nonprob=false;
  for(let k=0;k<edges.length-1;k++){
   const L=edges[k],R=edges[k+1];
   const c=y.reduce((sum,z,i)=>sum+(z<=L?w[i]:0n),0n);
   const v=2n*c-W;
   D4+=(R-L)*v*v;
   cumulative+=(R-L)*c;
   second+=(R*R-L*L)*v;
   if(c<0n||c>W)nonprob=true;
  }
  assert(2n*pair===2n*H*W*W-D4,"energy identity");
  assert(M1===H*W-cumulative,"first moment identity");
  assert(2n*(M2-H*H*W)===-second,"second moment identity");
  assert(3n*(M2-H*H*W)**2n<=2n*H**3n*D4,"Cauchy-Schwarz");
  ++count;if(nonprob)++outside;
  if(new Set(y.map(String)).size<y.length)++duplicateProjection;
  if(second===0n)++tightMoment;
 }
}
console.log({unit,cases:count,nonprobabilityCDFs:outside,duplicateProjection,tightMoment});
// A rational subsidiary gap: pi>3 gives variance>1/18 and sqrt(2)<3/2
// gives the multiplier>3/8, hence the displayed gap exceeds 1/48.
assert(1n*48n*3n===1n*18n*8n,"rational simplification");
