'use strict';
const assert=require('node:assert/strict');
const eq=(a,b)=>assert.equal(JSON.stringify(a),JSON.stringify(b));
function graph(n,E){
  const A=Array.from({length:n},()=>[]);
  E.forEach(([a,b],i)=>{A[a].push([b,i]);A[b].push([a,i]);});
  return A;
}
function bfs(A,a,skip=-1){
  const d=Array(A.length).fill(Infinity), q=[a]; d[a]=0;
  for(let i=0;i<q.length;i++)for(const [v,e] of A[q[i]])
    if(e!==skip&&d[v]===Infinity){d[v]=d[q[i]]+1;q.push(v);}
  return d;
}
function local(A,E){return E.map(([a,b],i)=>1+bfs(A,a,i)[b]);}
function paths(A,a,b){
  const ret=[];
  function go(x,V,vertices,edges){
    if(x===b){ret.push([vertices,edges]);return;}
    for(const [w,e] of A[x])if(!(V&(1<<w)))go(w,V|(1<<w),[...vertices,w],[...edges,e]);
  }
  go(a,1<<a,[a],[]);
  return ret;
}
function dist(W,n,a,b,skip=-1){
  let d=Array(n).fill(Infinity);d[a]=0;
  for(let i=0;i<n;i++)for(const [j,[x,y,w]] of W.entries())if(j!==skip){
    d[x]=Math.min(d[x],d[y]+w);
    d[y]=Math.min(d[y],d[x]+w);
  }
  return d[b];
}
function expand(W,n,append,b){
  const E=[];
  function add(x,y,l){
    for(let i=1;i<l;i++){E.push([x,n]);x=n++;}
    E.push([x,y]);
  }
  for(const [x,y,w] of W)add(x,y,w);
  for(const g of append){const z=n++;add(b,z,g/2);add(b,z,g/2);b=z;}
  return [n,E,b];
}
const ascending=a=>a.slice().sort((x,y)=>x-y);
const totals={graphs:0,pairs:0,markLast:0,removed:0,loops:0,parallel:0};
function check(n,E,A,G,u,v,Ds){
  const D=Ds[v],k=E.length-2*D;
  assert(k>=0);
  const all=paths(A,u,v);
  let picked;
  for(const P of all){
    const Q=all.find(a=>!a[1].some(x=>P[1].includes(x)));
    if(Q){picked=[P,Q];break;}
  }
  assert(picked);
  const [[P,PE],[Q,QE]]=picked;
  const visited=new Set([...P,...Q]), on=new Set([...PE,...QE]);
  const m=new Set;
  for(const S of [P,Q]){
    const seen=new Set;
    for(const x of S){const i=Ds[x];if(seen.has(i))m.add(i);seen.add(i);}
  }
  for(let x=0;x<n;x++)if(!visited.has(x))m.add(Ds[x]);
  E.forEach(([a,b],i)=>{if(!on.has(i)){m.add(Ds[a]);m.add(Ds[b]);}});
  let occ=Array.from({length:D+1},(_,i)=>Ds.flatMap((d,v)=>d===i?[v]:[]));
  const boundary=[0],Ends=[u],f=Array.from({length:n},(_,i)=>i);
  function r(x){return f[x]===x?x:(f[x]=r(f[x]));}
  for(let i=1;i<D;i++)if(!m.has(i)&&occ[i].length===1){boundary.push(i);Ends.push(occ[i][0]);}
  boundary.push(D);Ends.push(v);
  const K=new Set([u,v]), retained=[], append=[];
  for(let x=0;x<n;x++)if(m.has(Ds[x]))K.add(x);
  for(let j=1;j<boundary.length;j++){
    const [a,b]=[boundary[j-1],boundary[j]],ids=E.flatMap(([x,y],i)=>Ds[x]>=a&&Ds[x]<=b&&Ds[y]>=a&&Ds[y]<=b?[i]:[]);
    if([...m].some(i=>a<=i&&i<=b)){
      K.add(Ends[j-1]);K.add(Ends[j]);retained.push(...ids);
    }else{
      const g=2*(b-a);
      assert(g>=4);assert.equal(ids.length,g);assert(ids.every(e=>G[e]===g));
      append.push(g);f[r(Ends[j-1])]=r(Ends[j]);
    }
  }
  const real=retained.map(i=>E[i].map(r)), R=graph(n,real), keep=new Set([...K].map(r));
  const fresh=new Set, W=[];
  for(const a of keep)for(const [b,i] of R[a]){
    if(fresh.has(i))continue;
    fresh.add(i);
    const old=[retained[i]];
    let x=b, incoming=i;
    while(!keep.has(x)){
      assert.equal(R[x].length,2);
      const [y,j]=R[x].find(([_,j])=>j!==incoming);
      assert(!fresh.has(j));fresh.add(j);old.push(retained[j]);x=y;incoming=j;
    }
    W.push([a,x,old.length,old]);
  }
  assert.equal(fresh.size,retained.length);
  assert(W.length<=26*k+8);
  const WG=W.map(([a,b,w,old],i)=>{
    const g=w+dist(W,n,a,b,i);
    assert(old.every(e=>G[e]===g));return g;
  });
  const a=r(u), b=r(v);
  assert.equal(dist(W,n,a,b)+append.reduce((s,g)=>s+g/2,0),D);
  // Remap only true kernel vertices: suppression leaves no isolated old IDs.
  const qs=[...keep], H=W.map(([x,y,w])=>[qs.indexOf(x),qs.indexOf(y),w]);
  const [nd,ED,z]=expand(H,qs.length,append,qs.indexOf(b));
  const AD=graph(nd,ED);
  assert(bfs(AD,z).every(Number.isFinite));
  assert.equal(bfs(AD,qs.indexOf(a))[z],D);
  eq(ascending(G),ascending(local(AD,ED)));
  totals.pairs++;
  totals.markLast+=+(m.has(D)&&occ[D].length>1);
  totals.removed+=append.length;
  totals.loops+=W.filter(([a,b])=>a===b).length;
  totals.parallel+=+(new Set(W.map(([a,b])=>ascending([a,b]).join(':'))).size<W.length);
}
function visit(n,E){
  const A=graph(n,E);if(!bfs(A,0).every(Number.isFinite))return;
  const G=local(A,E);if(!G.every(Number.isFinite))return;
  const DD=A.map((_,x)=>bfs(A,x));
  const D=Math.max(...DD.flat());
  totals.graphs++;
  for(let u=0;u<n;u++)for(let v=u+1;v<n;v++)if(DD[u][v]===D)check(n,E,A,G,u,v,DD[u]);
}
for(let n=2;n<=6;n++){
  const S=[];
  for(let x=0;x<n;x++)for(let y=x+1;y<n;y++)S.push([x,y]);
  for(let mask=1;mask<(1<<S.length);mask++)visit(n,S.filter((_,i)=>mask&(1<<i)));
}
// Separate output-side test: a loop and a bundle with unequal detours.
// The shortest terminal path has weight 1, not the longer alternatives.
const W=[[0,0,3],[0,1,1],[0,1,2],[0,1,4]];
eq(W.map(([x,y,w],i)=>w+dist(W,2,x,y,i)),[3,3,3,5]);
const [n,E,z]=expand(W,2,[8],1);
const A=graph(n,E);
assert.equal(bfs(A,0)[z],5);
const h={};for(const g of local(A,E))h[g]=(h[g]||0)+1;
eq(h,{3:6,5:4,8:8});
console.log(JSON.stringify({totals,weightedFixture:{histogram:h,separation:5}}));
