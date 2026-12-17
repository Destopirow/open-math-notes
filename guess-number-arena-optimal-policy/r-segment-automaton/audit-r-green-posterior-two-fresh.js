"use strict";
// Rule-only, exact independent verification; Node.js with standard assert.
const assert=require("node:assert/strict");
const FACT=[1,1,2,6,24,120,720,5040,40320,362880],zeros=(n)=>new Int32Array(n);
function validAt(d,i){return !(d===0&&(i===0||i===2))&&!(d===1&&(i===1||i===3));}
const first="123405678";
const policy=[["0,0,0,0,0,0,0,4",181,"28053467",8],["0,0,0,0,0,0,1,5",31,"01237856",7],["0,0,0,0,0,0,2,5",79,"34781056",7],["0,0,0,0,0,0,3,6",2,"12367840",2],["0,0,0,0,0,1,2,5",87,"34017856",8],["0,0,0,0,0,1,3,5",78,"78523401",8],["0,0,0,0,0,1,3,6",13,"23784056",5],["0,0,0,0,0,2,4,6",7,"34015678",5],["0,0,0,0,1,2,3,4",160,"17682340",9],["0,0,0,0,1,2,3,5",80,"34051867",7],["0,0,0,0,1,2,3,6",6,"56123407",6],["0,0,0,0,1,2,4,6",11,"78234051",7],["0,0,0,1,2,3,4,5",26,"18723405",5],["0,0,0,1,2,3,4,6",12,"17823405",6],["0,0,1,2,3,4,5,6",6,"34056718",6]];
function physicalWindows(w){
 return Array.from({length:w.length-1},(_,i)=>{
  const len=w.length-i;
  return Array.from({length:w.length-len+1},(_,j)=>w.slice(j,j+len));
 });
}
function literal(windows,x){
 return windows.map(W=>W.reduce((s,p)=>s+Number(x.includes(p)),0)).join(",");
}
let budget=10, used=0;
function askWidth(n){budget=Math.max(0,budget-((used&(1<<n))?2:1));used|=1<<n;}
for(const n of [7,4,1,2,3,5,6])askWidth(n);
assert.equal(budget,3); assert.equal(used,254);
askWidth(first.length);assert.equal(budget,2);
assert(!(used&(1<<8)));askWidth(8);assert.equal(budget,1);
askWidth(9);assert.equal(budget,0);
const worlds=[], A=new Map(), firstW=physicalWindows(first);
let legal=0, afterY=0;
function generate(k,s,mask){
 if(s.length===k){
  legal++;
  if(Array.from("2567778").filter(c=>s.includes(c)).length!==7)return;
  afterY++; assert.equal(k,9);
  for(let i=0;i<4;i++)if(s[i]==="0101"[i])return;
  assert(!s.includes("9")); // Every intervening Y probe stays zero.
  const h=literal(firstW,s); worlds.push([h,s]);
  if(!A.has(h))A.set(h,[]);
  A.get(h).push(s); return;
 }
 for(let d=0;d<10;d++)if(d!==k&&!(mask&(1<<d)))generate(k,s+d,mask|(1<<d));
}
for(let k=0;k<=9;k++)generate(k,"",0);
assert.equal(legal,986410);assert.equal(afterY,362880);
assert.equal(worlds.length,221760);assert.equal(A.size,30);
const hitSignatures=new Set(), hcounts=Array.from({length:8},()=>new Set());
for(let m=0;m<128;m++){
 const a=[];
 for(let w=8;w>=2;w--){
  const search=(1<<(w-1))-1; let digits=0;
  for(let i=0;i<=8-w;i++)digits+=Number(((m>>i)&search)===search);
  a.push(digits);
 }
 const sig=a.join(",");
 hitSignatures.add(sig);hcounts[a[6]].add(sig);
}
assert.equal(hitSignatures.size,22);
let baseline=0,upper=0,raw=0;
for(const X of A.values()){
 baseline+=Math.max(3-X.length,0);
 upper+=X.length===1?2:Math.min(hitSignatures.size,X.length);
 if(X.length===1)raw+=2;
}
assert.equal(baseline,11);assert.equal(upper,463);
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

function countJoint(p,q){
 const P=physicalWindows(p),Q=physicalWindows(q), E=[],index=new Map();
 function req(s){
  if(s.includes("9")||new Set(s).size!==s.length)return -1;
  let m=0;
  for(let i=0;i<s.length-1;i++){
   const k=s.slice(i,i+2);
   if(!index.has(k)){index.set(k,E.length);E.push(Array.from(k,Number));}
   m|=1<<index.get(k);
  }
  return m;
 }
 const requirements=[P,Q].map(W=>W.map(row=>row.map(req).filter(x=>x>=0)));
 assert(E.length<=15);
 const N=1<<E.length, mass=Int32Array.from({length:N},(_,i)=>containing(E,i));
 // Tensor Boolean Möbius on the one shared physical arc set.
 // For every upper-set interval, subtract the upper sibling once per dimension.
 for(let mask=1;mask<N;mask<<=1)
  for(let from=0;from<N;from+=2*mask)
   for(let j=from;j<from+mask;j++)mass[j]-=mass[j+mask];
 const M=new Map();let total=0;
 for(let s=0;s<N;s++){
  assert(mass[s]>=0); if(!mass[s])continue; total+=mass[s];
  const reply=R=>R.map(row=>row.reduce((c,m)=>c+Number((m&s)===m),0)).join(",");
  const key=requirements.map(reply).join("|");
  M.set(key,(M.get(key)||0)+mass[s]);
 }
 assert.equal(total,worlds.length);
 return [E.length,M];
}
const branchInput=new Map(), selected=[];
for(const [h,n,q,gain] of policy){
 assert(q.length===8 && A.get(h).length===n && n>1 && !branchInput.has(h));
 assert(A.get(h).some(w=>w.slice(0,8)===q||w.slice(-8)===q));
 const W=physicalWindows(q), direct=new Map(), conditioning=new Map();
 for(const [x,w] of worlds){
  const y=literal(W,w), k=x+"|"+y;
  direct.set(k,(direct.get(k)||0)+1);
  if(x===h)conditioning.set(y,(conditioning.get(y)||0)+1);
 }
 const actual=Array.from(conditioning.values()).filter(c=>c===1).length;
 assert.equal(actual,gain);
 if(n===2||n===6)assert.equal(actual,n);
 const [edges,other]=countJoint(first,q);
 assert.equal(other.size,direct.size);
 for(const [k,v] of direct)assert.equal(other.get(k),v);
 selected.push([h,n,q,gain,edges,other.size]);
 branchInput.set(h,{W,conditioning});
}
for(const [h,w] of worlds){
 const action=branchInput.get(h);
 if(action && action.conditioning.get(literal(action.W,w))===1)raw++;
 // All other non-singleton worlds spend to zero and correctly submit via single-position G tests.
}
assert.equal(raw,106);
const report={legal,afterY,numberOfWorlds:worlds.length,firstFibers:A.size,
 firstSizes:[...A.values()].map(x=>x.length).sort((a,b)=>a-b),
 runsByOnes:hcounts.map(S=>S.size),r8LabelCap:hitSignatures.size,
 baseline,raw,upper,distinctMomentRows:cache.size,selected};
console.log(JSON.stringify(report,null,2));