#!/usr/bin/env node
'use strict';
// Pure Node.js, no dependencies. Tests literal Pauwels--Gisin circuit (2),
// not the signed-cut identities in the proof. Coordinates: qubit 1 is LSB.
const i4=[[1,0],[0,1],[-1,0],[0,-1]], SMALL=new Set([1,7,8,10,11,16,17,23,24,26,27]);
function parity(x){let a=0;while(x){a^=1;x&=x-1}return a;}
function popcount(x){let a=0;while(x){a++;x&=x-1}return a;}
function code(n){
 let A=0,B=0;
 for(let j=2;j<=n-2;j++){if(j%2)B|=1<<(j-1);else A|=1<<(j-1);}
 return x=>x!==0 && !(parity(x&A)|parity(x&B));
}
function circuitCheck(n,support){
 const N=1<<n,msb=N>>1;
 // For each output z, slots (Re 1, Im 1, Re t, Im t), factor 2^{-(n+1)/2}.
 const amp=new Int32Array(4*N);
 for(let z=0;z<N;z++){
   const w=popcount(z),phase=(w+3+(z===0))&3,k=+support(z);
   for(let b=0;b<2;b++){
     let y=(z&(msb-1))|(b?msb:0),sgn=(z&msb)&&b?-1:1;
     for(let j=n;j>=2;j--)if(y&(1<<(j-1)))y^=1<<(j-2);
     amp[4*y+2*k]+=sgn*i4[phase][0];amp[4*y+2*k+1]+=sgn*i4[phase][1];
   }
 }
 for(let j=1;j<=n;j++)for(let P=0;P<3;P++){
   const e=1<<(j-1),re=[0,0,0],im=[0,0,0];
   for(let z=0;z<N;z++){
     const w=P===2?z:z^e,pc=P===0?[1,0]:P===1?[0,(z&e)?-1:1]:[(z&e)?-1:1,0];
     for(let a=0;a<2;a++)for(let b=0;b<2;b++){
       const zr=amp[4*z+2*a],zi=amp[4*z+2*a+1],wr=amp[4*w+2*b],wi=amp[4*w+2*b+1];
       const ar=zr*wr+zi*wi,ai=zi*wr-zr*wi,k=1+a-b;
       re[k]+=ar*pc[0]-ai*pc[1];im[k]+=ai*pc[0]+ar*pc[1];
     }
   }
   const s=(P===1&&j===n)?-2:2;
   if(re[0]!==s||re[1]!==0||re[2]!==s||im.some(x=>x!==0))throw Error(JSON.stringify({n,j,P,re,im}));
 }
 return 3*n;
}
let r=[];
for(let n=5;n<=17;n+=2)r.push([n,circuitCheck(n,n===5?x=>SMALL.has(x):code(n))]);
console.log(JSON.stringify({tests:r,pauliPolynomials:r.reduce((a,z)=>a+z[1],0),coefficientRing:'Gaussian integers',normalization:'divide by 2^(n+1)'}));