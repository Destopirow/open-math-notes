'use strict';
const rows=(function(){const C=(a,b)=>a.map((_,x)=>a.reduce((s,v,y)=>s+v*b[x^y],0));function* bins(n){for(let a=0;a<=n;a++)for(let b=0;b<=n-a;b++)for(let c=0;c<=n-a-b;c++)yield [a,b,c,n-a-b-c];}
const B7=[...bins(7)],D=[...bins(5)],B5=[...bins(5)];let n=0,m=0,k=0;let profiles={},rows=[];for(const B of B7)for(const Cc of B7){if(B.join()>Cc.join())continue;const h=C(B,Cc);if(h.some(x=>x%3!==1))continue;n++;
for(const d of D){const M=h.map((x,j)=>(64+3*d[j]-x)/6);if(M.some(x=>x%1||x<0))continue;
const u=C(B,M).map((v,x)=>(v+6*Cc[x]-64)/3),v=C(Cc,M).map((v,x)=>(v+6*B[x]-64)/3);
if([...u,...v].some(x=>x%1||x<0))continue;m++;
for(const q of B5){const p=M.map((x,j)=>(x-q[j])/2);if(p.some(x=>x%1||x<0))continue;
const d0=C(p,p).map((x,j)=>((x+C(q,q)[j]+36*(j===0)+C(B,B)[j]+C(Cc,Cc)[j]-41*(j===0))/2+2*C(p,q)[j]-64+2*(j===0))/3);
if(d0.some(x=>x%1||x<0))continue;k++;rows.push({B,C:Cc,M,p,q,d,u,v,d0});
const key=d.slice().sort((x,y)=>x-y).join();let t=profiles[key]??=[0,0,0];t[0]++;let b=p.some((n,i)=>Math.max(0,2*n*(n-1)-6*Math.floor(n*n/4))>[0,1,6,10,12,16][d[i]]||(n===4&&q[i]&&!d[i]));if(b)t[1]++;
}
}}
return {n,m,k,profiles,rows};})().rows;
function gate(rows,A,r){
const N=1<<r, R=Array(N).fill(0), cap=[0,1,6,10,12,16,20],inf=1e9;
for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)R[A[i]^A[j]]+=2;
const f=Array(N+1).fill(inf), f0=Array(N+1).fill(-1);
for(let m=0;m<1<<N;m++){
 let a=[];for(let i=0;i<N;i++)if(m>>i&1)a.push(i);
 let v=0;for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length;j++)v+=R[a[i]^a[j]];
 f[a.length]=Math.min(f[a.length],v);
 if(!v){let q=0;for(let i=0;i<N;i++)if(!(m>>i&1)&&a.every(x=>!R[x^i]))q++;f0[a.length]=Math.max(f0[a.length],q)}
}
let d=[0,...Array(32).fill(inf)],d0=[0,...Array(32).fill(-1)];
for(let h=0;h<(1<<(5-r));h++){let e=Array(33).fill(inf),e0=Array(33).fill(-1);for(let i=0;i<=32;i++)for(let j=0;j<=N&&i+j<=32;j++){e[i+j]=Math.min(e[i+j],d[i]+f[j]);if(d0[i]>=0&&f0[j]>=0)e0[i+j]=Math.max(e0[i+j],d0[i]+f0[j])}d=e;d0=e0}
let res={},live=[];
for(let z of rows){let key=z.d.slice().sort((a,b)=>a-b).join(), t=res[key]??=[0,0,0,0];t[0]++;let a=z.p.some((n,i)=>d[n]>cap[z.d[i]]),b=z.p.some((n,i)=>!z.d[i]&&z.q[i]>d0[n]);if(a)t[1]++;if(b)t[2]++;if(a||b)t[3]++;else live.push(z)}
return {r,f,f0,d:d.slice(0,9),d0:d0.slice(0,9),res,live};
}

function one(z){return z.p.some((n,i)=>n===4&&z.d[i]===1&&z.q[i]>=1);}
function zero(z){return z.p.some((n,i)=>n===3&&!z.d[i]&&z.q[i]>=3);}
const cap=[0,1,6,10,12,16];const live5=rows.filter(z=>!z.p.some((n,i)=>Math.max(0,2*n*(n-1)-6*Math.floor(n*n/4))>cap[z.d[i]]||(n===4&&z.q[i]&&!z.d[i])));
const outs=[gate(rows,[0,1,2,3,4,5],3).live,gate(rows,[0,1,2,3,4,8],4).live,live5].map(a=>[a.length,a.filter(one).length,a.filter(zero).length,a.filter(z=>!one(z)&&!zero(z)).length]);
if(JSON.stringify(outs)!=='[[336,144,192,0],[240,144,96,0],[336,144,192,0]]')throw Error('wrong counts');console.log(JSON.stringify(outs));