"use strict";
// Exact F_2 check, no packages: enumerate every proper nonzero ideal Q
// and every candidate A-linear coefficient map Q -> A.
const assert = (b, m) => { if (!b) throw Error(m); };
function check(name, basis, expectedG0) {
  const L = 1 << basis.length, els = Array.from({length:L},(_,i)=>i);
  const bitprod = basis.map(([i,j]) => basis.map(([k,l]) => {
    const m = basis.findIndex(([a,b])=> a===i+k && b===j+l);
    return m < 0 ? 0 : 1 << m;
  }));
  function prod(a,b) {
    let r=0;
    for(let i=0;i<basis.length;i++) if(a>>i&1)
      for(let j=0;j<basis.length;j++) if(b>>j&1) r^=bitprod[i][j];
    return r;
  }
  const m = els.filter(a=>!(a&1));
  const socle=els.filter(a=>m.every(b=>!prod(a,b)));
  assert((socle.length===2)===expectedG0, "socle type");
  let ideals=0, candidates=0, homs=0, extensions=0, monicWitnesses=0;
  let squareZeroLift=false;
  for(let mask=1;mask<1<<m.slice(1).length;mask++){
    const Q=[0,...m.slice(1).filter((x,i)=>mask>>i&1)], qs=new Set(Q);
    if(!Q.every(q=>Q.every(r=>qs.has(q^r)) && els.every(a=>qs.has(prod(a,q))))) continue;
    ++ideals;
    const vecs=[0], domainBasis=[];
    for(const q of Q) if(!vecs.includes(q)){
      domainBasis.push(q); vecs.push(...vecs.map(x=>x^q));
    }
    const idx=new Map(vecs.map((x,i)=>[x,i]));
    const mulSignatures=new Set(els.map(c=>domainBasis.map(q=>prod(q,c)).join(",")));
    const em=[];
    function enumerate(){
      if(em.length<domainBasis.length) {
        for(const a of els){em.push(a); enumerate(); em.pop();}
        return;
      }
      ++candidates;
      const fs=[0]; for(const a of em) fs.push(...fs.map(x=>x^a));
      const f=x=>fs[idx.get(x)];
      if(!Q.every(q=>els.every(a=>f(prod(a,q))===prod(a,f(q))))) return;
      ++homs;
      if(mulSignatures.has(em.join(","))) ++extensions;
      else assert(!expectedG0,"nonextending coefficient over G0 ring");
      if(basis.length===3 && basis[2][1]===1 && Q.length===2 &&
        Q[1]===2 && f(2)===4) squareZeroLift=true;
      // The explicit nonzero degree-d witness is q y^d + f(q).
      const q=Q[1]; assert(q!==0, "constant witness lost");
      if(mulSignatures.has(em.join(","))){
        const c=els.find(c=>Q.every(q=>prod(q,c)===f(q)));
        for(const d of [1,2,3]) {
          const g = [prod(q,c), ...Array(d-1).fill(0), q];
          assert(g[d]===q && g[0]===f(q) && q!==0,"monic witness");
          ++monicWitnesses;
        }
      }
    }
    enumerate();
  }
  if(!expectedG0) {
    assert(squareZeroLift && homs>extensions,"missing obstructing x -> z");
    // In the 2-dimensional radical square-zero ring, J=(x y^d+z).
    // The degree-0..9 multiples all factor through the residue F_2[y],
    // and no nonzero one has degree < d or leading coefficient != x.
    for(const d of [1,2,3]) for(let f=1;f<1024;f++){
      let top=0;
      for(let k=0;k<13;k++){
        const coef=((f>>k&1)?4:0)^((k>=d&&(f>>(k-d)&1))?2:0);
        if(coef) top=k;
      }
      assert(top===d+Math.floor(Math.log2(f)), "square-zero example head degree");
    }
  }
  return {ring:name, socleDimension:Math.log2(socle.length), ideals,candidates,homs,extensions,monicWitnesses};
}
const result=[
 check("F2[x]/x^2",[[0,0],[1,0]],true),
 check("F2[x]/x^3",[[0,0],[1,0],[2,0]],true),
 check("F2[x,z]/(x^2,z^2)",[[0,0],[1,0],[0,1],[1,1]],true),
 check("F2[x,z]/(x,z)^2",[[0,0],[1,0],[0,1]],false)
];
console.log(JSON.stringify(result,null,2));
console.log("Square-zero example: 3069 nonzero residue polynomial multiples checked.");
