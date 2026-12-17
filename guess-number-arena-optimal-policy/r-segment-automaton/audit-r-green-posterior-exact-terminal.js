"use strict";
// Independent rule-only replay. Node.js, no imports beyond standard assert, no inputs.
const assert=require("node:assert/strict");
const FACT=[1,1,2,6,24,120,720,5040,40320,362880];
const ALL=0x1ff, zeros=(n)=>new Int32Array(n);
function validAt(d,i){return !(d===0&&(i===0||i===2))&&!(d===1&&(i===1||i===3));}
function allTargets(visit){
 function go(s,k,mask){
  if(s.length===k){visit(s);return;}
  for(let d=0;d<10;d++)if(d!==k&&!(mask&(1<<d)))go(s+d,k,mask|(1<<d));
 }
 for(let k=0;k<=9;k++)go("",k,0);
}
function literalR(word,target){
 const h=[];
 for(let len=word.length;len>=2;len--){
  let row=0;
  for(let i=0;i+len<=word.length;i++)row+=Number(target.includes(word.slice(i,i+len)));
  h.push(row);
 }
 return h.join(",");
}
const witness="123405678", hist=new Map();
let targetCount=0, yellowCount=0, greenCount=0;
allTargets(s=>{
 targetCount++;
 if(Array.from("2567778").filter(c=>s.includes(c)).length!==7)return;
 yellowCount++;
 assert.equal(s.length,9);
 let a=0,b=0;
 for(let i=0;i<4;i++)if(s[i]==="0101"[i]){if(i<2)a++;else b++;}
 if(a||b)return;
 greenCount++;
 assert(!s.includes("9"));
 const r=literalR(witness,s), v=hist.get(r)||[0,s];
 v[0]++;hist.set(r,v);
});
assert.equal(targetCount,986410);
assert.equal(yellowCount,362880);
assert.equal(greenCount,221760);
assert.equal(greenCount,FACT[9]-4*FACT[8]+4*FACT[7]);
const winners=Array.from(hist).filter(([,v])=>v[0]===1)
  .map(([r,v])=>[v[1],r]).sort((a,b)=>a[0].localeCompare(b[0]));
assert.equal(winners.map(([w])=>w).join(),
 "123405678,234056781,405678123,567812340,781234056");
let b=10, used=0;
for(const width of [7,4,1,2,3,5,6,8]) {
 assert(!(used&(1<<width))); used|=1<<width;b--;
}
assert.equal(b,2); assert.equal(used,510);

const cache=new Map();
function configurations(parts){
 // Each part contains length and offsets of the two marks, or -1 for no mark.
 const marks=parts.filter(p=>p[1]>=0||p[2]>=0).sort((a,b)=>a[1]-b[1]);
 const ordinary=parts.filter(p=>p[1]<0&&p[2]<0).map(p=>p[0]).sort((a,b)=>a-b);
 const key=marks.map(p=>p.join(",")).join(";")+"/"+ordinary.join(",");
 if(cache.has(key))return cache.get(key);
 const n=1<<ordinary.length, sizes=zeros(n), pop=zeros(n);
 for(let m=1;m<n;m++){
  const i=m&-m,r=m^i;
  sizes[m]=sizes[r]+ordinary[31-Math.clz32(i)];pop[m]=pop[r]+1;
 }
 function fill(gaps,at,mask){
  if(at===gaps.length-1)return sizes[mask]===gaps[at]?FACT[pop[mask]]:0;
  let t=0;
  for(let s=mask;;s=(s-1)&mask){
   if(sizes[s]===gaps[at])t+=FACT[pop[s]]*fill(gaps,at+1,mask^s);
   if(!s)break;
  }
  return t;
 }
 let count=0;
 function put(order,i,cursor,gaps){
  if(i===order.length){count+=fill([...gaps,9-cursor],0,n-1);return;}
  const [len,o0,o1]=order[i];
  for(let p=cursor;p+len<=9;p++)if((o0<0||validAt(0,p+o0))&&(o1<0||validAt(1,p+o1)))
    put(order,i+1,p+len,[...gaps,p-cursor]);
 }
 put(marks,0,0,[]);
 if(marks.length===2)put([marks[1],marks[0]],0,0,[]);
 cache.set(key,count); return count;
}
function containing(edges,mask){
 const next=new Int8Array(9).fill(-1), to=new Int8Array(9);
 for(let i=0;i<edges.length;i++)if(mask&(1<<i)){
  const [a,b]=edges[i];
  if(next[a]>=0||to[b])return 0;
  next[a]=b;to[b]=1;
 }
 const pieces=[];let visited=0;
 for(let a=0;a<9;a++)if(!to[a]){
  let size=0,p0=-1,p1=-1;
  for(let v=a;v>=0;v=next[v]){
   if(v===0)p0=size;
   if(v===1)p1=size;
   size++;
  }
  visited+=size;pieces.push([size,p0,p1]);
 }
 if(visited!==9)return 0;
 return configurations(pieces);
}
function prepare(word){
 const arcs=[], index=new Map(), factors=[];
 let active=0;
 for(let i=0;i+1<word.length;i++){
  const a=word[i],b=word[i+1];
  if(a<9&&b<9&&a!==b){
   active|=(1<<a)|(1<<b);
   const id=9*a+b;
   if(!index.has(id)){index.set(id,arcs.length);arcs.push([a,b]);}
  }
 }
 const absent=(ALL&~3)&~active;
 if(absent&(absent-1))return null;
 for(let i=0;i<word.length;i++)if(word[i]<9){
  let used=1<<word[i], mask=0;
  for(let j=i+1;j<word.length;j++){
   const d=word[j];
   if(d===9||(used&(1<<d)))break;
   used|=1<<d;
   mask|=1<<index.get(9*word[j-1]+d);
   factors.push([mask,9**(j-i-1)]);
  }
 }
 return [arcs,factors];
}
function numberOfSingletons(arcs,factors){
 const N=1<<arcs.length, all=N-1, exact=zeros(N), fibers=new Map();
 // Direct upper-set recurrence rather than multiplying the one-bit inverses.
 let mass=0;
 for(let m=all;m>=0;m--){
  let v=containing(arcs,m);
  if(!v)continue; // An empty containing event has no exact realization.
  const complement=all^m;
  for(let s=complement;s;s=(s-1)&complement)v-=exact[m|s];
  assert(v>=0);exact[m]=v;mass+=v;
  if(!v)continue;
  let label=0;
  for(const [req,place] of factors)if((m&req)===req)label+=place;
  fibers.set(label,(fibers.get(label)||0)+v);
 }
 assert.equal(mass,greenCount);
 let single=0;for(const x of fibers.values())if(x===1)single++;
 return single;
}
let raw=0,scored=0,top=-1,best="",tally=new Map();
function search(w,u){
 // Only 0,1,9 are named. Anonymous digits first appear in increasing order.
 if(u+9-w.length<8)return; // A possible singleton needs >= 6 of 2,...,8.
 if(w.length===9){
  raw++;
  const Q=prepare(w);if(!Q)return;
  scored++;
  const k=numberOfSingletons(...Q);
  tally.set(k,(tally.get(k)||0)+1);
  if(k>top){top=k;best=w.join("");}
  return;
 }
 for(const d of [0,1,9])search([...w,d],u);
 for(let d=2;d<=Math.min(u,8);d++)search([...w,d],Math.max(u,d+1));
}
search([],2);
assert.equal(raw,20442);
assert.equal(scored,18935);
assert.equal(cache.size,1232);
assert.equal(top,5);
assert.equal(tally.get(5),8);
const hh=prepare(Array.from(witness,Number));
assert.equal(numberOfSingletons(...hh),winners.length);
console.log(JSON.stringify({targetCount,yellowCount,greenCount,balance:b,paidWidths:used,
 rawWithSixSeen:raw,scored,distinctMomentRows:cache.size,
 singletonHistogram:Object.fromEntries(tally),top,best,witness,winners,literalFibres:hist.size},null,2));