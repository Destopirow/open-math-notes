"use strict";
const check=(b,m)=>{if(!b)throw Error(m)};
const divs=n=>Array.from({length:n},(_,i)=>i+1).filter(i=>n%i===0);
function bin(n){const a=Array(n+1).fill(0n);a[0]=-1n;a[n]=1n;return a;}
function trim(a){while(a.length&&a[a.length-1]===0n)a.pop();return a;}
function quot(a,b){
  const x=a.slice(),q=Array(a.length-b.length+1).fill(0n);
  check(b[b.length-1]===1n,"monic divisor");
  for(let i=q.length-1;i>=0;i--){
    let t=x[i+b.length-1];q[i]=t;
    if(t)for(let j=0;j<b.length;j++)x[i+j]-=t*b[j];
  }
  check(x.every(c=>!c),"inexact division");return trim(q);
}
function prod(a,b){
  const c=Array(a.length+b.length-1).fill(0n);
  for(let i=0;i<a.length;i++)if(a[i])for(let j=0;j<b.length;j++)if(b[j])c[i+j]+=a[i]*b[j];
  return trim(c);
}
const memo=new Map();
function phi(n){
  if(memo.has(n))return memo.get(n);
  let f=bin(n);
  for(const d of divs(n))if(d<n)f=quot(f,phi(d));
  memo.set(n,f);return f;
}
function mod(a,l){return l?(a%l+l)%l:a}
function eq(a,b,l=0n){return a.length===b.length&&a.every((x,i)=>mod(x-b[i],l)===0n);}
const D=[2n,15n,1001n];
let fieldCases=0, factors=0;
for(const d of D.map(Number)){
  const fs=divs(d).map(phi);
  check(fs.length===2**(D.indexOf(BigInt(d))+1),"count");
  for(const l of [0n,2n,3n,5n,7n,11n,13n]){
    const rs=fs.map(f=>f.map(x=>mod(x,l)));
    check(rs.every(f=>f.length>1 && f[f.length-1]===1n),"positive degree survives reduction");
    check(eq(rs.reduce(prod,[1n]),bin(d),l),"product mismatch");
    fieldCases++;factors+=rs.length;
  }
  console.log(JSON.stringify({d,factorDegrees:fs.map(f=>f.length-1)}));
}
for(const [l,f] of [[3n,5],[5n,3]]){
  const power=(a,n)=>Array.from({length:n},()=>a).reduce(prod,[1n]);
  check(eq(phi(Number(l)),power(phi(1),Number(l)-1),l),"prime factor coalescence");
  check(eq(phi(15),power(phi(f),Number(l)-1),l),"composite coalescence");
}
function inv(a,n){for(let t=1n;t<n;t++)if((a*t)%n===1n)return t;throw Error("gcd");}
const den=D.reduce((a,b)=>a*b,1n), C=D.map(d=>den/d), iv=D.map((d,i)=>inv(C[i],d));
function fromCoeffs(a){return a.reduce((n,c,i)=>n+c*C[i],0n)}
function canonical(N){
  const ds=D.map((d,i)=>mod(N*iv[i],d));
  const rem=N-fromCoeffs(ds);
  check(rem>=0n&&rem%den===0n,"CRT normalization");
  return [rem/den,...ds];
}
let state=29;
function rand(n){state=(Math.imul(1664525,state)+1013904223)>>>0;return BigInt(state)%n}
const samples=768;
for(let t=0;t<samples;t++){
  const x=D.map(d=>rand(3n*d)),y=D.map(d=>t%2===0?rand(d):rand(3n*d));
  const X=fromCoeffs(x),Y=fromCoeffs(y), a=canonical(X),b=canonical(X+Y);
  const direct=[x.reduce((s,c,i)=>s+c/D[i],0n),...x.map((c,i)=>c%D[i])];
  check(a.every((v,i)=>v===direct[i]),"CRT and carry disagree");
  check(a[0]<=b[0],"integer part monotone");
  if(Y>0n&&a[0]===b[0]){
    check(a.slice(1).every((v,i)=>v<=b[i+1]),"uncarried digits not monotone");
    check(a.slice(1).reduce((u,v)=>u+v,0n)<b.slice(1).reduce((u,v)=>u+v,0n),"proper digit descent");
  }
}
console.log(JSON.stringify({fieldCases,factors,explicitCoalescences:4,crtCarrySamples:samples}));
