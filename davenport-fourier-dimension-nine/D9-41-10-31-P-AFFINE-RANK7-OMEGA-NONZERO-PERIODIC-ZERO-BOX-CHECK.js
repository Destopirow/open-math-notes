'use strict';
const assert=require('node:assert/strict');
const J=[...Array(8).keys()], chi=x=>1-2*((x^(x>>1)^(x>>2))&1),X=J.map(a=>J.map(b=>chi(a&b)));
const p=[10,0,-2,0,-6,0,-2,0],D={};
for(const pp of [0,-2,-6]){let ret=new Set();
for(let c=-9;c<=9;c+=2)for(let u=-8;u<=8;u+=2)for(let v=-8;v<=8;v+=2){
 let row=[6,c,u,v],z=(pp*pp+24*pp+row.reduce((s,x)=>s+x*x,0)-37)/6;
 if(z%2||Math.abs(z)>6)continue;
 if([0,1,2,3].some(t=>{let q=row.reduce((s,x,i)=>s+x*chi(i&t),0),w=(253-pp*pp-4*pp*q-q*q)/12;return !Number.isInteger(w)||w<0||w>36||[0,1,2,32,35,36].includes(w)}))continue;
 if([1,2,3].some(t=>{let [i,j]=[1,2,3].filter(i=>i!==t),k=((2*pp+6)*row[t]+row[i]*row[j])/3;return k%2||Math.abs(k)>(t===1?14:8)}))continue;
 ret.add([z,c,u,v].join(','));
}D[pp]=ret;
}
const sets={};for(const n of [8,9]){let ret=[],a=[];function f(k){if(a.length===8){if(k)return;let h=X.map(r=>r.reduce((s,v,i)=>s+v*a[i],0));if(Math.abs(h[4])!==(n===8?6:5))return;if([1,3,5,7].some(j=>n===8?![0,2].includes(Math.abs(h[j])):Math.abs(h[j])!==3))return;ret.push([a.slice(),h]);return;}for(let i=0;i<=k;i++){if(a.length===7&&i!==k)continue;a.push(i);f(k-i);a.pop();}}f(n);sets[n]=ret;}
let C=0,Cpos=0,actual=[];for(let i=0;i<=2;i++){let K=[2,0,0,0,i,i,2-i,2-i],z=X.map(r=>r.reduce((s,v,i)=>s+v*K[i],0));
for(const [aa,c] of sets[9])for(const [bb,u] of sets[8])for(const [cc,v] of sets[8]){
 if(!J.slice(1).every(j=>D[p[j]].has([z[j],c[j],u[j],v[j]].join(','))))continue;
 C++;
 let Z=[1,2,3].map(x=>[x===1?14:8,...J.slice(1).map(j=>{let row=[6,c[j],u[j],v[j]],[i,l]=[1,2,3].filter(t=>t!==x);return ((2*p[j]+6)*row[x]+row[i]*row[l])/3})]);
 let zz=Z.map(row=>X.map(r=>r.reduce((s,q,i)=>s+q*row[i],0)/8));
 if(zz.every(row=>row.every(v=>Number.isInteger(v)&&v>=0))){Cpos++;actual.push([aa,bb,cc,K,zz]);}
}}
assert.deepEqual([sets[9].length,sets[8].length,C,Cpos],[48,128,1024,512]);
const canon=[[0,0,1,1,2,5,0,0],[0,0,0,1,1,2,2,2],[2,2,1,2,1,0,0,0],[2,0,0,0,0,0,2,2],[[1,1,2,2,0,6,1,1],[1,2,0,2,0,2,1,0],[1,0,0,2,2,0,2,1]]];
const F=new Set(actual.map(x=>JSON.stringify(x)));
function tr(n,a,b,shift=0){let m=[];for(let i=0;i<8;i++){let x=shift^(i&1)^((i&2)?a:0)^((i&4)?b:0);m[x]=n[i];}return m;}
let [AA,BB,CC,K,Z]=canon;
for(let a of [2,3])for(let b of [4,5,6,7])for(let s=0;s<8;s++)for(let t=0;t<8;t++)for(let swap of [false,true]){
 let h=[tr(AA,a,b,s),tr(BB,a,b,t),tr(CC,a,b,s^t)],z=[tr(Z[0],a,b,s),tr(Z[1],a,b,t),tr(Z[2],a,b,s^t)];
 if(swap){[h[1],h[2]]=[h[2],h[1]];[z[1],z[2]]=[z[2],z[1]];}
 F.delete(JSON.stringify([...h,tr(K,a,b),z]));}
assert.equal(F.size,0);
const PM=[0,0,1,1,2,2,2,2,...Array(24).fill(0)], QM=[6,0,0,0,0,0,0,0,...AA,...BB,...CC],KM=[...K,...Z.flat()];
function same(y,M){let pairs=[];for(let i=0;i<32;i++){let j=i^y;if(j>i&&M[i]&&M[j])pairs.push([i,j]);}return pairs;}
assert.deepEqual([KM[18],KM[20],same(18,PM),same(20,PM),same(18,QM),same(20,QM)],[0,0,[],[],[[10,24],[11,25]],[[0,20],[12,24],[13,25]]]);
console.log('PASS 512 rows, one orbit; actual zero-box products at 18 and 20');
