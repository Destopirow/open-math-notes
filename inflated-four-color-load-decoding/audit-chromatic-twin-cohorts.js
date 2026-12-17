"use strict";
// Node.js 18+, no dependencies, no inputs. Small exact integer enumeration.
// Every count in this bounded check is <= 4^5; all dyadic scaling is exact.
const assert = require("node:assert/strict");
const inc=(t,k,x)=>t.set(k,(t.get(k)||0)+x);
const key=(x,y)=>x+","+y;
const get=(t,x,y)=>t.get(key(x,y))||0;

function lists(n,edges){
 const adj=Array(n).fill(0);
 for(const [u,v] of edges){adj[u]|=1<<v;adj[v]|=1<<u;}
 return adj;
}
function table(w,edges){
 // Generate proper colorings directly, independently of the decoding formulas.
 const adj=lists(w.length,edges), t=new Map();
 function visit(i,used,x,y){
  if(i===w.length){inc(t,key(x,y),1);return;}
  for(let c=0;c<4;c++)if(!(adj[i]&used[c])){
   used[c]^=1<<i;
   visit(i+1,used,x+(c===2?w[i]:0),y+(c===3?w[i]:0));
   used[c]^=1<<i;
  }
 }
 visit(0,[0,0,0,0],0,0);
 return t;
}
function independentOptions(V){
 const out=[];
 for(let mask=0;mask<(1<<V.length);mask++){
  let okay=true,weight=0,dminus=0,indices=[];
  for(let i=0;i<V.length;i++)if(mask&(1<<i)){
   const v=V[i];
   if(v.adj&mask){okay=false;break;}
   indices.push(i); weight+=v.w; dminus+=v.d-1;
  }
  if(okay)out.push({mask,weight,dminus,indices});
 }
 return out;
}
function crossed(V,a,b){
 let c=0;
 for(const i of a.indices)for(const j of b.indices)if(V[i].adj&(1<<j))c++;
 return c;
}
function previousTable(V,o){
 const ans=new Map();
 for(const a of o)for(const b of o)if(!(a.mask&b.mask))
  inc(ans,key(a.weight,b.weight),2**(1+a.dminus+b.dminus-crossed(V,a,b)));
 return ans;
}
function decode(Z,total){
 const V=[], groups=[];
 let o=independentOptions(V), known=previousTable(V,o);
 for(let x=1;x<=total;x++){
  const A=get(Z,x,0)-get(known,x,0);
  assert(A>=0);
  if(!A)continue;
  let adj=0;
  const oneMixed=(y)=>o.filter(a=>a.weight===y).reduce((s,a)=>{
   const hits=a.indices.filter(i=>adj&(1<<i)).length;
   return s+A*2**(a.dminus-hits);
  },0);
  for(const g of groups){
   // Temporarily pretend no edge to this cohort. The trial correction includes all its singleton tags.
   const empty=get(known,x,g.w)+oneMixed(g.w);
   const full=empty-A*g.A/4;
   const actual=get(Z,x,g.w);
   assert(actual===empty||actual===full);
   if(actual===full)adj|=g.mask;
  }
  const C=get(Z,x,x)-get(known,x,x)-2*oneMixed(x);
  const k=A*A/(A*A-2*C), d=Math.log2(A/k);
  assert(Number.isInteger(k)&&k>0&&Number.isInteger(d)&&d>=0);
  let mask=0;
  for(let j=0;j<k;j++){mask|=1<<V.length;V.push({w:x,d,adj});}
  V.forEach((v,i)=>{if(adj&(1<<i))v.adj|=mask;});
  groups.push({w:x,A,mask});
  o=independentOptions(V); known=previousTable(V,o);
 }
 assert.equal(V.reduce((s,v)=>s+v.w,0),total);
 for(const v of V)assert.equal(v.d,v.adj.toString(2).split("1").length-1);
 return V;
}
function signature(V){
 // Under the promise every cross-cohort bipartite graph is empty or complete.
 // Thus vertex weights plus the weighted edge multiset determine exactly the class.
 const ws=V.map(v=>v.w).sort((a,b)=>a-b);
 const es=[];
 V.forEach((u,i)=>V.forEach((v,j)=>{if(i<j&&(u.adj&(1<<j)))es.push(key(Math.min(u.w,v.w),Math.max(u.w,v.w)));}));
 return JSON.stringify([ws,es.sort()]);
}
function treeFromPrufer(n,code){
 const p=[], d=Array(n).fill(1), e=[];
 for(let i=0;i<n-2;i++){let v=code%n;code=Math.floor(code/n);p.push(v);d[v]++;}
 for(const v of p){const u=d.indexOf(1);e.push([u,v]);d[u]--;d[v]--;}
 const end=d.flatMap((v,i)=>v===1?[i]:[]);
 if(end.length===2)e.push(end);
 return e;
}
const totals=[];
for(let n=1;n<=5;n++){
 let count=0, repeated=0;
 for(let code=0;code<(n<3?1:n**(n-2));code++){
  const e=treeFromPrufer(n,code), aa=lists(n,e);
  for(let index=0;index<n**n;index++){
   let z=index,w=[],L=0;
   for(let j=0;j<n;j++){const v=1+z%n;w.push(v);L+=v;z=Math.floor(z/n);}
   if(w.some((v,i)=>w.some((u,j)=>i!==j&&v===u&&aa[i]!==aa[j])))continue;
   const actual=w.map((w,i)=>({w,adj:aa[i]}));
   assert.equal(signature(decode(table(w,e),L)),signature(actual));
   count++;if(new Set(w).size<n)repeated++;
  }
 }
 totals.push([n,count,repeated]);
}
assert.equal(get(table([1,1,2,3,5],[[0,3],[1,3],[2,3],[2,4]]),3,0),16);
const path=[[0,1],[1,2],[2,3]];
const falseLeaf=table([1,2,3,1],path);
assert.equal(get(falseLeaf,1,0),4);
assert.equal(get(falseLeaf,2,0),6);
assert.equal(get(falseLeaf,2,1),6);
assert.throws(()=>decode(falseLeaf,7));
const adjacent=table([2,1,1,3],path);
assert.equal(get(adjacent,1,0),8);
assert.equal(get(adjacent,1,1),8);
assert.throws(()=>decode(adjacent,7));
console.log(JSON.stringify({orders_total_repeated:totals,outsidePromise:["not twins: B=6 not 4 or 8","adjacent: k=4/3"]}));
