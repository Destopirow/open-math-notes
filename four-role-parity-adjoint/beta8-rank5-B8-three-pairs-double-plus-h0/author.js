// Run from this directory: node author.js
const fs=require("fs");const dir=__dirname+"/../beta8-signed-quotient-bank/"; const ordinaryJSON=fs.readFileSync(dir+"author-ordinary-order.json","utf8"),shard=fs.readFileSync(dir+"shards/D9-BETA8-ALL-RANK-QUOTIENT-SIGNED-JOIN-5-8-0.txt","utf8");console.log(JSON.stringify((function(ordinaryJSON,shard){// Function body: invoke Function("ordinaryJSON","shard",source)(full ordinary JSON text, full 5-8 shard text).
// Both input files are pinned to commit 3a484a61231f5d9ebd1675c03a40da13fa5c9736.
const assert=(x,s)=>{if(!x)throw Error(s)};
const ordinary=JSON.parse(ordinaryJSON);
const beta=[0,16,8,4,2,14,1,13], b=beta.reduce((x,y)=>x^y,0),d=12;
assert(b===28,'XOR');
const once=beta.map(x=>x&16?x^b:x);
const twice=once.map(x=>x&8?x^d:x);
const B=Array.from({length:8},(_,x)=>twice.filter(y=>y===x).length);
assert(B.join()==='2,2,2,0,2,0,0,0','fold');
assert(B.every((z,x)=>z+B[x^7]===2),'antipodal complement');
const parity=x=>x.toString(2).replace(/0/g,'').length%2;
const BH=B.map((_,h)=>B.reduce((z,t,x)=>z+t*(parity(h&x)?-1:1),0));
assert(BH.join()==='8,4,4,0,4,0,0,-4','Walsh');
assert(shard.length===800*14,'shard length');
const unique=new Set(), hist={};let n=0;
for(let i=0;i<shard.length;i+=14){
  const t=shard.slice(i,i+14),r=ordinary[parseInt(t.slice(0,3),36)];
  assert(r.r===5 && t[3]==='8','bank registration');
  if(r.h!==0)continue;
  const p=[...t.slice(6,10)].map(x=>parseInt(x,36)-15);
  const q=[...t.slice(10,14)].map(x=>parseInt(x,36)-15);
  assert(r.v===0||r.v===1,'v');
  assert(p.every((x,k)=>Math.abs(x+2*q[k]-3*+(k===0))===4),'W augmentation');
  const base=r.C.join()==='3,4,4,4' && r.D.join()==='5,3,3,3';
  const asym=r.C[0]===5 && r.D[0]===1 &&
    [1,2,3].some(z=>[1,2,3].every(k=>r.C[k]===(k===z?2:4)&&r.D[k]===(k===z?7:3)));
  assert(base||asym,'ordinary population');
  if(base)assert(r.C.every((x,k)=>2*x+r.D[k]===11),'Z mass');
  const key=base?'base':'asymmetric';
  hist[key]=(hist[key]||0)+1;
  n++;
  unique.add(JSON.stringify({v:r.v,C:r.C,D:r.D,p,q}));
}
assert(n===320&&unique.size===40,'row census');
assert(hist.base+hist.asymmetric===320,'population partition');
return {b,d,B,BH,n,unique:unique.size,hist};
})(ordinaryJSON,shard),null,2));
