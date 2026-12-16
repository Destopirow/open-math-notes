"use strict";
// Independent finite diagnostic: enumerate every monic g on all available
// scaled monoid exponents below the exact degree threshold, then do ordinary
// polynomial long division. No residue-component divisibility routine.
const ok=(v,m)=>{if(!v)throw Error(m)};
const mod=(a,l)=>(a%l+l)%l;
const inv=(a,l)=>{for(let b=1;b<l;b++)if(mod(a*b,l)===1)return b;throw Error("no inverse")};
function trim(a){while(a.length&&a[a.length-1]===0)a.pop();return a}
function divides(f,g,l){
  const b=f.slice(), t=inv(g[g.length-1],l);
  for(let i=b.length-1;i>=g.length-1;i--){
    const v=mod(b[i]*t,l), d=i-g.length+1;
    if(v)for(let j=0;j<g.length;j++)b[d+j]=mod(b[d+j]-v*g[j],l);
  }
  return b.every(x=>x===0);
}
function exponentsBelow(p,q,e,T){
  const has=Array(T).fill(false);has[0]=true;
  for(let j=0;j<=e;j++){
    const w=p**j*q**(e-j);
    for(let t=w;t<T;t++)has[t] ||= has[t-w];
  }
  return has.flatMap((x,i)=>x?[i]:[]);
}
function poly(exps,coefs,l) {
  const a=Array(1+Math.max(...exps)).fill(0);
  exps.forEach((x,i)=>{a[x]=mod(a[x]+coefs[i],l)});
  return trim(a);
}
const examples=[
  // name, p,q,e0,e,k, exponents at e0, coeffs, equality witness
  ["p=6, q=25, both characteristic regimes",6,25,1,2,2,[0,6],[1,-1],true],
  ["q=9 divisible by 3 twice",2,9,1,2,2,[0,2],[1,-1],true],
  ["composite numerator and denominator",4,9,1,2,2,[0,4],[1,-1],true],
  ["nonzero order, two distinct atoms",2,3,3,4,3,[8,12],[1,1],true],
  ["singleton modulus despite wide support",2,3,0,2,1,[0,1,12],[1,1,1],false],
  ["larger simultaneous clearing",2,3,1,3,2,[0,2],[1,-1],true],
];
let checked=0, sharp=0;
for(const [name,p,q,e0,e,k,S,c,eq] of examples){
  const T=p**(k-1)*q**(e-k+1), U=exponentsBelow(p,q,e,T);
  const a=S.map(s=>s*q**(e-e0));
  if(e0)ok(S.some(s=>s%q!==0),"not minimally cleared");
  if(eq)ok(Math.max(...a)===T,"bad equality witness");
  for(const l of [2,3,5,7]){
    const f=poly(a,c,l);
    // Partition by leading exponent; enumerate below it all l-valued digits.
    for(let i=1;i<U.length;i++)for(let z=1;z<l**i;z++){
      const d=[];let v=z;
      for(let j=0;j<i;j++){d.push(v%l);v=Math.floor(v/l)}
      const g=poly(U.slice(0,i+1),d.concat(1),l);
      ok(!divides(f,g,l),name+" char "+l+" divisor "+g);
      checked++;
    }
    if(eq){ok(divides(f,f,l),"equality");sharp++;}
  }
  console.log(JSON.stringify({name,p,q,e0,e,k,T,U}));
}
// Merely having one occupied residue is NOT the hypothesis:
// F=1+Z^2 at e0=1 for r=2/3, k=1, f divides itself, degree 2/3<1.
for(const l of [2,3,5,7]){
  const F=poly([0,2],[1,1],l);
  ok(divides(F,F,l),"one occupied but not singleton");
}
console.log(JSON.stringify({ambientPolynomialDivisions:checked,thresholdEqualityWitnesses:sharp,wrongSingletonReadingCounterexamples:4}));
