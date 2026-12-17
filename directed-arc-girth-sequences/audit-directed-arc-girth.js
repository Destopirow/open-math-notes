'use strict';
// node audit-directed-arc-girth.js  (Node 18+, no dependencies)
const ck=(b,m)=>{if(!b)throw Error(m);};
const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a;};
function analyze(n,E){
 const adj=Array.from({length:n},()=>[]), matrix=Array.from({length:n},()=>Array(n).fill(false));
 for(const[x,y]of E){ck(x!==y&&!matrix[x][y],'simple digraph');matrix[x][y]=true;adj[x].push(y);}
 const dist=adj.map((_,x)=>{const d=Array(n).fill(-1),Q=[x];d[x]=0;for(const u of Q)for(const v of adj[u])if(d[v]<0){d[v]=d[u]+1;Q.push(v);}return d;});
 if(dist.some(d=>d.includes(-1)))return null;
 const labels=E.map(([u,v])=>1+dist[v][u]),D=Math.max(...dist.map(r=>Math.max(...r)));
 const m=E.length,c=labels.reduce((a,b)=>a*b/gcd(a,b),1),S=c*m-labels.reduce((a,b)=>a+c/b,0);
 ck(c*D<=c*(n-1)&&c*(n-1)<=S,'mixed order and diameter bound');
 const oriented=E.every(([u,v])=>!matrix[v][u]);
 let found=false;
 if(D===n-1){ // all vertices of a diametral ordered route have distinct levels
  for(let x=0;x<n;x++)if(dist[x].includes(n-1)&&new Set(dist[x]).size===n){
   const p=dist[x], counts=Array(n-1).fill(0);let correct=true;
   for(let i=0;i<m;i++){
    const [u,v]=E[i],drop=p[u]-p[v];
    if(drop<0){correct&&=drop===-1;continue;}
    correct&&=drop+1===labels[i];for(let k=p[v];k<p[u];k++)counts[k]++;
   }
   found||=correct&&counts.every(t=>t===1);
  }
 }
 ck((c*D===S)===found,'exact aligned-chain condition');
 return {n,m,D,labels,oriented,eq:c*D===S};
}
function uniform(g,m){
 if(g===2){ck(m%2===0&&m>=2,'digon size');const E=[];for(let i=0;i<m/2;i++)E.push([i,i+1],[i+1,i]);return [m/2+1,E];}
 const k=Math.ceil(m/g),d=m-k,T=d-g+1,E=[];
 for(let i=0;i<d;i++)E.push([i,i+1]);
 let p=0,R=T;
 E.push([p+g-1,p]);
 for(let j=1;j<k;j++){const gap=Math.min(g-1,R-(k-1-j));ck(gap>0,'start separation');R-=gap;p+=gap;E.push([p+g-1,p]);}
 ck(R===0&&E.length===m,'windows exhaust span');return[d+1,E];
}
const key=L=>L.slice().sort((a,b)=>a-b).join(',');
const best=[new Map(),new Map()],counts=[];
for(let n=1;n<=4;n++){
 const F=[];for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(i!==j)F.push([i,j]);
 let all=0,oris=0,eq=0;
 for(let mask=0;mask<(1<<F.length);mask++){
  const X=analyze(n,F.filter((_,i)=>mask&(1<<i)));if(!X)continue;
  all++;if(X.oriented)oris++;if(X.eq)eq++;
  for(let k=0;k<1+Number(X.oriented);k++){
   const K=key(X.labels),last=best[k].get(K)??-1;best[k].set(K,Math.max(last,X.D));
  }
 }counts.push({n,all,oris,eq});
}
let recurrenceCases=0;
for(const map of best)for(const [K,d]of map){
 const L=K===''?[]:K.split(',').map(Number),g=L.at(-1),prefix=L.filter(x=>x<g);
 if(prefix.length){
  const m=L.length-prefix.length,d0=map.get(key(prefix));
  ck(d0!==undefined&&m>=Math.max(1,g-d0),'recurrence necessity within n<=4 (gluing does not add vertices)');
  recurrenceCases++;
 }else if(L.length){ck(g===2?L.length%2===0:L.length===g||L.length>=g+2,'uniform obstruction');}
}
let windowCases=0;
for(let g=2;g<=12;g++)for(let m=g;m<=5*g+2;m++){
 if(g===2?m%2:m===g+1)continue;
 const X=analyze(...uniform(g,m));
 ck(X&&X.labels.every(a=>a===g)&&X.D===m-Math.ceil(m/g)&&X.oriented===(g!==2),'uniform witness');windowCases++;
}
function appendCycle(E,n,v,g){
 const C=[v];for(let i=1;i<g;i++)C.push(n++);
 for(let i=0;i<g;i++)E.push([C[i],C[(i+1)%g]]);return [n,C];
}
function chainMiddle(offset){
 const E=[];let n=1,C;
 [n,C]=appendCycle(E,n,0,4);
 [n,C]=appendCycle(E,n,0,4);
 [n,C]=appendCycle(E,n,C[offset],4);
 return analyze(n,E);
}
const aligned=chainMiddle(3),opposite=chainMiddle(2);
ck(aligned.D===9&&aligned.eq&&opposite.D===8&&!opposite.eq,'chain adjacency and alignment matter');
let U=uniform(3,6), E=U[1];E.push([4,0]);const oneArc=analyze(U[0],E);
ck(oneArc.oriented&&key(oneArc.labels)===key([3,3,3,3,3,3,5]),'m=1 oriented ear');
U=uniform(3,3);E=U[1];let [n,C]=appendCycle(E,3,0,5);E.push([C[3],2]);const plusOne=analyze(n,E);
ck(plusOne.oriented&&key(plusOne.labels)===key([3,3,3,5,5,5,5,5,5]),'nonempty prefix repairs g+1 gap');
console.log(JSON.stringify({counts,recurrenceCases,windowCases,aligned,opposite,oneArc,plusOne}));
