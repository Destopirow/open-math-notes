'use strict';
const fs=require('node:fs'),crypto=require('node:crypto');
const [kernel,...arg]=process.argv.slice(2);
const ablate=arg.at(-1)==='--no-debt-or-occupancy';if(ablate)arg.pop();
const hash=["32ef53227d619746e215895a51ae072bc5239235221c161729388daecec6acbf","8519d25126b4cae4481a297db03a49cf9db6b29b4e979e054394331fc69e74a4","e642bf0bd18b93ed2cc14dc903eea0e762511c926e627d606b050c2959dcb8fd","bca6608e0eb06e8102b2b5cc5928eb9a37dcf7f34ab1fe7fe8b53e229f13337b","2884f1007cbe94f6f75564ae81f03ac21a33adc38ae50ebdf72fb0601a8b5178"];
if(arg.length!==5)throw Error('kernel, three skyline parts, Y7 manifest, Y8 manifest, [--no-debt-or-occupancy]');
const IN=arg.map((f,i)=>{const a=fs.readFileSync(f);if(crypto.createHash('sha256').update(a).digest('hex')!==hash[i])throw Error('pin '+i);return JSON.parse(a);});
const rawK=fs.readFileSync(kernel);
if(crypto.createHash('sha256').update(rawK).digest('hex')!=='12f9595097efe93fd625c9d41ac3de6e8d02dd54f8a37eaaa6e06ecc0ca7302e')throw Error('kernel pin');
let z=rawK.toString('utf8');
if(z.split("const GOAL=21493591999999;").length!==2)throw Error('unmatched GOAL');
z=z.replace("const GOAL=21493591999999;","const GOAL=21489098999999;");
if(ablate){
 const A="const out=flowG(v,r,a,m,P,V,K,3,true,true,true);const no=flowG(v,r,a,m,P,V,K,3,true,false,false);";
 if(!z.includes(A))throw Error('ablation hook');
 z=z.replace(A,"const out=flowG(v,r,a,m,P,V,K,3,true,false,false);const no=out;");
}
const r=new Function("sky","manifest","CAP","CAP7","CAP43","TAX","UNIFORM","PRECISE",z)(IN.slice(0,3).flat(),{7:IN[3],8:IN[4]},614741430516n,270409302672n,429175290192n,550000n,false,true);
const Y=r.OUT.find(u=>u.m===8);
if(Y.c!==477||Y.n!==24310||r.stats.n!==51||r.stats.positive.length!==60||(!ablate&&(Y.rank[0].max!==21489082941417||Y.rank[1].max!==21489082941417)))throw Error('coverage or peak');
console.log(JSON.stringify({ablate,groups:Y.c,physical:Y.n,zeroGate:r.stats.n,positive:r.stats.positive.length,rank:Y.rank.map(x=>[x.max,x.win]),details:r.stats.positive}));
