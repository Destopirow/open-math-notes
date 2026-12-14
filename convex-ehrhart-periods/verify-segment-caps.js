'use strict';
// Exact slice replay for the trapezoid edge-cap identities.
const assert=(b,s)=>{if(!b)throw Error(s);};
function cap(L,N,s,g,n){
 let count=0;
 for(let j=0;j<=Math.floor(n/s);j++){
  let a=n-s*j,b=s*j;
  for(let y=-a*N;y<=a*N;y++) count+=a*N*L-Math.max(0,-L*y)+b*g+1;
 }
 return count;
}
const testTail=(L,N,s,g,n)=>{
 const rho=n%s,W=2*N,A=1.5*L*N*N,B=(L+4)*N/2;
 // Each S is multiplied by the common denominator 6*s.
 const S0=6*(n+s-rho),S1=3*n*n+3*s*n+3*s*rho-3*rho*rho;
 const S2=2*n**3+3*s*n*n+s*s*n+3*s*rho*rho-2*rho**3-s*s*rho;
 return (A-g*W)*S2+(B-g+g*W*n)*S1+(1+g*n)*S0;
};
let checks=0;
for(const L of [8,16,28])for(const N of [5,9])for(let s=2;s<=10;s++){
 for(const g of [1,N*(L+4)/2-2])for(let n=0;n<=9;n++){
  assert(6*s*cap(L,N,s,g,n)===testTail(L,N,s,g,n),'count formula '+[L,N,s,g,n]);
  checks++;
 }
 if(s===2){
  const g=N*(L+4)/2-2;
  // For each residue j=0,1 recover n^0 via exact evaluation at j+2t, t=0..3.
  // Only the odd class requires interpolation at n=0, i.e. t=-1/2:
  // Lagrange weights (105,-105,63,-15)/48.
  const even=cap(L,N,2,g,0),odd=[1,3,5,7].reduce((a,n,i)=>a+[105,-105,63,-15][i]*cap(L,N,2,g,n),0);
  assert(48*even===odd,'constant defect did not cancel');
 }
}
console.log({checks});
