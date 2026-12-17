"use strict";
// Rule-only, exact verify of R no-hit cover; no files or contestant program.
const assert=require("node:assert/strict");
const first="123405678",second="41082573",K=81;
const A1=new Int32Array(K),A2=new Int32Array(K*K),A3=new Int32Array(K*K*K);
let total=0,parent=0,nohit=0;
const words=[];
const firstDigrams=Array.from({length:8},(_,j)=>first.slice(j,j+2));
function enumWords(s,k,mask){
 if(s.length===k) {
  total++;
  if(![..."2567778"].every(x=>s.includes(x)))return;
  assert.equal(k,9);
  for(let i=0;i<4;i++)if(s[i]==="0101"[i])return;
  parent++;
  if(firstDigrams.some(p=>s.includes(p)))return;
  assert.equal(s.length,9); assert(!s.includes("9")); nohit++;
  words.push(s);
  const a=Array.from({length:8},(_,j)=>9*Number(s[j])+Number(s[j+1])).sort((x,y)=>x-y);
  for(let i=0;i<a.length;i++){
   A1[a[i]]++;
   for(let j=i+1;j<a.length;j++){
    const p=a[i]*K+a[j]; A2[p]++;
    for(let k=j+1;k<a.length;k++)A3[p*K+a[k]]++;
   }
  }
  return;
 }
 for(let d=0;d<10;d++)if(d!==k&&!(mask&(1<<d)))enumWords(s+d,k,mask|(1<<d));
}
for(let k=0;k<=9;k++)enumWords("",k,0);
assert.equal(total,986410);assert.equal(parent,221760);assert.equal(nohit,90475);
const support=Array.from(A1.keys()).filter(a=>A1[a]>0);
assert.equal(support.length,64);
const singles=[];
const W=Array.from({length:7},(_,i)=>Array.from({length:i+1},(_,j)=>second.slice(j,j+8-i)));
const H=new Map();
for(const w of words){
 const h=W.map(row=>row.reduce((s,p)=>s+Number(w.includes(p)),0)).join(",");
 const a=H.get(h)||[0,w];a[0]++;H.set(h,a);
}
for(const [h,a] of H)if(a[0]===1)singles.push([a[1],h]); 
assert.equal(H.size,22);
assert.equal(singles.length,3);
assert.equal(singles.map(x=>x[0]).sort().join(),"257364108,641082573,736410825");
const zeroIncoming=support.filter(a=>a%9===0);
assert.equal(zeroIncoming.length,7);
assert.equal(zeroIncoming.reduce((s,a)=>s+A1[a],0),nohit);
function pair(a,b){return A2[Math.min(a,b)*K+Math.max(a,b)];}
function triple(a,b,c){const x=Math.min(a,b,c),z=Math.max(a,b,c),y=a+b+c-x-z;return A3[(x*K+y)*K+z];}
function physical(E){
 const d=new Int8Array(9);
 for(const a of E){d[Math.floor(a/9)]++;d[a%9]--;}
 return E.length+Math.max(0,d.reduce((s,v)=>s+Math.max(0,v),0)-1)<=7;
}
assert(!physical(zeroIncoming));
// Two disconnected directed cycles satisfy the necessary bound but are not a walk.
const fake=["01","10","24","46","63","35","52"].map(s=>9*Number(s[0])+Number(s[1]));
assert(fake.every(a=>A1[a]>0)); assert(physical(fake));
const logs=[];
for(const T of [-1,...support]){
 const n=T<0?nohit:A1[T], targetSlack=T<0?1760:24;
 const value=a=>T<0?A1[a]:pair(T,a);
 const overlap=(a,b)=>T<0?pair(a,b):triple(T,a,b);
 const candidates=support.filter(a=>a!==T&&value(a)).sort((a,b)=>value(b)-value(a)||a-b);
 // Hunter's spanning-tree bound for the union of the selected forbidden-event sets.
 function treeBound(A){
  if(A.length===0)return 0;
  let upper=A.reduce((s,a)=>s+value(a),0),done=1,connecting=A.map(a=>overlap(A[0],a));
  for(let j=1;j<A.length;j++){
   let edge=-1,best=-1;
   for(let i=1;i<A.length;i++)if(!(done&(1<<i))&&connecting[i]>edge){edge=connecting[i];best=i;}
   upper-=edge;done|=1<<best;
   for(let i=1;i<A.length;i++)if(!(done&(1<<i)))connecting[i]=Math.max(connecting[i],overlap(A[best],A[i]));
  }
  return upper;
 }
 let calls=0, minimum=n, accepted=0,dead=0;
 function check(A,lo){
  calls++;
  const forced=T<0?A:[T,...A];
  assert(physical(forced));
  const cap=7-forced.length;
  const eligible=[];
  if(cap)for(let i=lo;i<candidates.length;i++){
   const a=candidates[i];
   if(!physical([...forced,a])){dead++;continue;}
   const b=value(a)-Math.max(0,...A.map(x=>overlap(x,a)));
   assert(b>=0);eligible.push([a,i,b]);
  }
  const cover=treeBound(A)+eligible.map(x=>x[2]).sort((a,b)=>b-a).slice(0,cap).reduce((a,b)=>a+b,0);
  if(n-cover>=targetSlack){accepted++;minimum=Math.min(minimum,n-cover);return;}
  assert(eligible.length&&cap);
  for(const [a,i] of eligible)check([...A,a],i+1);
 }
 check([],0);
 logs.push({T,n,calls,minimum,accepted,dead});
}
const counts=[];
for(const t of [0,1]){
 const ls=t===0?logs.slice(0,1):logs.slice(1);
 counts.push({hitArcs:t, instances:ls.length, calls:ls.reduce((s,a)=>s+a.calls,0),
 minCertified:Math.min(...ls.map(x=>x.minimum))});
}
assert.equal(counts[0].calls,247);assert.equal(counts[1].calls,7907);
assert(counts[0].minCertified>=1760&&counts[1].minCertified>=24);
console.log(JSON.stringify({total,parent,nohit,support:support.length,coverage:counts,second,distinctLabels:H.size,
 singles,incomingArcs:zeroIncoming.map(a=>""+Math.floor(a/9)+(a%9))},null,2));