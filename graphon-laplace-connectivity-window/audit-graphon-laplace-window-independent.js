'use strict';
// Independent finite exact check of clocked graphon isolation moments and edge-count covariance.
const eq=(x,y,msg)=>{if(x!==y)throw Error(msg+': '+x+' != '+y);checks++;};
const choose=(n,k)=>{let a=1n;for(let i=0;i<k;i++)a=a*BigInt(n-i)/BigInt(i+1);return a;};
const fall=(x,m)=>{let a=1n;for(let i=0;i<m;i++)a*=BigInt(x-i);return a;};
const pop=x=>x?1+pop(x&(x-1)):0;
const W1=[[4,2],[2,1]], W2=[[0,3],[3,1]]; // uniformly sampled block type, W entries over 4.
let checks=0,cases=0;
for(const n of [3,4,5])for(const W of [W1,W2])for(const [lp,lq] of [[2,5],[1,7]]){
 const edges=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)edges.push([i,j]);
 const q=BigInt(4*lq), m=edges.length, states=1<<n, uni=q**BigInt(m)*BigInt(states);
 let total=0n,E=0n,E2=0n;const moments=Array(n+1).fill(0n), selected=Array(n+1).fill(0n);
 for(let ti=0;ti<states;ti++){
  const t=Array.from({length:n},(_,i)=>(ti>>i)&1), P=edges.map(([i,j])=>BigInt(lp*W[t[i]][t[j]]));
  for(let v=0;v<1<<m;v++){
   let z=1n, incident=0;
   edges.forEach(([i,j],k)=>{if((v>>k)&1){z*=P[k];incident|=(1<<i)|(1<<j);}else z*=q-P[k];});
   const s=pop(v), iso=n-pop(incident);
   total+=z;E+=BigInt(s)*z;E2+=BigInt(s*s)*z;
   for(let k=1;k<=n;k++)moments[k]+=fall(iso,k)*z;
   cases++;
  }
 }
 eq(total,uni,'probability normalization');
 for(let k=1;k<=n;k++){
  for(let f=0;f<1<<k;f++){
   const t=Array.from({length:k},(_,i)=>(f>>i)&1);
   let internal=1n;
   for(let i=0;i<k;i++)for(let j=i+1;j<k;j++)internal*=q-BigInt(lp*W[t[i]][t[j]]);
   let Q=0n;
   for(let u=0;u<2;u++)Q+=t.reduce((b,i)=>b*(q-BigInt(lp*W[i][u])),1n);
   const used=k*(k-1)/2+k*(n-k);
   selected[k]+=internal*Q**BigInt(n-k)*q**BigInt(m-used);
  }
  eq(moments[k],fall(n,k)*selected[k],'all-distinguished-isolated formula');
 }
 const s0=BigInt(W[0][0]+W[0][1]),s1=BigInt(W[1][0]+W[1][1]),lpB=BigInt(lp);
 const rhoNum=lpB*(s0+s1), rhoDen=4n*q;
 eq(E*rhoDen,uni*BigInt(m)*rhoNum,'exact edge-count mean');
 const lhs=(E2*uni-E*E)*rhoDen*rhoDen;
 const rhs=uni*uni*(BigInt(m)*rhoNum*(rhoDen-rhoNum)+6n*choose(n,3)*lpB*lpB*(s0-s1)**2n);
 eq(lhs,rhs,'exact edge-count covariance');
}
console.log({checks,exactWeightedAssignments:cases});
// Numeric diagnostic for the never-sharp logarithmic rank-one example; not part of proof.
function integrate(f,L,R,J){
 const h=(R-L)/J; let z=0;
 for(let i=0;i<J;i++)z+=f(L+(i+.5)*h);
 return z*h;
}
const mu=1-integrate(x=>x/(1+Math.log1p(-Math.log(x))),0,1,8192);
function intensity(logn,t,M){
 const logC=logn+Math.log(t/mu)-Math.log(Math.log(logn));
 return integrate(u=>Math.exp(-u)*u*Math.log(logn)/t/(1+Math.log1p(logC+Math.log(mu/u))),0,40,M);
}
for(const logn of [1e3,1e6,1e12,1e24]){
 const v=intensity(logn,1,8192);
 if(Math.abs(v-intensity(logn,1,4096))>2e-5)throw Error('quadrature refinement');
 console.log({logn,mu,theta1:v,theta2:intensity(logn,2,8192)});
}
