'use strict';
// node audit-edge-girth-odd-charge.js (Node 18+, no dependencies)
// Exhaustive small check + explicit mixed equalities; not a proof of the bound.
const ck=(b,m)=>{if(!b)throw Error(m);};
function graph(n,E){
 const adj=Array.from({length:n},()=>[]);
 E.forEach(([u,v],i)=>{adj[u].push([v,i]);adj[v].push([u,i]);});
 const bfs=(r,skip=-1)=>{
  const d=Array(n).fill(-1),Q=[r];d[r]=0;
  for(const v of Q)for(const[w,j]of adj[v])if(j!==skip&&d[w]<0){d[w]=d[v]+1;Q.push(w);}
  return d;
 };
 if(bfs(0).includes(-1))return null;
 const label=E.map(([u,v],i)=>{const d=bfs(u,i)[v];return d<0?0:d+1;});
 if(label.includes(0))return null;
 const layers=adj.map((_,i)=>bfs(i));
 const eccentricity=layers.map(row=>Math.max(...row));
 return {n,E,adj,label,D:Math.max(...eccentricity),layers,eccentricity};
}
function oddCycleLabels(G){
 const out=Array(G.E.length).fill(Infinity);
 for(let r=0;r<G.n;r++){
  const path=[r],used=[];
  function dfs(v,mask){
   for(const[w,i]of G.adj[v]){
    if(w===r&&path.length>=3&&path.length%2===1&&path[1]<v){
     for(const j of [...used,i])out[j]=Math.min(out[j],path.length);
    }else if(w>r&&!(mask&(1<<w))){
     path.push(w);used.push(i);dfs(w,mask|(1<<w));path.pop();used.pop();
    }
   }
  }dfs(r,1<<r);
 }return out;
}
function check(G,Gmax,oddLabels){
 const E=G.E,d=E.length-2*G.D;
 const selected=oddLabels.map(x=>x<=Gmax);
 const covered=selected.filter(Boolean).length;
 const shortOddLocals=G.label.filter(x=>x%2&&x<=Gmax).length;
 ck(shortOddLocals<=covered,'odd local labels are covered');
 for(let r=0;r<G.n;r++)if(G.eccentricity[r]===G.D){
  const layer=G.layers[r], c=Array(G.D).fill(0),mark=new Set();let H=0,J=0;
  E.forEach(([u,v],i)=>{
   const a=layer[u],b=layer[v];ck(Math.abs(a-b)<=1,'BFS layering');
   if(a===b){
    H++;
    if(selected[i]){
     J++;for(let k=a-(Gmax-1)/2;k<a+(Gmax-1)/2;k++)if(k>=0&&k<G.D)mark.add(k);
    }
   }else c[Math.min(a,b)]++;
  });
  ck(c.every(t=>t>=2)&&H+c.reduce((s,t)=>s+t-2,0)===d,'bridgeless cuts and deficit');
  E.forEach(([u,v],i)=>{
   if(selected[i]&&layer[u]!==layer[v])ck(mark.has(Math.min(layer[u],layer[v])),'responsibility');
  });
  ck(covered<=d-H+(2*Gmax-1)*J&&covered<=(2*Gmax-1)*d,'exact charging inequalities');
 }
 return {D:G.D,delta:d,shortOddLocals,covered};
}
const totals=[];
for(let n=1;n<=6;n++){
 const full=[];for(let u=0;u<n;u++)for(let v=u+1;v<n;v++)full.push([u,v]);
 let graphs=0,cases=0;
 for(let mask=0;mask<(1<<full.length);mask++){
  const G=graph(n,full.filter((e,i)=>mask&(1<<i)));if(!G)continue;
  graphs++;
  const odd=oddCycleLabels(G);
  for(let q=3;q<=n;q+=2){check(G,q,odd);cases++;}
 }
 totals.push({n,graphs,cases});
}
const theta=graph(6,[[0,2],[2,1],[0,3],[3,1],[0,4],[4,5],[5,1]]);
const unequal=check(theta,5,oddCycleLabels(theta));
ck(unequal.covered===7&&unequal.shortOddLocals===3,'strict improvement on (2,2,3)-theta');
function mixed(g,oddCount,e){
 const E=[];let n=1,t=0;
 for(let i=0;i<=oddCount;i++){
  const k=i===oddCount?e:2*g-2;
  const C=[t];for(let j=1;j<k;j++)C.push(n++);
  for(let j=0;j<k;j++)E.push([C[j],C[(j+1)%k]]);
  if(i!==oddCount){const h=(g-1)/2;E.push([C[h],C[3*h]]);}
  t=C[Math.floor(k/2)];
 }
 const G=graph(n,E),odd=G.label.map(x=>x%2?x:Infinity);
 const info=check(G,g,odd); // Here the only cycles that are short and odd are known from the blocks.
 ck(G.D===(g-1)*oddCount+e/2&&info.delta===oddCount&&info.covered===(2*g-1)*oddCount&&G.label.includes(e),'sharp mixed chain');
 return {g,e,oddCount,n,m:E.length,...info};
}
console.log(JSON.stringify({exhaustive:totals,strictTheta:unequal,sharpMixed:[mixed(3,3,8),mixed(5,4,12),mixed(7,2,24),mixed(9,3,30)]}));
