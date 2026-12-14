"use strict";

// Exact finite check for rank-five and rank-eight unit-ball tilings.
// No center sets or elements of the ambient F_p^n are enumerated.
const assert = (condition) => { if (!condition) throw Error("certificate mismatch"); };
const mod = (a,p) => (a%p+p)%p;
function record(n) {
  const p = n*n+n+1;
  for (let d=2; d*d<=p; d++) assert(p%d!==0);
  const mark=[0,1], sets=[], nodes=Array(n+2).fill(0);
  let trials=0;
  const single=d=>1n<<BigInt(d);
  const full=(1n<<BigInt(p))-2n;
  // Increasing completions of {0,1}; mask tracks all ordered differences.
  function visit(lo,mask) {
    nodes[mark.length]++;
    if (mark.length===n+1) {
      assert(mask===full);
      sets.push([...mark]);
      return;
    }
    for (let x=lo; x<=p-(n+1-mark.length); x++) {
      trials++;
      let next=mask, ok=true;
      for (const a of mark) {
        const d=x-a, pair=single(d)|single(p-d);
        if (next&pair) { ok=false; break; }
        next|=pair;
      }
      if (ok) {
        mark.push(x);
        visit(x+1,next);
        mark.pop();
      }
    }
  }
  visit(2,single(1)|single(p-1));
  // Check every surviving set also by recomputing its residues directly.
  for (const s of sets) {
    const d=new Set();
    for (const a of s) for (const b of s) if(a!==b) d.add(mod(a-b,p));
    assert(d.size===p-1&&!d.has(0));
  }
  const R=[...new Set(sets.flatMap(s=>s.slice(2)))].sort((a,b)=>a-b);
  const square=new Set(Array.from({length:p-1},(_,i)=>mod((i+1)**2,p)));
  assert(square.size===(p-1)/2);
  let pairs=0, maxSame=0;
  for (const a of R) for (const b of R) if(a<b) {
    pairs++;
    let plus=0, minus=0;
    for (const r of R) if(r!==a && r!==b)
      if(square.has(mod((r-a)*(r-b),p))) plus++;
      else minus++;
    assert(plus+minus===R.length-2);
    maxSame=Math.max(maxSame,plus,minus);
  }
  assert(R.length<=Math.floor(2*(p-1)/3));
  assert(maxSame<(p-1)/2);
  let perm=1;
  for(let k=2;k<n;k++) perm*=k;
  const kernels=sets.length*perm, tilings=kernels*p;
  return {n,p,sets,R,nodes,trials,pairs,maxSame,kernels,tilings};
}
const A=record(5), B=record(8);
assert(A.sets.length===10 && A.R.length===20 && A.maxSame===12 && A.tilings===7440);
assert(B.sets.length===8 && B.R.length===38 && B.maxSame===24 && B.tilings===2943360);
for(const r of [A,B]) console.log(JSON.stringify(r));
