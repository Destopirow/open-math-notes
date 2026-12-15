'use strict';
// Exact independent replay: rectangle CDF clipping, then real two-mode Wigner polynomial moments.
const ck=(b,s)=>{if(!b)throw Error(s)};
const abs=n=>n<0n?-n:n,gcd=(n,d)=>!d?abs(n):gcd(d,n%d);
const Q=(n,d=1n)=>{n=BigInt(n);d=BigInt(d);if(d<0n)[n,d]=[-n,-d];const g=gcd(n,d);return[n/g,d/g]};
const plus=([n,d],[a,b])=>Q(n*b+d*a,d*b), minus=([n,d],[a,b])=>plus([n,d],[-a,b]);
const mult=([n,d],[a,b])=>Q(n*a,d*b), div=([n,d],[a,b])=>Q(n*b,d*a);
const le=([n,d],[a,b])=>n*b<=a*d, eq=(s,t)=>le(s,t)&&le(t,s), min=(s,t)=>le(s,t)?s:t;
const sum=xs=>xs.reduce(plus,Q(0)), sqp=s=>s[0]>0n?mult(s,s):Q(0);
const w=([a,b])=>minus(b,a), mlt=(q,A)=>A.map(x=>mult(q,x));
function clip(I, r, right) {
  let left=mult(r,sum(I.map(w)));const out=[];
  for(const [a,b] of right?I.slice().reverse():I) {
    const h=min(left,minus(b,a));if(h[0])out.push(right?[minus(b,h),b]:[a,plus(a,h)]);
    left=minus(left,h);
  }
  ck(!left[0],'target not realized');return out;
}
// Area of rectangle [a,b]×[c,d] cut by u+v<=z from four full triangle areas.
function cdfArea(z,[a,b],[c,d]) {
  const H=(x,y)=>sqp(minus(minus(z,x),y));
  return div(plus(minus(H(a,c),H(a,d)),minus(H(b,d),H(b,c))),Q(2));
}
function mass(I,Z,p) {
  const q=minus(Q(1),p),V=sum(I.map(w));let u=Q(0);
  for(const i of I)for(const j of I)for(const [a,b] of Z)
    u=plus(u,minus(cdfArea(b,mlt(p,i),mlt(q,j)),cdfArea(a,mlt(p,i),mlt(q,j))));
  return div(u,mult(mult(p,q),mult(V,V)));
}
const intervals=[[[0,1]],[[-13,-11],[5,11]],[[-3,-1],[0,1],[9,17]],[[-40,-29],[-12,-11],[-1,0],[1,2],[4,12]]]
  .map(A=>A.map(I=>I.map(z=>Q(z))));
const weights=[Q(1,2),Q(1,37),Q(19,81),Q(7,11),Q(101,107),Q(17,29)];
let tails=0, equality=0;
for(const p of weights)for(const I of intervals) {
  const a=mult(p,minus(Q(1),p));
  for(const t of [Q(0),Q(1,102),Q(2,7),Q(4,5),Q(1),a])for(const side of [false,true]) {
    const Z=clip(I,t,side),actual=mass(I,Z,p),bound=div(mult(t,t),mult(Q(2),a));tails++;
    ck(le(actual,bound),'ordered tail bound');
    if(I.length===1 && eq(t,a)) {ck(eq(actual,div(a,Q(2))),'sharp interval tail');equality++;}
  }
}
// For |00>,|11>, use exact polynomial integration in four independent standard normals.
// Operand is four times the Wigner polynomial, ignoring common e^(-s)/(pi^2(a+b)).
const constant=c=>[[[0,0,0,0],c]];
const add=(A,B)=>A.concat(B);
const scale=(A,c)=>A.map(([e,d])=>[e,c*d]);
const mul=(A,B)=>A.flatMap(([e,c])=>B.map(([f,d])=>[e.map((g,i)=>g+f[i]),c*d]));
const mon=(i,k,c)=>[[[0,1,2,3].map(j=>i===j?k:0),c]];
function avg(A){const mm=[1n,0n,1n,0n,3n,0n,15n,0n,105n];return A.reduce((s,[e,c])=>s+e.reduce((p,k)=>p*mm[k],c),0n);}
function poly(a,b,c,z,sgn) {
  const L=i=>[i,i+1].reduce((R,j)=>add(add(R,mon(j,1,4n*sgn*z[j])),mon(j,2,1n)),constant(4n*(z[i]**2n+z[i+1]**2n)-2n));
  const l=j=>add(constant(2n*z[j]),mon(j,1,sgn));
  const C=add(mul(l(0),l(2)),scale(mul(l(1),l(3)),-1n));
  return add(add(constant(4n*a),scale(mul(L(0),L(2)),b)),scale(C,4n*c));
}
let ph=0;
for(const A of [[1n,1n,1n],[7n,3n,-2n],[10n,1n,3n],[3n,2n,0n]]) {
  const [a,b,c]=A;ck(a*b>=c*c,'PSD');
  for(let i=0;i<32;++i) {
    const z=[0,1,2,3].map(j=>BigInt((i*(j*5+3)+j*j+Math.floor(i/7))%(5+2*j)-3));
    const s=z[0]**2n+z[1]**2n,t=z[2]**2n+z[3]**2n,E=(2n*s-1n)*(2n*t-1n);
    const trace=a+b*E+4n*c*(z[0]*z[2]-z[1]*z[3]),det=(a*b-c*c)*(E-4n*s*t);
    const direct=avg(mul(poly(a,b,c,z,1n),poly(a,b,c,z,-1n)));
    ck(direct===16n*(trace**2n-2n*det),'two-mode Gaussian / displaced parity normalization');ph++;
  }
}
function root(m){const b=4**(-m);return ((2*b)/(9*Math.SQRT2+Math.sqrt(162+12*b)))**2;}
const eps=root(1);
ck(0.0003822709<eps&&eps<0.0003822711,'one-mode numeric floor');
console.log(JSON.stringify({exactTails:tails,sharpIntervalTails:equality,exactTwoModePositions:ph,newOneMode:eps,hePrintedOneModeUpperBound:Math.exp(-512)/128}));
