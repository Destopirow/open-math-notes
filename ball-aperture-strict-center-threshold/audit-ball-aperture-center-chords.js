'use strict';
// node audit-ball-aperture-center-chords.js; no data or dependencies.
// Test exact packing inequalities (not Fourier/analytic regularity).
function ok(v,m){if(!v)throw Error(m);}
const A=4;    // squared radii in 1/16 units
let negative=0,singleton=0,multi=0,closed=0,openAt=0;
for(let R=1;R<=27;R++){
 const JJ=Math.floor(R/A),KK=Math.ceil(R/A)-1;
 for(let M2=1;M2<=R*R+(2*JJ+3)*A*A;M2++){
  const D=M2-R*R,lo=(2*KK+1)*A*A,hi=(2*JJ+1)*A*A;
  if(D<lo){
   const k=D<A*A?0:KK;
   // B2 doubled =2b^2. L doubled lies strictly within all open inequalities.
   const L2=k===0?Math.min(R*R,4*A*A,A*A-D):
      k*k*A*A+Math.min(R*R,(k+2)**2*A*A,(k+1)**2*A*A-D);
   const B2=2*R*R-L2;
   ok(0<B2&&B2<2*R*R,'transverse foot');
   for(let j=0;j<=k;j++)ok(B2+2*((2*j-k)*A)**2<2*R*R,'source node');
   for(let j=0;j<k;j++)ok(B2+2*((2*j-k+1)*A)**2<2*M2,'internal center');
   ok(B2+2*((k+1)*A)**2>2*M2,'exterior center');
   ok(B2+2*((k+2)*A)**2>2*R*R,'exterior node');
   negative++;if(k===0)singleton++;else multi++;
  }
  if(D>=lo){
   for(let b2=0;b2<=R*R;b2++){
    for(let s=0;s<2*A;s++){
     if(D===lo){
      const nodes=[];
      for(let x=s-2*A*(R+1);x<=R;x+=2*A)if(b2+x*x<R*R)nodes.push(x);
      if(nodes.length){
       const t=nodes[0],w=nodes.at(-1);
       // Allow an equality center to count as unobserved, so this is stronger
       // than rejection of strictly separated unpinned interior components.
       ok(b2+(t-A)**2<M2||b2+(w+A)**2<M2,'open threshold with open source');
       openAt++;
      }
     }
     if(D>hi){
      const nodes=[];
      for(let x=s-2*A*(R+1);x<=R;x+=2*A)if(b2+x*x<=R*R)nodes.push(x);
      if(nodes.length){
       const t=nodes[0],w=nodes.at(-1);
       ok(b2+(t-A)**2<M2||b2+(w+A)**2<M2,'closed threshold plus strict margin');
       for(let j=0;j+1<nodes.length;j++)ok(b2+(nodes[j]+A)**2<M2,'closed interior missing');
       closed++;
      }
     }
    }
   }
  }
 }
}
console.log(JSON.stringify({strictWitnesses:negative,singleton,multinode:multi,openThresholdChordTests:openAt,aboveClosedThresholdChordTests:closed}));
