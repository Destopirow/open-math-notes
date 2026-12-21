"use strict";
const fs=require('node:fs'),crypto=require('node:crypto');
const [old,kernel,...rest]=process.argv.slice(2),io=rest.filter(x=>x!=='--y7'),m=rest.includes('--y7')?7:8;
if(io.length!==5)throw Error('old compiled Y8 kernel, pointwise kernel, three skylines, Y7/Y8 manifests and optional --y7');
const hash=["32ef53227d619746e215895a51ae072bc5239235221c161729388daecec6acbf","8519d25126b4cae4481a297db03a49cf9db6b29b4e979e054394331fc69e74a4","e642bf0bd18b93ed2cc14dc903eea0e762511c926e627d606b050c2959dcb8fd","bca6608e0eb06e8102b2b5cc5928eb9a37dcf7f34ab1fe7fe8b53e229f13337b","2884f1007cbe94f6f75564ae81f03ac21a33adc38ae50ebdf72fb0601a8b5178"];
function sha(a){return crypto.createHash('sha256').update(a).digest('hex');}
const raw=fs.readFileSync(old);
if(sha(raw)!=='12f9595097efe93fd625c9d41ac3de6e8d02dd54f8a37eaaa6e06ecc0ca7302e')throw Error('old kernel pin');
const IN=io.map((f,i)=>{let a=fs.readFileSync(f);if(sha(a)!==hash[i])throw Error('input pin '+i);return JSON.parse(a);});
let z=raw.toString('utf8');
function once(a,b){if(z.split(a).length!==2)throw Error('splice '+a);z=z.replace(a,b);}
once("let lh=optRaw,rowA=[];","let lh=optRaw,rowA=[],HIS=Array.from({length:10},(_,k)=>rows[k][r]?rows[k][r].mass/E.W[k]:0);");
once("if(r===0)zActs.push(zval);","zval=Math.min(zval,1000000*CUT(HIS,a,mode)-price);if(r===0)zActs.push(zval);");
once("const GOAL=21493591999999;","const GOAL="+(m===7?"99999999999999":"21468300999999")+";");
if(m===7)once("for(let m of [8])","for(let m of [7])");
const k=fs.readFileSync(kernel,'utf8').replace("b=8- +(u===9),M=(1<<9)|(1<<u)","b=8- +(u==="+m+"),M=(1<<"+m+")|(1<<u)");
const CUT=new Function('module',k+"\nreturn CUT;")({});
const out=new Function("sky","manifest","CAP","CAP7","CAP43","TAX","UNIFORM","PRECISE","CUT",z)(IN.slice(0,3).flat(),{7:IN[3],8:IN[4]},614741430516n,270409302672n,429175290192n,550000n,false,true,CUT);
const A=out.OUT.find(a=>a.m===m);
if(A.c!==(m===7?291:477)||A.n!==(m===7?11440:24310))throw Error('actual census');
console.log(JSON.stringify({m,groups:A.c,physical:A.n,reopened:out.stats.positive?.length??0,top:A.rank.map(x=>[x.p,x.A,x.max,x.win])}));