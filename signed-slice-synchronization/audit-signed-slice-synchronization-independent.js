'use strict';
// Exact BigInt raw projected moments, mixed third jets, Prony sharpness,
// and symbolic falling-factorial extremizers.
const assert=(x,m)=>{if(!x)throw Error(m)};
const vals=(n,f)=>Array.from({length:n},(_,i)=>f(i));
const N=38;
const C=vals(N+1,i=>vals(i+1,j=>+(j===0||i===j)).map(BigInt));
for(let i=2;i<=N;i++)for(let j=1;j<i;j++)C[i][j]=C[i-1][j]+C[i-1][j-1];
const moment=(p,K)=>vals(K+1,k=>p.reduce((a,[z,w])=>a+w*z**BigInt(k),0n));
function shift(M,c){return M.map((_,k)=>M.slice(0,k+1).reduce((u,x,j)=>u+C[k][j]*x*c**BigInt(k-j),0n))}
function third(M,i,j){
 let v=0n;for(let a=0;a<=i;a++)for(let b=0;b<=j;b++){
   const u=C[i][a]*C[j][b]*M[i-a]*M[j-b]*M[a+b];
   v+=(a+b)%2?-u:u;
 }return v
}
const dot=(a,u)=>a.reduce((s,x,i)=>s+x*u[i],0n);
const conv=(A,b)=>A.flatMap(([x,w])=>[[x,w],[x.map((z,i)=>z+b[i]),-w]]);
const t=[7n,-4n,2n];
let lines=0,blind=0,raw=0,triple=0,simplex=0,first=[0,0,0];
for(const [k,ds] of [[0,[]],[1,[[0n,1n,1n]]],[2,[[0n,1n,0n],[1n,-1n,0n]]],[2,[[1n,0n,0n],[0n,0n,1n]]]]){
 let A=[[[1n,-2n,3n],3n]];
 for(const b of ds)A=conv(A,b);
 for(let j=0;j<=7;j++)for(let l=0;l<=7;l++){
   const u=[1n,BigInt(j),BigInt(l)];
   const P=A.map(([v,w])=>[dot(v,u),w]),delta=dot(t,u),offset=BigInt(j-l);
   const M=moment(P,12), G=moment(P.map(([v,w])=>[v+delta,w]),12);
   const H=shift(M,offset);
   assert(shift(M,delta).every((x,i)=>x===G[i]),'translation moment');
   raw+=13;lines++;
   if(M.every(x=>x===0n)){blind++;continue}
   assert(M.findIndex(x=>x!==0n)===k,'actual m on nonblind trace');
   first[k]++;
   assert(G[k+1]-M[k+1]===BigInt(k+1)*delta*M[k],'first nonzero ratio');
   for(let i=0;i<=12;i++)for(let j=0;j<=12-i;j++){
     assert(third(M,i,j)===third(H,i,j)&&third(M,i,j)===third(G,i,j),'mixed third shift invariance');
     triple++;
   }
 }
}
for(let q=0;q<=12;q++){
  const v=[];for(let a=0;a<=q;a++)for(let b=0;b<=q-a;b++)v.push([a,b]);
  v.sort((x,y)=>x[0]+x[1]-y[0]-y[1]);
  const cb=(a,b)=>b<=a?C[a][b]:0n;
  for(let i=0;i<v.length;i++)for(let j=i;j<v.length;j++){
    const [a,b]=v[i],[u,w]=v[j];
    assert(cb(a,u)*cb(b,w)===(i===j?1n:0n),'simplex interpolation triangle');simplex++;
  }
}
let formal=0, bisSharp=0,rawSharp=0;
for(let m=1;m<=12;m++){
 const p=x=>vals(m,j=>BigInt(m+1+j)-x).reduce((a,b)=>a*b,1n);
 const b=vals(m+1,i=>p(BigInt(i))), c=[];
 for(let j=0;j<=m;j++){c.push(b[0]);for(let i=0;i<m-j;i++)b[i]=b[i+1]-b[i]}
 for(let k=0;k<=2*m+1;k++){
   const x=BigInt(k),v=c.slice(0,k+1).reduce((y,g,j)=>y+g*C[k][j],0n);
   assert(v===p(x),'falling factorial expansion');
   if(k>m)assert((v===0n)===(k<=2*m),'first formal obstructed order');
   formal++;
 }
}
function multiplyLinear(a,r){const b=vals(a.length+1,()=>0n);
 a.forEach((v,i)=>{b[i]+=v;b[i+1]-=r*v});return b;
}
function reciprocal(a,N){
 const b=vals(N+1,()=>0n);b[0]=1n;
 for(let k=1;k<=N;k++)for(let j=1;j<=Math.min(k,a.length-1);j++)b[k]-=a[j]*b[k-j];
 return b
}
for(let s=2;s<=9;s++){
 const K=4*s-3, x=vals(s,j=>BigInt(4*(j+1))), a=x.reduce(multiplyLinear,[1n]);
 // P(z) has one root at the center of each disjoint interval (x_j-1,x_j+1).
 // P+1 has opposite signs there too, so has exactly s simple real roots.
 const P=z=>x.reduce((u,r)=>u*(z-r),1n);
 for(const r of x){assert((P(r-1n)+1n)*(P(r+1n)+1n)<0n,'perturbed simple real roots')}
 const b=[...a];b[s]+=1n; 
 const mom=den=>[...vals(s-1,()=>0n),...reciprocal(den,K-s+1)];
 const U=mom(a),V=mom(b);
 for(let j=0;j<2*s;j++){
   assert((U[j]===V[j])===(j<2*s-1),'exact first raw-moment difference');rawSharp++;
 }
 let top=false;
 for(let i=0;i<=K;i++)for(let j=0;j<=K-i;j++){
   if(third(U,i,j)!==third(V,i,j)){assert(i+j===K,'exact first bispectrum difference');top=true;}
   bisSharp++;
 }
 assert(top,'must attain upper bispectral order');
}
console.log(JSON.stringify({lines,blind,first,raw,triple,simplex,formal,rawSharp,bisSharp}));
