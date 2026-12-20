'use strict';
const assert=require('node:assert/strict');
// Transform the exact (p,z)->amplitude counts printed by -B3-JOINT-ROW-CHECK.js;
// replace a pattern by 7-2 times its count of 2s and remove duplicates.
const A={"0":{"0":[-7,1],"2":[-5,3],"6":[7],"-2":[-1,7],"-4":[5]},"2":{"0":[7],"4":[-5],"8":[7]},"4":{"6":[7]},"-8":{},"-6":{"0":[-1],"8":[7],"-6":[-7]},"-4":{"-4":[5],"-8":[1]},"-2":{"0":[7],"-2":[-3],"-4":[-5,3],"-6":[1],"-8":[7]}};
const J=[...Array(16).keys()],D=[],C=J;
const chi=x=>1-2*((x^(x>>1)^(x>>2)^(x>>3))&1),X=J.map(x=>J.map(t=>chi(x&t)));
let hit=new Set();let layouts=0,profs=0,base=0,phys=0,runs=0;
function visit(S,start){
 if(false){for(let i=start;i<=C.length-6+S.length;i++)visit([...S,C[i]],i+1);return;}
 layouts++;
 const M=J.map(x=>2*D.includes(x)+S.includes(x)),p=X.map(row=>M.reduce((a,m,x)=>a+m*row[x],0));if(p.slice(1).some(x=>!Object.keys(A[x]||{}).length))return;
 const K=M.map((m,t)=>t?Math.max(2*D.includes(t),Math.ceil((M.reduce((a,n,x)=>a+n*M[x^t],0)/2+6*m-8)/3)):0),rem=8-K.reduce((a,b)=>a+b);if(rem<0)return;
 profs++;
 const z=X.map(row=>K.reduce((a,m,x)=>a+m*row[x],0)),cs=J.slice(1).sort((a,b)=>Object.keys(A[p[a]]).length-Object.keys(A[p[b]]).length);
 function add(i,left){
  if(!cs.every(t=>{for(let v=-left;v<=left;v+=2)if(A[p[t]][z[t]+v])return true;return false}))return;
  if(left){for(let q=i;q<16;q++){for(const t of cs)z[t]+=X[t][q];K[q]++;add(q,left-1);K[q]--;for(const t of cs)z[t]-=X[t][q];}return;}
  base++;
  const row=[7];
  function solve(t){
   if(t===16){runs++;if(X.every(r=>{const m=r.reduce((a,v,i)=>a+v*row[i],0);return m>=0&&m%16===0})){phys++;hit.add(S.join(',')+'|'+K.join(','));assert(J.slice(1).some(t=>p[t]===-6&&z[t]===8));}return;}
   for(const v of A[p[t]][z[t]]){row.push(v);solve(t+1);row.pop();}
  }
  solve(1);
 }
 add(0,rem);
}

const basis=[1,2,4,8], outside=J.filter(x=>!basis.includes(x)), U=new Set(), reps=[];
function combinations(s,start){if(s.length===6){U.add(s.join(','));return;}for(let i=start;i<=outside.length-(6-s.length);i++)combinations([...s,outside[i]],i+1);}combinations([],0);
function norm(xs){const L=Array(16).fill(-1);for(let i=0;i<16;i++){let x=0;for(let j=0;j<4;j++)if(i>>j&1)x^=xs[j];if(L[x]>=0)return null;L[x]=i;}return xs.slice(4).map(x=>L[x]).sort((a,b)=>a-b).join(',');}
while(U.size){let s=U.values().next().value,a=[s];U.delete(s);
for(let i=0;i<a.length;i++){let xs=[...basis,...a[i].split(',').map(Number)];for(let j=0;j<4;j++)for(let k=j+1;k<10;k++)if(k>=4||k===j+1){[xs[j],xs[k]]=[xs[k],xs[j]];let n=norm(xs);if(U.delete(n))a.push(n);[xs[j],xs[k]]=[xs[k],xs[j]];}}
reps.push([s,a.length]);}
assert.deepEqual(reps.map(x=>x[1]),[34,150,240,11,27,124,25,262,51]);
for(let [s] of reps)visit([...basis,...s.split(',').map(Number)],0);
assert.deepEqual([layouts,profs,base,runs,phys],[9,5,2723,992472,262]);
console.log(JSON.stringify({layouts,profs,base,runs,phys,projections:hit.size}));
