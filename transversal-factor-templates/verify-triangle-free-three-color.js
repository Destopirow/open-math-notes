"use strict";
const assert = require("node:assert/strict");
// Standard Chvatal graph, numbered as in the NetworkX graph catalogue.
// Only the edge data are used; this script needs no external package.
const chvatal = [
 [0,1],[0,4],[0,6],[0,9],[1,2],[1,5],[1,7],[2,3],[2,6],[2,8],[3,4],[3,7],
 [3,9],[4,5],[4,8],[5,10],[5,11],[6,10],[6,11],[7,8],[7,11],[8,10],[9,10],[9,11]
];

function neighbors(n,edges) {
  const N=Array.from({length:n},()=>[]);
  for (const [x,y] of edges) { N[x].push(y); N[y].push(x); }
  return N;
}

function properColorings(n,edges) {
  const N=neighbors(n,edges), c=Array(n).fill(-1), solutions=[];
  function go(x) {
    if (x===n) { solutions.push(c.slice()); return; }
    for (let b=0;b<3;++b) if (N[x].every(y=>c[y]!==b)) {
      c[x]=b; go(x+1); c[x]=-1;
    }
  }
  go(0);
  return solutions;
}

let U, C;
for (let i=0;i<chvatal.length;++i) {
  const trial=chvatal.filter((_,j)=>i!==j);
  const six=properColorings(12,trial);
  if (six.length===6 && six.every(c=>new Set(c).size===3)) {
    U=trial; C=six[0]; break;
  }
}
assert.ok(U,"uniquely 3-colorable edge deletion");

const G = U.flatMap(([x,y])=>[[2*x,2*y],[2*x,2*y+1],[2*x+1,2*y],[2*x+1,2*y+1]]);
const i=C.indexOf(0);
const E=[...G,[24,25],[24,2*i],[25,2*i+1]];
const C5=Array.from({length:5},(_,i)=>[i,(i+1)%5]);

// A forbidden homomorphism assigns all neighbors of the chosen root
// to the specified target A set. No restriction is placed on nonedges.
function hasRootedMap(n, graph, targetN, A) {
  const N=neighbors(n,graph);
  const mask=targetN.map(row=>row.reduce((b,j)=>b|(1<<j),0));
  const Aset=A.reduce((b,j)=>b|(1<<j),0), all=(1<<targetN.length)-1;
  for (let root=0;root<n;root++) {
    const D=Array(n).fill(all);
    D[root]=0;
    for (const u of N[root]) D[u]=Aset;
    function go(dom, left) {
      if (!left) return true;
      let v=-1, size=6;
      for (let x=0;x<n;x++) if(dom[x]) {
        let b=dom[x], z=0;
        for (;b;b&=b-1) z++;
        if(z<size) {size=z;v=x;}
      }
      if(v<0) return false;
      for (let t=0;t<targetN.length;t++) if(dom[v]&(1<<t)) {
        const d=dom.slice(); d[v]=0;
        let ok=true;
        for (const w of N[v]) if(d[w] && !(d[w]&=mask[t])) {ok=false;break;}
        if(ok && go(d,left-1)) return true;
      }
      return false;
    }
    if(go(D,n-1)) return true;
  }
  return false;
}
const T1=[[1,2],[0,2],[0,1]];
const T2=[[1,2,3],[0,2],[0,1],[0]];
const examples=[
 ["C5",5,C5,[true,true]],
 ["Core plus adjacent leaves",26,E,[false,true]],
 ["Uniquely 3-colorable blown-up core",24,G,[false,false]]
];
for(const [label,n,edges,expected] of examples){
 const N=neighbors(n,edges);
 assert.ok(edges.every(([x,y])=>!N[x].some(z=>N[y].includes(z))),label+" triangle-free");
 const tests=[hasRootedMap(n,edges,T1,[0]),hasRootedMap(n,edges,T2,[0,3])];
 assert.deepEqual(tests,expected,label);
 console.log(label + ": forbidden maps to T1/T2 = " + tests.join("/"));
}
