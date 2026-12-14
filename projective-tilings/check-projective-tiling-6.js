'use strict';

// Run with: node check-projective-tiling-6.js
// F_4 uses polynomial basis 1,T with T^2=T+1.
function field(q) {
  const add = (a,b) => q===4 ? a^b : (a+b)%q;
  const mul = (a,b) => {
    if(q!==4) return (a*b)%q;
    let c = 0;
    for(;b;b>>=1) {
      if(b&1) c^=a;
      a<<=1;
      if(a&4) a^=7;
    }
    return c;
  };
  const neg = Array.from({length:q},(_,a)=>{
    for(let b=0;b<q;b++) if(add(a,b)===0) return b;
  });
  const inv = Array.from({length:q},(_,a)=>{
    for(let b=0;b<q;b++) if(mul(a,b)===1) return b;
  });
  return {add,mul,neg,inv};
}
function check(q,n) {
  const {add,mul,neg,inv}=field(q), lambda=2;
  const A=Array.from({length:q},(_,i)=>i);
  const power=Array.from({length:n},(_,i)=>q**i);
  const id=v=>v.reduce((s,x,i)=>s+x*power[i],0);
  const vecs=(d,visit)=>{
    const a=Array(d).fill(0);
    function go(i) {
      if(i===d) {visit(a);return;}
      for(const x of A) {a[i]=x;go(i+1);}
    }
    go(0);
  };
  const U=[], V=[];
    vecs(3,([a,b,c])=>U.push([a,b,c,b||mul(lambda,a),c?add(c,mul(lambda,b)):0,a?mul(lambda,c):0]));
    vecs(3,([a,b,c])=>V.push([b?0:a,c?0:b,a?0:c,a,b,c]));


  const sites=q**n;
  let testedPeriods=0, periodProbes=0;
  function checkFactor(W) {
    const inW=new Uint8Array(sites), basis=Array(n).fill(null);
    let rank=0;
    for(const w of W) {
      const key=id(w);
      if(inW[key]) throw Error('duplicate point');
      inW[key]=1;
      if(rank===n) continue;
      const v=w.slice();
      for(let i=0;i<n;i++) if(v[i]) {
        if(!basis[i]) {
          basis[i]=v.map(x=>mul(x,inv[v[i]]));
          rank++; break;
        }
        const c=neg[v[i]];
        for(let j=i;j<n;j++) v[j]=add(v[j],mul(c,basis[i][j]));
      }
    }
    if(!inW[0]||rank!==n) throw Error('not full-rank and pointed');
    for(const w of W) for(let c=1;c<q;c++) if(!inW[id(w.map(x=>mul(c,x)))])
      throw Error('not projective');
    // A period belongs to W because zero belongs to W. Use a full-cycle probe
    // order with stride |W|/q+1 to encounter mixed blocks early.
    const stride=W.length/q+1;
    for(const h of W) if(id(h)) {
      testedPeriods++;
      let period=true;
      for(let i=0,j=0;i<W.length;i++,j=(j+stride)%W.length) {
        periodProbes++;
        let key=0;
        for(let k=0;k<n;k++) key+=add(W[j][k],h[k])*power[k];
        if(!inW[key]) {period=false;break;}
      }
      if(period) throw Error('nonzero period');
    }
    return rank;
  }
  const ru=checkFactor(U), rv=checkFactor(V);
  const hit=new Uint8Array(sites);
  let count=0;
  for(const u of U) for(const v of V) {
    let key=0;
    for(let i=0;i<n;i++) key+=add(u[i],v[i])*power[i];
    if(hit[key]) throw Error('duplicate sum');
    hit[key]=1;count++;
  }
  if(count!==sites) throw Error('missing sum');
  return {q,n,shape:[U.length,V.length],ranks:[ru,rv],uniqueSums:count,testedPeriods,periodProbes};
}


for(const q of [3,4,5,7]) console.log(JSON.stringify(check(q,6)));
