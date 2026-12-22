"use strict";let cv=(a,b)=>a.map((_,x)=>a.reduce((s,v,t)=>s+v*b[x^t],0));let out=[];
for(let g of [0,1]){let n=[0,0,0,0],Z={};let G=g?[1,1]:[2,0],C=[8,1];for(let a=1;a<=11;a+=2)for(let l=0;l<=6;l++)for(let u=0;u<=13;u++){let A=[a,11-a],L=[l,6-l],U=[u,13-u];
let E=cv(A,L).map((v,x)=>2*v+cv(A,C)[x]+2*cv(G,U)[x]-128);if(E.some(v=>v<0||v%3))continue;n[0]++;
let D=cv(L,U).map((v,x)=>v+2*cv(U,C)[x]+cv(A,G)[x]-128);if(D.some(v=>v<0||v%3))continue;n[1]++;
let K=cv(L,L).map((v,x)=>v+cv(U,U)[x]+4*cv(L,C)[x]+cv(C,C)[x]+cv(A,A)[x]+cv(G,G)[x]-37*Number(x===0)-256);if(K.some(v=>v<0||v%6))continue;n[2]++;
let Ehi=cv(A,U).map((v,x)=>2*v+2*cv(G,L)[x]+cv(G,C)[x]-128);if(Ehi.some(v=>v<0||v%3))continue;n[3]++;const key=[a,E[0]/3].join(",");Z[key]=(Z[key]??0)+1;
}out.push({g,n,Z});}
if(JSON.stringify(out.map(x=>x.n))!=="[[65,33,19,17],[140,44,22,20]]"||out[1].Z["11,2"])throw Error(JSON.stringify(out));console.log(JSON.stringify(out));