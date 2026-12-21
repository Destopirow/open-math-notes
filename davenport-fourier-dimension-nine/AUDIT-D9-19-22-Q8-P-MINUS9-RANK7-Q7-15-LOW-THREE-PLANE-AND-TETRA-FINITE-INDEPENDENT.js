"use strict";
const I=n=>Array.from({length:n},(_,i)=>i), sum=a=>a.reduce((s,v)=>s+v,0);
function pop(x){let c=0;for(;x;x&=x-1)c++;return c;}
function literalConv(A,B,N){const y=Array(N).fill(0);for(const a of A)for(const b of B)y[a^b]++;return y;}
function local(N,A,w){
 const allowed={even:{},odd:{},oddCases:0}, examined={masks:0,toggles:0}, samples={};
 for(let mask=0;mask<1<<N;mask++){
  const B=I(N).filter(v=>mask>>v&1), v=literalConv(A,B,N);
  examined.masks++;
  if(B.length%2===0&&v.every(x=>x%2===0&&x<=2)){
   allowed.even[B.length]=(allowed.even[B.length]??0)+1;
   (samples["even"+B.length]??=[]).push(B);
  }
  if(B.length%2===1){
   if(v.filter(n=>n%2).length!==N/2 && N===8)throw Error("tetra odd parity is not complementary");
   if(N===4&&v.filter(n=>n%2).length!==4)throw Error("plane parity wrong");
   if(N===8&&I(N).some(u=>v[u]+v[u^w]!==B.length))throw Error("true omega pair does not partition");
   for(const t of I(N)){
    examined.toggles++;
    const load=v.map((x,i)=>x+Number(i===t)), K=load.map(x=>x%2);
    if(sum(K)!==3||K[t]!==0||load.some((x,i)=>x>2+3*K[i]))continue;
    allowed.odd[B.length]=(allowed.odd[B.length]??0)+1;allowed.oddCases++;
    (samples["odd"+B.length]??=[]).push({B,t,K});
   }
  }
 }
 if(N===8&&samples.even4.some(B=>B.some(t=>!B.includes(t^w))))throw Error("cost-zero fibre is not omega-periodic");
 const forks=[];
 if(N===8){
  for(const B of samples.even4){
   const bad=new Set();for(const a of B)for(const b of B)if(a!==b)bad.add(a^b);
   let maxima=0,large=0;for(let m=0;m<256;m++){
    const S=I(8).filter(v=>m>>v&1);
    if(S.some(x=>S.some(y=>x!==y&&bad.has(x^y))))continue;
    maxima=Math.max(maxima,S.length);if(S.length>2)large++;
   }
   forks.push({B,bad:[...bad].sort((a,b)=>a-b),maxima,large});
  }
 }
 return {N,A,examined,allowed,samples,forks};
}
function pairCaps(A){
 const bad=new Set();for(const a of A)for(const b of A)if(a!==b)bad.add(a^b);
 let max=0,three=0;
 for(let m=0;m<256;m++){
  const C=I(8).filter(v=>m>>v&1);
  if(C.some(x=>C.some(y=>bad.has(x^y))))continue;
  max=Math.max(max,C.length);if(C.length>2)three++;
 }
 return {bad:[...bad].sort((a,b)=>a-b),max,three};
}
function holeNormalized(){
 // Normalize ANY two distinct nonzero shifts of F2^5 by their real linear independence.
 // The labels of 8 actual cosets are 0,4,...,28.  Values are actual singletons or d=3 pairs.
 const hist={}, countByUnreachable={}, shiftMax={};let count=0, cases=0, noHole=0;
 for(let h=0;h<8;h++)for(let c=0;c<4;c++)for(let m=0;m<128;m++){
  const C=[4*h+c];let k=0;
  for(let i=0;i<8;i++)if(i!==h){const start=(m>>k&1)+4*i; C.push(start,start^3);k++;}
  const mask=new Uint8Array(32);for(const q of C)mask[q]=1;
  const shift=I(32).filter(q=>C.every(z=>!mask[q^z]));
  if(!shift.includes(1)||!shift.includes(2)||shift.includes(3))throw Error("bad disjoint-shift normal form");
  const hole=C[0]^3;
  const empty=I(32).filter(q=>!mask[q]&&shift.every(d=>!mask[q^d]));
  if(!empty.includes(hole))noHole++;
  count++;cases+=shift.length;
  hist[shift.length]=(hist[shift.length]??0)+1;
  countByUnreachable[empty.length]=(countByUnreachable[empty.length]??0)+1;
  if(!shiftMax[shift.length])shiftMax[shift.length]={C,shift,empty,hole};
 }
 return {count,cases,noHole,hist,countByUnreachable,shiftMax};
}
function finishRows(){
 const on=[],off=[],sOne=[];
 for(let q=0;q<3;q++)for(let z=0;z<3;z++){
  if(q+z===0)on.push([q,z]);
  if((q+z)%4===0)off.push([q,z]);
  if((q+z)%4===2&&z%2===1)sOne.push([q,z]);
 }
 const room=(f,k,delta)=>(16+3*k-4*f-delta)/2;
 const weights=[room(0,0,0),room(4,0,0),room(1,3,1)];
 // Plane same physical hole: the ordinary singleton translate is an indicator of actual occupancy <=2.
 let rEqA=0,rNeA=0, states=[0,0];
 for(let F=0;F<16;F++)if(pop(F)<=2){
  rEqA=Math.max(rEqA,4+pop(F));states[0]++;
  for(let X=0;X<16;X++)if(pop(X)<=3&&!(X&F)){rNeA=Math.max(rNeA,pop(F)+2*pop(X));states[1]++;}
 }
 return {on,off,sOne,mixedRoomGenericPlaneSingleton:weights,planeHoleBudget:[rEqA,rNeA],testedStates:states};
}
const t=Date.now(),plane=local(4,[0,1,2,3],0),tetra=local(8,[0,1,2,4],7), caps=pairCaps([0,1,2,4]),
 holes=holeNormalized(), rows=finishRows();
if(Object.keys(plane.allowed.even).join()!=="0,2"||Object.keys(plane.allowed.odd).join()!=="1"||
 Object.keys(tetra.allowed.even).join()!=="0,4"||Object.keys(tetra.allowed.odd).join()!=="1,3"||
 tetra.forks.some(x=>x.maxima!==2||x.large)||caps.max!==2||caps.three||
 holes.count!==4096||holes.noHole||rows.planeHoleBudget.join()!=="6,7"||
 rows.mixedRoomGenericPlaneSingleton.join()!=="8,0,10"||
 JSON.stringify(rows.off)!=="[[0,0],[2,2]]"||JSON.stringify(rows.sOne)!=="[[1,1]]")throw Error("audit mismatch");
const result={plane,tetra,caps,holes,rows,elapsedMs:Date.now()-t};
if(typeof module!=="undefined"&&module.exports)process.stdout.write(JSON.stringify(result)+"\n");
return result;