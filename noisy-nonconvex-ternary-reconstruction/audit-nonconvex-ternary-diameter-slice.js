"use strict";
// Exact integer diagnostics for the noisy diameter-slice theorem.
// Checking a finite list of clouds is not the proof.
const assert=(p,s)=>{if(!p)throw Error(s)};
const sub=(a,b)=>a.map((v,j)=>v-b[j]);
const add=(a,b)=>a.map((v,j)=>v+b[j]);
const norm2=a=>a.reduce((s,x)=>s+x*x,0n);
const dis2=(a,b)=>norm2(sub(a,b));
function dedup(list){return Array.from(new Map(list.map(a=>[a.join(","),a])).values())}
function mapD(K){
  const triples=new Map();
  for(const x of K)for(const y of K)for(const z of K){
    const q=[...sub(x,y),...sub(x,z)],s=q.join(",");
    if(!triples.has(s))triples.set(s,{q,x,y,z});
  }
  return Array.from(triples.values());
}
function nearest(a,B){const n=B.map(b=>dis2(a,b));return n.reduce((x,y)=>x<y?x:y)}
const max=a=>a.reduce((x,y)=>x>y?x:y);
const directed=(A,B)=>max(A.map(a=>nearest(a,B)));
const h2=(A,B)=>max([directed(A,B),directed(B,A)]);
function ceilSqrt(a){let b=0n;while(b*b<a)b++;return b}
function under(a2,u,v){ // sqrt(a2) <= u + sqrt(v), exact for u,v >= 0
  const r=a2-u*u-v;
  return r<=0n||r*r<=4n*u*u*v;
}
let datasets=0, anchors=0, points=0, distinct=0;
function check(K,S,eps){
  const d=K[0].length,D=mapD(K),DP=D.map(t=>t.q),first=a=>a.slice(0,d);
  const D2=max(DP.map(x=>norm2(first(x)))),Dbar=ceilSqrt(D2);
  assert(h2(DP,S)<=eps*eps,"two-sided data premise");
  const top=max(S.map(x=>norm2(first(x))));
  for(const extremal of S.filter(x=>norm2(first(x))===top)){
    const aStar=first(extremal);
    const anchor=D.find(t=>dis2(t.q,extremal)<=eps*eps);
    assert(!!anchor,"anchor point");
    const SS=S.filter(q=>dis2(first(q),aStar)<=4n*eps*eps);
    const slice=dedup(SS.map(q=>q.slice(d).map(v=>-v)));
    const target=K.map(p=>sub(p,anchor.x)); 
    assert(directed(target,slice)<=eps*eps,"target covered");
    assert(under(directed(slice,target),3n*eps,6n*Dbar*eps),"spurious data bound");
    for(const q of SS){
      const {x,y}=D.find(t=>dis2(t.q,q)<=eps*eps);
      const a0=first(anchor.q), a1=sub(x,y), fourMid2=norm2(sub(add(x,y),add(anchor.x,anchor.y)));
      assert(fourMid2+norm2(add(a0,a1))<=4n*D2,"exact cross-pair midpoint identity");
      points++; 
    }
    if(eps===0n)assert(h2(slice,target)===0n,"exact tie anchors");
    if(Dbar===0n)assert(h2(slice,target)<=eps*eps,"singleton direct estimate");
    anchors++;
  }
  datasets++;
}
const fixtures=[
 [[0]], [[2],[11],[19]], [[0,0],[3,0],[0,4],[3,4]], [[0,0],[6,0],[1,5],[3,2]],
 [[0,0],[15,0],[0,2],[15,2],[7,1]], [[0,0,0],[2,0,0],[0,3,0],[0,0,6]],
 [[0,0,0],[3,3,3],[3,-3,3],[-3,3,3],[-3,-3,3],[0,0,6]]
].map(K=>K.map(p=>p.map(BigInt)));
for(const K of fixtures){
  const DP=mapD(K).map(t=>t.q);
  check(K,DP,0n);
  for(const eps of [1n,2n,11n])for(let j=0;j<4;++j){
    const sample=dedup(DP.flatMap((q,i)=>[q.map((v,k)=>k===(i+j)%q.length?v+((i+j)%2?eps:-eps):v),
      ...(i%5===0?[q]:[])]));
    if(sample.map(a=>a.join(",")).join(";")!==DP.map(a=>a.join(",")).join(";"))distinct++;
    check(K,sample,eps);
  }
}
console.log(JSON.stringify({fixtures:fixtures.length,datasets,distinctNoisyLists:distinct,maximizingAnchors:anchors,selectedPoints:points}));
