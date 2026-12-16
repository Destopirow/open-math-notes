"use strict";
// Standalone exact replay for Smith–Tomon Question 22.
const assert=(cond,msg)=>{if(!cond)throw Error(msg)};
const max=a=>a.reduce((x,y)=>x>y?x:y,0n);
const sum=a=>a.reduce((x,y)=>x+y,0n);
const pop=x=>x?1+pop(x&(x-1)):0;
function connected(n,es,skip=-1){
  const adj=Array.from({length:n},()=>[]);
  for(const [u,v] of es)if(u!==skip&&v!==skip){adj[u].push(v);adj[v].push(u)}
  const q=[skip===0?1:0],seen=new Set(q);
  for(let i=0;i<q.length;++i)for(const v of adj[q[i]])if(!seen.has(v)){seen.add(v);q.push(v)}
  return seen.size===n-(skip>=0?1:0);
}
// Build and verify the full host separately.
const E=[];
for(let i=0;i<9;++i)for(let j=0;j<4;++j){const v=10+4*i+j;E.push([i,v],[i+1,v])}
E.push([0,9]); const degrees=Array(46).fill(0);
for(const [u,v] of E){assert(u!==v,"no loops");++degrees[u];++degrees[v]}
assert(E.length===73&&new Set(E.map(edge=>edge.join(","))).size===73,"simple");
assert(Math.min(...degrees)===2&&Math.max(...degrees)===8,"degree range");
assert(connected(46,E),"connected");
for(let v=0;v<46;++v)assert(connected(46,E,v),"no cut vertex");
// Local 8-edge exhaustive union by actual component labels.
const a=Array(5).fill(0n),b=Array(5).fill(0n),eb=[];
for(let j=2;j<6;++j)eb.push([0,j],[1,j]);
for(let s=0;s<256;++s){
  const keep=eb.filter((_,i)=>!(s&(1<<i))), p=Array.from({length:6},(_,i)=>i);
  const root=x=>p[x]===x?x:root(p[x]);
  for(const [u,v] of keep)p[root(u)]=root(v);
  const good=[2,3,4,5].every(x=>root(x)===root(0)||root(x)===root(1));
  if(good)(root(0)===root(1)?a:b)[pop(s)]++;
}
assert(a.join(",")==="1,8,24,32,0"&&b.join(",")==="0,0,0,0,16","local polynomials");
for(let mask=0;mask<512;++mask)for(let closing=0;closing<2;++closing){
  const h=Array.from({length:9},(_,i)=>[i,i+1]).filter((_,i)=>!(mask&(1<<i)));
  if(closing)h.push([0,9]);
  assert(connected(10,h)===(pop(mask)<=closing),"terminal quotient connected cases");
}
// Independent global method: choose paths with one deletion, then inclusion-exclusion
// over groups all four of whose paths were chosen. No polynomial convolution.
function choose(n,k){
  if(k<0||k>n)return 0n;
  let b=1n;for(let j=1;j<=k;++j)b=b*BigInt(n+1-j)/BigInt(j);
  return b;
}
function count(r,allowed){
  if(r<0||r>36)return 0n;
  let z=0n;
  for(let j=0;j<=9;++j){
    const sign=j%2?-1n:1n;
    const w=allowed?BigInt(1-j):1n;
    z+=sign*w*choose(9,j)*choose(36-4*j,r-4*j);
  }
  return z*(1n<<BigInt(r));
}
const F=[], T=[];
for(let k=0;k<=73;++k){
  F[k]=count(k,1)+count(k-1,0);
  T[k]=count(k,1)+count(k-2,0);
}
assert(F.slice(29).every(z=>z===0n)&&T.slice(30).every(z=>z===0n),"rank maxima");
assert(F.slice(0,29).every(z=>z>0n)&&T.slice(0,30).every(z=>z>0n),"positive ranks");
assert(max(F)===14865053610147840n&&F[23]===max(F)&&F.filter(z=>z===max(F)).length===1,"unique level mode");
assert(T[23]===14951124754759680n&&T[23]-F[23]===86071144611840n,"strict antichain");
assert(sum(F)===87308678732031250n&&sum(T)===sum(F),"total mass");
assert(count(23,1)-count(23,0)===8563408873979904n&&count(23,0)===2788086610132992n&&
       count(22,0)===3513558126034944n&&count(21,0)===3599629270646784n,"rank 23 classes");
console.log("F[0..28] = "+F.slice(0,29).join(", "));
console.log("T[0..29] = "+T.slice(0,30).join(", "));
console.log("max F = "+F[23]+"; T[23] = "+T[23]+"; gap = "+(T[23]-F[23]));
