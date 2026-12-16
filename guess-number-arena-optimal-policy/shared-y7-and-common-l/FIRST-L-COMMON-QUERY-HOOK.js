'use strict';
// Trusted public mathematical verifier only; do not supply entrant code.
const fs=require('node:fs'),vm=require('node:vm'),A=require('node:assert/strict');
const [file,compiler]=process.argv.slice(2),old=fs.readFileSync(file,'utf8'),src=fs.readFileSync(compiler,'utf8');
const pinned=Buffer.from(old,'utf8');
A.equal(require('node:crypto').createHash('sha1').update('blob '+pinned.length+'\0').update(pinned).digest('hex'),'9b8e22784dd1bacecb2410c7458d8cd1a925ab4a','Use only the pinned prior mathematical verifier.');
A.equal(old.split('const tab=').length,2);
const d=vm.runInNewContext(src+'\n'+old.split('const tab=')[0]+'\nallL([1,2,3,4,5,6,7,8,9],value,Lprice)',{});
A.deepEqual(JSON.parse(JSON.stringify(d.out.map(x=>x.best))),[20905110,21327956,21595366,21832018,21930264,21916335,21811311,21637387,21600590]);
console.log(JSON.stringify({out:d.out.map(({m,num,best,independent,independentPattern,wit,classes})=>({m,num,best,independent,independentPattern,wit,distinct:classes.find(x=>x[1]===m)?.[2]})),stats:d.stats}));
