"use strict";
// Diagnostic only: integrate the Cauchy x-tail analytically, then use deterministic
// composite Simpson for the single remaining variable (not a certified quadrature).
const sigma=x=>x<0?Math.exp(x)/(1+Math.exp(x)):1/(1+Math.exp(-x));
const psi=w=>{const e=Math.exp(-Math.abs(w));return e/(1+e)**2;};
function simpson(f,a,b,n=4096){
 const h=(b-a)/n;let s=f(a)+f(b);
 for(let j=1;j<n;j++)s+=(j%2?4:2)*f(a+j*h);
 return s*h/3;
}
const variants=[
 {A:2,B:2,C:1,mx:1,mw:-2,lw:0},
 {A:5,B:1,C:-2,mx:-3,mw:1,lw:1}
];
const result=[];
for(const {A,B,C,mx,mw,lw} of variants){
 const D=A*B-C*C,p=B/D,rootP=Math.sqrt(p),prior=1/(2*Math.PI*Math.sqrt(D));
 const target=D/(4*Math.PI*B**1.5);
 function intPrior(xmin,w){
  const v=w-mw,a=1+v*v/B,h=xmin-mx-C*v/B,k=Math.sqrt(a+p*h*h);
  return prior*(h>=0?1/(rootP*k*(k+rootP*h)):(1-rootP*h/k)/(a*rootP));
 }
 const rows=[];
 for(const t of [16,32,64,128,256,512,1024]){
  const R=40,cut=Math.min(R,t/(2*Math.max(1,lw)));
  const upper=t*t*(simpson(w=>psi(w)*intPrior(t-lw*w,w),-R,R)+4*prior/rootP*Math.exp(-R));
  const lower=t*t*sigma(t/2)*simpson(w=>psi(w)*intPrior(t-lw*w,w),-cut,cut);
  if(!(lower<=upper+1e-14))throw Error("bad bound ordering");
  rows.push({t,lower,upper,rel:(upper/target)-1});
  if(t===1024&&Math.abs(upper/target-1)>0.012)throw Error("normalization regression");
 }
 result.push({A,B,C,mx,mw,lw,D,target,rows});
}
console.log(JSON.stringify(result));
