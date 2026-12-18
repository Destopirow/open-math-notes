'use strict';
// node RUNNER author.js independent_outer.js literal.js skyline1.json skyline2.json skyline3.json Y7.json Y8.json recursive.js R-tail.json
const fs=require('node:fs'),crypto=require('node:crypto');
const paths=process.argv.slice(2);
if(paths.length!==10)throw Error('expected author, outer, then 8 pinned team proof inputs');
function read(p){const x=fs.statSync(p);if(!x.isFile()||x.size>1048576)throw Error('file size');const b=fs.readFileSync(p);if(b.length>1048576)throw Error('file size changed');return b;}
const verifier='261341f5dab79c5278909a1b086ff1a7f5ba41b2';
const recursive='a116ad3681604c4b0077ad7cbc5e6accfdb08a10';
const tails='2f6d1769446b8fd1ce410a3be97ae808e9a68bc9';
const wants=[verifier,'32ef53227d619746e215895a51ae072bc5239235221c161729388daecec6acbf','8519d25126b4cae4481a297db03a49cf9db6b29b4e979e054394331fc69e74a4','e642bf0bd18b93ed2cc14dc903eea0e762511c926e627d606b050c2959dcb8fd','bca6608e0eb06e8102b2b5cc5928eb9a37dcf7f34ab1fe7fe8b53e229f13337b','2884f1007cbe94f6f75564ae81f03ac21a33adc38ae50ebdf72fb0601a8b5178',recursive,tails];
const [src,outer]=paths.slice(0,2).map(p=>read(p).toString('utf8'));
const all=paths.slice(2).map((p,i)=>{const b=read(p),kind=wants[i].length===40?'sha1':'sha256',h=crypto.createHash(kind);if(kind==='sha1')h.update('blob '+b.length+'\0');if(h.update(b).digest('hex')!==wants[i])throw Error('hash '+i);return b.toString('utf8');});
const [input,B0,R0]=[all.slice(0,6),all[6],all[7]];
let a=src.indexOf('const restricted='),b=src.indexOf('const s=input[0]');
let template=src.slice(b,src.indexOf('const lock=',b))+src.slice(src.indexOf('const R=JSON.parse(R0)'),a)+src.slice(a);
let p=template.indexOf('const E=makeEngine(sky)'),q=template.indexOf('return OUT;")',p);
let start=template.lastIndexOf('+"',p),finish=template.indexOf('")(A,manifest',q);
if([a,b,p,q,start,finish].some(x=>x<0))throw Error('author proof source anchors changed');
const own=template.slice(0,start)+'+'+JSON.stringify(outer)+template.slice(finish+1,template.indexOf('const expected=',finish))+'return result;';
const r=new Function('input','B0','R0',own)(input,B0,R0);
const expected=[[6,11,5005,21654871839931],[7,291,11440,21681953254024],[8,477,24310,21683404582290]];
for(let i=0;i<3;i++){let {m,groups,n,best}=r[i];if([m,groups,n,best].join()!==expected[i].join())throw Error('independent mismatch '+m);}
console.log(JSON.stringify(r));