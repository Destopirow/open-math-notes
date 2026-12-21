"use strict";const cv=(a,b)=>a.map((_,x)=>a.reduce((s,v,t)=>s+v*b[x^t],0));
const out=[];
for(const A of [[3,4,4,0],[1,4,6,0]]){const n=[0,0];
 for(let i=0;i<4;i++)for(let j=i;j<4;j++){
  const L0=A.map((_,x)=>Number(i===x)+Number(j===x)),L=L0.map((v,x)=>2*v+3*Number(x===0));
  const V=cv(A,L0.map((v,x)=>v+3*Number(x===0))).map((v,x)=>16+3*Number(x===0)-v);if(V.some(v=>v<0))continue;n[0]++;
  const D=cv(L,V).map((v,x)=>v+6*L[x]+12*V[x]+18*Number(x===0)+2*A[x]-64);if(D.every(v=>v>=0&&v%3===0))n[1]++;
 }
 out.push(n);
}
const A=[1,2,4,0,4,0,0,0],n=[0,0,0,0];
for(let i=0;i<8;i++)for(let j=i;j<8;j++)for(let k=j;k<8;k++){
 const C=A.map((_,x)=>[i,j,k].filter(y=>y===x).length);
 for(let l=0;l<8;l++)for(let m=l;m<8;m++)for(let q=m;q<8;q++){
  const B=A.map((_,x)=>[l,m,q].filter(y=>y===x).length);
  if(B.some((v,x)=>v<Math.abs((x===0?3:x===1?2:0)-C[x])))continue;n[0]++;
  const cap=A.map((v,x)=>16+3*B[x]-3*v-C[x]);if(cap.some(v=>v<0))continue;n[1]++;
  function visit(i,left,cap,L){
   if(i===8){if(left)return;const U=cap.map(v=>v/2);if(U.some(v=>v%1))return;n[2]++;
    const a=cv(L,C),D=cv(L,U).map((v,x)=>v+2*a[x]+12*U[x]+6*C[x]+2*A[x]-32);
    if(D.every(v=>v>=0&&v%3===0))n[3]++;return}
   for(let a=0;a<=left;a++){const U=cap.map((v,x)=>v-a*A[x^i]);if(U.some(v=>v<0))break;visit(i+1,left-a,U,[...L,a]);}
  }
  visit(0,7,cap,[]);
 }
}
if(JSON.stringify([out,n])!=="[[[1,0],[0,0]],[24,24,38,0]]")throw Error(JSON.stringify([out,n]));console.log(JSON.stringify({transverse:out,parallel:n}));