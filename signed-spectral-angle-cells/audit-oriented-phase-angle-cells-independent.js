'use strict';
// Independent audit: no angular gaps; homogeneous positive-cancellation test
// using exact circular determinant signs. Reference 2x2 is trace/determinant.
const assert = require('node:assert/strict');
const mod = (x,m) => ((x%m)+m)%m;
const gcd = (a,b) => b ? gcd(b,a%b) : a;
const lcm = (a,b) => a/gcd(a,b)*b;
function cancel(rays,Q) {
  // Angle numerators modulo 2Q, with required labels.
  const M=2*Q;
  function canForm(w) {
    if (rays.some(([a])=>a===w)) return true;
    for (const [a] of rays) {
      const d=mod(w-a,M);
      if (d===0 || d>=Q) continue;
      for (const [b] of rays) {
        const e=mod(b-a,M);
        if (d<e && e<Q) return true;
      }
    }
    return false;
  }
  // A required v can have strictly positive coefficient in some zero sum
  // iff the other coefficients can form -v. Adding these separate zero
  // sums enforces all strict coefficients simultaneously.
  return rays.every(([a,m])=>!m || canForm(mod(a+Q,M)));
}
function realizable(rows,p,q,w=0,v=1,onlySupport=0) {
  const n=rows.length;
  let base=q;
  for (const row of rows) for (const e of row) base=lcm(base,v*(e[4]||1));
  const Q=base*(n+1),M=2*Q, step=p*(Q/q);
  for(let mask=1;mask<2**n;mask++) {
    if (onlySupport && mask!==onlySupport) continue;
    const S=[];
    for(let j=0;j<n;j++) if(mask>>j&1) S.push(j);
    const x=Array(n).fill(0);
    function recurse(k) {
      if(k<S.length) {
        for(let a=0;a<M;a++) {
          x[S[k]]=a;
          if(recurse(k+1)) return true;
        }
        return false;
      }
      return rows.every((row,i)=>{
        const rr=row.filter(([j])=>mask>>j&1).map(([j,sgn,m,delayNumer=0,delayDenom=1])=>
          [mod(x[j]+(sgn<0?Q:0)-delayNumer*w*(Q/(v*delayDenom)),M),m]);
        if(mask>>i&1) rr.push([mod(x[i]+step+Q,M),true]);
        return cancel(rr,Q);
      });
    }
    if(recurse(1)) return true;
  }
  return false;
}
// Entry code -2, -1, 0, 1, 2 denotes neg strict, neg optional,
// forbidden, pos optional, pos strict respectively.
function rowsFromCodes(A) {
  return A.map(row=>row.flatMap((k,j)=>k===0?[]:[[j,Math.sign(k),Math.abs(k)===2]]));
}
function twoByTwo(a,b,c,d,p,q) {
  // Required bc < 0: xy-bc=1, x+y=2cos(t*pi), and xy<=cos^2<1.
  // Any such nonreal pair is obtained when the trace sign is possible.
  return b*c<0 && (2*p<q ? (a>0||d>0) :
                     2*p>q ? (a<0||d<0) :
                       (a*d<0 || (Math.abs(a)<2&&Math.abs(d)<2)));
}
const codes=[-2,-1,0,1,2];
let patterns2=0,triple=0,delay=0,support=0;
for (const a of codes) for(const b of codes) for(const c of codes) for(const d of codes) {
  const R=rowsFromCodes([[a,b],[c,d]]);
  for(let q=2;q<=8;q++) for(let p=1;p<q;p++) {
    assert.equal(realizable(R,p,q),twoByTwo(a,b,c,d,p,q),JSON.stringify([a,b,c,d,p,q]));
    patterns2++;
  }
}
const complete=rowsFromCodes([[0,2,2],[2,0,2],[2,2,0]]);
const optionalReverse=rowsFromCodes([[0,1,2],[2,0,1],[1,2,0]]);
const negativeCycle=rowsFromCodes([[0,0,-2],[2,0,0],[0,2,0]]);
for(let q=2;q<=8;q++) for(let p=1;p<q;p++) {
  assert.equal(realizable(complete,p,q),3*p>2*q);
  assert.equal(realizable(optionalReverse,p,q),3*p>=2*q);
  assert.equal(realizable(negativeCycle,p,q),3*p===q);
  triple+=3;
}
const feed=rowsFromCodes([[0,-2,0],[2,0,0],[2,0,0]]);
assert.equal(realizable(feed,1,2,0,1,3),false); support++;
assert.equal(realizable(feed,1,2,0,1,7),true); support++;
const feedOptional=rowsFromCodes([[0,-2,0],[2,0,0],[1,0,0]]);
assert.equal(realizable(feedOptional,1,2,0,1,3),true); support++;
const delayed=[[[1,1,true,3]],[[0,1,true]]];
for(let q=2;q<=6;q++) for(let p=1;p<q;p++) for(let v=1;v<=7;v++) for(let u=1;u<=2*v;u++) {
  assert.equal(realizable(delayed,p,q,u,v),(2*p*v+3*u*q)%(2*q*v)===0);
  delay++;
}
assert.equal(realizable(delayed,1,3,4,9),true); delay++;
console.log({patterns2,triple,support,delay});
