function verifyPeriodic(){
const mod=x=>(x%3+3)%3,par=x=>{let p=0;for(;x;x&=x-1)p^=1;return p},pop=x=>{let z=0;for(;x;x&=x-1)z++;return z};let freq=[0,...Array.from({length:63},(_,i)=>i+1).filter(x=>[2,5].includes(pop(x)))],k=freq.length;
let E=Array.from({length:64},(_,x)=>freq.map(b=>par(x&b)?2:1)),I=[],reduced=[];
for(let i=63;i>=0;i--){let v=E[i].slice();for(let [j,w]of reduced){let a=v[j];if(a)for(let q=0;q<k;q++)v[q]=mod(v[q]-a*w[q])}let j=v.findIndex(x=>x);if(j<0)continue;let a=v[j];v=v.map(x=>mod(x*a));reduced.push([j,v]);I.push(i);if(I.length===k)break}
if(I.length!==22)throw Error("rank");let A=I.map((x,i)=>[...E[x],...Array.from({length:k},(_,j)=>+(i===j))]);for(let j=0;j<k;j++){let i=A.findIndex((r,l)=>l>=j&&r[j]);if(i<0)throw Error("rank");[A[i],A[j]]=[A[j],A[i]];let b=A[j][j];A[j]=A[j].map(x=>mod(x*b));for(let l=0;l<k;l++)if(l!==j){let b=A[l][j];A[l]=A[l].map((x,q)=>mod(x-b*A[j][q]))}}
let g=Array.from({length:k},(_,i)=>E.map(r=>mod(r.reduce((s,x,j)=>s+x*A[j][k+i],0)))),constant=Array.from({length:k},(_,i)=>A[0][k+i]);
for(let i=0;i<k;i++)if(I.some((x,j)=>g[i][x]!==+(i===j)))throw Error("basis");
let v=new Int8Array(64),ct=0,withConst=0,min=65;function dfs(start,depth,c){ct++;if(c===2){withConst++;let w=0;for(let x of v)if(x)w++;min=Math.min(min,w);if(w<=13)throw Error("low")}if(depth===4)return;for(let j=start;j<22;j++)for(let a=1;a<3;a++){for(let x=0;x<64;x++)v[x]=(v[x]+a*g[j][x])%3;dfs(j+1,depth+1,(c+a*constant[j])%3);for(let x=0;x<64;x++)v[x]=(v[x]+(3-a)*g[j][x])%3}}
dfs(0,0,0);return {I,ct,withConst,min,solutions:0}
}
const fs=require("fs"),path=require("path"),read=(d,n)=>JSON.parse(fs.readFileSync(path.join(__dirname,d,n),"utf8"));
const old="../d9-weighted-rank7-f14-spectral-813-of-839";const Fs=[0,300,600].flatMap(i=>read(old,"D9-F14-RANK7-RELATION-CODE-ACTUAL-PHYSICAL-REPRESENTATIVES-"+i+".json").F);
let periodic=[];for(let i=0;i<Fs.length;i++){let f=Fs[i].F,m=new Set(f),d=[];for(let t=1;t<128;t++)if(f.every(x=>m.has(x^t)))d.push(t);if(d.length)periodic.push({i,d})}if(periodic.length!==1||periodic[0].i!==170)throw Error("periodic"); console.log(JSON.stringify({...verifyPeriodic(),periodic},null,2));
