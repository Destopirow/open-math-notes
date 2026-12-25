'use strict';
// All certificates use integer arithmetic; no network, files or dependencies required.
// Unit-circle Fourier rows are discussed in the proof. The disk-node lemma also
// holds on the unit disk. Gaussian-integer disk grids allow exact tests.
function run() {
  const ok=(v,s)=>{if(!v) throw Error(s)};
  const add=([a,b],[c,d])=>[a+c,b+d], sub=([a,b],[c,d])=>[a-c,b-d];
  const mul=([a,b],[c,d])=>[a*c-b*d,a*d+b*c], times=([a,b],n)=>[n*a,n*b];
  const norm=([a,b])=>Math.max(Math.abs(a),Math.abs(b));
  let state=0x103c6e;const rnd=n=>{state=(Math.imul(1664525,state)+1013904223)>>>0;return (state>>>8)%n};
  const S=128, W=4096;
  const cases={mixtures:0,localizedQuadratic:0,affineDiscard:0,zeroMotion:0,partialClusters:0,nonzeroMeasured:0};
  let ratio1000=0;
  function moment(z,a,j) {let t=[0,0];for(let i=0;i<3;i++){let x=a[i];for(let l=0;l<j;l++)x=mul(x,z[i]);t=add(t,times(x,S**(2-j)))}return t}
  function check(z,y,w,wp,a,b) {
    const gaps=[[0,1],[1,2],[2,0]].map(([i,j])=>norm(sub(z[i],z[j])));
    let u=Math.min(...gaps),v=Math.max(...gaps);ok(u>0,'distinct');
    const m=Math.max(...a.map((x,i)=>norm(sub(x,b[i])))),
      eta=Math.max(...w.map((x,i)=>Math.abs(x-wp[i])*S+wp[i]*norm(sub(y[i],z[i])))),
      e=Math.max(...[0,1,2].map(j=>norm(sub(moment(z,a,j),moment(y,b,j)))));
    let rhs=e+eta*v, lhs=m*u*v;
    ok(Number.isSafeInteger(rhs)&&Number.isSafeInteger(lhs)&&lhs<=64*rhs,'three-node inequality');
    cases.mixtures++;if(eta===0)cases.zeroMotion++;
    if(wp.every(t=>t*v>=eta))cases.localizedQuadratic++;else cases.affineDiscard++;
    if(v>=4*u)cases.partialClusters++;if(e)cases.nonzeroMeasured++;
    if(rhs)ratio1000=Math.max(ratio1000,Math.floor(1000*lhs/rhs));
  }
  for(let n=0;n<12000;n++){
    const g=1+rnd(20),l=n%2?g+1+rnd(2*g):3*g+1+rnd(80-3*g);
    const z=[[-55,1],[-55+g,1+rnd(3)],[-55+l,1+rnd(3)]];
    let w=[W,W,W],wp=[W,W,W]; if(n%5<=1){let i=rnd(3);w[i]=1+rnd(12);wp[i]=Math.max(0,w[i]-(n%2));}
    let y=z.map(([x,t],i)=>{let d=n%7===0?0:(wp[i]<20?35:1+rnd(4));return [x+rnd(2*d+1)-d,t+rnd(2*d+1)-d]});
    let a=w.map(t=>[rnd(2*t+1)-t,rnd(t+1)-Math.floor(t/2)]);
    let b=wp.map((t,i)=>{let j=n%3===0?1:rnd(3)+1;return [Math.trunc(a[i][0]/j),Math.trunc(a[i][1]/j)]});
    if(n%9===0){a=[[g-l,0],[l,0],[-g,0]];b=[[0,0],[0,0],[0,0]];w=[W,W,W];wp=[W,W,W];}
    // use l1 envelopes to imply the true complex modulus bounds
    a=a.map(([x,t],i)=>Math.abs(x)+Math.abs(t)>w[i]?[x,0]:[x,t]);
    b=b.map(([x,t],i)=>Math.abs(x)+Math.abs(t)>wp[i]?[Math.sign(x)*Math.min(Math.abs(x),wp[i]),0]:[x,t]);
    ok(z.concat(y).every(([x,t])=>x*x+t*t<=S*S),'disk');check(z,y,w,wp,a,b);
  }
  // Degenerate opposite amplitudes are permitted even though enclosing masses are positive.
  for(let u=1;u<=16;u++)for(let v=2*u;v<=96;v+=u) {
    const z=[[0,0],[u,0],[v,0]], a=[[v-u,0],[-v,0],[u,0]];
    check(z,z,[W,W,W],[W,W,W],a,[[0,0],[0,0],[0,0]]);
  }
  let exactlyMatchedRelocations=0;
  for(const u of [1,2,4,8,12])for(const v of [25,40,60])for(let t=1;t<=100;t++) {
    if(t===u||t===v)continue;
    const z=[[0,0],[u,0],[v,0]],y=[[0,0],[u,0],[t,0]];
    const D=u*v*(v-u), a=[(t-u)*(t-v)*(v-u),-t*(t-v)*v,t*(t-u)*u].map(x=>[x,0]);
    const b=[[0,0],[0,0],[D,0]],w=a.map((x,i)=>Math.max(norm(x),norm(b[i])));
    for(const j of [0,1,2])ok(norm(sub(moment(z,a,j),moment(y,b,j)))===0,'exact moved-node alias');
    check(z,y,w,w,a,b);exactlyMatchedRelocations++;
  }
  const rem=(x,p)=>((x%p)+p)%p;const dist=(x,p)=>Math.min(rem(x,p),p-rem(x,p));
  const slopes=[[0,1,2],[0,-1,3],[0,2,5],[0,-3,4],[0,3,6]];
  let rotations=0, labels=0,partialCollision=0,packing=0,rankDistances=0;
  for(const a of slopes){const gaps=[Math.abs(a[0]-a[1]),Math.abs(a[0]-a[2]),Math.abs(a[1]-a[2])],A=Math.max(...gaps);
    for(const P of [251,509,1009]){
      for(let x=1;x<P;x++)for(const B of [2,3,6,9,18,41,82,147]) {
        const dist3=h=>Math.min(...gaps.map(t=>dist(t*x*h,P)));
        const v=dist3(1),aim=Math.min(P,B*v);let good=false;
        for(let h=1;2*h<=B;h++){labels++;let U=dist3(h);
          if(12*U>=aim && 12*U>=h*v){good=true;break}}
        ok(good,'simultaneous positive dilation');rotations++;if(Math.max(...gaps.map(t=>dist(t*x,P)))>=5*v)partialCollision++;
      }
      for(let x=1;x<P;x+=7)for(let K=1;K<=Math.min(55,Math.floor((P-1)/A));K+=4) {
        let G=P;for(let n=1;n<=A*K;n++)G=Math.min(G,dist(n*x,P));
        let ds=Array.from({length:K},(_,j)=>Math.min(...gaps.map(t=>dist(t*(j+1)*x,P)))).sort((u,v)=>u-v);
        ds.forEach((d,j)=>{ok(6*d>=(j+1)*G,'ordered packing');rankDistances++});packing++;
      }
    }
  }
  // Finite convergent lists: exactly compare E2(delta/B^2)<=R or <=2R
  // with existence of a q obeying each of the two component inequalities.
  const qlists=[[0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,2,3,2,1,73,1,1,1],[0,3,1,37,1,1,28,1],[0,1,2,80,1,2,3,1],[0,2,1,1,3,500,1]];
  const le=([a,b],[c,d])=>a*d<=c*b; const minF=arr=>arr.reduce((x,y)=>le(x,y)?x:y);
  let windows=0,passing=0,failing=0;
  for(const cf of qlists){
    let qPrev=1n,q=0n,qs=[];for(const a of cf){const next=BigInt(a)*q+qPrev;qPrev=q;q=next;if(q&&(!qs.length||q!==qs[qs.length-1]))qs.push(q)}
    for(let d=4;d<=40;d++)for(const bb of [2,3,5,9,17,33,65,129,257,513,1025]){
      let N=1n<<BigInt(d),B=BigInt(bb);
      const R=minF(qs.map(q=>[N+q*q,N*q]));
      const E=minF(qs.map(q=>[N*B*B+q*q*q,N*B*B*q]));
      let exists=qs.some(q=>le([1n,q],R)&&le([q*q,N*B*B],R));
      ok(!le(E,R)||exists,'window necessary');
      ok(!exists||le(E,[2n*R[0],R[1]]),'window sufficient');
      windows++;if(exists)passing++;else failing++;
    }
  }
  let coarse=0;for(let fine=2;fine<=255;fine++)for(let N=2;N<=fine;N++){
    // nearest fine-grid index is valid modulo fine; direct exact turn displacement
    for(let j=0;j<N;j++){let l=Math.floor((2*j*fine+N)/(2*N));ok(2*Math.abs(j*fine-l*N)<=N,'coarse to fine');coarse++}
  }
  return {mixtures:cases,exactlyMatchedRelocations,maxScaledRatio1000:ratio1000,gainRotations:rotations,incrementTrials:labels,partialCollisionRotations:partialCollision,packingFixtures:packing,orderedDistances:rankDistances,windowCases:windows,windowPassed:passing,windowFailed:failing,coarseResidues:coarse};
}
console.log(JSON.stringify(run(),null,2));
