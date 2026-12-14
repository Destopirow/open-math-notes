'use strict';
// Independent exact replay of the complete Ehrhart formula (not just period differences).
const abs=x=>x<0n?-x:x,half=x=>x/2n;
function check(ok,reason){if(!ok)throw new Error(reason);}
function direct(p,n){
 const q=p*p-p+1n,L=2n*q+2n;
 let total=0n;
 for(let y=-n-n/p;y<=q*n/p;y++){
  const h=q*n-y,k=(q-1n)*(q*n-p*y)/(q-p),c=h<k?h:k;
  // Sum the full z-by-z slice with each cap cutoff by direct summation
  // over complete blocks of length L. Keep the last z coordinate separate.
  for(let j=0n;j<n;j++){
   const x=q*n+j<c?q*n+j:c;total+=L*(2n*x+1n);
  }
  const x=q*n+n<c?q*n+n:c;total+=2n*x+1n;
 }
 return total;
}
function formula(p,n){
 const q=p*p-p+1n,L=2n*q+2n,V=L*(2n*q+1n);
 const bridge=(n+1n)*(L*n+1n)*(2n*q*n+1n)+2n*L*(n*n*n-n)/3n+n*(n+1n);
 return bridge+(L*n+1n)*(q*p*n*n+(2n-q)*n)+V*n*n*(n/p);
}
let tested=0;
for(let p=2n;p<=15n;p++)for(let n=0n;n<=2n*p+4n;n++){
 check(direct(p,n)===formula(p,n),'exact recurrence mismatch at '+p+' '+n);tested++;
}
// Check the planar discrepancy separately by summing exact vertical rows.
let planar=0;
for(let p=2n;p<=30n;p++)for(let n=0n;n<=2n*p;n++){
 const q=p*p-p+1n,formulaValue=q*p*n*n+(q+2n)*n+1n-n/p;
 let value=0n;
 for(let y=0n;y<=q*n/p;y++){
  const a=q*n-y,b=(q-1n)*(q*n-p*y)/(q-p),m=a<b?a:b;
  value+=2n*m+1n;
 }
 check(formulaValue===value,'planar mismatch at '+p+' '+n);planar++;
}
console.log({tested,planar});