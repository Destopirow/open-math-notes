"use strict";
/*
Only the proper-span P8/q=0 cases n=4,8,16. Direct character dot products
and XOR-space convolution; no contributor imports or butterfly transform.
*/
const check=(x,s)=>{if(!x)throw Error(s);};
const sum=a=>a.reduce((x,y)=>x+y,0);
const mod=(a,d)=>(a%d+d)%d;
function parity(x){let z=0;while(x){z^=1;x&=x-1;}return z;}
function choose(n,k){let x=1;for(let i=1;i<=k;i++)x=x*(n-i+1)/i;return x;}
function one(n){
  const W=256/n;
  let rho=1;while(mod(n*rho-49,3)!==0)rho++;
  const sMass=49,fMass=11,cMass=11,pMass=19;
  const zMass=(sMass-n*rho)/3, base=(2*W-fMass*rho)/3;
  check(Number.isInteger(zMass)&&Number.isInteger(base)&&zMass>=0,"folded actual masses");
  const sign=Array.from({length:n},(_,a)=>Int8Array.from({length:n},(_,b)=>1-2*parity(a&b)));
  const conv=(u,v)=>Array.from({length:n},(_,h)=>{
    let a=0;for(let x=0;x<n;x++)a+=u[x]*v[h^x];
    return a;
  });
  const pointMass=Array.from({length:n},(_,x)=>x===0?37:0);
  const quotientExterior=Array.from({length:n},(_,x)=>2*W+(x===0?27:0));
  const stats={Z:0,passesFactors:0,negativeOnlyF:0,nonintegralOnlyF:0,bothF:0,mixedRows:0,
    centralTries:0,mixedRowsWithSplit:0,mixedRowsWithoutSplit:0,anyNegative:0,anyNotDivisibleBy6:0,
    anyOddAfterAtom:0,negativeOnly:0,nondivisibleOnly:0,bothCentral:0,centralSurvivors:0,
    smallestResidual:null,largestResidual:null};
  const seenF=new Set,seenS=new Set,byZMultiset={};
  const Z=new Int16Array(n),fhat=new Int16Array(n);fhat[0]=fMass;
  function test(){
    stats.Z++;
    for(let b=1;b<n;b++){
      let m=0;const pat=sign[b];
      for(let x=0;x<n;x++)m+=pat[x]*Z[x];
      if(!(m===1||m===-1||m===3||m===-3||m===9||m===-9))return;
      fhat[b]=9/m;
    }
    stats.passesFactors++;
    const F=[];
    let neg=false, frac=false;
    for(let x=0;x<n;x++){
      let z=0;const pat=sign[x];
      for(let j=0;j<n;j++)z+=pat[j]*fhat[j];
      neg ||= z<0;frac ||= z%n!==0;
      F.push(z/n);
    }
    if(neg&&frac){stats.bothF++;return;}
    if(neg){stats.negativeOnlyF++;return;}
    if(frac){stats.nonintegralOnlyF++;return;}
    const S=Array.from(Z,z=>rho+3*z);
    check(sum(F)===11&&sum(S)===49,"actual F and S weights");
    check(F.every(f=>f<=W),"exterior counts cannot exceed a physical folded fibre");
    const directExterior=conv(F,S), normalizedExterior=conv(F,Z);
    for(let x=0;x<n;x++){
      check(directExterior[x]===quotientExterior[x],"true F*S exterior");
      check(normalizedExterior[x]===base+(x===0?9:0),"true F*Z norm");
    }
    stats.mixedRows++;
    seenF.add(F.join(","));seenS.add(S.join(","));
    const type=[...Z].sort((a,b)=>a-b).join(",");
    byZMultiset[type]=(byZMultiset[type]??0)+1;
    const minC=S.map(s=>s%2), maxC=S.map(s=>Math.min(s,W));
    // For these surviving n=4/8 exterior rows W≥32 exceeds total C/P; see check.
    check(W>=Math.max(cMass,pMass),"capacity observation");
    const suffixFloor=Array(n+1).fill(0),suffixCap=Array(n+1).fill(0);
    for(let j=n-1;j>=0;j--){
      suffixFloor[j]=suffixFloor[j+1]+minC[j];
      const largest=maxC[j]-mod(maxC[j]-minC[j],2);
      suffixCap[j]=suffixCap[j+1]+largest;
    }
    const C=new Int16Array(n),ff=conv(F,F);let before=stats.centralTries;
    function center(){
      stats.centralTries++;
      const P=S.map((s,x)=>(s-C[x])/2);
      check(sum(C)===cMass&&sum(P)===pMass&&P.every(p=>Number.isInteger(p)&&p>=0&&p<=W),
        "true C11 and P19 parity and mass");
      check(C.every(c=>c>=0&&c<=W),"C real folded count bounds");
      const pp=conv(P,P),pc=conv(P,C),cc=conv(C,C);
      const residual=pp.map((p,x)=>p+4*pc[x]+cc[x]+ff[x]-4*W-pointMass[x]);
      check(sum(residual)===6*63,"K0 mass63 exact, 37 term and central flat");
      const lo=Math.min(...residual), hi=Math.max(...residual);
      stats.smallestResidual=stats.smallestResidual===null?lo:Math.min(lo,stats.smallestResidual);
      stats.largestResidual=stats.largestResidual===null?hi:Math.max(hi,stats.largestResidual);
      const negative=lo<0, indiv=residual.some(k=>k%6!==0), odd=residual.some(k=>k%2!==0);
      if(negative)stats.anyNegative++;
      if(indiv)stats.anyNotDivisibleBy6++;
      if(odd)stats.anyOddAfterAtom++;
      if(negative&&indiv)stats.bothCentral++;
      else if(negative)stats.negativeOnly++;
      else if(indiv)stats.nondivisibleOnly++;
      else {stats.centralSurvivors++;check(sum(residual.map(x=>x/6))===63,"coarse K0 integer mass");}
    }
    function split(j,r){
      if(r<suffixFloor[j]||r>suffixCap[j]||mod(r-suffixFloor[j],2)!==0)return;
      if(j===n){check(r===0,"C mass done");center();return;}
      for(let c=minC[j];c<=maxC[j]&&c<=r;c+=2){C[j]=c;split(j+1,r-c);}
    }
    split(0,cMass);
    if(before===stats.centralTries)stats.mixedRowsWithoutSplit++;else stats.mixedRowsWithSplit++;
  }
  function comp(j,r) {
    if(j===n-1){Z[j]=r;test();return;}
    for(let z=0;z<=r;z++){Z[j]=z;comp(j+1,r-z);}
  }
  comp(0,zMass);
  check(stats.Z===choose(zMass+n-1,n-1),"weak composition completeness");
  check(stats.passesFactors===stats.negativeOnlyF+stats.nonintegralOnlyF+stats.bothF+stats.mixedRows,"mixed rejection partition");
  check(stats.centralTries===stats.negativeOnly+stats.nondivisibleOnly+stats.bothCentral+stats.centralSurvivors,"central rejection partition");
  return {n,W,rho,zMass,base,stats,distinctF:seenF.size,distinctS:seenS.size,byZMultiset};
}
const out=[4,8,16].map(one);
check(out.map(x=>[x.stats.mixedRows,x.stats.centralSurvivors].join("/")).join(",")==="52/0,8/0,0/0","requested exact finite layer");
console.log(JSON.stringify(out,null,2));
