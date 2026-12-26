'use strict';
function rootWidthAudit(){
 const widths={}, parity=(n)=>{let z=0;for(;n;n>>=1)z+=n&1;return z};
 for(let w=0;w<=12;w++){const a=new Set();for(let k=0;k<=12;k++)for(let s=0;s<=39;s++){let p=12-2*k,q=39-2*s;if(p*p+p*q+q*q===85-6*w)a.add(Math.abs(p));}widths[w]=Array.from(a).sort((a,b)=>a-b)}
 const counts={total:0,rankDeficient:0,weightFive:0,zeroCoordinate:0,survivors:0};let sizes=new Set();
 for(let n0=0;n0<=12;n0++)for(let n1=0;n1+n0<=12;n1++)for(let n2=0;n2+n1+n0<=12;n2++){
 let ns=[n0,n1,n2,12-n0-n1-n2];counts.total++;
 const labels=ns.flatMap((n,j)=>Array(n).fill(j));let span=new Set([0]);for(const x of labels)for(const y of [...span])span.add(x^y);
 if(span.size<4){counts.rankDeficient++;continue}
 let hist=Array(13).fill(0),cover=0,words=0;
 for(let u=0;u<4096;u++){let check=0;for(let j=0;j<12;j++)if(u&(1<<j))check^=labels[j];if(check===0){hist[parity(u)]++;cover|=u;words++}}
 if(words!==1024)throw Error("dimension");if(hist[5]){counts.weightFive++;continue}if(cover!==4095){counts.zeroCoordinate++;continue}
 counts.survivors++;let bins=ns.filter(Boolean).sort((a,b)=>a-b);if(ns[0]||bins.length!==2||bins[0]<2)throw Error("bad surviving bins");sizes.add(bins.join("+"));
 }
 let matchingCount=0, fiveWidths=new Set();
 function enumerate(remaining,chosen){if(chosen.length===5){let m=chosen.reduce((a,b)=>a|b,0);for(let i=0;i<5;i++)for(let j=0;j<i;j++)if(Math.abs(12-2*parity(chosen[i]^chosen[j]))!==4)throw Error("pair width");fiveWidths.add(Math.abs(12-2*parity(m)));matchingCount++;return}if(remaining.length<2*(5-chosen.length))return;let [i,...tail]=remaining;enumerate(tail,chosen);for(let j=0;j<tail.length;j++)enumerate(tail.filter((_,k)=>j!==k),[...chosen,(1<<i)|(1<<tail[j])]);}
 enumerate(Array.from({length:12},(_,i)=>i),[]);return {widths,counts,sizes:[...sizes].sort(),matchingCount,fivePhysicalWidths:[...fiveWidths]};
}
console.log(JSON.stringify(rootWidthAudit(),null,2));
