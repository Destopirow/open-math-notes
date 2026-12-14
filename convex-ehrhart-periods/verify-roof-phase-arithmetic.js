#!/usr/bin/env node
"use strict";
// Node.js, standard library only. Exact BigInt fractions; no numerical Fourier.
const ck=(c,m)=>{if(!c)throw Error(m);}, A=n=>Array.from({length:n},(_,i)=>i);
const abs=x=>x<0n?-x:x, pw=(x,k)=>x**BigInt(k);
const gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a;};
const q=(a,b=1n)=>{ck(b!==0n,"zero denominator");if(b<0n){a=-a;b=-b;}const g=gcd(a,b);return[a/g,b/g];};
const z=q(0n),add=(a,b)=>q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>q(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),mul=(a,b)=>q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>q(a[0]*b[1],a[1]*b[0]),sc=(a,b)=>q(a[0]*b,a[1]),sum=a=>a.reduce(add,z),zero=a=>a[0]===0n;
function solve(M,v){
 const n=v.length,B=M.map((r,i)=>[...r,v[i]]);
 for(let i=0;i<n;i++){
  const j=B.findIndex((r,j)=>j>=i&&!zero(r[i]));if(j<0)return null;
  [B[i],B[j]]=[B[j],B[i]];const x=B[i][i];B[i]=B[i].map(y=>div(y,x));
  for(let j=0;j<n;j++)if(j!==i&&!zero(B[j][i])){
   const x=B[j][i]; B[j]=B[j].map((y,k)=>sub(y,mul(x,B[i][k])));
  }
 }
 return B.map(r=>r[n]);
}
function pm(a,b){
 const c=Array(a.length+b.length-1).fill(0n);
 for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];return c;
}
const pp=(a,n)=>A(n).reduce(b=>pm(a,b),[1n]), ev=(a,x)=>a.reduceRight((v,u)=>x*v+u,0n);
function bp(a,b){
 const c=Array.from({length:a.length+b.length-1},()=>[]);
 for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++){
  const x=pm(a[i],b[j]),s=c[i+j]; for(let k=0;k<x.length;k++)s[k]=(s[k]??0n)+x[k];
 }
 return c;
}
function pol(d,J,K){
 let p=[pp([1n,K],d-J-1)];
 for(let i=1;i<J;i++)p=bp(p,[[1n,K],[K**3n]]);
 return [bp(p,[[1n],[6n*K,12n*K*K]]),bp(p,[[0n,-K,-2n*K*K],[K,2n*K*K]])];
}
let sections=0;
for(let d=2;d<=7;d++)for(let J=1;J<d;J++)for(const K of [2n,3n]){
 const [p,t]=pol(d,J,K);
 for(let nn=0;nn<=8;nn++)for(let aa=0;aa<=nn;aa++)for(const e of [-1n,1n]){
  const n=BigInt(nn),a=BigInt(aa),g=K**3n;let c=0n;
  // Count literal integer v-intervals independently at each integer u.
  for(let u=-K*a;u<=K*a;u++)c+=8n*K*a+(n-a)*(6n+e)*K-(u<0n?-8n*u:0n)+1n;
  c*=pw(1n+(g+K)*a+g*(n-a),J-1)*pw(1n+K*a,d-J-1);
  ck(c===A(J+1).reduce((v,l)=>v+pw(n,l)*(ev(p[l],a)+e*ev(t[l],a)),0n),"section");sections++;
 }
}
function f(s,d){
 return A(d+1).map(u=>{
  // Interpolate the polynomial part directly from power sums at multiples of s.
  const X=A(u+2).map(i=>BigInt(s*i));
  const Y=X.map((_,i)=>X.slice(0,i+1).reduce((v,x)=>v+pw(x,u),0n));
  return A(s).map(r=>{
   const t=BigInt(r);
   const P=sum(X.map((x,i)=>X.reduce((y,j,k)=>i===k?y:mul(y,q(t-j,x-j)),q(Y[i]))));
   return sub(q(pw(t,u)),P);
  });
 });
}
const proper=n=>A(n).filter(k=>k&&n%k===0);
const phi=[[1n]];
for(let n=1;n<=20;n++){
 let p=Array(n+1).fill(0n);p[0]=-1n;p[n]=1n;
 for(const k of proper(n)){
  const a=phi[k],d=a.length-1,b=Array(p.length-d).fill(0n);
  for(let i=p.length-1;i>=d;i--){
   const x=p[i];b[i-d]=x;for(let j=0;j<=d;j++)p[i-d+j]-=x*a[j];
  }
  ck(p.every(x=>x===0n),"cyclotomic division");p=b;
 }
 phi[n]=p;
}
function prim(c,s){
 const p=phi[s],d=p.length-1;c=[...c];
 for(let i=c.length-1;i>=d;i--){
  const x=c[i];for(let j=0;j<=d;j++)c[i-d+j]=sub(c[i-d+j],sc(x,p[j]));
 }
 return c.slice(0,d).some(x=>!zero(x));
}
function trial(d,J,s){
 const reps=proper(s), groups=[...proper(s).filter(i=>i!==1),s], F=f(s,d);
 const ms=pp(Array(s).fill(1n),2*J+2), H=A(ms.length).map(i=>s+i);
 const R=A(s).map(r=>H.filter(h=>h%s===r)), T=R.map(h=>h.slice(0,J+1));
 const W=A(J+1).map(l=>H.map((h,i)=>ms[i]*pw(BigInt(h),l)));
 for(const w of W){
  const u=R.map(r=>r.reduce((x,h)=>x+w[h-s],0n));ck(u.every(x=>x===u[0]&&x>0n),"moments");
 }
 return K=>{
  const [p,t]=pol(d,J,K), V=p=>A(s).map(r=>sum(p.map((c,u)=>sc(F[u][r],c))));
  const P=p.map(V), G=t.map(V), b=A(s).map(()=>Array(J+1).fill(z));
  // Directly evaluate all group sums at the nonzero gcd-class representatives;
  // does not rely on Bernoulli/Jordan formulas.
  for(let l=0;l<J;l++){
   const M=reps.map(r=>groups.map(e=>sum(A(e).map(j=>G[l][(j*(s/e)*r)%s]))));
   const g=reps.map(r=>sc(sum(H.map((h,i)=>sc(P[l][h*r%s],W[l][i]))),-1n));
   const x=solve(M,g);if(!x)return false;
   for(let r=1;r<s;r++)b[r][l]=sum(x.filter((_,j)=>r%(s/groups[j])===0));
  }
  const mu=Array(H.length).fill(z);
  for(let r=1;r<s;r++){
   const hh=T[r],u=solve(A(J+1).map(l=>hh.map(h=>q(W[l][h-s]))),b[r]);ck(u,"Vandermonde");
   u.forEach((x,i)=>{mu[hh[i]-s]=x;});
  }
  if(mu.some(x=>2n*abs(x[0])>=x[1]))return false;
  let top=null;
  for(let l=0;l<=J;l++){
   const c=A(s).map(r=>sum(H.map((h,i)=>sc(add(P[l][h*r%s],mul(mu[i],G[l][h*r%s])),W[l][i]))));
   if(l<J)ck(c.every(zero),"lower cancellation");else top=c;
  }
  if(!prim(top,s))return false;
  ck(proper(s).every(t=>top.some((x,r)=>!zero(sub(x,top[(r+t)%s])))),"exact period");
  return true;
 };
}
console.log("literal lattice sections:",sections);
for(const [d,J,s] of [[2,1,2],[3,2,2],[3,2,6],[4,3,5],[5,4,8],[6,1,9],[6,5,10],[7,6,12],[8,7,6],[8,4,8]]){
 const ok=trial(d,J,s);let K=2n;
 while(!ok(K)){K*=2n;ck(K<2n**60n,"scale");}
 console.log("d="+d+" J="+J+" s="+s+" K="+K+": positive weights, all lower phases zero, primitive coefficient nonzero");
}
