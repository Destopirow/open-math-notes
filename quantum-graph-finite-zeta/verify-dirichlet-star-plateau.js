// Exact p=1 witness for the (1,1,3/4) star; the proof of the global plateau is analytic.
"use strict";
const assert = require("node:assert/strict");
const gcd = (a,b) => b === 0n ? (a < 0n ? -a : a) : gcd(b,a%b);
function Q(a,b=1) {
  a=BigInt(a); b=BigInt(b);
  if (!b) throw new RangeError("zero denominator");
  if (b<0n) {a=-a; b=-b;}
  const d=gcd(a,b); return [a/d,b/d];
}
const add=([a,b],[c,d])=>Q(a*d+b*c,b*d);
const mul=([a,b],[c,d])=>Q(a*c,b*d);
const neg=([a,b])=>Q(-a,b);
const sub=(x,y)=>add(x,neg(y));
const pow=(x,n)=>Array.from({length:n},()=>x).reduce(mul,Q(1));
const lt=([a,b],[c,d])=>a*d<b*c;
const show=([a,b])=>String(a)+"/"+String(b);

// Cut at a=1/40 on a unit arm. At trial k/kappa=1947/2000 the coefficients of
// kappa in A=ak, delta=kappa-k, (delta-A), and (3/4)k equal these rationals.
const [A,d,B,C]=[Q(1947,80000),Q(53,2000),Q(173,80000),Q(5841,8000)];
assert.deepEqual(sub(d,A),B);
assert.deepEqual(mul(Q(3,4),Q(1947,2000)),C);
const lo=Q(157,100), hi=Q(11,7); // 157/50 < pi < 22/7
const point=[A,d,B,C];
assert(point.every((t)=>lt(Q(0),t)&&lt(mul(t,hi),Q(6,5))));
const sinLow=(t)=>sub(mul(t,lo),mul(Q(1,6),pow(mul(t,hi),3)));
const cosHigh=(t)=>add(sub(Q(1),mul(Q(1,2),pow(mul(t,lo),2))),
                       mul(Q(1,24),pow(mul(t,hi),4)));
assert([A,d,C].every((t)=>lt(Q(0),sinLow(t))));
assert(lt(Q(0),cosHigh(C)));
const positiveUpper=mul(mul(B,hi),cosHigh(C));
const negativeLower=[A,d,C].map(sinLow).reduce(mul,Q(1));
const midpoint=Q(71,50000);
assert(lt(positiveUpper,midpoint));
assert(lt(midpoint,negativeLower));
// Therefore sin(delta-A)cos(ck)-sin(ck)sin(A)sin(delta)<0. The cotangent
// equation's decreasing difference then has its unique zero below the trial.
const isolated=Q(1600,1521);
const trialRemaining=pow(Q(1947,2000),2);
const sumUpper=add(isolated,trialRemaining);
assert(lt(sumUpper,Q(2)));
console.log("exact rational p=1 upper bound:",show(mul(Q(1,2),sumUpper)),
            "times (pi/2)^2");
