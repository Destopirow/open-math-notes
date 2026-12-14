"use strict";
// Node.js, no imports. Integers only. Number magnitudes stay far below 2^53.
// A phase e denotes alpha^e, alpha = exp(pi*i/4). Z[alpha] is represented
// by four integer coefficients, reduced using alpha^4 = -1.
function check(ok, message) { if (!ok) throw Error(message); }
const seq = n => Array.from({length: n}, (_, i) => i);
const mod = (x,m) => ((x % m) + m) % m;
const bit = (x,j) => (x >>> j) & 1;
const block = (a,b,c) => a | (b << 1) | (c << 2);
const points = "ABCWXYZ", I = seq(7);
const mask = s => [...s].reduce((r,l) => r | (1 << points.indexOf(l)),0);
const names = n => I.filter(j => bit(n,j)).map(j => points[j]).join("");
const size = n => names(n).length;
const pair = ([x,e], [y,f]) => x === y && mod(e-f,8) === 0;
const enc = (q,t) => [block(q&1,(q&1)^t,t), t*(2*q-1)];
// Monomial action on three physical bits and an input phase.
function U([x,e]) {return [x^3, e+2*bit(x,2)];}
function V([x,e]) {return [x^6, e-1+2*bit(x,0)+2*bit(x,1)];}
for(const q of seq(4)) for(const t of seq(2)) {
  const qt = enc(q,t);
  const [v,f] = enc(q,1-t);
  check(pair(U(qt),enc((q+1)%4,t)), "shift");
  check(pair(V(qt),[v,f+2*q]), "clock");
}
const D = seq(64).map(j => {
  const a=j%4,b=(j>>2)%4,c=(j>>4)%4;
  return [a,b,c,a+b,a+c,b+c,a+b+c].map(x => x%4);
});
const rows = [D[1], D[4], D[16]];
const checks = ["ABW","ACX","BCY","ABCZ"].map((s,k) =>
  I.map(j => (j === k+3 ? 1 : (s.includes(points[j]) ? -1 : 0))));
function project(d,M) {
  return I.reduce((r,j) => bit(M,j) ? 4*r+d[j] : r,0);
}
check(new Set(D.map(d=>project(d,127))).size===64,"code size");
for(const d of D) for(const h of checks)
  check(h.reduce((r,v,j) => r+v*d[j],0)%4===0,"check on D");
const zero = () => [0,0,0,0];
function addPh(v,e,scale=1) {v[e&3] += ((e&4) ? -1 : 1)*scale;}
const isZero = v => v.every(x=>x===0);
function addMult(v,u,w) {
  for(let k=0;k<4;k++) if(u[k])
    for(let j=0;j<4;j++) if(w[j]) addPh(v,k+j,u[k]*w[j]);
}
// Expand all 8,192 monomials before cancellations; omit common denominator.
const amps = new Map();
for(const d of D) for(let m=0;m<128;m++) {
  let x=0,e=0;
  for(const j of I) {
    const [y,f]=enc(d[j],bit(m,j));
    x |= y << (3*j); e+=f;
  }
  if(!amps.has(x)) amps.set(x,zero());
  addPh(amps.get(x),e);
}
const support = new Map();
for(const [x,v] of amps) if(!isZero(v)) {
  const j=v.findIndex(a=>a!==0);
  check(Math.abs(v[j])===8 && v.every((z,k)=>k===j || z===0),"nonzero amplitude");
  support.set(x,j+(v[j]<0?4:0));
}
check(support.size===128,"physical support");
const gens = [...rows.map(row=>[U,row]), ...checks.map(row=>[V,row])];
function act(x,g) {
  const [op,row]=g;
  let y=0,e=0;
  for(const j of I) {
    let v=[(x >>> (3*j))&7,0];
    for(let a=0;a<mod(row[j],4);a++) v=op(v);
    y|=v[0] << (3*j); e+=v[1];
  }
  return [y,mod(e,8)];
}
for(const [x,e] of support) for(const g of gens) {
  const [y,f]=act(x,g);
  check(support.has(y) && mod(e+f-support.get(y),8)===0,"fixed");
}
// Parity and squares restrict the support of any common fixed vector;
// transitivity then gives uniqueness also by a physical-bit computation.
let allowed=0;
for(let v=0;v<(1<<14);v++) {
  let x=0;
  for(const j of I) {
    const a=bit(v,2*j),b=bit(v,2*j+1);
    x |= block(a,b,a^b) << (3*j);
  }
  const ok=gens.every(g=>{
    const [y,e]=act(x,g),[z,f]=act(y,g);
    check(z===x,"square permutation");
    return (e+f)%8===0;
  });
  if(ok) allowed++;
  check(ok===support.has(x),"possible support");
}
const orbit=new Set([support.keys().next().value]);
for(const x of orbit) for(const g of gens) orbit.add(act(x,g)[0]);
check(orbit.size===allowed && allowed===128,"orbit");
// Compute each physical reduced Gram matrix M without the factor 1/128.
// Trace 128 and M^2=(128/R)M prove rank R and a flat nonzero spectrum.
function gram(M,R) {
  const physical = I.reduce((u,j)=>u | (bit(M,j) ? 7 << (3*j):0),0);
  const cols=new Map(), mat=new Map();
  for(const [x,e] of support) {
    const a=x&physical,b=x&~physical;
    if(!cols.has(b)) cols.set(b,[]);
    cols.get(b).push([a,e]);
    if(!mat.has(a)) mat.set(a,new Map());
  }
  for(const col of cols.values()) for(const [a,e] of col) for(const [b,f] of col) {
    const row=mat.get(a);
    if(!row.has(b)) row.set(b,zero());
    addPh(row.get(b),e-f);
  }
  let trace=0;
  for(const [a,row] of mat) {
    const diag=row.get(a);
    check(diag.slice(1).every(x=>x===0),"trace real");trace+=diag[0];
    const residual=new Map();
    for(const [b,v] of row) residual.set(b,v.map(x=>-x*(128/R)));
    for(const [b,v] of row) if(!isZero(v)) for(const [c,w] of mat.get(b)) {
      if(!residual.has(c)) residual.set(c,zero());
      addMult(residual.get(c),v,w);
    }
    for(const v of residual.values()) check(isZero(v),"Gram identity "+names(M));
  }
  check(trace===128,"trace");
}
const ordinary=["ABW","ACX","BCY","AYZ","BXZ","CWZ"].map(mask);
const hist={};
const projections=seq(128).map(m=>new Set(D.map(d=>project(d,m))).size);
for(let m=0;m<128;m++) {
  const t=size(m)<=3?m:m^127;
  const s=ordinary.includes(t)?4:t===mask("WXY")?5:2*size(t);
  const R=2**s;
  check(projections[m]*projections[m^127]===64*R,"projection "+names(m));
  gram(m,R);
  hist[s]=(hist[s]||0)+1;
}
console.log("PASS: logical action; physical support, fixed state and unique orbit:",allowed);
console.log("All 128 grouped masks, log2 rank histogram:", JSON.stringify(hist));
