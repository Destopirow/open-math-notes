'use strict';
// Usage: node THIS.js upstream-pinned-team-clean-L8.js. No contestant/evaluator inputs.
const fs=require('node:fs');
let s=fs.readFileSync(process.argv[2],'utf8');
function cut(old,newer){const a=s.indexOf(old);if(a<0||a!==s.lastIndexOf(old))throw Error('upstream mismatch '+old);s=s.replace(old,newer);}
cut('group.push([q,Number(v/D)]);','group.push([q,r,String(v)]);');
cut('profiles,bound:Number(best/D),w','profiles,bound:Number(best/D),w,group');
const G=[0,5765760,6209280,6226560,6410880,6168960,6320640,6257280,5765760];
let o;
new Function('console',s)({log:x=>{if(o)throw Error('duplicate output');o=JSON.parse(x)}});
if(o.result.profiles!==4140||o.result.group.length!==4140||o.result.w.subpoints!=='21493591649768')throw Error('base mismatch');
if(new Set(o.result.group.map(t=>t[0])).size!==4140)throw Error('duplicate pattern');
const rank=Array(9).fill(null),counts=Array(9).fill(0);
for(let [q,r,s]of o.result.group){if(r<1||r>8||new Set(q).size!==r)throw Error('rank mismatch');counts[r]++;let v=BigInt(s)-60000n*BigInt(6975360-G[r]);if(!rank[r]||v>BigInt(rank[r].v))rank[r]={q,r,s,v:String(v)};}
console.log(JSON.stringify({counts,rank,l8:String(rank.reduce((x,a)=>a&&BigInt(a.v)>x?BigInt(a.v):x,0n))},null,2));
