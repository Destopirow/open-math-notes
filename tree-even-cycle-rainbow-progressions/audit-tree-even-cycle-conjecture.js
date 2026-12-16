'use strict';
// Independent exact diagnostic: builds graph adjacency and BFS distances, not product formulas.
// 3-AP hyperedges are sets containing a center and two distinct equidistant endpoints.
const assert=(z,msg)=>{if(!z)throw Error(msg)};
function bfs(adj){
 return adj.map((_,i)=>{const d=Array(adj.length).fill(-1),q=[i];d[i]=0;
  for(let a=0;a<q.length;a++)for(const v of adj[q[a]])if(d[v]<0){d[v]=d[q[a]]+1;q.push(v);}
  return d;});
}
function cycle(n){return Array.from({length:n},(_,i)=>[(i+1)%n,(i+n-1)%n]);}
function product(g,h){
 return Array.from({length:g.length*h.length},(_,z)=>{
  const i=Math.floor(z/h.length),j=z%h.length;
  return [...g[i].map(x=>x*h.length+j),...h[j].map(y=>i*h.length+y)];
 });
}
function* trees(n){
 if (n===1){yield [[]];return;}
 const words=n**(n-2);
 for(let x0=0;x0<words;x0++){
  const q=[],deg=Array(n).fill(1);let x=x0;
  for(let z=0;z<n-2;z++){q.push(x%n);deg[x%n]++;x=Math.floor(x/n);}
  const a=Array.from({length:n},()=>[]);
  function edge(i,j){a[i].push(j);a[j].push(i);}
  for(const j of q){const i=deg.indexOf(1);edge(i,j);deg[i]--;deg[j]--;}
  edge(deg.indexOf(1),deg.lastIndexOf(1));yield a;
 }
}
function apData(d){
 const n=d.length,third=Array.from({length:n},()=>Array.from({length:n},()=>[])),tri=[];
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++)
  if(d[a][b]===d[b][c]||d[a][b]===d[a][c]||d[a][c]===d[b][c]){
   tri.push([a,b,c]);
   for(const [i,j,k] of [[a,b,c],[a,c,b],[b,c,a]]){third[i][j].push(k);third[j][i].push(k);}
  }
 return {third,tri};
}
let nodes=0;
function exact3(d){
 const n=d.length,{third}=apData(d),isSingle=m=>m===1||m===2||m===4;
 function prop(a,q){
  for(let i=0;i<q.length;i++){
   const u=q[i];
   for(let v=0;v<n;v++)if(isSingle(a[v])&&a[u]!==a[v]){
    const m=a[u]|a[v];
    for(const w of third[u][v])if((a[w]&m)!==a[w]){
     a[w]&=m;if(a[w]===0)return false;if(isSingle(a[w]))q.push(w);
    }
   }
  }return true;
 }
 function dfs(a,q){
  nodes++;
  if(!prop(a,q))return false;
  let v=a.findIndex(m=>m===3||m===5||m===6);
  if(v===-1)v=a.findIndex(m=>m===7);
  if(v===-1)return true;
  for(const b of [1,2,4])if(a[v]&b){const r=a.slice();r[v]=b;if(dfs(r,[v]))return true;}
  return false;
 }
 // Vertex 0 can be named red; sorted indices for one blue and one green witness
 // lose nothing by symmetry between colors blue and green.
 for(let b=1;b<n;b++)for(let g=b+1;g<n;g++){
  const a=Array(n).fill(7);a[0]=1;a[b]=2;a[g]=4;
  if(dfs(a,[0,b,g]))return true;
 }
 return false;
}
let mutual=0,hosts=0;const byK={};
for(let n=2;n<=6;n++)for(const g of trees(n)){
 const d=bfs(g), e=d.map(r=>Math.max(...r)),D=Math.max(...e);
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(e[i]===d[i][j]&&e[j]===d[i][j]){
  mutual++;assert(d[i][j]===D,'mutually farthest must be diametral');
 }
 if(n<=5)for(let k=2;k<=4;k++)if((k+D)%2===0){
  hosts++;byK[k]=(byK[k]||0)+1;
  const h=bfs(product(g,cycle(2*k)));
  assert(!exact3(h),'rainbow-free surjective three-coloring for an even-diameter product');
 }
}
const cd=bfs(cycle(12)),{tri}=apData(cd);
const c=Array.from({length:12},(_,i)=>i%6===0?0:i%6===3?1:2);
assert(tri.every(q=>new Set(q.map(x=>c[x])).size<3),'C12 witness');
const ending=Array.from({length:12},()=>[]);
for(const [a,b,c] of tri)ending[c].push([a,b]);
let c12nodes=0;const col=Array(12).fill(-1);
function rgs(i,max){
 c12nodes++;
 if(max+12-i<3)return false;
 if(i===12)return max===3;
 for(let x=0;x<=Math.min(3,max+1);x++){
  if(ending[i].some(([a,b])=>col[a]!==col[b]&&col[a]!==x&&col[b]!==x))continue;
  col[i]=x;if(rgs(i+1,Math.max(max,x)))return true;
 } return false;
}
assert(!rgs(0,-1),'C12 four-color obstruction');
console.log(JSON.stringify({hosts,byK,nodes,mutual,c12APs:tri.length,c12nodes}));
