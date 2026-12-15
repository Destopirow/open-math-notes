'use strict';
// Exact independent EJM audit. Pull back each local Pauli by circuit
// columns, then contract via the unpaired two Walsh moment expansion.
const assert = require('node:assert/strict');
const I=[[1,0],[0,1],[-1,0],[0,-1]];
const pop = x => {let k=0; while(x){x&=x-1;k++;} return k;};
const neg = x => (-x)&3;
function EJM(w){
  let s=0,c=1;
  for(let k=1;k<=w;k++){
    c=c*(w+1-k)/k;
    if(k>1)s+=(k&1)?-c:c;
  }
  return s;
}
function sourcePatterns(n){
  if(n===5){
    const firstFour=new Set([0,1,7,8,10,11]);
    return x=>x!==0&&firstFour.has(x%16);
  }
  return x=>{
    let a=0,b=0;
    for(let j=2;j<n-1;j++){
      if(j&1)b^=(x>>(j-1))&1;
      else a^=(x>>(j-1))&1;
    }
    return x!==0&&a===0&&b===0;
  };
}
// The cascade sends a word to its upward suffix parities, independently
// expressed rather than stepping through the CNOTs in the author replay.
function forward(x,n){
  let y=0,k=0;
  for(let j=n-1;j>=0;j--){
    k^=(x>>j)&1;
    y|=k<<j;
  }
  return y;
}
const inverse=y=>y^(y>>1);
function column(n,j,p,x){
  // Twice the actual column of (SH_n P^n)^dagger P_j(SH_n P^n).
  const N=2**n, m=N>>1,q=2**j;
  const low=x&(m-1), xhigh=+(x>=m), D=new Map();
  for(let h=0;h<2;h++){
    const physical=forward(low+h*m,n), bit=+(!!(physical&q));
    const outPhysical=p==='Z'?physical:physical^q;
    const pphase=p==='Y'?(1+2*bit):p==='Z'?2*bit:0;
    const pre=inverse(outPhysical), prehigh=+(pre>=m);
    for(let k=0;k<2;k++){
      const y=(pre&(m-1))+k*m;
      const expo=(pop(x)+neg(pop(y))+2*h*xhigh+pphase+2*prehigh*k)&3;
      const v=D.get(y)||[0,0];
      D.set(y,[v[0]+I[expo][0],v[1]+I[expo][1]]);
    }
  }
  const active=[...D].filter(([,v])=>v.some(z=>z!==0));
  assert.equal(active.length,1);
  const [y,v]=active[0],phase=I.findIndex(q=>q[0]*2===v[0]&&q[1]*2===v[1]);
  assert.equal(phase>=0,true);
  return [y,phase];
}
const N5=[];
let phaseLifts=0,basisBits=0,columns=0,polynomials=0,pointTests=0;
for(let n=5;n<=15;n+=2){
  const N=2**n;
  const selector=sourcePatterns(n);
  const phi=Array.from({length:N},(_,x)=>+selector(x));
  for(let x=0;x<N;x++){
    let w=pop(x);
    assert.equal((EJM(w)-w+1-(x===0?1:0))&3,0);
    assert.equal(inverse(forward(x,n)),x);
    phaseLifts++;basisBits++;
  }
  for(let j=0;j<n;j++)for(const p of ['X','Y','Z']){
    const [s,k]=column(n,j,p,0);columns++;
    let t=0;
    for(let h=0;h<n;h++){
      const e=2**h,[y,l]=column(n,j,p,e); columns++;
      assert.equal(y,s^e);
      assert.equal((l-k)&1,0);
      if(((l-k)&3)!==0)t|=e;
    }
    for(const x of [N-1,(N-1)&0x5555,(N-1)&0x2d6e]){
      const [y,l]=column(n,j,p,x);columns++;
      assert.equal(y,x^s);
      assert.equal(l,(k+2*pop(x&t))&3);
    }
    assert.equal(s!==0&&t!==0,true);
    const h=(pop(s&t)&1)?-1:1;
    assert.equal((h<0),!!(k&1));
    let F=0,G=0;
    for(let x=0;x<N;x++)if(phi[x]){
      let z=(pop(x&t)&1)?-1:1;
      F+=z;G+=z*phi[x^s];
    }
    // a=1+d delta0+b phi. Summed unnormalized Q expectation
    // before i^k: d+h*dbar+F(b+h*bbar)+phi(s)(d*bbar+
    // h*dbar*b)+G*b*bbar, where d=i-1, b=T-1.
    const R=[],J=[];
    for(const [l,b,bb,bbprod] of [[-1,0,1,-1],[0,-1,-1,2],[1,1,0,-1]]){
      const re=(l===0?-(1+h):0)+F*(b+h*bb)-phi[s]*(bb+h*b)+G*bbprod;
      const im=(l===0?1-h:0)+phi[s]*(bb-h*b);
      R.push(I[k][0]*re-I[k][1]*im);
      J.push(I[k][1]*re+I[k][0]*im);
      pointTests++;
    }
    const sign=p==='Y'&&j===n-1?-1:1;
    assert.deepEqual(R,[sign,0,sign],JSON.stringify({n,j,p,s,t,k,F,G}));
    assert.deepEqual(J,[0,0,0]);
    if(n===5)N5.push([j+1,p,s,t,k,phi[s],F,G,F-G]);
    polynomials++;
  }
}
console.log({phaseLifts,basisBits,columns,polynomials,pointTests,n5:N5});
