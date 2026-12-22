"use strict";const cv=(a,b)=>a.map((_,x)=>a.reduce((s,v,t)=>s+v*b[x^t],0));const out=[];
for(let b of [0,2]){const G=[1,0,0,0];G[b]++;const AA=cv(G,G);let n=[0,0,0,0],summary={};
 for(let a=1;a<=11;a+=2)for(let b1=0;b1<=11-a;b1++)for(let c=0;c<=11-a-b1;c++){
  const A=[a,b1,c,11-a-b1-c];if(A.filter(v=>v).length<2||A.includes(1))continue;
  const S=new Set([0]);for(let x=0;x<4;x++)if(A[x]||x===b)for(let y of [...S])S.add(x^y);if(S.size!==4)continue;
  const H=A.map(v=>v%2),rem=(9-H.reduce((s,v)=>s+v,0))/2;
  for(let i=0;i<=rem;i++)for(let j=0;j<=rem-i;j++)for(let k=0;k<=rem-i-j;k++){
   const B=[i,j,k,rem-i-j-k],cap=A.map((a,x)=>32-3*H[x]+3*B[x]-9*((a-H[x])/2));if(cap.some(v=>v<0))continue;
   for(let p=0;p<=6;p++)for(let q=0;q<=6-p;q++)for(let r=0;r<=6-p-q;r++){
    const L=[p,q,r,6-p-q-r],M=cv(A,L).map((v,x)=>cap[x]-v);if(M.some(v=>v<0))continue;
    if(!b){if(M.some(v=>v%2))continue;check(M.map(v=>v/2));}
    else if(M[0]===M[2]&&M[1]===M[3])for(let u=0;u<=M[0];u++)for(let v=0;v<=M[1];v++)check([u,v,M[0]-u,M[1]-v]);
    function check(U){if(U.reduce((s,v)=>s+v,0)!==13)return;n[0]++;
     const D=cv(L,U).map((v,x)=>v+18*U[x]+cv(A,G)[x]-64);if(D.some(v=>v<0||v%3))return;n[1]++;
     const K=cv(L,L).map((v,x)=>v+cv(U,U)[x]+36*L[x]+cv(A,A)[x]+AA[x]+44*Number(!x)-128);if(K.some(v=>v<0||v%6))return;n[2]++;
     const E=cv(A,U).map((v,x)=>2*v+2*cv(G,L)[x]+9*G[x]-64);if(E.some(v=>v<0||v%3))return;n[3]++;
     const Z=A.map((a,x)=>[a,H[x]+2*B[x]]).filter(([a])=>a).sort((a,b)=>a[0]-b[0]||a[1]-b[1]);let k=JSON.stringify(Z);summary[k]=(summary[k]??0)+1;
    }
   }
  }
 }out.push({b,n,summary});
}
const want=[{"b":0,"n":[3212,171,33,33],"summary":{"[[2,2],[3,1],[6,6]]":6,"[[3,1],[3,1],[5,7]]":9,"[[2,2],[3,1],[3,1],[3,5]]":9,"[[2,6],[3,1],[3,1],[3,1]]":3,"[[2,4],[4,2],[5,3]]":6}},{"b":2,"n":[11242,180,0,0],"summary":{}}];if(JSON.stringify(out)!==JSON.stringify(want))throw Error(JSON.stringify(out));console.log(JSON.stringify(out));