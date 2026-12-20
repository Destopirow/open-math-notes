'use strict';
const assert=require('node:assert/strict');
// Transform the exact (p,z)->amplitude counts printed by -B3-JOINT-ROW-CHECK.js;
// replace a pattern by 7-2 times its count of 2s and remove duplicates.
const A={"0":{"0":[-7,1],"2":[-5,3],"6":[7],"-2":[-1,7],"-4":[5]},"2":{"0":[7],"4":[-5],"8":[7]},"4":{"6":[7]},"-8":{},"-6":{"0":[-1],"8":[7],"-6":[-7]},"-4":{"-4":[5],"-8":[1]},"-2":{"0":[7],"-2":[-3],"-4":[-5,3],"-6":[1],"-8":[7]}};
const J=[...Array(16).keys()],D=[1],C=J.filter(x=>!D.includes(x));
const chi=x=>1-2*((x^(x>>1)^(x>>2)^(x>>3))&1),X=J.map(x=>J.map(t=>chi(x&t)));
let hits=new Set(); let layouts=0,profs=0,base=0,phys=0,runs=0;
function visit(S,start){
 if(S.length<8){for(let i=start;i<=C.length-8+S.length;i++)visit([...S,C[i]],i+1);return;}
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
   if(t===16){runs++;if(X.every(r=>{const m=r.reduce((a,v,i)=>a+v*row[i],0);return m>=0&&m%16===0})){phys++;hits.add([S.join(","),K.join(",")].join("|"));assert(J.some(t=>t&&t%2===0&&S.every(x=>chi(x&t)===-1)&&K.every((n,x)=>!n||chi(x&t)===1)));}return;}
   for(const v of A[p[t]][z[t]]){row.push(v);solve(t+1);row.pop();}
  }
  solve(1);
 }
 add(0,rem);
}
visit([],0);assert.deepEqual([layouts,profs,base,phys,hits.size],[6435,3815,32263,462,392]);console.log(JSON.stringify({layouts,profs,base,runs,phys,projections:hits.size}));
