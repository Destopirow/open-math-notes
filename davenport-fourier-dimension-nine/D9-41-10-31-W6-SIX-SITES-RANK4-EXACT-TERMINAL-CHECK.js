'use strict';
const ht=[1,-1,-1,1,-1,1,1,-1],W=(arr,j)=>arr.reduce((s,x,i)=>s+x*ht[i&j],0),ptable={};
for(let z=-9;z<=9;z+=2){const rows=[];for(let a=-8;a<=8;a+=2)for(let c=-13;c<=13;c+=2){
 if((a+z)*(c+1)!==9-3*z)continue;
 const weights=[1,-1].map(s=>{const p=a+2*s,q=2*z+s*c;return (253-p*p-4*p*q-q*q)/12});
 if(weights.every(x=>Number.isInteger(x)&&x>=0&&x<=36&&![1,2,32,36].includes(x)))rows.push([a,c,...weights]);
}ptable[z]=rows;}
let ret=[],stats=[];
for(let p=0;p<8;p++){const d=Array(8).fill(0);d[p]=3;for(const i of [1,2,4])d[p^i]=2;
 const A=[8],C=[13],pat=Array.from({length:8},(_,j)=>W(d,j));let n=0;
 function go(j){
  if(j===8){
   const a=Array.from({length:8},(_,k)=>W(A,k)/8),c=Array.from({length:8},(_,k)=>W(C,k)/8);
   if(a.concat(c).some(x=>x<0||x%1)||c.some((x,i)=>x%2!==+(i===p)))return;
   n++;ret.push({p,a,c,d,A:[...A],C:[...C]});return;
  }
  for(const [x,y] of ptable[pat[j]]){A[j]=x;C[j]=y;go(j+1);}
 }
 go(1);stats.push(n);
}
const expected={p:7,a:[2,1,1,1,1,1,1,0],c:[0,0,0,2,0,2,2,7],d:[0,0,0,2,0,2,2,3],A:[8,2,2,0,2,0,0,2],C:[13,-9,-9,5,-9,5,5,-1]};
if(ret.length!==1||JSON.stringify(ret[0])!==JSON.stringify(expected))throw Error('rank4 necessary census');
console.log(JSON.stringify({stats,ret}));