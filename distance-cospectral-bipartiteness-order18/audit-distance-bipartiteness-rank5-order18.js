'use strict';
// Independent replay from edges: full adjacency, BFS, exact integer determinants.
const assert=(p,m)=>{if(!p)throw Error(m);};
const inputs=[
  {name:"Bipartite",edges:[[0,3],[0,4],[1,3],[2,4]],sizes:[3,2,1,6,6],diameter:4,edgeCount:54},
  {name:"Nonbipartite",edges:[[0,3],[0,4],[0,5],[1,3],[1,4],[2,5],[3,5]],sizes:[1,3,4,3,3,4],diameter:3,edgeCount:56}
];
function det(M) {
  const n=M.length, T=M.map(r=>r.slice()); let prev=1n, sign=1n;
  if(n===0)return 1n;
  for(let k=0;k<n-1;k++){
    let l=k;
    while(l<n && T[l][k]===0n)l++;
    if(l===n)return 0n;
    if(l!==k){[T[k],T[l]]=[T[l],T[k]];sign=-sign;}
    const p=T[k][k];
    for(let i=k+1;i<n;i++){
      for(let j=k+1;j<n;j++){
        const z=p*T[i][j]-T[i][k]*T[k][j];
        assert(z%prev===0n,'Bareiss exact division');T[i][j]=z/prev;
      }
      T[i][k]=0n;
    }
    prev=p;
  }
  return sign*T[n-1][n-1];
}
const wanted=[1n,-36n,48n,1824n,-7056n,3456n];
const polynomial=x=>x**13n*wanted.reduce((r,a)=>r*x+a,0n);
function check({name,edges,sizes,diameter,edgeCount}){
  const cells=[];let n=0;
  for(const size of sizes)cells.push(Array.from({length:size},()=>n++));
  assert(n===18,'order');
  const adj=Array.from({length:n},()=>new Set());
  for(const [i,j] of edges)for(const u of cells[i])for(const v of cells[j]){
     assert(u!==v&&!adj[u].has(v),'simple edge');adj[u].add(v);adj[v].add(u);
  }
  function bfs(s){
    const d=Array(n).fill(-1),q=[s];d[s]=0;
    for(let j=0;j<q.length;j++){const u=q[j];for(const v of adj[u])if(d[v]<0){d[v]=d[u]+1;q.push(v);}}
    assert(q.length===n,'connected');
    return d;
  }
  const D=Array.from({length:n},(_,s)=>bfs(s));
  const isBi=adj.every((row,u)=>[...row].every(v=>((D[0][u]^D[0][v])&1)===1));
  assert(isBi===(name==="Bipartite"),'opposite bipartiteness');
  const tri=[];
  for(let u=0;u<n;u++)for(const v of adj[u])if(v>u)for(const w of adj[v])if(w>v&&adj[w].has(u))tri.push([u,v,w]);
  assert((tri.length===0)===isBi,'triangle check for these inputs');
  const B=D.map((r,i)=>r.map((a,j)=>BigInt(a+2*(i===j))));
  const pts=[];
  for(let j=-9;j<=9;j++){
    const x=BigInt(j), val=det(B.map((r,i)=>r.map((b,l)=>(i===l?x:0n)-b)));
    assert(val===polynomial(x),'shifted polynomial x='+j);pts.push(String(val));
  }
  const core=cells.map(row=>row[0]);
  const minors=Array.from({length:core.length===5?1:core.length},(_,z)=>{const idx=core.length===5?core:core.filter((_,i)=>i!==z);return det(idx.map(i=>idx.map(j=>B[i][j])));});
  assert(minors.some(z=>z!==0n),"rank at least 5 by principal minor");
  if(core.length===6)assert(det(core.map(i=>core.map(j=>B[i][j])))===0n,"rank at most 5 on the constant-cell quotient");
  assert(adj.reduce((s,L)=>s+L.size,0)===2*edgeCount,"edge count");
  assert(Math.max(...D.flat())===diameter,"diameter");
  const wiener=D.flat().reduce((a,b)=>a+b,0)/2;
  const reduced=core.map(i=>core.map((j,b)=>Number(B[i][j])*sizes[b]));
  // Independently derive the quotient's coefficients by all principal minors.
  const Q=reduced.map(row=>row.map(BigInt)), r=Q.length, coeff=Array(r+1).fill(0n);
  for(let mask=0;mask<(1<<r);mask++){
    const ind=Array.from({length:r},(_,i)=>i).filter(i=>mask&(1<<i));
    const d=det(ind.map(i=>ind.map(j=>Q[i][j])));
    coeff[ind.length]+=(ind.length&1)?-d:d;
  }
  assert(coeff.map(String).join(',')===wanted.concat(Array(r-5).fill(0n)).map(String).join(','),'quotient coefficients');
  return {name,quotientCoefficients:coeff.map(String),order:n,edgeCount:adj.reduce((s,L)=>s+L.size,0)/2,diameter:Math.max(...D.flat()),wiener,triangles:tri.length,firstTriangle:tri[0]??null,fiveMinors:minors.map(String),reduced,detAtOne:pts[10],pointCount:pts.length};
}
for(const inp of inputs)console.log(JSON.stringify(check(inp)));
