'use strict';
const o=(function(){const C=(a,b)=>a.map((_,x)=>a.reduce((s,v,y)=>s+v*b[x^y],0));function* bins(n){for(let a=0;a<=n;a++)for(let b=0;b<=n-a;b++)for(let c=0;c<=n-a-b;c++)yield [a,b,c,n-a-b-c];}
const B7=[...bins(7)],D=[...bins(5)],B5=[...bins(5)];let n=0,m=0,k=0;let profiles={};for(const B of B7)for(const Cc of B7){if(B.join()>Cc.join())continue;const h=C(B,Cc);if(h.some(x=>x%3!==1))continue;n++;
for(const d of D){const M=h.map((x,j)=>(64+3*d[j]-x)/6);if(M.some(x=>x%1||x<0))continue;
const u=C(B,M).map((v,x)=>(v+6*Cc[x]-64)/3),v=C(Cc,M).map((v,x)=>(v+6*B[x]-64)/3);
if([...u,...v].some(x=>x%1||x<0))continue;m++;
for(const q of B5){const p=M.map((x,j)=>(x-q[j])/2);if(p.some(x=>x%1||x<0))continue;
const d0=C(p,p).map((x,j)=>((x+C(q,q)[j]+36*(j===0)+C(B,B)[j]+C(Cc,Cc)[j]-41*(j===0))/2+2*C(p,q)[j]-64+2*(j===0))/3);
if(d0.some(x=>x%1||x<0))continue;k++;
const key=d.slice().sort((x,y)=>x-y).join();let t=profiles[key]??=[0,0,0];t[0]++;let b=p.some((n,i)=>Math.max(0,2*n*(n-1)-6*Math.floor(n*n/4))>[0,1,6,10,12,16][d[i]]||(n===4&&q[i]&&!d[i]));if(b)t[1]++;
}
}}
return {n,m,k,profiles};})();if(o.n!==1050||o.m!==740||o.k!==3680||o.profiles['1,1,1,2'][0]-o.profiles['1,1,1,2'][1]!==144||o.profiles['0,0,2,3'][0]-o.profiles['0,0,2,3'][1]!==192||o.profiles['0,0,0,5'][0]!==o.profiles['0,0,0,5'][1])throw Error('wrong counts');console.log(JSON.stringify(o,null,2));