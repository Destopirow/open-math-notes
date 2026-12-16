// Node.js 16+. Build the f <= degree composition and execute two literal synchronous updates.
const assert = require('node:assert/strict');
const I=n=>Array.from({length:n},(_,i)=>i);
const pop=x=>{let n=0;for(;x;x&=x-1)n++;return n;};
const V=(n,m,mask)=>I(n).map(i=>I(m).map(j=>(mask>>>(i*m+j))&1));
function build(graphs,b) {
 const n=Math.max(...graphs.map(g=>Math.max(g.length,g[0].length)));
 const k=2*n+2*b+1, N=[], side=[], f=[];
 const make=(s,q)=>{const i=N.length;N.push(new Set());side.push(s);f.push(q);return i;};
 const add=(u,v)=>{assert.notEqual(side[u],side[v]);N[u].add(v);N[v].add(u);};
 const join=(A,B)=>A.forEach(a=>B.forEach(b=>add(a,b)));
 const bank=[0,1].map(s=>I(n).map(()=>make(s,0)));
 const pool=[0,1].map(s=>I(k+1).map(()=>make(s,1)));
 const r=make(0,0), candidates=[];
 join(bank[0],bank[1]);join(bank[0],pool[1]);join(pool[0],bank[1]);join(pool[0],pool[1]);join([r],pool[1]);
 for(const W of graphs) {
  const C=[W.length,W[0].length].map((l,s)=>I(l).map(()=>make(s,n-b+1)));
  join(C[0],bank[1]);join(C[1],bank[0]);join([r],C[1]);
  const deg=[Array(C[0].length).fill(0),Array(C[1].length).fill(0)];
  W.forEach((row,i)=>row.forEach((z,j)=>{if(z){deg[0][i]++;deg[1][j]++;add(C[0][i],C[1][j]);}}));
  C.forEach((X,s)=>X.forEach((v,i)=>join([v],pool[1-s].slice(0,n-deg[s][i]))));
  candidates.push(...C.flat());
 }
 const fixed=[r,...bank.flat()];
 fixed.forEach(v=>{f[v]=N[v].size;});
 const seen=new Set([r]);for(const v of seen)for(const w of N[v])seen.add(w);
 assert.equal(seen.size,N.length);
 f.forEach((q,i)=>assert(q>=1 && q<=N[i].size));
 return {k,N:N.map(z=>[...z]),f,fixed,candidates};
}
function sim(G,S) {
 const now=new Uint8Array(G.N.length); S.forEach(v=>{now[v]=1;});
 const tick=C=>G.N.map((adj,v)=>C[v]^(+(adj.filter(w=>C[w]!==C[v]).length>=G.f[v])));
 const one=tick(now);if(!one.every(v=>v===1))return false;
 assert(tick(one).every(v=>v===1));
 assert.equal(S.length,G.k);return true;
}
function actual(G, all) {
 let total=0;
 if(all){
   function walk(V,start){total+=+sim(G,V);if(V.length<G.k)for(let i=start;i<G.N.length;i++)walk([...V,i],i+1);}
   walk([],0);
 } else {
  for(let mask=0;mask<(1<<G.candidates.length);mask++)if(pop(mask)+G.fixed.length<=G.k)
    total+=+sim(G,[...G.fixed,...G.candidates.filter((_,i)=>(mask>>>i)&1)]);
 }
 return total;
}
function expected(graphs,b) {
 let sum=0;
 for(const W of graphs)for(const A of I(1<<W.length))if(pop(A)===b)
  for(const B of I(1<<W[0].length))if(pop(B)===b)
   sum+=+W.every((row,i)=>!((A>>>i)&1)||row.every((h,j)=>!((B>>>j)&1)||h));
 return sum;
}
let allCases=0, fixtures=0, yes=0;
for(const a of I(2))for(const c of I(2)){
 const graphs=[V(1,1,a),V(1,1,c)];
 assert.equal(actual(build(graphs,1),true),expected(graphs,1));allCases++;
}
for(const [p,q] of [[1,2],[2,1],[2,2]])for(let b=1;b<=Math.min(p,q);b++)
 for(const a of I(1<<(p*q)))for(const c of I(1<<(p*q))){
  const graphs=[V(p,q,a),V(p,q,c)], count=expected(graphs,b), G=build(graphs,b);
  assert.equal(actual(G,false),count);fixtures++;yes+=+(count>0);
 }
console.log({allSeedsInstances:allCases, furtherFixtures:fixtures, furtherYes:yes});
