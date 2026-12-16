'use strict';
// Exact finite diagnostics. They do not prove the asymptotic TV estimate.
const assert=(p,m)=>{if(!p)throw Error(m);};
const choose2=(arr)=>arr.flatMap((x,i)=>arr.slice(i+1).map(y=>[x,y]));
const id=n=>Array.from({length:n},(_,i)=>i);
const compose=(a,b)=>b.map(i=>a[i]);
const tr=(n,i,j)=>id(n).map(k=>k===i?j:k===j?i:k);
const cyc=(n,a,b,c)=>id(n).map(k=>k===a?b:k===b?c:k===c?a:k);
const edges=n=>choose2(id(n)).map(([i,j])=>({i,j,p:tr(n,i,j),tag:10*i+j}));
const matrix=p=>p.map((_,i)=>p.map(j=>+(i===j)));
const plus=(A,B)=>A.map((r,i)=>r.map((x,j)=>x+B[i][j]));
const times=(A,B)=>A.map(r=>B[0].map((_,j)=>r.reduce((s,a,k)=>s+a*B[k][j],0)));
const scale=(A,k)=>A.map(r=>r.map(x=>k*x));
const eq=(A,B)=>JSON.stringify(A)===JSON.stringify(B);
const transpose=A=>A[0].map((_,j)=>A.map(r=>r[j]));
const prod=(n,E)=>E.reduce((p,e)=>compose(p,e.p),id(n));
const both=(n,E)=>plus(matrix(prod(n,E)),matrix(prod(n,[...E].reverse())));
function checkHelper(n){
  let k=0;
  for(const a of id(n)) for(const b of id(n)) for(const c of id(n)) for(const x of id(n)){
    if(new Set([a,b,c,x]).size!==4)continue;
    assert(eq(compose(cyc(n,a,b,x),cyc(n,x,b,c)),cyc(n,a,b,c)),'helper identity');k++;
  }
  return k;
}
function checkWedges(){
  const n=8, E=edges(n).filter(e=>![7,16,25].includes(e.tag));
  let count=0; const I=matrix(id(n));
  for(const [u,w] of choose2(E)){
    const v=new Set([u.i,u.j,w.i,w.j]);
    if(v.size!==3)continue;
    const c=compose(u.p,w.p), C=matrix(c), A=plus(C,transpose(C));
    for(const z of E){
      if(v.has(z.i)||v.has(z.j))continue;
      const U=matrix(z.p), perms=[[u,w,z],[u,z,w],[w,u,z],[w,z,u],[z,u,w],[z,w,u]];
      const all=perms.map(p=>matrix(prod(n,p))).reduce(plus);
      assert(eq(all,scale(times(U,A),3)),'six-order average');
      assert(eq(plus(scale(I,4),scale(times(times(U,A),transpose(times(U,A))),-1)),plus(scale(I,2),scale(A,-1))),'exact wedge loss');
      count++;
    }
  }
  return count;
}
function eligible(n,E,p){
  const A=Array.from({length:n},()=>Array(n).fill(false));
  for(const {i,j} of E) A[i][j]=A[j][i]=true;
  return id(n).every(a=>id(n).slice(a+1).every(b=>id(n).slice(b+1).every(c=>
    id(n).filter(x=>A[a][x]&&A[b][x]&&A[c][x]).length>=p)));
}
function checkTranscript(){
  const n=6,E=edges(n).filter(e=>e.tag!==1);
  let total=0,good=0,different=0;
  for(const X of choose2(E)){
    const R=E.filter(e=>!X.includes(e)), keep=eligible(n,R,1);
    for(const Y of choose2(R)){
      total++;if(!keep)continue;good++;
      const S=R.filter(e=>!Y.includes(e));
      // Deterministic suffix depends on first and second block sets (but no internal orders).
      if((X[0].tag+X[1].tag+Y[0].tag+Y[1].tag)%2){S.reverse();different++;}
      const productSum=times(times(both(n,X),both(n,Y)),matrix(prod(n,S)));
      const actual=[X,[...X].reverse()].flatMap(a=>[Y,[...Y].reverse()].map(b=>matrix(prod(n,[...a,...b,...S])))).reduce(plus);
      assert(eq(productSum,actual),'conditional full-product order with tail');
      const sq=A=>A.flat().reduce((s,x)=>s+x*x,0);
      assert(sq(productSum)===sq(times(both(n,X),both(n,Y))),'suffix HS invariance');
    }
  }
  assert(good>0&&good<total&&different>0&&different<good,'nontrivial cutoff and tail');
  return {total,good,tailReversed:different};
}
function* partitions(n,b=n){if(!n){yield [];return;}for(let j=Math.min(n,b);j>=1;j--)for(const p of partitions(n-j,j))yield[j,...p];}
function checkLevels(){
  let kount=0;
  for(let n=3;n<=33;n++){
    const T=n*(n-1)*(2*n-1)/6;
    for(const p of partitions(n)){
      const k=n-Math.max(p[0],p.length);if(!k)continue;
      const sq=p.reduce((a,l,i)=>a+id(l).reduce((s,j)=>s+(i-j)**2,0),0);
      assert(16*(T-sq)>=k*n*n,'Young character deficit'); kount++;
    }
  }
  return kount;
}
function checkK4(){
  const E=edges(4), tally=new Map;
  function go(p,R){
    if(R.length===0){tally.set(p.join(''),1+(tally.get(p.join(''))??0));return;}
    R.forEach((e,i)=>go(compose(p,e.p),R.filter((_,j)=>i!==j)));
  }
  go(id(4),E);
  assert(tally.size===12&&[...tally.values()].some(c=>c!==60),'complete-graph full support but not exact uniform');
  const halfSum=[...tally.values()].reduce((s,x)=>s+Math.abs(x-60),0)/2;
  return {orders:720,support:tally.size,multiplicities:[...new Set(tally.values())].sort((a,b)=>a-b),TVnumeratorOver720:halfSum};
}
console.log(JSON.stringify({K4:checkK4(),helpers:checkHelper(8),wedges:checkWedges(),transcripts:checkTranscript(),partitions:checkLevels()}));
