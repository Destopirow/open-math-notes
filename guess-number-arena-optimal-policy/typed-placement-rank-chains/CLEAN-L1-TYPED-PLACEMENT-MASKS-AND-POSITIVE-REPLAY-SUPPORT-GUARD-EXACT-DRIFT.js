'use strict';
const fs=require('node:fs');const A=JSON.parse(fs.readFileSync(process.argv[2],'utf8'));
const D=[...'0123456789'],Q=['122777777','355','4666'],route=Array.from({length:9},()=>[]);
function Y(q,X){return [...q].reduce((z,x)=>z+ +X.includes(x),0);}
for(let m=1;m<1024;m++){let X=D.filter((_,i)=>m>>i&1),k=X.length;if(X.includes(''+k)||X.every(x=>'089'.includes(x)))continue;route[Y('08899999',X)].push({X,k,lab:Q.map(q=>Y(q,X))});}
function history(R,t){let b=8,M=1<<7|1<<8;for(let i=0;i<3&&R.length>1;i++){R=R.filter(x=>x.lab[i]==t.lab[i]);b--;M|=1<<Q[i].length;}return [b,M];}
let shifts=[];for(let R of route)for(let t of R)if(t.k<=9){let a=history(R,t),b=history(R.filter(x=>x.k<=9),t);if(a.join()!=b.join())shifts.push({t,a,b});}
const Z=[];for(let i=0;i<6;i++)for(let j=0;j<6;j++)for(let k=0;k<6;k++)if(i!=j&&i!=k&&j!=k)Z.push([i,j,k]);
function f(P,b,M,z,mix){if(!P)return 0;if(P.pos)return b;let [j,l,w,c,B]=P,a=+(z[j]<c),v=+(z[l]>=c&&z[l]<w),r=mix?a+2*v:a?0:v?1:2;return f(B[r],b-1- +Boolean(M&(1<<w)),M|(1<<w),z,mix);}
let value=A.map(({mix,templates:T})=>[mix,...[[6,904],[7,896]].map(([b,M])=>Z.reduce((sum,z)=>sum+f(T[[6,3,b,M].join(':')],b,M,z,mix),0))]);
if(shifts.length!=1||shifts[0].t.X.join('')!='012789'||JSON.stringify(value)!=='[[false,88,225],[true,266,388]]')throw Error('drift attribution');
console.log(JSON.stringify({shifts,value}));
