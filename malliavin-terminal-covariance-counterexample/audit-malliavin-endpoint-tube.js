"use strict";
function gcd(a,b){return b ? gcd(b,a%b) : a;}
function Q(n,d=1n){const c=gcd(n,d);return [n/c,d/c];}
const plus=([a,b],[c,d])=>Q(a*d+b*c,b*d);
const mul=([a,b],[c,d])=>Q(a*c,b*d);
const lt=([a,b],[c,d])=>a*d<c*b;
const le=(a,b)=>!lt(b,a);
let worst=null;
for(let n=2n;n<=10000n;n++){
 const delta=Q(1n,4n*n), L=Q(3n*n-1n,4n*n), a=Q(1n,4n);
 const [num,den]=plus(Q(1n),mul(Q(2n*n*n),L));
 const pre=mul(a,Q(den,num)); // e^{-x}<=1/(1+x)
 const plateau=Q(1n,2n*n*n);
 const upper=plus(delta,plus(pre,plateau));
 const simple=plus(delta,Q(7n,10n*n*n));
 if(!le(Q(5n,8n),L)||!le(pre,Q(1n,5n*n*n))||!le(upper,simple)||!lt(simple,Q(1n,n)))throw Error("covariance bound");
 const radius=Q(1n,16n*n**4n);
 if(!lt(radius,Q(1n,8n*n**4n))||!lt(plus(Q(1n,4n*n**4n),Q(1n,4n*(n+1n)**4n)),Q(1n)))throw Error("bad tube");
 if(n===2n)worst=simple.map(String).join("/");
}
console.log({exactTubeParameterChecks:9999,exampleUpperAtN2:worst,simulation:false});
