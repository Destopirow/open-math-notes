"use strict";
const cv=(a,b)=>a.map((_,x)=>a.reduce((s,v,t)=>s+v*b[x^t],0));
const axes=[0,1,2,4,8],qs=[],g=k=>k%2?4-k:k;
for(let a=0;a<=8;a++){qs[a]=[];for(let c=0;c<=6;c++){let m=99;for(let i=Math.max(0,a-4);i<=Math.min(a,4);i++)for(let t=c%2;t<=Math.min(c,8-c,4);t+=2)m=Math.min(m,Math.abs(g(i)-t)+Math.abs(g(a-i)-t));qs[a].push(m);}}
const extra=Array.from({length:16},(_,i)=>i).filter(x=>!axes.includes(x));
let prof=[];
for(const S of [axes,...extra.map(x=>axes.concat(x))]){
 function fill(i,left,a){if(i===S.length){if(left)return;const A=Array(16).fill(0);S.forEach((s,j)=>A[s]=a[j]);if(A[0]%2!==1||A.reduce((s,v)=>s+Math.min(...qs[v]),0)>9)return;prof.push(A);return}
 for(let k=1;k<=8&&k<=left-(S.length-i-1);k++)fill(i+1,left-k,[...a,k]);}fill(0,11,[]);
}
const stat=[0,0,0,0,0,0];let sample;
for(const A of prof){const H=A.flatMap((v,x)=>v%2?[x]:[]),J=A.map(v=>v>>1),budget=(9-H.length)/2;if(budget<0)continue;
 const indices=Array.from({length:16},(_,x)=>x).sort((a,b)=>A[b]-A[a]), C=Array(16).fill(0), cap=Array(16).fill(0),B=Array(16).fill(0);
 function visit(i,c,b){if(i===16){if(c||b)return;stat[0]++;const y=A.map((_,x)=>H.reduce((s,t)=>s+cap[x^t],0)%2),rem=9-y.reduce((s,v)=>s+v,0);if(rem<0||rem%2)return;
 const M=cv(A,y),V=cap.map((v,x)=>v-M[x]);if(V.some(v=>v<0))return;stat[1]++;
 function place(i,left,M,L){if(!left){const U=M.map(v=>v/2);if(U.some(v=>v<0||v%1))return;stat[2]++;
  const a=cv(L,U),d=cv(L,C);
  const K=a.map((v,x)=>v+2*d[x]+6*U[x]+3*C[x]+2*A[x]-16);if(K.some(v=>v<0||v%3))return;stat[3]++;
  const T=cv(U,U),v=cv(U,C),q=cv(C,C),A2=cv(A,A),s=cv(L,L).map((w,x)=>w+T[x]+12*L[x]+4*v[x]+q[x]+A2[x]-24*Number(x===0)-32);if(s.some(v=>v<0||v%6))return;stat[4]++;
  const high=cv(A,U).map((v,x)=>2*v+cv(A,C)[x]+4*L[x]+6*Number(x===0)-16);if(high.some(v=>v<0||v%3))return;stat[5]++;
  if(!sample)sample={A,B:B.slice(),L,U,C:C.slice(),K,s,high};return}
  for(let x=i;x<16;x++){const u=M.map((v,j)=>v-2*A[j^x]);if(u.some(v=>v<0))continue;const l=L.slice();l[x]+=2;place(x,left-1,u,l);}
 }
 place(0,rem/2,V,y);return;}
 const x=indices[i];for(let q=0;q<=c;q++){
   const m=(qs[A[x]][q]-A[x]%2)/2,lo=Math.max(m,Math.ceil((3*J[x]+q-8)/3));
   for(let z=lo;z<=b;z++){C[x]=q;B[x]=z;cap[x]=8+3*z-3*J[x]-q;visit(i+1,c-q,b-z);}
 }
 }
 visit(0,6,budget);
}
if(prof.length!==776||JSON.stringify(stat)!=="[132385,63824,1668,0,0,0]")throw Error(JSON.stringify({profile:prof.length,stat,sample}));console.log(JSON.stringify({profile:prof.length,stat,qs}));