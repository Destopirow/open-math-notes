"use strict";
// Optional arithmetic replay for UNIT-BALL-RANK18-NONTILING.md. Node 16+.
const assert = (ok, message) => { if (!ok) throw Error(message); };
const n = 18, p = 7, ell = 3, size = 1+n*(n+1);
assert(size === p**3, "tile size");
function order(a,m) {let b=a%m,j=1;while(b!==1) {b=b*a%m;j++;} return j;}
assert(order(3,7)===6 && (3**6-1)%49===42, "order/lift seed");
const sizes = [];
for(let a=1;a<=5;a++) {
  const d=order(3,7**a);
  assert(d===6*7**(a-1),"finite order check");
  sizes.push(d);
}
const compositions = [];
for(let j=0;7*j<=19;j++) if((19-7*j)%3===0) compositions.push([j,(19-7*j)/3]);
assert(JSON.stringify(compositions)==="[[1,4]]", "label multiplicities");
assert(4**2-2===7*(4-2), "difference array saturation");

// Exact Z[omega] arithmetic: basis 1,omega,...,omega^5 and
// omega^6=-1-omega-...-omega^5, omega^7=1.
const zero=()=>Array(6).fill(0n);
const one=()=>[1n,0n,0n,0n,0n,0n];
const add=(a,b)=>a.map((x,j)=>x+b[j]);
const scale=(a,s)=>a.map(x=>s*x);
function basis(e) {if(e===6) return Array(6).fill(-1n); const out=zero();out[e]=1n;return out;}
function mul(a,b) {let c=zero();for(let i=0;i<6;i++)for(let j=0;j<6;j++)c=add(c,scale(basis((i+j)%7),a[i]*b[j]));return c;}
let poly=[one()], rootCount=0, normTwo=0;
for(let mask=0;mask<128;mask++){
  const S=Array.from({length:7},(_,j)=>j).filter(j=>mask>>j&1);
  if(S.length!==4)continue;
  const beta=S.reduce((a,j)=>add(a,basis(j)),zero()); rootCount++;
  const betaBar=S.reduce((a,j)=>add(a,basis((7-j)%7)),zero());
  if(mul(beta,betaBar).every((x,j)=>x===(j===0?2n:0n)))normTwo++;
  const next=Array.from({length:poly.length+1},zero);
  for(let i=0;i<poly.length;i++) {
    next[i]=add(next[i],scale(mul(poly[i],beta),-3n));
    next[i+1]=add(next[i+1],poly[i]);
  }
  poly=next;
}
assert(rootCount===35 && poly.length===36,"polynomial degree");
assert(normTwo===14,"optional exact norm count");
assert(poly.every(a=>a.slice(1).every(x=>x===0n)),"rational integer coefficients");
assert(poly.slice(0,-1).every(a=>a[0]%3n===0n) && poly[35][0]===1n,"monic mod 3");
const at19=poly.reduceRight((s,a)=>19n*s+a[0],0n);
assert(at19%3n===1n,"R_0(19) mod 3");
assert(64+(n+1)*rootCount===ell**6,"Frobenius exponent");
console.log(JSON.stringify({size,orders:sizes,compositions,rootCount,normTwo,exponent:ell**6,residue:Number(at19%3n)}));
