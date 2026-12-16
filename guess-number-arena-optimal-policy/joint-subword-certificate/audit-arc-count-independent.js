"use strict";
// Dependency-free exact replay. Direct literal checks and a Hall test independent of the author's inner loops.
const C=["30","50","057","067","705","706"], E=["30","50","05","57","06","67","70"];
const T=C.slice(2), fail=m=>{throw Error(m);};
const fact=n=>n<=1?1:n*fact(n-1);
const W=C.map(s=>fact(9-s.length));
function allE(cap,K,cb) {
  // K stars-and-bars parts and one slack part, in combinatorial order.
  const length=cap+K;
  for(let z=0;z<(1<<length);z++){
    let pop=0;for(let k=z;k;k&=k-1)pop++;
    if(pop!==K)continue;
    const a=[];let run=0;for(let i=0;i<length;i++){
      if(z>>i&1){a.push(run);run=0;}else run++;
    }
    cb(a);
  }
}
const pairs=T.map(w=>[E.indexOf(w.slice(0,2)),E.indexOf(w.slice(1))]);
function available(e) {
  return pairs.map(([a,b])=>Array.from({length:1+Math.min(e[a],e[b])},(_,t)=>[e[a]+e[b],t].join(":")));
}
function admitsDistinct(L,forbidden) {
  // Hall: for each subfamily, union of possible labels must have >= its size.
  for(let mask=1;mask<(1<<L.length);mask++){
    let size=0;const union=new Set();
    for(let j=0;j<L.length;j++)if(mask>>j&1){
      size++;for(const x of L[j])if(!forbidden.has(x))union.add(x);
    }
    if(union.size<size)return false;
  }
  return true;
}
let outer=0,shortDistinct=0,inner=0;
allE(6,7,e=>{
  outer++;if(e[0]===e[1])return;shortDistinct++;
  const L=available(e); inner+=L.reduce((z,opts)=>z*opts.length,1);
  if(admitsDistinct(L,new Set([e[0]+":0",e[1]+":0"])))fail("separating relaxed profile");
});
if(outer!==1716||shortDistinct!==1106||inner!==2152)fail("wrong counted populations");
const Col=[0,1,2].map(j=>[...new Set(C.flatMap(s=>s.length>j?[s[j]]:[])),"2"]);
let greens=0;
for(const a of Col[0])for(const b of Col[1])for(const c of Col[2])for(let cut=1;cut<=3;cut++){
  const q=[a,b,c];
  const v=C.map(s=>[0,1].map(side=>[...s].filter((x,j)=>q[j]===x&&Number(j>=cut)===side).length).join(":"));
  if(new Set(v).size===6)fail("discrete G");
  greens++;
}
if(greens!==240)fail("wrong G count");
function R(q,s) {
  let hit=[];
  for(let j=2;j<=3;j++){
    let count=0;for(let i=0;i+j<=q.length;i++)if(s.includes(q.substring(i,i+j)))count++;
    hit.push(count);
  }
  return hit.join(":");
}
let literal=0;
for(let i=0;i<6**7;i++){
  const q=i.toString(6).padStart(7,"0").replace(/[0-5]/g,x=>"023567"[+x]);
  if(new Set(C.map(s=>R(q,s))).size===6)fail("literal discrete R");
  literal++;
}
const q="0506705", reply=C.map(s=>R(q,s));
if(reply.join(",")!=="0:0,1:0,2:0,2:1,3:1,2:0")fail("bad witness");
const parts=new Map();
for(let i=0;i<C.length;i++){const f=reply[i];if(!parts.has(f))parts.set(f,[]);parts.get(f).push(i);}
let achieved=0;
for(const p of parts.values()){
  const fee=p.length===1?0:1;
  if(p.length>1&&new Set(p.map(i=>Number(C[i].includes("5")))).size!==p.length)fail("bad continuation");
  achieved+=p.reduce((z,i)=>z+(6-fee)*W[i],0);
}
const ideal=6*W.reduce((a,b)=>a+b,0),max=ideal-2*Math.min(...W);
if(achieved!==max||max!==76320)fail("payoff");
const fake=[0,1,1,1,2,0,2],tri=[1,0,0,0],labels=[fake[0]+":0",fake[1]+":0"];
const outgoing=new Map(),incoming=new Map();
for(let i=0;i<E.length;i++){
  const [a,b]=E[i];outgoing.set(a,(outgoing.get(a)??0)+fake[i]);
  incoming.set(b,(incoming.get(b)??0)+fake[i]);
}
const positive=[...new Set([...E.join("")])].reduce((z,u)=>z+Math.max(0,(outgoing.get(u)??0)-(incoming.get(u)??0)),0);
pairs.forEach(([a,b],i)=>{
  const label=(fake[a]+fake[b])+":"+tri[i];
  if(!available(fake)[i].includes(label))fail("fake doesn't pass window test"); labels.push(label);
});
if(new Set(labels).size!==6||positive!==2)fail("fake not separating or no imbalance");
console.log(JSON.stringify({outer,shortDistinct,inner,greens,literal,reply,ideal,max,positive,labels}));

