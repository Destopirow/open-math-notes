"use strict";
// Replay the two independently run, shared-core C dependency checks.
// Usage: node thisfile.js KERNEL part1 part2 part3 Y7-manifest Y8-manifest
const fs=require("node:fs"),crypto=require("node:crypto");
const hash=s=>crypto.createHash("sha256").update(s).digest("hex");
const [kernel,...arg]=process.argv.slice(2);
if(arg.length!==5)throw Error("kernel followed by five exact pinned JSON files");
const used={
  "srcHash": "821d5d9d6a5f57960888cd779ffb2642a206fd9da55932f71476307492694e65",
  "runnerHash": "b58b69f01b956278194bc1014fe96b3bff05c11f1f86e9c7c5b21cabda0464cb",
  "normalInstrumentedHash": "e6e7ef6b071abec1a93fa783a64f8f3af8d7d2c6681e2ec53e82618b30e25661",
  "ablateHash": "09cdb539cd58d108162793dc600f794a18ced8542a2b1b5c4d7fba5658c4d288",
  "inputs": [
    "32ef53227d619746e215895a51ae072bc5239235221c161729388daecec6acbf",
    "8519d25126b4cae4481a297db03a49cf9db6b29b4e979e054394331fc69e74a4",
    "e642bf0bd18b93ed2cc14dc903eea0e762511c926e627d606b050c2959dcb8fd",
    "bca6608e0eb06e8102b2b5cc5928eb9a37dcf7f34ab1fe7fe8b53e229f13337b",
    "2884f1007cbe94f6f75564ae81f03ac21a33adc38ae50ebdf72fb0601a8b5178"
  ],
  "inject": "if(transport&&[\"4,0,0,1,0,0,0,1,2,0\",\"1,0,0,0,0,0,1,0,2,4\",\"1,0,0,0,0,0,1,0,4,2\"].includes(v.join(','))){\n  (D0stats.capture??=[]).push({v:v.slice(),r,a,m,P:P.slice(),V:V.map(x=>x??null),K,hh,HUL:HUL.map(h=>h.map(([x,y])=>[x,y.toString()])),q:arg[0],cut:arg[1],labels:arg[2],n,best,restore,Gl:Gl[a],types:T.map(t=>t[0])});\n}\n  return {score:best,q:arg[0],cut:arg[1],labels:arg[2],n};"
};
const src=fs.readFileSync(kernel,"utf8");
if(hash(src)!==used.srcHash)throw Error("immutable team kernel hash");
const IN=arg.map((p,i)=>{
  const raw=fs.readFileSync(p);
  if(hash(raw)!==used.inputs[i])throw Error("input pin "+i);
  return JSON.parse(raw);
});
const token="return {score:best,q:arg[0],cut:arg[1],labels:arg[2],n};";
if(src.split(token).length!==2)throw Error("read-only instrumentation anchor");
const normal=src.replace(token,used.inject);
const i=src.indexOf("if(rest+v0>GOAL||r===1&&a===5){"),j=src.indexOf("v0=Math.min(v0,out.score);",i),k=src.indexOf("}",j);
if(i<0||j<0||k<0)throw Error("original author ablation slice");
const ablateSrc=src.slice(0,i)+src.slice(k+1);
if(hash(normal)!==used.normalInstrumentedHash||hash(ablateSrc)!==used.ablateHash)throw Error("exact replay transformations");
for(const [ablate,s,want] of [[false,normal,21499576572678],[true,ablateSrc,21499685427435]]){
  const begin=Date.now();
  const a=new Function("sky","manifest","CAP","CAP7","CAP43","TAX","UNIFORM","PRECISE",s)(
    IN.slice(0,3).flat(),{7:IN[3],8:IN[4]},614741430516n,270409302672n,429175290192n,550000n,false,true);
  const ms=Date.now()-begin,Y=a.OUT.find(r=>r.m===8);
  const r={ablate,groups:Y.c,physical:Y.n,zeroGate:a.stats.n,positive:a.stats.positive.length,
    actuallyLowered:a.stats.positive.filter(x=>x.after<x.before).length,
    rank:Y.rank.map(x=>[x.max,x.win]),details:a.stats.positive,near:a.stats.near??[],capture:a.stats.capture??[],ms};
  if(r.groups!==477||r.physical!==24310||r.zeroGate!==51||r.positive!==60||r.rank[0][0]!==want)throw Error("coverage or finite peak");
  console.log(JSON.stringify(r));
}
