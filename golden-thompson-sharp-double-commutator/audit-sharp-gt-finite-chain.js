'use strict';
// Independent exact finite replay. No floating point is used for assertions.
const assert=(p,m)=>{if(!p)throw Error(m);};
const frac=(n,d=1n)=>{assert(d>0n,'denominator'); return [n,d];};
const mul=([a,b],[c,d])=>frac(a*c,b*d);
const sub=([a,b],[c,d])=>frac(a*d-b*c,b*d);
const lt=([a,b],[c,d])=>a*d<b*c;
const show=([a,b])=>(Number(a)/Number(b)).toFixed(12);

function checkChain(j0){
  const j=BigInt(j0), m=j*j, N=Number(2n*m);
  // q_i = 4m * edge-square; k_i = j * K_ii. Work in integer units.
  const Q=Array.from({length:N-1},(_,i)=>{const a=BigInt(i+1),b=2n*m-a;return a<b?a:b;});
  const q=i=>Q[i]??0n, k=i=>-BigInt(i);
  let maxdiag=0n;
  for(let i=0;i<N;i++){
    const expected=i<Number(m)?1n:-1n;
    assert(q(i)<=m && q(i-1)<=m,'operator norm <= 1 from row sum');
    let raw=0n;
    for(const ell of [i-1,i+1]) if(ell>=0 && ell<N)
      raw+=(k(i)+k(i)-2n*k(ell))*q(Math.min(i,ell));
    assert(raw===2n*expected,'D(j*4m) diagonal equals +/-2');
    if(raw>maxdiag) maxdiag=raw;
    if(i+2<N) assert(k(i)+k(i+2)-2n*k(i+1)===0n,'off-diagonal length-two cancellation');
    // Exact coefficient (of r^i) in (1-r) sum q_i r^i:
    assert(q(i)-q(i-1)===expected,'spectral form and Gibbs half-difference agree');
  }
  assert(maxdiag===2n,'norm reached');
  // Lower bound on the actual ratio at h=j^-2 (proof in audit).
  const j2=j*j,j4=j2*j2,half=1n<<(j-1n);
  const curvature=mul(frac(4n*j2-1n,96n*j2),frac(half-1n,half));
  const remainder=frac(5n*j4,j*(30n*j4-1n));
  const rawlower=sub(curvature,remainder);
  const lo=lt(frac(0n),rawlower)?mul(frac(j2-1n,j2),rawlower):frac(0n);
  return {j:j0,dimension:N,lo};
}
const tests=[2,3,5,10,20,50,100,200].map(checkChain);
for(let i=1;i<tests.length;i++) {
  assert(!lt(tests[i].lo,tests[i-1].lo),'sample lower bounds nondecreasing');
  assert(lt(tests[i].lo,frac(1n,24n)),'lower bound less than target');
}
assert(lt(frac(408n,10000n),tests.at(-1).lo),'finite j=200 ratio > 0.0408');
for(const {j,dimension,lo} of tests)
  console.log(JSON.stringify({j,dimension,rigorous_lower:show(lo),universal_upper:show(frac(1n,24n))}));
