'use strict';
// node audit-zero-divisor-annulus-and-maxima.js (Node.js 18+; no external dependencies)
// Finite regressions, not a substitute for the uniform analytic proofs.
function ck(x,m){if(!x)throw Error(m);}
function gcd(a,b){while(b)[a,b]=[b,a%b];return a;}
function enumerateGraph(n){
 const V=Array.from({length:n-1},(_,i)=>i+1).filter(x=>gcd(x,n)>1);
 const bit=V.map((_,i)=>1n<<BigInt(i));const G=V.map((x,i)=>V.reduce((z,y,j)=>i!==j&&x*y%n===0?z|bit[j]:z,0n));const memo=new Map([[0n,[1n]]]);
 function solve(U){
  if(memo.has(U))return memo.get(U);
  let at=-1,best=-1;
  for(let i=0;i<V.length;i++)if(U&bit[i]){let count=0,b=U&G[i];while(b){count++;b&=b-1n;}if(count>best){best=count;at=i;}}
  const W=U^bit[at],A=solve(W),B=solve(W&~G[at]),C=A.slice();
  for(let k=0;k<B.length;k++)C[k+1]=(C[k+1]??0n)+B[k];
  memo.set(U,C);return C;
 }
 return solve((1n<<BigInt(V.length))-1n);
}
function annulus(p,q,h){
 const C=new Map(),add=(a,d)=>C.set(d,(C.get(d)??0n)+BigInt(a));
 const P=p**h, X=P/p, R=(q-1)*X;
 // Compute the layer sizes by summing their actual gcd class cardinalities.
 const A=j=>p**(h-j)-p**(h-j-1),U=j=>Array.from({length:j},(_,i)=>A(i)).reduce((a,b)=>a+b,0);
 const T=j=>Array.from({length:h-j-1},(_,i)=>(q-1)*A(i+1)).reduce((a,b)=>a+b,0);
 add(1,R);
 for(let j=0;j<h;j++)if(2*j<h){const d=U(j)+T(j);add(1,d+A(j));add(-1,d);}
 else {const d=U(h-j)+T(j);add(A(j),d+1);add(-A(j),d);}
 const entries=[...C].filter(([,a])=>a!==0n).sort((a,b)=>a[0]-b[0]), m=(p-1)*X,D=entries.at(-1)[0];
 ck(entries[0][0]===m&&entries[0][1]===-BigInt(p-1),'multiplicity');
 // Match inner and outer dominance by integer powers of two; no floats or roots.
 let inner=0n,outer=0n;
 for(const [d,b] of entries){const a=b<0n?-b:b;if(d>m)inner+=a<<BigInt(D-d);if(d<D)outer+=a<<BigInt(d);}
 ck(inner<(BigInt(p-1)<<BigInt(D-m)),'inner');ck(outer<(entries.at(-1)[1]<<BigInt(D)),'outer');
 return entries;
}
function expansion(C){return C.map(([d,a])=>[d,a.toString()]);}
function domainCount(n){
 const phi=d=>Array.from({length:d},(_,i)=>i+1).filter(x=>gcd(x,d)===1).length;
 function sums(m){let A=0,T=0;for(let d=2;d*d<m;d++)if(m%d===0){const a=phi(d),b=phi(m/d);A+=Math.max(a,b);if(a===b)T++;}return [A,T];}
 const [a,t]=sums(n),r=Math.floor(Math.sqrt(n)),c=r*r===n;
 let count;
 if(n%4===2)count=3n**BigInt(sums(n/2)[1]);else count=2n**BigInt(t)*BigInt(c?phi(r):1);
 return [a+Number(c),count];
}
const primes=[2,3,5,7,11,13,17,19,23,29];
let pairs=0;for(const p of primes.slice(0,4))for(const q of primes)if(q>p)for(let h=3;h<=5;h++){annulus(p,q,h);pairs++;}
function choose(n,k){let r=1n;for(let l=0;l<k;l++)r=r*BigInt(n-l)/BigInt(l+1);return r;}
for(const [p,q,h] of [[2,3,3],[2,5,3],[2,3,4],[2,7,3],[3,5,3]]){
 const n=p**h*q,raw=enumerateGraph(n),C=annulus(p,q,h),converted=[];
 for(const [d,w] of C)for(let j=0;j<=d;j++)converted[j]=(converted[j]??0n)+w*choose(d,j);
 ck(JSON.stringify(raw.map(String))===JSON.stringify(converted.map(String)),'raw polynomial on '+n);
}
ck(JSON.stringify(enumerateGraph(1).map(String))==='["1"]','optional nonzero-vertex convention for n=1');
let tested=0;for(let n=2;n<=126;n++){
 const P=enumerateGraph(n),[a,c]=domainCount(n);
 ck(a===P.length-1&&c===P.at(-1),'maximum size/count '+n);tested++;
}
const n=126,S=enumerateGraph(n);
for(const pair of [[7,14],[9,18],[7,9]]){
 const divs=new Set([2,3,6,...pair]);
 const selected=Array.from({length:n-1},(_,i)=>i+1).filter(x=>divs.has(gcd(x,n)));
 ck(selected.length===72&&selected.every((x,i)=>selected.slice(i+1).every(y=>x*y%n!==0)),'explicit maximum at 126');
}
console.log(JSON.stringify({annuli:pairs,rawPolynomials:5,optimizerRaw:tested, example126:[S.length-1,String(S.at(-1))],exceptions:[expansion(annulus(2,3,3)),expansion(annulus(2,3,4))]}));
