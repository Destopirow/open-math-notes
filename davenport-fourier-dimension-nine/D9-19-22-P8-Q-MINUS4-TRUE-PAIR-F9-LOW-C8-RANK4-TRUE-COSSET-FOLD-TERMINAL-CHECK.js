"use strict";const cv=(a,b)=>a.map((_,x)=>a.reduce((s,v,t)=>s+v*b[x^t],0));const Ac=[];
function mk(i,A,sum){if(i===8){if(sum===11&&A.filter(v=>v).length>=4){const labels=A.flatMap((v,x)=>v?[x]:[]),sp=new Set([0]);for(const x of labels)for(const y of [...sp])sp.add(x^y);if(sp.size===8)Ac.push(A);}return}for(let a=i?0:1;a<=8&&sum+a<=11;a+=2)mk(i+1,[...A,a],sum+a)}
mk(0,[],0);
const n=[0,0,0];
for(const A of Ac){const M=A.map((a,x)=>16+8*Number(x===0)-4*a);if(M.some(x=>x<0))continue;n[0]++;
 function visit(i,left,L,cap){if(i===8){if(left)return;const U=cap.map(v=>v/2);if(U.some(v=>v%1))return;n[1]++;
  const top=cv(L,U).map((v,x)=>v+2*L[x]+16*U[x]+2*A[x]+8*Number(x===0)-32);
  if(top.some(v=>v<0||v%3))return;n[2]++;return}
  for(let k=0;k<=left;k++){const C=cap.map((a,x)=>a-k*A[x^i]);if(C.some(v=>v<0))break;visit(i+1,left-k,[...L,k],C)}
 }
 visit(0,6,[],M);
}
const p=[];for(const j of [0,3])for(let t=0;t<4;t++){let L=[0,0,0,0];L[t]+=2;L[0]+=j===0?4:3;if(j===3)L[3]++;
 const A=[3,4,4,0],v=cv(A,L),U=v.map((q,x)=>(32+5*Number(x===0)+3*Number(x===j)-4*A[x]-q)/2);
 if(U.every(x=>x>=0&&x%1===0))throw Error(JSON.stringify({j,t,U}));p.push(U);}
if(Ac.length!==476||JSON.stringify(n)!=="[392,420,0]")throw Error(JSON.stringify({A:Ac.length,n}));console.log(JSON.stringify({A:Ac.length,n,p}));