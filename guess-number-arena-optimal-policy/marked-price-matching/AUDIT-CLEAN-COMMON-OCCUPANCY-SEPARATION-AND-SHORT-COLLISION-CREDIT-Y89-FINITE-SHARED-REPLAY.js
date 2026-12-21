"use strict";
// Equivalent Node file-input capsule for the already executed hosted C replay.
// Usage: node thisfile.js NEW-Y8-KERNEL.js OLD-PUBLISHED-Y9.js <5 pinned JSONs>
const fs=require("node:fs"),crypto=require("node:crypto");
const [y8,y9,...f]=process.argv.slice(2);
const P={
  "src": "12f9595097efe93fd625c9d41ac3de6e8d02dd54f8a37eaaa6e06ecc0ca7302e",
  "old9": "7c728175de6a11ef34d1b68704e67ce1e88ee5e105fe258d8510f885fd224d5f",
  "old9Blob": "4615d94236e7a47378667698faecf9a955bdfe4d",
  "full": "50946f66bca8455ea4689ddcaf9464a455c3c91d6a8b710e524a79c4e6745f5c",
  "ablate": "9b52414c9412b41a4ca2777ea8b128b80e2459b87df8b101a11752d148c0d0fe",
  "scope9": "40c62790210664812445fbb4b630891b30afe2d69c5d2f8c341235ae25917fd5",
  "inputs": [
    "32ef53227d619746e215895a51ae072bc5239235221c161729388daecec6acbf",
    "8519d25126b4cae4481a297db03a49cf9db6b29b4e979e054394331fc69e74a4",
    "e642bf0bd18b93ed2cc14dc903eea0e762511c926e627d606b050c2959dcb8fd",
    "bca6608e0eb06e8102b2b5cc5928eb9a37dcf7f34ab1fe7fe8b53e229f13337b",
    "2884f1007cbe94f6f75564ae81f03ac21a33adc38ae50ebdf72fb0601a8b5178"
  ],
  "inject": "if(r===1&&a===6&&v.join(',')==='4,0,0,0,0,0,0,1,2,1')\n (D0stats.capture??=[]).push({v:v.slice(),r,a,m,P:P.slice(),V:V.map(x=>x??null),K,hh,HUL:HUL.map(h=>h.map(([x,y])=>[x,y.toString()])),q:arg[0],cut:arg[1],labels:arg[2],n,best,restore,Gl:Gl[a],types:T.map(t=>t[0]),rebate,occupancy});\n return {score:best,q:arg[0],cut:arg[1],labels:arg[2],n};",
  "token": "return {score:best,q:arg[0],cut:arg[1],labels:arg[2],n};",
  "A": "const out=flowG(v,r,a,m,P,V,K,3,true,true,true);const no=flowG(v,r,a,m,P,V,K,3,true,false,false);",
  "N": "const out=flowG(v,r,a,m,P,V,K,3,true,false,false);const no=out;",
  "old": "if(BigInt(SAFE.get(pt.join()+':'+e9))<21520423000000n)continue;",
  "neo": "if(BigInt(SAFE.get(pt.join()+':'+e9))<21493592000000n||pt.join()!=='1,1,1,1,1,1,3'||e9!==0)continue;"
};
const hash=b=>crypto.createHash("sha256").update(b).digest("hex");
if(f.length!==5)throw Error("pass Y8 kernel, published Y9 then all five proof JSONs");
const IN=f.map((x,i)=>{const a=fs.readFileSync(x);if(hash(a)!==P.inputs[i])throw Error("proof pin "+i);return JSON.parse(a);});
const old9buf=fs.readFileSync(y9),old9=old9buf.toString("utf8"),src=fs.readFileSync(y8,"utf8");
const blob=crypto.createHash("sha1").update("blob "+old9buf.length+"\0").update(old9buf).digest("hex");
if(hash(src)!==P.src||hash(old9)!==P.old9||blob!==P.old9Blob)throw Error("immutable code");
const Y9part=old9.slice(old9.indexOf("function stopTilt"),old9.indexOf("const fun="));
if(Y9part.split(P.old).length!==2||src.split(P.A).length!==2||src.split(P.token).length!==2)throw Error("exact splice anchors");
const meta=Y9part.replace(P.old,P.neo),full=src.replace(P.token,P.inject),ablate=src.replace(P.A,P.N);
if(hash(meta)!==P.scope9||hash(full)!==P.full||hash(ablate)!==P.ablate)throw Error("exact splice hashes");
const start9=Date.now(),M=new Function("inputs",meta+"\nreturn {full,SAFE,pins,sky};")(IN.slice(0,3));
const R=[],r=new Function("sky","TAX","FIX","SAFE","SELECT","REPORT","NO_THIN",M.full)(M.sky,660000n,M.pins,M.SAFE,[],R,false).filter(x=>x.n);
const rest=[...M.SAFE].filter(([k,v])=>v<"21520423000000"&&k!=="1,1,1,1,1,1,3:0").sort((a,b)=>a[1]>b[1]?-1:1);
const result9={original:M.SAFE.get("1,1,1,1,1,1,3:0"),group:r[0],remainingMax:rest[0],remainingInactive:rest.length,inheritedOther43ActiveMax:"21471199408205",elapsed:Date.now()-start9,proofPin:blob};
if(r.length!==1||r[0].n!==252||String(r[0].t)!=="21234916816788"||rest.length!==53||rest[0][1]!=="21488500641015"||result9.original!=="21499799861455")throw Error("Y9 coverage or peak");
console.log(JSON.stringify(result9));
const results=[];
for(const [ab,s] of [[false,full],[true,ablate]]){
 const begin=Date.now(),a=new Function("sky","manifest","CAP","CAP7","CAP43","TAX","UNIFORM","PRECISE",s)(
   IN.slice(0,3).flat(),{7:IN[3],8:IN[4]},614741430516n,270409302672n,429175290192n,550000n,false,true);
 const Y=a.OUT.find(r=>r.m===8),d=a.stats.positive, details=d.flatMap(q=>q.details.filter(x=>x[0]==="F"));
 const res={ablate:ab,groups:Y.c,physical:Y.n,zeroGate:a.stats.n,positive:d.length,lowered:d.filter(x=>x.after<x.before).length,
  rank:Y.rank.map(x=>[x.max,x.win]),details:d,helperRecords:details.length,strictHelper:details.filter(x=>x[4]<x[3]).length,capture:a.stats.capture??[],elapsed:Date.now()-begin};
 if(Y.c!==477||Y.n!==24310||a.stats.n!==51||d.length!==60||Y.rank[0].max!==21493507313684)throw Error("Y8 coverage or peak");
 results.push(res);console.log(JSON.stringify(res));
}
const [J,B]=results;
const ids=x=>x.details.map(({v,before,after})=>[v.join(","),before,after]).sort((a,b)=>a[0].localeCompare(b[0]));
const peak=J.details.find(x=>x.v.join(",")==="4,0,0,0,0,0,0,1,2,1").details.find(z=>z[0]==="F"&&z[1]===1&&z[2]===6);
if(JSON.stringify(ids(J))!==JSON.stringify(ids(B))||JSON.stringify(J.rank)!==JSON.stringify(B.rank)||J.strictHelper!==80||B.strictHelper!==0||
 peak[3]!==2392530943425||peak[4]!==2361231679311)throw Error("ablation identity invariance, strict helper count, or peak helper");
