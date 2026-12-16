"use strict";
// Independent literal catalog + memoized exact relaxation for offline node 417932.
// Run via Node 18+; local computation, no external data.
const C=["5803614","5803624","5803694","580361247","580361427","580361724","580361742","580362147","580362417","580362714","580362741","580367124","580367142","580367214","580367241","580367412","580367421"];
const W0=C.map(s=>s.length===7?2:1), n=C.length, N=1<<n, FULL=N-1;
const eq=(x,y,s="assert")=>{if(JSON.stringify(x)!==JSON.stringify(y))throw Error(s+": "+JSON.stringify(x));};
const count=(x)=>{let i=0;for(;x;x&=x-1)i++;return i;};
const bit=(x)=>31-Math.clz32(x&-x), sort=x=>x.sort((a,b)=>a-b);
const weight=new Uint8Array(N), high=new Uint8Array(N), cardinality=new Uint8Array(N);
for(let B=1;B<N;B++){
  let z=B&(B-1);const w=W0[bit(B)];weight[B]=weight[z]+w;high[B]=Math.max(high[z],w);cardinality[B]=cardinality[z]+1;
}
const substringSets=C.map(s=>{const t=new Set();for(let i=0;i<s.length;i++)for(let j=i+2;j<=s.length;j++)t.add(s.slice(i,j));return t;});
const ds=C.map(s=>new Set(s));
function literalR(q,s){
 return Array.from({length:q.length-1},(_,i)=>q.length-i).map(k=>{
  let z=0;for(let i=0;i+k<=q.length;i++)z+=+s.includes(q.slice(i,i+k));return z;
 }).join(",");
}
function subsetL(q,s) {
 let best=0;
 for(let b=1;b<(1<<q.length);b++){
  let p=0,k=0;
  for(let j=0;j<q.length;j++)if(b&(1<<j)){
   p=s.indexOf(q[j],p);
   if(p<0){k=-1;break;}
   p++;k++;
  }
  best=Math.max(k,best);
 }
 return best;
}
function witness(){
 const fixture={131071:["R","36142",[1,16,40,4160,52486,74368]],40:["R","12",[8,32]],4160:["R","14",[64,4096]],52486:["L","271",[2,4,1024,51456]],51456:["R","1724",[256,2048,16384,32768]],74368:["R","4714",[128,512,8192,65536]]};
 const individual=new Array(n);
 function rec(B,c,mask){
  if(cardinality[B]===1){individual[bit(B)]=c*weight[B];return c*weight[B];}
  const row=fixture[B];if(!row)throw Error("missing real branch "+B);
  const [op,q,expected]=row,g=new Map();
  if(!/^[0-9]{1,9}$/.test(q)||!["R","L"].includes(op))throw Error("illegal command");
  for(let i=0;i<n;i++)if(B&(1<<i)){const k=op==="R"?literalR(q,C[i]):subsetL(q,C[i]);g.set(k,(g.get(k)||0)|(1<<i));}
  const kids=sort([...g.values()]);eq(kids,expected,"literal witness children");
  const flag=1<<q.length,fee=1+ +(!!(mask&flag));eq(fee,1,"fresh along path");
  return kids.reduce((v,D)=>v+rec(D,Math.max(0,c-fee),mask|flag),0);
 }
 const v=rec(FULL,6,960);eq(v,79,"witness");return individual;
}
function freshCatalog(m){
 const P=new Map(),tmp=new Int8Array(10),hits=new Uint8Array(n);
 const bins=new Int32Array(100000),used=new Int32Array(n);
 function put(keys) {
  let k=0;
  for(let j=0;j<n;j++){const id=keys[j];if(bins[id]===0)used[k++]=id;bins[id]|=1<<j;}
  const p=new Array(k);for(let j=0;j<k;j++){const id=used[j];p[j]=bins[id];bins[id]=0;}
  sort(p);const rep=p.join(",");if(!P.has(rep))P.set(rep,p);
 }
 const keys=new Int32Array(n),window=new Array(m+1);
 for(let i=0;i<10**m;i++){
  const q=String(i).padStart(m,"0");
  for(let k=2;k<=m;k++)window[k]=Array.from({length:m+1-k},(_,j)=>q.slice(j,j+k));
  // Y: each occurrence, including repeats; no target-shape constraint on guesses.
  for(let j=0;j<n;j++){let g=0;for(const x of q)g+=+ds[j].has(x);keys[j]=g;}put(keys);
  // R: literal window enumeration, with a precomputed membership set per target.
  for(let j=0;j<n;j++){
   let sig=0,mul=1;
   for(let k=2;k<=m;k++,mul*=10){let r=0;for(const x of window[k])r+=+substringSets[j].has(x);sig+=mul*r;}
   keys[j]=sig;
  }put(keys);
  // L: usual dynamic programming across positions of the target.
  for(let j=0;j<n;j++){const s=C[j];tmp.fill(0);
   for(const x of q){let corner=0;for(let k=1;k<=s.length;k++){const old=tmp[k];tmp[k]=x===s[k-1]?corner+1:Math.max(tmp[k],tmp[k-1]);corner=old;}}
   keys[j]=tmp[s.length];
  }put(keys);
  // G: all cuts; at length 1 only the one-position match bit.
  for(let j=0;j<n;j++){let b=0;for(let l=0;l<m;l++)if(q[l]===C[j][l])b|=1<<l;hits[j]=b;}
  for(let k=1;k<Math.max(2,m);k++){const v=(1<<k)-1;
   for(let j=0;j<n;j++)keys[j]=10*count(hits[j]&v)+count(hits[j]&~v);put(keys);
  }
 }
 return [...P.values()].sort((a,b)=>b.length-a.length);
}
function exactRelaxation(){
 const M=Array.from({length:5},(_,i)=>freshCatalog(i+1));
 const tab=new Int16Array(32*N).fill(-1);
 const credits=Array.from({length:32},(_,u)=>6-count(u));
 const submit=(B,c)=>Math.max(0,(c+1)*high[B]-weight[B]);
 const upper=(B,c)=>cardinality[B]===1?c*weight[B]:Math.max(Math.max(0,c-1)*weight[B],submit(B,c));
 let states=0,actions=0;
 function rec(B,u) {
  if(!B)return 0;
  const c=credits[u];
  if(cardinality[B]===1)return c*weight[B];
  if(c===1)return submit(B,c);
  const key=u*N+B, entry=tab[key];if(entry>=0)return entry;
  states++;
  const limit=upper(B,c);
  let best=Math.max(submit(B,c),(c-2)*weight[B]);   // First repeated width: perfect knowledge after fee 2.
  for(let j=0;j<5&&best<limit;j++)if(!(u&(1<<j))){
   const next=u|(1<<j);
   for(const p of M[j]){
    let bound=0;
    for(const s of p){const v=B&s;if(v===B){bound=-1;break;}if(v)bound+=upper(v,c-1);}
    actions++;
    if(bound<=best)continue;
    let z=0;for(const s of p)if(s&B)z+=rec(s&B,next);
    if(z>best)best=z;
    if(best===limit)break;
   }
  }
  tab[key]=best;return best;
 }
 const max=M.map((A,j)=>Math.max(...A.map(p=>p.reduce((v,B)=>v+rec(B,1<<j),0))));
 eq(max,[68,75,78,77,79],"exact relaxation by first length");
 return {max,catalog:M.map(p=>p.length),states,actions};
}
function oldR(){
 // Build the exact constrained positive-arc / dead-arc language.
 const E=Array.from({length:10},()=>new Int32Array(10)), letters="0123456789";
 for(let j=0;j<n;j++)for(const a of substringSets[j])if(a.length===2)E[+a[0]][+a[1]]|=1<<j;
 const outgoing=E.map((row,a)=>Array.from(row, (hit,b)=>[hit,b]).filter(x=>x[0]!==0));
 const zero=E.map(row=>Array.from(row).reduce((s,x,b)=>x===0?s|(1<<b):s,0));
 const ids=new Map(),code=new Uint8Array(256);
 // Separate table: count all all-1 windows directly in each 8-bit mask.
 for(let B=0;B<256;B++){
  const x=Array.from({length:8},(_,i)=>(B>>i)&1);
  const signature=Array.from({length:8},(_,i)=>{
   let h=0;for(let k=0;k+i<8;k++)if(x.slice(k,k+i+1).every(Boolean))h++;return h;
  }).join(",");
  if(!ids.has(signature))ids.set(signature,ids.size);
  code[B]=ids.get(signature);
 }
 const layers=Array.from({length:9},()=>new Uint8Array(n)), tally=new Int8Array(ids.size), wa=new Uint8Array(ids.size);
 const paths=new Uint32Array(10), fan=new Uint8Array(10), cap=new Uint8Array(10);
 const pos=outgoing.reduce((z,r)=>z+r.length,0);eq(pos,21,"distinct concrete active arcs");
 function visit(m,possible) {
  paths[m]++;
  const prev=layers[m-1];
  if(m>=6){
   tally.fill(0);wa.fill(0);let r=0,s=0;
   for(let j=0;j<n;j++){const k=code[prev[j]];if(tally[k]++===0)r++;wa[k]+=W0[j];}
   for(let k=0;k<tally.length;k++)if(tally[k]===1)s+=wa[k];
   fan[m]=Math.max(fan[m],r);cap[m]=Math.max(cap[m],3*weight[FULL]+s);
  }
  if(m===9)return;
  const child=layers[m];
  function step(hit,ends){
   for(let j=0;j<n;j++)child[j]=2*prev[j]+((hit>>j)&1);
   visit(m+1,ends);
  }
  let zeros=0;
  for(let a=0;a<10;a++)if(possible&(1<<a))zeros|=zero[a];
  if(zeros)step(0,zeros);
  for(let a=0;a<10;a++)if(possible&(1<<a))for(const [hit,b] of outgoing[a])step(hit,1<<b);
 }
 visit(1,1023);
 eq([...fan].slice(6),[7,9,10,11],"old-R exact reply maxima");
 eq(paths[9],3797084,"physical old R language size");
 eq([...cap].slice(6),[66,66,68,69],"first-old R caps from actual singleton weights");
 eq(["036142","3671421","36124174","036714274"].map(q=>new Set(C.map(s=>literalR(q,s))).size),[7,9,10,11],"literal fanout witnesses");
 return {fan:[...fan].slice(6),paths:[...paths].slice(6),cap:[...cap].slice(6),positiveArcs:pos};
}
const witnessOutput=witness();console.log(JSON.stringify({witness:witnessOutput,firstOldR:oldR()}));
console.log(JSON.stringify({freshFirst:exactRelaxation()}));
