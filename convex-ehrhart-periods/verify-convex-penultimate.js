'use strict';
// node verify-convex-penultimate.js
function count(p0,n0){
 const p=BigInt(p0),n=BigInt(n0),q=p*p-p+1n,L=2n*q+2n,area=L*(2n*q+1n);
 let N=0n;const qn=q*n, ymin=-n-n/p, ymax=qn/p;
 for(let y=ymin;y<=ymax;y++){
  const c0=qn-y,c1=(q-1n)*(qn-p*y)/(q-p),c=c0<c1?c0:c1;
  // z = L*j+r, 0<=r<L. The last z=L*n is handled separately.
  let a=c-qn+1n;if(a<0n)a=0n;if(a>n)a=n;
  const S=a*qn+a*(a-1n)/2n+(n-a)*c,zlast=qn+n<c?qn+n:c;
  N+=L*(2n*S+n)+2n*zlast+1n;
 }
 return {N,remainder:N-area*n*n*(n/p+1n)};
}
function literal(p,n) {
 const q=p*p-p+1,L=2*q+2;
 let c=0n;
 for(let y=-n-Math.floor(n/p);y<=Math.floor(q*n/p);y++)for(let z=0;z<=L*n;z++){
  const k=Math.min(q*n+Math.floor(z/L),q*n-y,Math.floor((q-1)*(q*n-p*y)/(q-p)));
  c+=BigInt(2*k+1);
 }
 return c;
}
function diff(s){return s.slice(1).map((x,i)=>x-s[i]);}
function check(b,m){if(!b)throw Error(m);}
let samples=0,literalSamples=0;
for(let p=2;p<=25;p++){
 const rs=[];
 for(let n=0;n<=5*p;n++){
  const {N,remainder}=count(p,n);rs.push(remainder);samples++;
  if(p<=6&&n<=6){check(N===literal(p,n),'literal disagreement '+[p,n]);literalSamples++;}
 }
 check(diff(diff(diff(diff(rs)))).every(x=>x===0n),'not a polynomial remainder at '+p);
}
console.log({samples,literalSamples,p2:Array.from({length:7},(_,i)=>count(2,i).N.toString())});
