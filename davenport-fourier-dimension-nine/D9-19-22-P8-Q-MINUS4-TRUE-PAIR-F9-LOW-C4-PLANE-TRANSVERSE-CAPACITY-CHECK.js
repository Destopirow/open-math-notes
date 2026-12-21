"use strict";
const profiles=[[[0,3],[1,2],[2,2],[4,2],[8,2]],[[0,1],[1,4],[2,2],[4,2],[8,2]],...[3,7,15].map(w=>[[0,1],...[1,2,4,8,w].map(x=>[x,2])])];
const cv=(a,b)=>a.map((_,x)=>a.reduce((s,v,t)=>s+v*b[x^t],0));
const outputs=[];
for(const p of profiles){
 const A=Array(16).fill(0);p.forEach(([x,v])=>A[x]=v);
 const n=[0,0,0];
 for(let l=0;l<16;l++)for(const Z of [...new Set([0,l])]){
  const Y=l===Z?[]:[l,Z];
  const cap=A.map((a,x)=>8+6*Number(x===0)+3*Number(x===l)-2*a-Number(x===Z)-Y.reduce((s,y)=>s+A[x^y],0));
  if(cap.some(x=>x<0))continue;
  function visit(start,cap,L){
   if(L.length===(8-Y.length)/2){n[0]++;
    const a=cap.map((_,x)=>Number(Y.includes(x))+2*L.filter(t=>t===x).length);
    for(let r=0;r<16;r++)for(let s=r;s<16;s++){
     const C=cap.map((_,x)=>Number(x===Z)+2*Number(x===r)+2*Number(x===s));
     const T=cap.map((v,x)=>(v+Number(x===Z)-C[x])/2);
     if(T.some(v=>v<0||v%1||v>8))continue;n[1]++;
     const at=cv(a,T),ac=cv(a,C);
     if(at.some((v,x)=>{const K=v+8*T[x]+2*ac[x]+4*C[x]+2*A[x]-16;return K<0||K%3;}))continue;
     n[2]++;
    }return;
   }
   for(let r=start;r<16;r++){const u=cap.map((a,x)=>a-2*A[x^r]);if(u.some(x=>x<0))continue;visit(r,u,[...L,r]);}
  }
  visit(0,cap,[]);
 }
 outputs.push(n);
}
if(JSON.stringify(outputs)!=="[[0,0,0],[16,466,0],[12,312,0],[12,396,0],[0,0,0]]")throw Error(JSON.stringify(outputs));console.log(JSON.stringify(outputs));