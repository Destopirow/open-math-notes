"use strict";
// Equivalent Node file-input capsule for the one executed hosted tight-gate run.
// Usage: node thisfile.js PUBLISHED-Y8-KERNEL.js part1 part2 part3 Y7-manifest Y8-manifest
const fs=require("node:fs"),crypto=require("node:crypto");
const P={
  "src": "12f9595097efe93fd625c9d41ac3de6e8d02dd54f8a37eaaa6e06ecc0ca7302e",
  "runner": "a65d982832ccd29098d419ce0181b118e5cd243a2168c93447e076e251829386",
  "transformed": "9f7b7b7ef6ff738bfd134b1d39e91d16dd464f13cebc51dd7fcc890ea8bd98ac",
  "inputs": [
    "32ef53227d619746e215895a51ae072bc5239235221c161729388daecec6acbf",
    "8519d25126b4cae4481a297db03a49cf9db6b29b4e979e054394331fc69e74a4",
    "e642bf0bd18b93ed2cc14dc903eea0e762511c926e627d606b050c2959dcb8fd",
    "bca6608e0eb06e8102b2b5cc5928eb9a37dcf7f34ab1fe7fe8b53e229f13337b",
    "2884f1007cbe94f6f75564ae81f03ac21a33adc38ae50ebdf72fb0601a8b5178"
  ],
  "old": "const GOAL=21493591999999;",
  "next": "const GOAL=21489098999999;"
};
const hash=b=>crypto.createHash("sha256").update(b).digest("hex");
const [k,...f]=process.argv.slice(2);
if(f.length!==5)throw Error("pass published kernel then five exact proof JSONs");
const IN=f.map((x,i)=>{const a=fs.readFileSync(x);if(hash(a)!==P.inputs[i])throw Error("proof pin "+i);return JSON.parse(a);});
const src=fs.readFileSync(k,"utf8");
if(hash(src)!==P.src||src.split(P.old).length!==2)throw Error("pinned kernel and sole GOAL anchor");
const s=src.replace(P.old,P.next);
if(hash(s)!==P.transformed)throw Error("exact GOAL-only transform");
const begin=Date.now(),a=new Function("sky","manifest","CAP","CAP7","CAP43","TAX","UNIFORM","PRECISE",s)(
   IN.slice(0,3).flat(),{7:IN[3],8:IN[4]},614741430516n,270409302672n,429175290192n,550000n,false,true);
const Y=a.OUT.find(r=>r.m===8),d=a.stats.positive, details=d.flatMap(q=>q.details.filter(f=>f[0]==="F").map(f=>[q.v,...f]));
const res={ablate:false,groups:Y.c,physical:Y.n,zeroGate:a.stats.n,positive:d.length,lowered:d.filter(x=>x.after<x.before).length,
  rank:Y.rank.map(x=>[x.max,x.win]),details:d,helperRecords:details.length,strictHelper:details.filter(x=>x[5]<x[4]).length,elapsed:Date.now()-begin};
const want=[21489082941417,21489082941417,21489002082829,21488926639621];
if(Y.c!==477||Y.n!==24310||a.stats.n!==51||d.length!==60||JSON.stringify(res.rank.map(x=>x[0]))!==JSON.stringify(want))throw Error("Y8 coverage");
console.log(JSON.stringify(res));
