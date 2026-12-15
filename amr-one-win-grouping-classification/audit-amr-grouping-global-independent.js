// Independent AMR regression: raw Boolean Möbius rows and direct Walsh Jacobian, no interval rows.
'use strict';
const eq=(a,b,t)=>{if(a!==b)throw Error(t+': '+a+' != '+b)};
const pop=x=>{let p=0;while(x){x&=x-1;p++}return p};
const parity=x=>pop(x)%2?-1:1;
const field=(p)=>{
 const mod=x=>((x%p)+p)%p;
 const pow=(x,n)=>{let y=1; for(;n;n>>=1,x=x*x%p)if(n&1)y=y*x%p;return y;};
 function rank(rows){
  const A=rows.map(r=>r.map(mod));let i=0;
  for(let j=0;j<A[0].length&&i<A.length;j++){
   let q=i;while(q<A.length&&!A[q][j])q++;if(q===A.length)continue;
   [A[i],A[q]]=[A[q],A[i]];const u=pow(A[i][j],p-2);
   for(let k=j;k<A[i].length;k++)A[i][k]=A[i][k]*u%p;
   for(let l=i+1;l<A.length;l++){let v=A[l][j];if(v)for(let k=j;k<A[i].length;k++)A[l][k]=mod(A[l][k]-v*A[i][k]);}
   i++;
  }
  return i;
 }
 return {mod,pow,rank};
};
const sig=(x,m,k)=>{
 let z=1,b=(1<<m)-1;for(let i=0;i<k;i++)if(((x>>(m*i))&b)===0)z=-z;return z;
};
function mobius(m,k,D,extra){
 const n=m*k+extra,W=1<<n, A=[];
 for(let eps=0;eps<=extra;eps++)for(let T=0;T<W;T++){
  const t=pop(T);if(t<D)continue;
  const roll=Array(n+1).fill(0);
  for(let x=T;;x=(x-1)&T){
   if(!extra||((x>>(n-1))===eps)) {let j=pop(x); roll[j]+=((t-j)%2?-1:1)*sig(x,m,k);}
   if(x===0)break;
  }
  A.push(roll);
 }
 return A;
}
const mul=(a,b)=>[a[0]*b[0]+2n*a[1]*b[1],a[0]*b[1]+a[1]*b[0]];
function powers(v,k){let a=[[1n,0n]];for(let j=1;j<=k;j++)a.push(mul(a[j-1],v));return a}
function halfKernel(k,A){
 const g=powers([1n,1n],2*k),h=powers([1n,-1n],2*k);
 const [c,d]=[powers([2n,-1n],k)[k],powers([2n,1n],k)[k]];
 const f=g.map((v,j)=>{let a=mul(c,v),b=mul(d,h[j]);return [a[0]-b[0],a[1]-b[1]]});
 eq(f.some(([x,y])=>x!==0n||y!==0n),true,'nonzero half covector');
 for(const r of A)for(let i=0;i<2;i++)eq(r.reduce((s,c,j)=>s+BigInt(c)*f[j][i],0n),0n,'Q(sqrt 2) half covector');
}
let rows=0, mo=0, jacs=0, entries=0, low=0, half=0;
const pairs=[[2,2],[2,3],[2,4],[2,5],[3,2],[3,3],[4,2],[5,2]];
for(const [m,k] of pairs){
 const N=m*k,{rank}=field(10007);
 const A=mobius(m,k,k-1,0),B=mobius(m,k,k,0),C=mobius(m,k,k,1);
 eq(rank(A),N+1,'A Möbius');
 eq(rank(B),m===2?N:N+1,'B Möbius');
 eq(rank(C),N+2,'extra Möbius');
 rows+=A.length+B.length+C.length;mo+=3;
 if(m===2){halfKernel(k,B);half+=B.length;}
 for(const extra of [0,1]){
  const n=N+extra,L=1<<n, pr=[17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97,101,127,151,163,223,307,401,503,601,701,1103,1201];
  let p,a;
  for(const q of pr){
   if(q<=n)continue;
   const {pow}=field(q);
   for(let x=2;x<q;x++)if(2*pow(x,m)%q===1){p=q;a=x;break;}
   if(p)break;
  }
  eq(Boolean(p),true,'group point field');
  const {pow,mod,rank}=field(p),b=mod(1-a), wt=Array.from({length:L},(_,x)=>pop(x));
  const pi=wt.map(j=>pow(a,n-j)*pow(b,j)%p), columns=Array.from({length:extra+1},(_,e)=>pi.map((q,x)=>!extra||((x>>(n-1))===e)?mod(q*sig(x,m,k)):0));
  const counts=Array(n+1).fill(0);for(const j of wt)counts[j]++;
  const inv=counts.map(c=>pow(c%p,p-2));
  const rowsJ=[];
  for(const column of columns)for(let T=0;T<L;T++){
   if(wt[T]<k){
    let s=0;for(let x=0;x<L;x++)s=mod(s+column[x]*parity(T&x));
    eq(s,0,'baseline in K');low++;
   }else{
    let r=Array(n+1).fill(0);
    for(let x=0;x<L;x++)r[wt[x]]=mod(r[wt[x]]+column[x]*parity(T&x));
    rowsJ.push(r.map((u,j)=>mod(2*u*inv[j])));
   }
  }
  eq(rank(rowsJ),m===2&&!extra?n:n+1,'direct radial Jacobian');
  jacs++;entries+=rowsJ.length*(n+1);
 }
}
console.log(JSON.stringify({moebiusMatrices:mo,moebiusRows:rows,quadraticFieldHalfRows:half,physicalModularJacobians:jacs,jacobianEntries:entries,lowWalshChecks:low}));