// Independent finite check. Run: node audit-fixed-excess-graph-class-leading.js
"use strict";
const assert = require("node:assert/strict");
const take = (mask,i) => Boolean(mask & (1 << i));
function count(mask) {
  let s=0; while(mask){s++;mask &= mask-1;} return s;
}
function comp(adj,sub) {
  let rem=sub, c=0;
  while(rem){
    c++; let frontier=rem&-rem; rem^=frontier;
    while(frontier){
      const i=31-Math.clz32(frontier&-frontier);
      frontier^=1<<i;
      const add=adj[i]&rem;
      rem^=add; frontier|=add;
    }
  }
  return c;
}
function addBinom(P,size,start) {
  let b=1n;
  for(let i=0;i<=size;i++){
    P[start+i]+=((size-i)&1)?-b:b;
    if(i<size)b=b*BigInt(size-i)/BigInt(i+1);
  }
}
function audit(A, full=false) {
  const n=A.length, N=2*n, all=(1<<N)-1, adj=Array(N).fill(0);
  const edge=(i,j)=>{adj[i]|=1<<j;adj[j]|=1<<i;};
  for(let i=0;i<n;i++){
    for(let j=0;j<i;j++)edge(i,j);
    for(let j=0;j<n;j++) if(A[i][j])edge(n+i,j);
  }
  const m=adj.reduce((s,x)=>s+count(x),0)/2;
  const P=Array(m+N+1).fill(0n);
  let mx=-Infinity, lead=0;
  const top=[], cut=[];
  for(let U=0;U<=all;U++){
    let cl=U;
    for(let i=0;i<N;i++)if(take(U,i))cl|=adj[i];
    const c=comp(adj,U), eta=c-count(cl^U);
    if(eta>mx){mx=eta;lead=0;top.length=0;}
    if(eta===mx){lead++;top.push(all^U);}
    if(full)addBinom(P,count(U),m+c-count(cl));
    if(c-count(all^U)===1)cut.push(all^U);
  }
  // Independent original-bipartite model: each minimum cover has exactly
  // one endpoint of every diagonal edge, and one particular cover is lost.
  const implication=[], mvc=[];
  for(let mask=0;mask<(1<<n);mask++){
    const C=Array.from({length:n},(_,i)=>take(mask,i)?i:n+i);
    let ok=true;
    for(let i=0;i<n;i++)for(let j=0;j<n;j++){
      if(A[i][j]&&!C.includes(n+i)&&!C.includes(j))ok=false;
    }
    if(ok){mvc.push(mask); if(mask!==((1<<n)-1))implication.push(mask);}
  }
  assert.equal(mx,1); assert.equal(lead,mvc.length-1);
  top.sort((a,b)=>a-b);cut.sort((a,b)=>a-b);
  assert.deepEqual(top,cut);
  assert.deepEqual(cut,implication);
  if(full){
    assert.equal(P.findLastIndex(x=>x!==0n),m+1);
    assert.equal(P[m+1],BigInt(lead));
  }
  return [m,m+mx,lead];
}
let total=0, expanded=0;
for(let n=1;n<=4;n++){
  const off=[];
  for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(i!==j)off.push([i,j]);
  for(let bits=0;bits<(1<<off.length);bits++){
    const A=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j));
    off.forEach(([i,j],k)=>{if(take(bits,k))A[i][j]=true;});
    audit(A,n<=3);total++;if(n<=3)expanded++;
  }
}
// Same graph order and both edge/polynomial degree, but different top counts.
// The first poset is two disjoint 2-chains; the second is a V and an isolate.
function posetExample(pairs) {
  const A=Array.from({length:4},(_,i)=>Array.from({length:4},(_,j)=>i===j));
  for(const [p,q] of pairs)A[q][p]=true;
  return audit(A,true);
}
const equalDegree=[posetExample([[0,1],[2,3]]),posetExample([[0,2],[1,2]])];
assert.deepEqual(equalDegree,[[12,13,8],[12,13,9]]);
console.log({total,expanded,equalDegree});