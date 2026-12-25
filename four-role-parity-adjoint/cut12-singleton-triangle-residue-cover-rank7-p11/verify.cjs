// node verify.cjs. Checks only the finite four-site arithmetic in the proof; no group search.
function pop(mask){let n=0;for(;mask;mask&=mask-1)n++;return n}
function ind(i){return Number(i%3!==0)}
function solve(){
  const minOdd=Array.from({length:5},()=>Array(5).fill(5));
  for(let A=0;A<16;A++)for(let D=0;D<16;D++){
    const a=pop(A),d=pop(D);let odd=0;
    for(let t=0;t<4;t++){
      const X=a-((A>>t)&1),Y=(D>>t)&1;
      odd+=(X+Y)%2;
    }
    minOdd[a][d]=Math.min(minOdd[a][d],odd);
  }
  const slack=[];
  for(let a=0;a<=4;a++){
    slack[a]=[];
    for(let d=0;d<=4;d++){
      const k=Math.abs((a%2?4-a:a)-d);
      if(k!==minOdd[a][d])throw Error('minimum parity failed');
      const s=2*a*d+3*k-a-d-2*(ind(a)+ind(d));
      if(s<0)throw Error('local charge failed');
      slack[a][d]=s;
    }
  }
  // Worst-case complement of the nonzero cosets, using even the relaxed 0<=a0,d0<=4.
  const m=11,n=11,e=12;
  const nonoriginBound=Math.floor((3*e-m-n+2)/2);
  let best=0,maxProduct=0;
  for(let a0=0;a0<=4;a0++)for(let d0=0;d0<=4;d0++){
    const sum=nonoriginBound-a0*(1+d0)+ind(1-a0)+ind(d0);
    best=Math.max(best,sum);
    for(let h=0;h<=sum;h++)maxProduct=Math.max(maxProduct,h*(sum-h));
  }
  if(maxProduct>=32)throw Error('not excluded');
  return {pairsOfFourBitMasks:256,minimumOddSites:minOdd,localChargeSlack:slack,
    nonoriginResidueBudget:nonoriginBound,largestRelaxedSupportSum:best,
    largestRelaxedCover:maxProduct,quotientSize:32};
}
console.log(JSON.stringify(solve(),null,2));
