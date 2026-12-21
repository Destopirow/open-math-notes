"use strict";const cv=(a,b)=>a.map((_,x)=>a.reduce((s,v,t)=>s+v*b[x^t],0));const out=[];
for(let h of [5,7]){const N=h===5?4:2,unit=64/N,d=(11-h)/2,j=(9-h)/2,Ao=[],n=[0,0,0,0,0];
 function ds(i,left,A){if(i===N){if(left)return;const sp=new Set([0]);for(let x=0;x<N;x++)if(A[x])for(let t of [...sp])sp.add(t^x);if(sp.size!==N)return;Ao.push(A.map((v,x)=>2*v+h*Number(x===0)));return;}for(let a=0;a<=left;a++)ds(i+1,left-a,[...A,a]);}ds(0,d,[]);
 for(const A of Ao)for(let x=0;x<N;x++)for(let y=x;y<N;y++){
  const R=A.map((_,i)=>Number(i===x)+Number(i===y)),D=A.map((v,i)=>(v-h*Number(i===0))/2),P=A.map((_,i)=>8*Number(i===0)),ar=cv(A,R),C0=R.map((v,i)=>2*v+Number(i===0));
  function bs(i,left,B){if(i===N){if(left)return;const cap=A.map((v,t)=>2*unit+h*Number(t===0)+3*B[t]-D[t]-ar[t]-8*v);if(cap.some(v=>v<0))return;n[0]++;
   function us(i,left,U){if(i===N){if(left)return;const C=cap.map((v,x)=>v-2*U[x]);if(C.reduce((s,v)=>s+v,0)!==4)return;n[1]++;
    const lu=cv(P,U),lc=cv(P,C),uc=cv(U,C0),cc=cv(C0,C),K=lu.map((v,x)=>v+2*lc[x]+2*uc[x]+cc[x]+2*A[x]-4*unit);if(K.some(v=>v<0||v%3))return;n[2]++;
 const M=cv(P,P).map((v,x)=>v+cv(U,U)[x]+4*cv(P,C0)[x]+4*cv(U,C)[x]+cv(C0,C0)[x]+cv(C,C)[x]+cv(A,A)[x]-33*Number(x===0)-8*unit);
 if(M.some(v=>v<0||v%6))return;n[3]++;
 const E=cv(A,U).map((v,x)=>2*v+cv(A,C)[x]+4*P[x]+2*C0[x]-4*unit);if(E.some(v=>v<0||v%3))return;n[4]++;console.log(JSON.stringify({A,B,R,U,C,K,M,E}));return;}
    for(let v=0;v<=Math.min(left,cap[i]>>1);v++)us(i+1,left-v,[...U,v]);}us(0,11,[]);return;}
   for(let v=0;v<=left;v++)bs(i+1,left-v,[...B,v]);}bs(0,j,[]);
 }out.push({h,A:Ao.length,n});}
if(JSON.stringify(out.map(x=>x.n))!=="[[0,0,0,0,0],[6,14,7,0,0]]")throw Error(JSON.stringify(out));console.log(JSON.stringify(out));