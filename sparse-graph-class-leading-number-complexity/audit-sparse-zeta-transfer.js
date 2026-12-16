
'use strict';
const assert=(b,m)=>{if(!b)throw new Error(m);};
const count=(m)=>{let n=0;while(m){m&=m-1;n++;}return n;};
function graph(n, edges){
 let a=Array(n).fill(0), degrees=Array(n).fill(0), seen=new Set();
 for(const [u,v] of edges){
  const key=Math.min(u,v)*n+Math.max(u,v); assert(u!==v && !seen.has(key),'nonsimple'); seen.add(key); degrees[u]++; degrees[v]++;
  a[u]|=1<<v;a[v]|=1<<u;
 }
 return {n,edges,a,degrees};
}
function components(mask,a){
 let c=0;
 while(mask){
  c++;let todo=mask & -mask;mask^=todo;
  while(todo){const b=todo & -todo;todo^=b;
   const w=mask&a[31-Math.clz32(b)];mask^=w;todo|=w;}
 }
 return c;
}
function optimal(h,mode) {
 let max=-Infinity,k=0;
 const all=(1<<h.n)-1;
 for(let s=0;s<=all;s++){
  const n=count(s);
  let x;
  if(mode==='independent'){
   if(components(s,h.a)!==n)continue;
   x=n;
  } else if(mode==='cut'){
   x=components(s,h.a)+n-h.n;
  } else if(mode==='raw'){
   let boundary=0;for(let t=s;t;){const b=t&-t;t^=b;boundary|=h.a[31-Math.clz32(b)];}
   x=components(s,h.a)-count(boundary & (all^s));
  } else if(mode==='components')x=components(s,h.a);
  else throw new Error(mode);
  if(x>max){max=x;k=0;}
  if(x===max)k++;
 }
 return [max,k];
}
function allIS(h){
 let z=0; for(let s=0;s<(1<<h.n);s++)if(components(s,h.a)===count(s))z++;
 return z;
}
const same=(a,b)=>a.every((v,i)=>v===b[i]);
function corona(h){
 return graph(2*h.n,[...h.edges,...Array.from({length:h.n},(_,i)=>[i,i+h.n])]);
}
function twin(h){
 return graph(2*h.n,h.edges.flatMap(([u,v])=>[0,1].flatMap(i=>[0,1].map(j=>[2*u+i,2*v+j]))));
}
function ports(h){
 let n=0,offset=[],ds=[],used=Array(h.n).fill(0),e=[];
 for(let u=0;u<h.n;u++){
  const d=Math.max(2,count(h.a[u]));offset.push(n);ds.push(d);
  for(let i=0;i<2*d;i++)e.push([n+i,n+(i+1)%(2*d)]);
  n+=2*d;
 }
 for(const [u,v] of h.edges)e.push([offset[u]+2*used[u]++,offset[v]+2*used[v]++]);
 return [graph(n,e),ds.reduce((a,b)=>a+b,0)];
}
function universe(h){return graph(h.n+1,[...h.edges,...Array.from({length:h.n},(_,v)=>[v,h.n])]);}
function spectrum(g) {
 let c=Array(g.edges.length+g.n+1).fill(0n),a=g.a;
 for(let s=0;s<1<<g.n;s++){
  const k=count(s);let cl=s;
  for(let t=s;t;){const b=t&-t;t^=b;cl|=a[31-Math.clz32(b)];}
  const p=g.edges.length+components(s,a)-count(cl);assert(p>=0,'negative exponent');
  let ch=1n;
  for(let j=0;j<=k;j++){
   c[p+j]+=((k-j)&1)?-ch:ch;
   ch=ch*BigInt(k-j)/BigInt(j+1);
  }
 }
 while(c.length&&c.at(-1)===0n)c.pop();
 return c.map(String);
}
function clausesGraph(n,F) {
 const z=n;
 const scopes=F.map(C=>[[z,false],...C]);
 for(let u=0;u<n;u++)scopes.push([[z,true],[u,false]]);
 const occurrence=Array.from({length:n+1},()=>[]), clauses=[];
 let nq=0;
 for(const C of scopes)clauses.push(C.map(([u,truth])=>{occurrence[u].push(nq);return [nq++,truth];}));
 const constraints=clauses.map(C=>({v:C.map(t=>t[0]),good:q=>C.some(([,b],i)=>!!(q&(1<<i))===b)}));
 for(const row of occurrence)for(let i=1;i<row.length;i++){
  constraints.push({v:[row[i-1],row[i]],good:q=>q===0||q===3});
 }
 const E=Array.from({length:nq},(_,i)=>[2*i,2*i+1]);let N=2*nq;
 for(const {v,good} of constraints){
  const start=N;
  for(let q=0;q<(1<<v.length);q++)if(good(q)){
   const u=N++;
   for(let x=start;x<u;x++)E.push([u,x]);
   v.forEach((i,j)=>E.push([u,2*i+(1-((q>>j)&1))]));
  }
 }
 return [graph(N,E),nq+constraints.length];
}
function misBacktrack(g){
 let adj=Array(g.n).fill(0n);for(const [u,v]of g.edges){adj[u]|=1n<<BigInt(v);adj[v]|=1n<<BigInt(u);}
 let cache=new Map([[0n,[0,1]]]);
 function rec(S){
  if(cache.has(S))return cache.get(S);
  const vbit=S&-S,v=vbit.toString(2).length-1,T=S^vbit;
  const [r,a]=rec(T),[q,b]=rec(T&~adj[v]);const p=q+1;
  const ans=r>p?[r,a]:p>r?[p,b]:[r,a+b];
  cache.set(S,ans);return ans;
 }
 return rec((1n<<BigInt(g.n))-1n);
}
let connected=0,polys=0;
for(let n=2;n<=4;n++){
 const es=[];for(let u=0;u<n;u++)for(let v=u+1;v<n;v++)es.push([u,v]);
 for(let b=0;b<1<<es.length;b++){
  const h=graph(n,es.filter((_,i)=>(b>>i)&1));
  if(components((1<<n)-1,h.a)!==1)continue;
  const g=corona(twin(h)),[alpha,k]=optimal(h,'independent'),want=[2*alpha,k];
  assert(same(optimal(g,'raw'),want),'raw');assert(same(optimal(g,'cut'),want),'cut');
  connected++;
  if(n<=3){const p=spectrum(g);assert(p.length===g.edges.length+2*alpha+1&&p.at(-1)===String(k),'polynomial');polys++;}
 }
}
const cases = [
 [1,[],2], [1,[[[0,true]]],1], [1,[[[0,true]],[[0,false]]],0],
 [1,[[]],0], [2,[[[0,true],[1,false]],[[1,true]]],1],
 [3,[[[0,true],[1,true],[2,true]]],7]
];
let guarded=[];
for(const [n,F,m] of cases){
 const [h,M]=clausesGraph(n,F);assert(same(misBacktrack(h),[M,m+1]),'guarded');
 assert(Math.max(...h.degrees)<=18,'degree');
 guarded.push([h.n,h.edges.length,M,m+1,Math.max(...h.degrees)]);
}
const plain=spectrum(graph(4,[[0,1],[0,2],[1,3]]));
const double=spectrum(corona(twin(graph(2,[[0,1]]))));
const portTests=[];
for(const h of [graph(1,[]),graph(2,[]),graph(2,[[0,1]]),graph(3,[[0,1]])]){
 const [b,d]=ports(universe(h)),g=corona(b),is=allIS(h);
 assert(same(optimal(b,'components'),[d,is+1]),'port');
 if(g.n<=16)assert(same(optimal(g,'raw'),[d,is+1]),'port-raw');
 portTests.push([h.n,h.edges.length,b.n,g.edges.length,d,is+1]);
}
console.log(JSON.stringify({connected,polys,guarded,plain,double,portTests}));
