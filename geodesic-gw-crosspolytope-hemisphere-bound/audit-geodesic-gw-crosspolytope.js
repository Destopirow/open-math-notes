"use strict";
const check=(a,m)=>{if(!a)throw Error(m)};
const bits=a=>{let z=0;while(a){z+=a&1;a>>=1}return z;};
const polys=[[1,0,0,0],[0,1,0,0],[-1,0,2,0],[0,-3,0,4]];
const eval2=p=>p.reduce((a,x,j)=>a+x*2**(3-j),0); // 8 P(1/2)
const expect=[[-2,0,6,4],[2,4,-2,-4],[2,-4,-2,4],[-2,0,6,-4]];
let walsh=0;
for(let w=0;w<8;w++){
  const sign=x=>bits(x&w)%2?-1:1;
  for(let r=0;r<8;r++){
    let p=[0,0,0,0];
    for(let s=0;s<8;s++){
      const e=polys[bits(r^s)];
      for(let j=0;j<4;j++)p[j]+=sign(s)*e[j];
    }
    check(p.every((x,j)=>x===sign(r)*expect[bits(w)][j]),"Walsh row");
    walsh++;
  }
}
check(expect.map(eval2).join(",")==="0,24,0,-8","exact k=3 spectrum");
let comparison=0;
for(const k of [2,3,4,5,6,7,8]){
  for(let s=0;s<(1<<k);s++)for(let t=0;t<(1<<k);t++){
    let sep=0;
    for(let i=0;i<k;i++)for(let b=0;b<2;b++)
      sep+=((s>>i&1)===b)!==((t>>i&1)===b)?1:0;
    check(sep===2*bits(s^t),"cut mass");
    comparison++;
  }
}
const cuts=[[1,1],[1,-1],[-1,1],[-1,-1]];
const labels=[[0,1],[0,-1],[1,1],[1,-1]];
let quadrant=0;
for(let q=0;q<4;q++){
  const [i,b]=labels[q], sign=(s)=>s[i]*b;
  let x=sign(cuts[0]),y=sign(cuts[1]);
  check(sign(cuts[2])===-y&&sign(cuts[3])===-x,"complement");
  for(const [j,c] of labels){
    const q2=labels.findIndex((z)=>z[0]===j&&z[1]===c);
    const dd=(x!==cuts[0][j]*c?1:0)+(y!==cuts[1][j]*c?1:0);
    check(dd===(i===j?(b===c?0:2):1),"quadrant Hamming metric");
    quadrant++;
  }
}
console.log(JSON.stringify({walshRowIdentities:walsh,k3Eigenvalues:"0 (4×), 3 (3×), −1 (1×)",cutHammingCases:comparison,quadrantPairCases:quadrant}));
