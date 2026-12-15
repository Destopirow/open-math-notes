"use strict";
// Independent exact checker: probability-power recurrence and two nested outward square roots.
// Replays reference decimal brackets but never evaluates the author's polynomial/squaring test.
const assert=(x,m)=>{if(!x)throw Error(m);};
function isqrt(n) {
  if(n<2n)return n;
  let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));
  for(;;){const y=(x+n/x)>>1n;if(y>=x)return x;x=y;}
}
const L=1n<<512n;
const sqrt2=isqrt(2n*L*L);
function derivativeP(q,N,D) {
  // P_i(y)=p^i+(1-p)^i, y=p(1-p); each numerator has denominator D^i.
  let f0=2n,f1=D,g0=0n,g1=0n;
  for(let n=2;n<=q;n++){
    const f2=D*(f1-N*f0),g2=D*(g1-D*f0-N*g0);
    [f0,f1]=[f1,f2]; [g0,g1]=[g1,g2];
  }
  return g1;
}
function test(decimal,q,expected) {
  const d=10n**BigInt(decimal.length-2),p=BigInt(decimal.slice(2)),N=p*(d-p),D=d*d;
  const z=isqrt(N*L*L/D);
  const h0=isqrt((L+2n*z)*L),h1=isqrt((L+2n*(z+1n))*L)+1n;
  const fac=-derivativeP(q,N,D)*(1n<<BigInt(q-2));
  const rhs=BigInt(q*(q-1))*D**BigInt(q)*L**3n;
  if(expected<0)assert(fac*(sqrt2+1n)*(z+1n)*h1<rhs,"upper endpoint comparison "+q+" "+decimal);
  else assert(fac*sqrt2*z*h0>rhs,"lower endpoint comparison "+q+" "+decimal);
}
const rows=[
 [5,"0.16153723712851","0.16153723712852"],
 [6,"0.04802398376636","0.04802398376637"],
 [7,"0.01625051422302","0.01625051422303"],
 [9,"0.00184247471003","0.00184247471004"],
 [10,"0.000594533503081","0.000594533503082"],
 [20,"0.000000002626351749911","0.000000002626351749912"],
 [50,"0.000000000000000000000000015152440267481","0.000000000000000000000000015152440267482"],
 [100,"0.000000000000000000000000000000000000000000000000000000048793418190653",
      "0.000000000000000000000000000000000000000000000000000000048793418190654"]
];
for(const [q,lo,hi] of rows){test(lo,q,-1);test(hi,q,1);}
// Explicit finite posterior witness at q=5 and d=9/25. h=sqrt(p)+sqrt(1-p).
// h(prior)=sqrt(2)-1/100, h(V)=139/100; h(d)=7/5. H_5(sqrt(2))=15/64.
// Exact lower bound replace sqrt(2) by 1414213562373095/10^15, using monotonic H_5(h).
function h5(n,d){
  const z=(n*n-d*d)**2n,w=4n*d**4n;
  return [5n*z*(w-z),4n*w*w];
}
const T=10n**15n,S=1414213562373095n;
assert(S*S<2n*T*T&&(S+1n)**2n>2n*T*T,"sqrt2 witness enclosure");
const terms=[[1n,...h5(S-T/100n,T)],[-1n,...h5(139n,100n)],[-1n,15n,64n],[1n,...h5(7n,5n)]];
let num=0n,den=1n;
for(const [sgn,n,d] of terms){num=num*d+sgn*n*den;den*=d;}
assert(num*10n**9n>188004n*den,"exact posterior violation lower bound");
console.log(JSON.stringify({strictBracketEndpointChecks:2*rows.length,orders:rows.map(r=>r[0]),witness:{q:5,d:"9/25",excessLowerBound:"0.000188004"}}));