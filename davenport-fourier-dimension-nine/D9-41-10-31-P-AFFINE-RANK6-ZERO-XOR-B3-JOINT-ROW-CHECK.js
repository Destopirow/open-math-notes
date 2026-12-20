'use strict';
const assert=require('node:assert/strict');
const S=[0,1,2,3,4,5,6,7], small=[-4,-2,0,2,4], chi=x=>1-2*((x^(x>>1)^(x>>2))&1);
const result={};
for(let p=-8;p<=4;p+=2){const rec={};function f(a){
 if(a.length<8){for(const v of small)f([...a,v]);return;}
 const z=(p*p+12*p+a.reduce((s,c)=>s+c*c,0)-37)/6;
 if(!Number.isInteger(z)||Math.abs(z)>8||z%2)return;
 for(const u of S){const q=a.reduce((s,c,i)=>s+c*chi(u&i),0),w=(253-p*p-4*p*q-q*q)/12;if(!Number.isInteger(w)||w<0||w>36||[1,2,32,36].includes(w))return;}
 for(const u of S.slice(1)){let t=(2*p+3)*a[u];for(let i=1;i<8;i++){const j=i^u;if(j>i)t+=a[i]*a[j];}if(t%6||Math.abs(t)>12)return;}
 const r=a.slice(1).map(Math.abs).sort().join('');rec[z]??={};rec[z][r]=(rec[z][r]??0)+1;
 }f([3]);result[p]=rec;}
for(const [p,zs] of [[-8,[]],[-6,[-6,0,8]],[-4,[-8,-4]],[-2,[-8,-6,-4,-2,0]],[0,[-4,-2,0,2,6]],[2,[0,4,8]],[4,[6]]])
 assert.deepEqual(Object.keys(result[p]).map(Number).sort((a,b)=>a-b),zs);
assert.deepEqual(result[2],{0:{'0000000':1},4:{'0222222':56},8:{'0000444':28}});
console.log(JSON.stringify(result));
