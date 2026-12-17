'use strict';
// node audit-rank-three-local-spectra.js. Exact integers only.
function ok(c,m){if(!c)throw Error(m);}
const phases=[[1n,0n],[0n,1n],[-1n,0n],[0n,-1n]];
function char(w,k){return w.reduce(([a,b],x,j)=>[a+x*phases[(k*j)%4][0],b+x*phases[(k*j)%4][1]],[0n,0n]);}
let tested=0;
for(let mask=1;mask<256;mask++){
 const w=Array.from({length:4},(_,i)=>BigInt((mask>>(2*i))&3));
 const M=w.reduce((a,b)=>a+b,0n);
 for(let k=0;k<4;k++){
  const T=w.map((_,i)=>w.map((v,j)=>(2n+2n*phases[((k*(i-j))%4+4)%4][0])*v));
  const ids=[0,1,2,3];let p=0n,q=0n,r=0n;
  for(const i of ids){p+=T[i][i];for(const j of ids){q+=T[i][j]*T[j][i];for(const l of ids)r+=T[i][j]*T[j][l]*T[l][i];}}
  const e3=(p**3n-3n*p*q+2n*r)/6n;
  const [u,v]=char(w,k),[a,b]=char(w,2*k);
  const A=u*u+v*v,A2=a*a+b*b,S=(u*u-v*v)*a+2n*u*v*b,I=2n*u*v*a-(u*u-v*v)*b;
  ok(p===4n*M&&q===6n*M*M+8n*A+2n*A2,'trace invariant');
  ok(e3===2n*M**3n-4n*M*A-2n*M*A2+4n*S,'determinant invariant');
  ok(S*S+I*I===A*A*A2,'analytic sign identity');
  tested++;
 }
}
let ns=0,moments=0;
for(let n=2;n<=64;n+=2){
 const w=[1n];for(let j=1;j<=n;j++)w.push(w[j-1]*BigInt(n-j+1)/BigInt(j));
 const diff=w.map((x,j)=>j%2?-x:x),N=2n**BigInt(n-1);let c=0n,sum=0n;
 for(let j=0;j<n;j++){c+=diff[j];sum+=c<0n?-c:c;}
 ok(sum===N&&c+diff[n]===0n,'CDF and W1');
 ok(w.every((x,j)=>x===w[n-j]),'reflection symmetry');
 for(let p=0;p<n;p++){ok(diff.reduce((s,x,j)=>s+x*BigInt(j)**BigInt(p),0n)===0n,'moment matching');moments++;}
 ns++;
}
console.log(JSON.stringify({matrixCases:tested,binomialCases:ns,momentIdentities:moments}));
