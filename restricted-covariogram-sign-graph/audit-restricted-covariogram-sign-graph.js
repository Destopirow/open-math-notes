// Exact integer diagnostic for four rational planar patch directions.
const assert = require("node:assert/strict");
const D=65, pts=[[65,0],[60,25],[39,52],[25,60]];
const pair=pts.flatMap((_,i)=>pts.flatMap((_,j)=>j>i?[[i,j]]:[]));
const centers=pair.flatMap(([i,j])=>[1,-1].flatMap(s=>[1,-1].map(t=>pts[i].map((u,k)=>s*u+t*pts[j][k]))));
const fixed=[[0,0],...pts.flatMap(u=>[2,-2].map(t=>u.map(z=>t*z)))];
const d2=(u,v)=>u.reduce((z,x,k)=>z+(x-v[k])**2,0);
assert.equal(new Set(centers.map(String)).size,24);
assert.equal(Math.min(...centers.flatMap((u,i)=>centers.slice(i+1).map(v=>d2(u,v)))),260);
assert.equal(Math.min(...centers.flatMap(u=>fixed.map(v=>d2(u,v)))),260);
assert.equal(Math.max(...centers.map(u=>d2(u,[0,0]))),16640);
for(const p of pts) assert.equal(d2(p,[0,0]),D*D);
const spectrum=[0,0,0,0,0];
for(let k=0;k<64;k++){
 const es=pair.filter((_,i)=>k>>i&1);
 const seen=new Set(); let c=0;
 for(let u=0;u<4;u++)if(!seen.has(u)){
  c++; const S=[u];seen.add(u);
  while(S.length){const v=S.pop();for(const [i,j] of es){
   const w=i===v?j:j===v?i:-1;
   if(w>=0&&!seen.has(w)){seen.add(w);S.push(w);}
  }}
 }
 const data=new Map();
 // Fix sign of patch 0 to +1 to work modulo the one global reversal.
 for(let s=0;s<16;s+=2){
  const code=es.map(([i,j])=>((s>>i)^(s>>j))&1).join("");
  data.set(code,(data.get(code)??0)+1);
 }
 assert.equal(data.size,2**(4-c));
 for(const n of data.values())assert.equal(n,2**(c-1));
 spectrum[c]++;
}
console.log("center pair min squared",260,"/4225; max center norm squared",16640,"/4225");
console.log("component histogram c=1,2,3,4:",spectrum.slice(1).join(","));
