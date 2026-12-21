"use strict";
const profiles=[];
function mk(i,A,sum){if(i===8){if(sum===11&&A.filter(v=>v).length>=4)profiles.push(A);return}for(let a=i?0:1;a<=8&&sum+a<=11;a+=2)mk(i+1,[...A,a],sum+a)}
mk(0,[],0);
const n=[0,0,0,0],cv=(a,b)=>a.map((_,x)=>a.reduce((s,v,t)=>s+v*b[x^t],0));
for(const A of profiles)for(let l=0;l<8;l++)for(const Z of [...new Set([0,l])]){
 const Y=l===Z?[]:[l,Z];
 const cap=A.map((a,x)=>16+6*Number(x===0)+3*Number(x===l)-2*a-Number(x===Z)-Y.reduce((s,y)=>s+A[x^y],0));if(cap.some(x=>x<0))continue;
 function visit(start,cap,L){
  if(L.length===(8-Y.length)/2){n[0]++;
   const a=cap.map((_,x)=>Number(Y.includes(x))+2*L.filter(t=>t===x).length);
   for(let r=0;r<8;r++)for(let s=r;s<8;s++){
    const C=cap.map((_,x)=>Number(x===Z)+2*Number(x===r)+2*Number(x===s));
    const T=cap.map((v,x)=>(v+Number(x===Z)-C[x])/2);
    if(T.some(v=>v<0||v%1||v>16))continue;n[1]++;
    const at=cv(a,T),ac=cv(a,C);
    if(at.some((v,x)=>{const K=v+8*T[x]+2*ac[x]+4*C[x]+2*A[x]-32;return K<0||K%3;}))continue;n[2]++;
    const aa=cv(a,a),tt=cv(T,T),tc=cv(T,C),cc=cv(C,C),ff=cv(A,A);
    if(aa.some((v,x)=>{const K=v+tt[x]+16*a[x]+4*tc[x]+cc[x]+ff[x]-64-17*Number(x===0);return K<0||K%6;}))continue;n[3]++;
   }return;
  }
  for(let r=start;r<8;r++){const u=cap.map((a,x)=>a-2*A[x^r]);if(u.some(x=>x<0))continue;visit(r,u,[...L,r]);}
 }
 visit(0,cap,[]);
}
if(profiles.length!==546||JSON.stringify(n)!=="[51856,869512,5152,0]")throw Error(JSON.stringify({profiles:profiles.length,n}));console.log(JSON.stringify({profiles:profiles.length,n}));