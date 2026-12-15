// Independent finite arithmetic audit of PMB-001, not a proof of bounded dynamics.
"use strict";
function ck(x,s){if(!x)throw Error(s);}
const v=(p,n)=>{let e=0;while(n%p===0){e++;n/=p;}return e;};
const gcd=(a,b)=>b?gcd(b,a%b):a;
const prime=n=>{if(n<2)return false;for(let i=2;i*i<=n;i++)if(n%i===0)return false;return true;};
let full=0;
for(const [p,e] of [[2,1],[2,2],[2,3],[3,1],[3,2],[3,3],[5,1],[5,2],[7,1],[7,2],[11,1],[13,1],[17,1],[19,1]]) {
 const M=BigInt(p)**BigInt(3*e);
 let roots=0;
 for(let n=0n;n<M;n++)if((n*n*n+1n)%M===0n) {
  roots++;
  if(p===3)ck(n% (M/3n)===M/3n-1n,"3-power class");
 }
 ck(roots===(p===3?3:gcd(3,p-1)),"Hensel root count");
 full+=Number(M);
}
function rad(n){
 let r=1;
 for(let p=2;p*p<=n;p++)if(n%p===0) {
  r*=p;
  while(n%p===0)n/=p;
 }
 return r*n;
}
function brute(n){
 let d=1;
 for(let s=2;s<=n;s++)if((n**3+1)%(s**3)===0)d=s;
 return d;
}
function qp(n) {
 let d=1;
 for(let p=2;p<=n+1;p++)if(prime(p)) {
  const a=v(p,n+1),b=v(p,n*n-n+1);
  d*=p**Math.floor((a+b)/3);
 }
 return d; // a prime p>n+1 cannot cube-divide either factor, nor can it divide both.
}
let trig2=0;
for(let n=1;n<=1024;n++){
 const d=brute(n),N=n**3+1,R=rad(N);
 ck(d===qp(n),"independent two-factor local expansion");
 ck(N%(d*d*R)===0 && gcd(n+1,n*n-n+1)===gcd(n+1,3),"radical divisibility and factor gcd");
 if(d===1)trig2++;
}
let crt=0;
const M=8*27*125;
for(let n=0;n<M;n++) {
 const q=n**3+1;
 if(q%8===0&&q%27===0&&q%125===0)crt++;
}
ck(crt===3,"CRT roots of v2,v3,v5 >=3");
console.log({primePowerCases:14,fullResidues:full,radicalAndCompressionCases:1024,q1:trig2,crtModulus:M,tripleRootCount:crt});
