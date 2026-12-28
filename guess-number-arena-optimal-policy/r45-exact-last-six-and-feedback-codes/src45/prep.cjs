const fs=require('fs'),A=require('node:assert/strict'),E=require('../inputs/native.cjs'),get=p=>JSON.parse(fs.readFileSync(p));fs.mkdirSync('work',{recursive:true});fs.mkdirSync('output',{recursive:true});
let C=get('inputs/names-1507.json'),p=get('plans/installed-1507.json'),b=8,M=768;
for(let y of [11,20]){let[k,q,ch]=p,g=E.parts(C,k,q),t=ch.find(([t])=>E.obs(k,q,t)==y);C=g.get(y);p=t[1];b-=1+(M>>q.length&1);M|=1<<q.length}
A.deepEqual([C.length,b,M,E.signed(C,b,M,p)],[105,6,864,[308,105,0,0]]);
fs.writeFileSync('work/s20.in',C.map(t=>t+' '+E.weight(t)+'\n').join(''));fs.writeFileSync('work/rank20.txt',get('inputs/bounds.json').find(x=>x.y==20).fresh.map(x=>x.w+' '+x.rank+'\n').join(''))
