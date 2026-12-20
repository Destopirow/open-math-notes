"use strict";
const fs=require('node:fs'),vm=require('node:vm'),crypto=require('node:crypto');
const [file,...inputs]=process.argv.slice(2);
if(!file||inputs.length!==5)throw Error('Y678.js, skyline parts 1..3, manifests 7 and 8');
let src=fs.readFileSync(file);
let h=crypto.createHash('sha1').update('blob '+src.length+'\0').update(src).digest('hex');
if(h!=="24262c057ba680f40f5898db310bf47ca07c5528")throw Error('source pin');
src=src.toString('utf8');
if(src.split('21658460000000').length!==2)throw Error('unique gate');
src=src.replace('21658460000000','21658071000000');
function run(t,mode){
 let logs=[];vm.runInNewContext(src,{require(n){if(n==='node:fs')return fs;if(n==='node:crypto')return crypto;throw Error(n);},process:{argv:['node',file,...inputs,t,mode]},console:{log(x){logs.push(JSON.parse(x));}}});
 if(logs.length!==1)throw Error('stdout');return logs[0];
}
const lo=run('550000','precise'),hi=run('660000','target'), boundary=21658071000000;
let rows=lo.r.map(x=>[x.m,x.c,x.n]);if(JSON.stringify(rows)!==JSON.stringify([[6,11,5005],[7,291,11440],[8,477,24310]]))throw Error('coverage');
let a=lo.gate.filter(r=>r.m===8),out=a.filter(r=>r.exact>=boundary);
if(lo.gate.length!==7||a.length!==5||out.length!==1||out[0].v.join()!=='3,0,0,0,2,1,1,1,0,0')throw Error('remaining identities');
const hh=hi.r.find(r=>r.m===8);if(hh.n!==1||hh.rank[0].win.join()!==out[0].v.join()||hh.rank[0].max!==21656793382290)throw Error('target');
console.log(JSON.stringify({boundary,y8:21658070,rows,triggered:lo.gate,exceptionAt66:hh.rank[0].max}));
