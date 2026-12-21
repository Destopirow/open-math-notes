'use strict';
const fs=require('node:fs'),crypto=require('node:crypto');
const [kernel,...arg]=process.argv.slice(2);
const ablate=arg.at(-1)==='--no-transport';if(ablate)arg.pop();
const hash=["32ef53227d619746e215895a51ae072bc5239235221c161729388daecec6acbf","8519d25126b4cae4481a297db03a49cf9db6b29b4e979e054394331fc69e74a4","e642bf0bd18b93ed2cc14dc903eea0e762511c926e627d606b050c2959dcb8fd","bca6608e0eb06e8102b2b5cc5928eb9a37dcf7f34ab1fe7fe8b53e229f13337b","2884f1007cbe94f6f75564ae81f03ac21a33adc38ae50ebdf72fb0601a8b5178"];
if(arg.length!==5)throw Error('kernel, three skyline parts, Y7 manifest, Y8 manifest, [--no-transport]');
const IN=arg.map((p,i)=>{const a=fs.readFileSync(p);if(crypto.createHash('sha256').update(a).digest('hex')!==hash[i])throw Error('proof input '+i);return JSON.parse(a);});
let z=fs.readFileSync(kernel,'utf8');
if(ablate){
 let i=z.indexOf("if(rest+v0>GOAL||r===1&&a===5){"),j=z.indexOf("v0=Math.min(v0,out.score);",i),k=z.indexOf("}",j);
 if(i<0||j<0||k<0)throw Error('ablation');
 z=z.slice(0,i)+z.slice(k+1);
}
const r=new Function("sky","manifest","CAP","CAP7","CAP43","TAX","UNIFORM","PRECISE",z)(IN.slice(0,3).flat(),{7:IN[3],8:IN[4]},614741430516n,270409302672n,429175290192n,550000n,false,true);
const Y=r.OUT.find(u=>u.m===8);
if(Y.c!==477||Y.n!==24310||r.stats.n!==51||r.stats.positive.length!==60)throw Error('coverage');
if(Y.rank[0].max!==(ablate?21499685427435:21499576572678))throw Error('unexpected peak');
console.log(JSON.stringify({ablate,groups:Y.c,physical:Y.n,zeroGate:r.stats.n,positive:r.stats.positive.length,rank:Y.rank.map(x=>[x.max,x.win]),details:r.stats.positive}));
