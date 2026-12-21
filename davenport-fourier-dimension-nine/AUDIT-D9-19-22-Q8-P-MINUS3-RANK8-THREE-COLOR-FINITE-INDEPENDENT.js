"use strict";
// Three finite projected inlets only; author code is not loaded.
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const must=(b,m)=>{if(!b)throw Error(m);};
const sum=a=>a.reduce((x,y)=>x+y,0);
function sign(x){let z=1;for(;x;x&=x-1)z=-z;return z;}
function make(n){
  const M=Array.from({length:n},(_,i)=>Int8Array.from({length:n},(_,j)=>sign(i&j)));
  function dot(a,b){let v=0;for(let i=0;i<n;i++)v+=a[i]*b[i];return v;}
  const hat=a=>M.map(m=>dot(a,m));
  function xor(u,v){
    const R=Array(n).fill(0);
    for(let i=0;i<n;i++)if(u[i])for(let j=0;j<n;j++)if(v[j])R[i^j]+=u[i]*v[j];
    return R;
  }
  return {M,dot,hat,xor};
}
// Quotient positions come from the physical vertices in the problem statement.
function physical(n,m0,positions){
  const F=Array(n).fill(0);F[0]=m0;
  for(const p of positions)F[p]++;
  must(sum(F)===11,"F11");
  return F;
}
function assertExterior(S,K,F,xor){
  const n=K.length, base=512/n, c=xor(F,S);
  must(sum(S)===52&&sum(K)===20&&c.every((u,j)=>u===base+3*K[j]),"literal quotient exterior");
}
function highColor(){
  const n=16, F=physical(n,6,[1,2,4,8,15]),{M,hat,xor}=make(n),f=hat(F);
  const modes=f.flatMap((v,i)=>i>0&&v===3?[i]:[]);
  must(modes.length===5&&f.slice(1).filter(x=>x===7).length===10&&modes.reduce((a,b)=>a^b)===0,"physical five-colour characters");
  const count={rawCoefficientTuples:0,validK:0,oddOK:0,nonnegativeQ:0,centerOK:0,
    negativeResidual:0,nondivisibleResidual:0,bothResidual:0,oddHistogram:{},magnitudes:{}};
  const u=[],wanted=[-20,-12,-4,4,12,20],ff=xor(F,F);
  function candidate(){
    count.rawCoefficientTuples++;
    const K=M.map(m=>(20+modes.reduce((z,k,i)=>z+u[i]*m[k],0))/16);
    if(K.some(k=>!Number.isInteger(k)||k<0))return;
    count.validK++;
    const S=K.map(k=>k+2), base=S.map(s=>s%2), mass=sum(base);
    assertExterior(S,K,F,xor);
    const mag=u.map(Math.abs).sort((a,b)=>a-b).join(",");
    count.magnitudes[mag]=(count.magnitudes[mag]??0)+1;
    count.oddHistogram[mass]=(count.oddHistogram[mass]??0)+1;
    if(mass>8)return;
    must(mass===6,"every retained A parity uses six units");
    count.oddOK++;
    for(let j=0;j<n;j++){
      const A=base.slice();A[j]+=2;
      const Q=S.map((s,i)=>(s-A[i])/2);
      if(Q.some(x=>x<0||!Number.isInteger(x)))continue;
      must(sum(A)===8&&sum(Q)===22,"physical A8/Q22");
      count.nonnegativeQ++;
      const AA=xor(A,A),AQ=xor(A,Q),QQ=xor(Q,Q);
      const T=AA.map((x,i)=>x+4*AQ[i]+QQ[i]+ff[i]-64-(i===0?37:0));
      must(sum(T)===6*52,"physical center mass after 37 atom");
      const neg=T.some(z=>z<0),bad=T.some(z=>z%6!==0);
      if(!neg&&!bad)count.centerOK++;
      if(neg)count.negativeResidual++;
      if(bad)count.nondivisibleResidual++;
      if(neg&&bad)count.bothResidual++;
    }
  }
  function dfs(i){
    if(i===5){candidate();return;}
    for(const z of wanted){u[i]=z;dfs(i+1);}
  }
  dfs(0);
  must(eq([count.validK,count.oddOK,count.nonnegativeQ,count.centerOK],[96,80,1280,0]),"high finite replay");
  return {F,modes,f,count};
}
function compositions(n,k){
  const result=[],x=Array(n).fill(0);
  function rec(i,m){if(i===n-1){x[i]=m;result.push(x.slice());return;}
    for(let z=0;z<=m;z++){x[i]=z;rec(i+1,m-z);}
  }
  rec(0,k);return result;
}
const rowOptions = Array.from({length:21},(_,r)=>compositions(4,r));
function tables(rowMarg,colMarg,visit){
  const co=colMarg.slice(), table=Array(4);let num=0;
  function rows(i){
    if(i===3){if(sum(co)!==rowMarg[3])return;
      table[3]=co;visit(table);num++;return;
    }
    for(const row of rowOptions[rowMarg[i]]){
      if(row.some((v,j)=>v>co[j]))continue;
      for(let j=0;j<4;j++)co[j]-=row[j];
      table[i]=row;rows(i+1);
      for(let j=0;j<4;j++)co[j]+=row[j];
    }
  }
  rows(0);return num;
}
function evalJoint(F){
  const n=F.length,{M,dot,hat,xor}=make(n),f=hat(F);
  must(f.every(q=>q%2!==0),"every real F character is odd & nonzero");
  const sh=new Int32Array(n);sh[0]=52;
  const stats={K:0,divisibility:0,val3:0,inverseInteger:0,nonnegativeS:0,notBelowA8:0,parityAtMost8:0,oddHistogram:{}},examples=[];
  function take(K){
    stats.K++;
    for(let a=1;a<n;a++){
      const v=3*dot(K,M[a]);if(v%f[a]!==0)return;sh[a]=v/f[a];
    }
    stats.divisibility++;
    for(let a=1;a<n;a++)if(f[a]%3===0&&sh[a]%3===0)return;
    stats.val3++;
    const S=hat(sh).map(x=>x/n);
    if(S.some(x=>!Number.isInteger(x)))return;
    stats.inverseInteger++;
    if(S.some(x=>x<0))return;
    stats.nonnegativeS++;
    assertExterior(S,K,F,xor);
    const odd=S.reduce((z,x)=>z+(x%2),0);
    stats.oddHistogram[odd]=(stats.oddHistogram[odd]??0)+1;
    if(odd===8)stats.notBelowA8++;
    if(odd<=8)stats.parityAtMost8++;
    if(examples.length<2)examples.push({K:K.slice(),S,odd});
  }
  return {f,take,stats,examples};
}
function twoColoops(){
  const F=physical(16,6,[1,2,4,8,12]), E=evalJoint(F),C=make(4),margins=[];
  let total=0;
  for(const rr of rowOptions[20]){
    const s=C.hat(rr);
    if(![6,12].includes(Math.abs(s[1]))||![6,12].includes(Math.abs(s[2]))||![0,14].includes(Math.abs(s[3])))continue;
    const count=tables(rr,[5,5,5,5],t=>{
      const K=Array.from({length:16},(_,i)=>t[i%4][i>>2]);
      E.take(K);
    });
    total+=count;margins.push({rr,s,count});
  }
  must(total===E.stats.K&&total===74976&&E.stats.nonnegativeS===0,"true two-coloop replay");
  return {F,f:E.f,stats:E.stats,margins};
}
function permute(a){
  const out=[];
  function p(v,r){if(!r.length){out.push(v);return;}
    for(let i=0;i<r.length;i++)p(v.concat(r[i]),r.slice(0,i).concat(r.slice(i+1)));
  }
  p([],a);return out;
}
function oneColoop(){
  const F=physical(32,4,[1,2,4,6,8,16,24]), E=evalJoint(F),
    light=permute([0,1,2,3]).map(p=>p.map(i=>Array.from({length:4},(_,j)=>+(i===j))));
  must(light.length===24,"24 actual permutation halves");
  const heavy=tables([4,4,4,4],[4,4,4,4],a=>{
    const K=Array(32).fill(0);
    for(let j=0;j<16;j++)K[2*j]=a[j%4][j>>2];
    for(const q of light){
      for(let j=0;j<16;j++)K[2*j+1]=q[j%4][j>>2];
      E.take(K);
    }
  });
  const s=E.stats;
  must(heavy===10147&&heavy*24===s.K&&s.K===243528&&s.nonnegativeS===384&&s.parityAtMost8===0,"true joint one-coloop replay");
  return {F,f:E.f,heavy,light:light.length,stats:s,examples:E.examples};
}
console.log(JSON.stringify({highColor:highColor(),twoColoops:twoColoops(),oneColoop:oneColoop()},null,2));
