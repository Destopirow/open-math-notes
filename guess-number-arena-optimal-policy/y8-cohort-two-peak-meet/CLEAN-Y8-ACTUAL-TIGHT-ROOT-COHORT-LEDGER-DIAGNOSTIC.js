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

if(ablate)throw Error('no ablation in targeted checker');
const profiles={"0,0,0,0,0,1,1,0,2,4":[5930165,2658165,2183425,1580948,3360912,1920328,2455057,1439104,533707],"0,0,0,0,0,1,1,0,4,2":[5930165,2658165,2183425,1920328,2890335,1580948,2920372,1439104,533707]};
function rep(t,a,b){if(t.split(a).length!==2)throw Error('anchor: '+a);return t.replace(a,b);}
let base=rep(z,'if(k===10){count++;','if(k===10){if(!(v.join() in PROFILES))return;count++;');
base=rep(base,'raw=Math.min(local,raw+lift,certified);','DIAG.push({v:[...v],price:P,local,signed:raw+lift,certified,lh:rowsA.map((o,r)=>o.lh+P[r]*S)});raw=Math.min(local,raw+lift,certified);');
let patch=rep(base,'if(r===0){zStop=optRaw;','lh=Math.min(lh,PROFILES[v.join()][r]*S-price);if(r===0){zStop=optRaw;');
patch=rep(patch,'local=rest+mx;if(local<=GOAL)break;','local=rest+Math.min(mx,PROFILES[v.join()][r]*S-P[r]*S);if(local<=GOAL)break;');
for(let [i,s] of [base,patch].entries()){
 let diag=[];
 let r=new Function("sky","manifest","CAP","CAP7","CAP43","TAX","UNIFORM","PRECISE","PROFILES","DIAG",s)(IN.slice(0,3).flat(),{7:IN[3],8:IN[4]},614741430516n,270409302672n,429175290192n,550000n,false,true,profiles,diag);
 let roots=r.OUT[1].rank.slice(0,2).map(o=>[o.max,o.win]);
 if(diag.length!==2||roots.length!==2||roots.some(o=>o[0]!==(i===0?21489082941417:21485297006511)))throw Error('two exact inherited peaks');
 console.log(JSON.stringify({version:i,diag,roots}));
}
