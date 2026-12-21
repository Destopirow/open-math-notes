"use strict";
// node audit.js -- standalone independent finite rank-seven h1/h2/h3/h4/h6 verifier.
function audit() {
 const started=Date.now(), classes=[1,2,3,4,6], pc=x=>{let s=0;while(x){x&=x-1;s++;}return s;};
 const par=x=>pc(x)&1, m4=x=>(x%4+4)%4, r=n=>Array.from({length:n},(_,i)=>i), chars=r(256);
 const ck=(ok,s)=>{if(!ok)throw Error(s);}, add=(m,key)=>m[key]=(m[key]||0)+1;
 const P=[-17,-13,-9,-5,-1,3,7,11,15]; const cvals=[-6,-4,-2,0,2,4,6];
 const fvals=r(17).map(x=>2*x-16);
 const sq=x=>x*x;
 function scalar(w,p,c,f){return sq(p+c)+2*p*c+sq(f)===85-12*w;}
 // Equivalent expanded physical scalar: (2p+c)^2+f^2−3p^2=85−12w.
 const rows=r(9).map(w=>P.flatMap(p=>cvals.flatMap(c=>fvals.filter(f=>scalar(w,p,c,f)).map(f=>[p,c,f]))));
 const phaseAux=rows.map(A=>r(4).map(q=>{
   const R=A.filter(([,c,f])=>m4(c)===m4(6-2*(q>>1))&&m4(f)===2*(q&1));
   return R.reduce((m,v)=>Math.min(m,sq(v[2])),Infinity);
 }));
 function w_of(x,K){return K.reduce((s,k)=>s+par(x&k),0);}
 function signature(x,K){return K.reduce((s,k,i)=>s|(par(x&k)<<i),0);}
 const hist={}, stage={};
 for(const h of classes){
   const K=[1,2,4,8,16,32,64,(1<<h)-1], wt=chars.map(x=>w_of(x,K)), actualXor=K.reduce((x,k)=>x^k,0);
   const zeroSpace=chars.filter(x=>wt[x]===0), t=zeroSpace[1], survive=[], eliminated={};
   ck(zeroSpace.join()==="0,128","rank-seven actual evaluation kernel");
   for(const u of chars){
    let energy=256, anti=0;
    for(const x of chars.slice(1)){
     const b=par(x&(u^actualXor)), a=par(x&u);
     const z=phaseAux[wt[x]][2*a+b];energy+=z;if(b)anti+=z;
    }
    const failT=energy>4096,failA=anti>2048;
    if(failT||failA)add(eliminated,(!Number.isFinite(energy)?"noScalar/":"")+(failT?"total":"")+(failA?"anti":""));
    else survive.push({u,omegaF:u^actualXor,energy,anti});
   }
   ck(survive.length===1&&survive[0].u===actualXor,"the sole physical XOR tap survivor");
   const twins={};
   for(const x of chars)if(wt[x]===7){
     const key=255^signature(x,K); ck(pc(key)===1,"true one-omission evaluation code");(twins[key]??=[]).push(x);
     ck(rows[7].filter(([,c,f])=>m4(c)===m4(6-2*par(x&actualXor))&&m4(f)===0).every(([,c,f])=>f===0),"balanced w7");
   }
   const pairs=Object.values(twins), a=pairs.map(v=>v[0]);
   ck(pairs.every(v=>v.length===2&&(v[0]^v[1])===t),"both ambient lifts of each true omission");
   for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length;j++)ck(wt[a[i]^a[j]]===2&&wt[a[i]^a[j]^t]===2,"each real pair including both lifts");
   const dirs=[t,...a.slice(1).map(x=>a[0]^x)], free=chars.filter(y=>dirs.every(x=>!par(x&y)));
   ck(free.length===256/2**a.length,"size of actual simultaneous affine level sets");
   if(h===3)ck(wt[a.reduce((s,x)=>s^x,0)]===4,"genuine four-way omission sum has weight 4");
   stage[h]={K,actualXor,t,survive,eliminated,twins,dirs,physicalCellCapacity:free.length,
     fourWay:h===3?a.reduce((s,x)=>s^x,0):null};
   for(const w of [0,2,4,7]){
    const a=par(actualXor&wt.findIndex(k=>k===w));
    const local=rows[w].filter(([,c,f])=>m4(c)===m4(6-2*a)&&m4(f)===0);
    // Compare residues via actual any weight-w character: parity of its feedback is parity(w).
    if(local.length){
     const here={};
     for(const [p,c,f] of local)(here[c]??=new Set()).add(f);
     const canon=JSON.stringify(Object.fromEntries(Object.entries(here).map(([k,v])=>[k,[...v].sort((a,b)=>a-b)])));
     if(hist[w]!==undefined)ck(hist[w]===canon,"local scalar table depends only on actual w parity");
     hist[w]=canon;
    }
   }
 }
 const tab=Object.fromEntries(Object.entries(hist).map(([k,v])=>[k,JSON.parse(v)]));
 const fs=(w,c)=>tab[w][c]??[];
 const ts=new Set(rows[0].filter(([,c,f])=>m4(c)===2&&m4(f)===0).map(([,c,f])=>Math.abs(f)+"/"+Math.abs(c)));
 ck([...ts].sort().join()==="12/6,4/2","physical split magnitudes");
 // Compute balanced product sums exactly via intersections of the two same-mass plus-label subsets.
 function balanced(n){
  const half=n/2, plus=r(1<<n).filter(x=>pc(x)===half), possible=new Set();
  for(const a of plus)for(const b of plus)possible.add(n-2*pc(a^b));
  return [...possible].sort((a,b)=>a-b);
 }
 const [b2,b6,b10]=[2,6,10].map(balanced), split14_2=[];
 for(const ca of [-6,6])for(const cb of [-6,6])for(const f of fs(2,ca))for(const g of fs(2,cb))if(b2.includes((f-g)/2))split14_2.push([ca,cb,f,g]);
 ck(split14_2.length===0,"14/2 cannot share the actual C side");
 const signedPairs=[];
 for(const u of [-4,-2,0,2,4])for(const v of [-2,0,2]){
  for(const f of fs(2,u+v))for(const g of fs(2,u-v)){
   if(b10.includes((f+g)/2)&&b6.includes((f-g)/2))signedPairs.push({C4:u,C2:v,f,g,F10:(f+g)/2,F6:(f-g)/2});
  }
 }
 ck(signedPairs.length===8&&signedPairs.every(s=>Math.abs(s.C4)===4&&Math.abs(s.C2)===2&&Math.abs(s.F10)===10&&Math.abs(s.F6)===2&&Math.sign(s.F6)*Math.sign(s.F10)===Math.sign(s.C4)*Math.sign(s.C2)),"simultaneous pair saturation and relative signs");
 for(const h of [1,4,6])ck(stage[h].physicalCellCapacity<10,"simultaneous level set cap on actual F10");
 let h3combinations=0,h3physical=0;
 for(const u of [-4,4])for(const v of [-2,2])for(const f of [-10,10])for(let b=-6;b<=6;b+=2){
   h3combinations++;
   if(fs(4,u+v).includes(f+b)&&fs(4,u-v).includes(f-b))h3physical++;
 }
 ck(h3physical===0,"h3 simultaneous true w4 pair impossible");
 function comps(n,k){if(k===1)return [[n]];const q=[];for(let i=0;i<=n;i++)for(const p of comps(n-i,k-1))q.push([i,...p]);return q;}
 function wal(A,x){return A.reduce((s,v,i)=>s+(par(x&i)?-v:v),0);}
 const h2=stage[2], [t,w1,w2]=h2.dirs;
 const X=[0,w1,w2,w1^w2,t,t^w1,t^w2,t^w1^w2];
 const wx=X.map(x=>w_of(x,h2.K));
 ck(wx.join()==="0,2,2,2,0,2,2,2","true common h2 quotient weights");
 const shapeCount={}, clauses={};
 let probes=0,allMargins=0,retainedF=0,positiveP=0;
 const obstruction=[], minimumHistogram={};
 for(let a=0;a<8;a++)for(let b=0;b<8;b++)if((a^b)&4){
   probes++;
   const C=r(8).map(i=>(i===a?4:0)+(i===b?2:0)), cw=r(8).map(x=>wal(C,x));
   for(const fSmall of comps(6,4)){
    allMargins++;
    const F=[10,0,0,0,...fSmall], fw=r(8).map(x=>wal(F,x));
    // Require actual output from the common signed pair proof before scalar feasibility.
    if(r(3).some(j=>{
     const x=j+1, y=x^4;
     return ![x,y].every(i=>(Math.abs(cw[i])===6&&Math.abs(fw[i])===12)||(Math.abs(cw[i])===2&&Math.abs(fw[i])===8));
    }))continue;
    // The F signs are actual Walsh outputs from the physical candidate; each C/F phase must match its true coefficient.
    const options=r(8).map((i)=>i?P.filter(p=>scalar(wx[i],p,cw[i],fw[i])):[19]);
    if(options.some(v=>!v.length))continue;
    retainedF++;add(shapeCount,F.join("/"));
    ck(fSmall.every((s,i)=>s===1+2*(i===((a^b)&3))),"independently reconstructed pinned relative F6 phase");
    const q=[];
    function enumerate(j){
      if(j<8){for(const p of options[j]){q[j]=p;enumerate(j+1);}return;}
      const num=r(8).map(x=>wal(q,x)), ok=num.every(s=>s>=0&&s%8===0);
      if(ok)positiveP++;add(minimumHistogram,Math.min(...num)/8);
      add(clauses,num.map(z=>z<0?"<0":(z%8?"/8":"ok")).join("/"));
      obstruction.push({a,b,C,F,p:[...q],numerators:num,ok});
    }
    enumerate(0);
   }
 }
 ck(probes===32&&retainedF===32&&obstruction.length===32&&positiveP===0,"h2 exact coarse obstruction");
 return {scope:classes,tap:stage,table:tab,balanced:{b2,b6,b10},split14_2,signedPairs,h3combinations,h3physical,
  quotient:{wx,probes,allMargins,retainedF,shapeCount,clauses,minimumHistogram,signedRows:obstruction.length,positiveP,obstruction},milliseconds:Date.now()-started};
}
if(typeof process!=="undefined"&&process.versions?.node)console.log(JSON.stringify(audit(),null,2));
