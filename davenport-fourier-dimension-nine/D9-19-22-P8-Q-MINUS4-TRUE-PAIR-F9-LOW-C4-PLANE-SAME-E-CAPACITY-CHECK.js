"use strict";
const axes=[1,2,4,8,16];
const profiles=[
 [[0,1],...axes.map(x=>[x,2])],
 [[0,3],[1,1],[2,1],[4,2],[8,2],[16,2]],
 [[0,1],[1,1],[2,1],[4,2],[8,2],[16,4]],
];
for(let n=2;n<=5;n++){let w=(1<<n)-1;
 for(let b=0;b<=1;b++)for(let i=0;i<=n;i++){let j=2-b-i;if(j<0||j>5-n)continue;
 const odd=new Set([...axes.slice(0,i),...axes.slice(n,n+j),...(b?[w]:[])]);
 profiles.push([[0,1],...axes.concat(w).map(x=>[x,odd.has(x)?1:2])]);}}
const outputs=[];
for(const p of profiles){
 const A=Array(32).fill(0);p.forEach(([x,v])=>A[x]=v);
 const H=p.filter(([,a])=>a%2).map(([x])=>x);
 let rows=0,capOK=0,complete=0,prefix=[0,0,0,0];
 for(let x=0;x<32;x++)for(let y=x;y<32;y++)for(let z=y;z<32;z++){
  const B=[x,y,z],bc=Array(32).fill(0);B.forEach(t=>bc[t]++);
  const S=[...new Set(B)];
  for(const Z of [...S.map(t=>[t]),...(S.length===3?[S]:[])]){
   rows++;const parity=Array(32).fill(0);
   for(const h of H)for(const t of B.concat(Z))parity[h^t]^=1;
   const Y=parity.flatMap((v,t)=>v?[t]:[]);if(Y.length>8)continue;
   const lo=A.map((a,t)=>Z.includes(t)?1:H.includes(t)&&bc[t]<2?2:0);
   if(lo.reduce((s,t)=>s+t,0)>5)continue;
   const cap=A.map((a,t)=>4+3*bc[t]-2*a-lo[t]-Y.reduce((s,r)=>s+A[t^r],0));
   if(cap.some(v=>v<0))continue;capOK++;
   function visit(start,chosen,C){
    if(chosen===(8-Y.length)/2){complete++;return}
    for(let i=start;i<32;i++){if(Y.includes(i))continue;
     const slice=C.map((s,t)=>s-2*A[t^i]);if(slice.some(s=>s<0))continue;
     prefix[chosen]++;visit(i+1,chosen+1,slice);}
   }
   visit(0,0,cap);
  }
 }
 outputs.push({H,rows,capOK,prefix,complete});
}
if(outputs.length!==19||outputs.some(x=>x.complete))throw Error(JSON.stringify(outputs));console.log(JSON.stringify(outputs));