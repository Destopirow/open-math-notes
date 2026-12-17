"use strict";
const E=[[1,2,5],[3,4,5],[1,3,12],[2,4,12],[1,3,6],[2,4,7],[5,6,7],[5,12,9],[1,4,9],[2,4,10],[3,9,10],[5,12,11],[1,7,11],[1,10,8],[3,11,8],[2,6,8]], order=[6,13,9,3,5,12,10,4,2,8,11,7,14,1];
function check(){const certs=[];for(let a=1;a<=14;a++)for(let b=a+1;b<=14;b++)for(let c=b+1;c<=14;c++)for(let d=c+1;d<=14;d++){const X=[a,b,c,d],C=Array(8).fill(0); for(let j=0;j<E.length;j++){const z=X.reduce((v,x,i)=>v+(E[j].includes(x)?1<<i:0),0);C[Math.min(z,15-z)]|=1<<j;}if(C.every(Boolean))certs.push(C);}
let miss=Infinity,witness=null;
for(let m=0;m<(1<<16);m++){let k=0;for(let t=m;t;t&=t-1)k++;if(k>=miss)continue;if(certs.every(C=>C.some(c=>(c&~m)===0))){miss=k;witness=m;}}
const changes=E.map(e=>order.slice(1).reduce((s,x,i)=>s+(e.includes(x)!==e.includes(order[i])?1:0),0));
if(certs.length!==215||miss!==6||Math.max(...changes)!==5)throw Error('certificate mismatch');
return {certs:certs.length,miss,witness,changes};}
console.log(JSON.stringify(check()));