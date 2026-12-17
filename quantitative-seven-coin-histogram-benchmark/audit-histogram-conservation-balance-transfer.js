'use strict';
const assert=require('node:assert/strict');
const same=(a,b)=>assert.equal(JSON.stringify(a),JSON.stringify(b));
const worlds=[];
for(let i=0;i<7;i++)for(let j=i+1;j<7;j++)worlds.push([i,j]);
function available(){
  const q=[];
  function generate(w){
    if(w.length===7){
      const pan=w.filter(x=>x===1).length;
      if(pan&&pan===w.filter(x=>x===-1).length)q.push({w,pan});
      return;
    }
    for(const z of [-1,0,1])generate(w.concat(z));
  }
  generate([]);
  return q;
}
const Q=available();
function fibers(s,w){
  const out=Array.from({length:5},()=>[]);
  for(const [i,j] of s)out[2+w[i]+w[j]].push([i,j]);
  return out;
}
const score=(b,n)=>n?Math.max(0,b+1-n):0;
function value(s,b,novice){
  let ans=score(b,s.length);
  const c=novice?1:2;
  if(s.length&&b>c)
    for(const {w} of Q)
      ans=Math.max(ans,fibers(s,w).reduce((a,t)=>a+value(t,b-c,false),0));
  return ans;
}
const bySize=Array(3).fill(0), acts=Array(3).fill(0), hist=Array.from({length:3},()=>new Set());
for(const {w,pan} of Q){
  acts[pan-1]++;
  const a=fibers(worlds,w);
  hist[pan-1].add(JSON.stringify(a.map(x=>x.length)));
  bySize[pan-1]=Math.max(bySize[pan-1],a.reduce((z,x)=>z+value(x,4,false),0));
}
same(acts,[42,210,140]);
assert.equal(value(worlds,5,true),34);
same(hist.map(h=>Array.from(h,JSON.parse)),[[[0,5,11,5,0]],[[1,6,7,6,1]],[[3,3,9,3,3]]]);
function witness(p,m){
  assert(m>=0&&m<p.length);
  let w=Array(7).fill(0);
  for(const e of p.slice(0,m)){assert(e>=0&&e<7&&!w[e]);w[e]=1;}
  for(const e of p.slice(m)){assert(e>=0&&e<7&&!w[e]);w[e]=-1;}
  assert.equal(2*m,p.length);
  return w;
}
const sizes=[[[0,1,2,3],2],[[2,4,3,5],2],[[0,2,4,5],2],[[0,4,1,5],2]];
const branch=fibers(worlds,witness(...sizes[0]));
const cert=branch.map((x,i)=>i===0||i===4?{v:score(4,x.length),target:x[0]}:(()=>{
  const F=fibers(x,witness(...sizes[i])); return {v:F.reduce((s,f)=>s+score(2,f.length),0),words:F.map(k=>k.map(p=>p.join('')))};
})());
same(cert.map(c=>c.v),[4,9,8,9,4]);

// Exact integer relaxation, using explicit tuples rather than pool convolution.
function capValue(cap, f, n){
  let best=-Infinity;
  function go(i,left,v){
    if(i===cap.length){if(left===0)best=Math.max(best,v);return;}
    for(let x=0;x<=Math.min(left,cap[i]);x++)go(i+1,left-x,v+f(x));
  }
  go(0,n,0);
  return best;
}
same(bySize,[14,34,30]);
const H=hist.map(h=>JSON.parse([...h][0]));
const U4=Array.from({length:22},(_,n)=>Math.max(score(4,n),...H.map(h=>capValue(h,x=>score(2,x),n))));
const U5=H.map(h=>h.reduce((z,x)=>z+U4[x],0));
same(U5,[28,34,32]);
same([capValue([3,1],x=>score(1,x),4),capValue([2,2],x=>score(1,x),4)],[1,0]);
// Concave calculation in tenths, independently reduced to three slope bands.
// At balance 2 the signed hull slopes are 2, -1/10; for an unsigned
// stop they are 2, 0. Both 4-credit hulls have knots at 0,1,5,21,
// slopes 4,3/2 and the same final slope as their 2-credit hull.
const pooled=[11,6,6,3,3];
function bound10(h,signed){
  const u=h.filter(x=>x>0).length;
  const v=Math.min(21,h.reduce((a,x)=>a+Math.min(x,5),0));
  return 40*u+15*(v-u)-(signed?21-v:0);
}
const coarse=[];
for(const [caps,signed] of [[[pooled],false],[[pooled],true],[H,false],[H,true]])
  coarse.push(Math.max(...caps.map(h=>bound10(h,signed))));
same(coarse,[440,440,380,376]);
console.log(JSON.stringify({acts,bySize,cert,U4,U5,coarseTenths:coarse}));
