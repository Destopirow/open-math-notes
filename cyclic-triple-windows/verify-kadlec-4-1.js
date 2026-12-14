'use strict';
// Node.js 18+: node verify-kadlec-4-1.js
const check=(b,s)=>{if(!b)throw Error(s);};
const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return Math.abs(a);};
const md=(a,m)=>(a%m+m)%m;
const inv=(a,m)=>{
  let x=1,y=0,u=a,v=m;
  while(v){let q=Math.floor(u/v);[u,v]=[v,u-q*v];[x,y]=[y,x-q*y];}
  return u===1?md(x,m):-1;
};
const lpf=m=>{for(let p=2;p*p<=m;p++)if(m%p===0)return p;return m;};
const top=m=>{
  let r=Math.floor(Math.sqrt(4*m/3));
  while(3*(r+1)*(r+1)<=4*m)r++;
  while(3*r*r>4*m)r--;
  return r;
};
function key(a,b,m) {
  const s=[0,a,b];let k=m;
  for(let i=0;i<3;i++)for(let j=0;j<3;j++)if(i!==j){
    const u=inv(md(s[j]-s[i],m),m);
    if(u>=0)k=Math.min(k,md((s[3-i-j]-s[i])*u,m));
  }
  return k;
}
function span(a,b,m,units){
  let best=m;
  for(const u of units) {
    let x=u*a%m,y=u*b%m;
    if(x>y)[x,y]=[y,x];
    best=Math.min(best,m-Math.max(x,y-x,m-y));
  }
  return best;
}
function formula(m,q) {
  for (let r=top(m);r>q;r--) {
    const keys=new Set;
    for(let a=1;a<r;a++){
      const z=inv(a,r);if(z<0)continue;
      const y=m*z%r,d=r*r-m;
      if(a*(r-y)>=d&&(r-a)*y>=d)keys.add(key(a,r,m));
    }
    if(keys.size)return {r,keys};
  }
  return {r:q,keys:null};
}
function brute(m,q){
  const units=[];for(let u=1;u<m;u++)if(gcd(u,m)===1)units.push(u);
  let r=0,keys=new Set,values=[];
  // For a semiprime all generating triples have a unit difference: if
  // three pair differences were nonunits, one of <=2 primes would
  // divide two of them and therefore all three, contradicting generation.
  for(let b=2;b<m;b++){
    const n=span(1,b,m,units);values[b]=n;
    if(n>r){r=n;keys.clear();}
    if(n===r)keys.add(key(1,b,m));
  }
  if(r===q)for(let b=2;b<m;b++)
    check((values[b]===r)===(b%q===0||(b-1)%q===0),'pair iff '+m+','+b);
  return {r,keys,values};
}
const table=new Map([
  [49,[8,19]],[121,[12,19]],[169,[15,23]],[289,[19,28]],
  [323,[20,49]],[361,[21,35]],[529,[25,37]],[841,[32,132]],
  [899,[33,55]],[961,[35,83]],[437,[23,null]]
]);
const covered=[];
for(let m=9;m<=1600;m+=2){
  const p=lpf(m),q=m/p;
  if(q<p||lpf(q)!==q||top(m)<=q)continue;
  const f=formula(m,q),b=brute(m,q);
  check(f.r===b.r,'value '+m);
  if(f.keys)check(f.keys.size===b.keys.size&&[...f.keys].every(k=>b.keys.has(k)),'orbits '+m);
  const expected=table.get(m);
  if(expected){const [v,w]=expected;check(v===b.r&&(w===null||b.values[w]===v),'Table 3 '+m);}
  covered.push({m,r:b.r,hex:top(m),orbits:b.keys.size});
}
check([...table.keys()].every(m=>covered.some(x=>x.m===m)),'table coverage');
// A generating triple with no unit pairs, outside the semiprime proof.
const m=105,a=3,b=10,units=[];for(let u=1;u<m;u++)if(gcd(u,m)===1)units.push(u);
check(gcd(gcd(a,b),m)===1&&gcd(a,m)>1&&gcd(b,m)>1&&gcd(b-a,m)>1,'generates');
check(span(a,b,m,units)<=m/lpf(m),'no unit pair');
console.log(JSON.stringify({covered,noUnitPair:{m,a,b,span:span(a,b,m,units)}},null,2));
