'use strict';
// Check the finite weight recipe at s=2,...,60 using exact rational arithmetic.
const abs=a=>a<0n?-a:a;
const gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a;};
const lcm=(a,b)=>a/gcd(a,b)*b;
const frac=(a,b=1n)=>{let g=gcd(a,b);if(b<0n)g=-g;return [a/g,b/g];};
const plus=([a,b],[c,d])=>frac(a*d+b*c,b*d);
const minus=([a,b],[c,d])=>frac(a*d-b*c,b*d);
function solve(s){
 let div=[];for(let d=2;d<=s;d++)if(s%d===0)div.push(d);
 const Y=new Map,X=new Map;
 let M=1n;
 for(const d of [...div].reverse()){
  let phi=0n,J=0n;
  for(let j=1;j<=d;j++)if(gcd(BigInt(j),BigInt(d))===1n)phi++;
  for(let i=1;i<=d;i++)for(let j=1;j<=d;j++)if(gcd(gcd(BigInt(i),BigInt(j)),BigInt(d))===1n)J++;
  let z=frac(phi,2n*J);
  for(const a of div)if(a>d&&a%d===0)z=minus(z,Y.get(a));
  Y.set(d,z);
  const f=frac(12n*BigInt(d)*z[0],BigInt(s)*z[1]);X.set(d,f);M=lcm(M,f[1]);
 }
 const beta=[0n];
 for(let h=1;h<s;h++){
  let b=0n;for(const a of div)if(h%(s/a)===0){const [num,den]=X.get(a);b+=M/den*num;}
  beta.push(b);
 }
 return {M,beta};
}
let checks=0;for(let s=2;s<=60;s++){
 const {M,beta}=solve(s);const sn=BigInt(s);
 for(let h=1;h<s;h++)if(beta[h]!==beta[s-h])throw Error('symmetry '+s);
 for(let rho=0;rho<s;rho++){
  let y=0n;
  for(let h=1;h<s;h++){
   const r=BigInt(h*rho%s);
   y+=-2n*M*r+beta[h]*r*(sn-r); // common denominator 2*s
  }
  if(y!==0n)throw Error('failed cancellation '+[s,rho]);checks++;
 }
}
console.log({checks});
