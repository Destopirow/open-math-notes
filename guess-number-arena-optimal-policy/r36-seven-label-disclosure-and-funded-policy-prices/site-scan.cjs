'use strict';const {ar}=require('./sites.cjs'),{E}=require('./targets.cjs'),fs=require('fs'),cp=require('child_process'),assert=require('assert/strict');
const bin=process.argv[2];let order=ar.slice().sort((a,b)=>Number(b.sites.some(x=>x.v[2]||x.v[3]))-Number(a.sites.some(x=>x.v[2]||x.v[3]))||a.S.length-b.S.length);
if(process.argv[3]==='frozen')order=order.filter(s=>s.id!=='p329');else if(process.argv[3]){let i=+process.argv[3],K=+process.argv[4];order=order.filter((s,j)=>j>=9&&(j-9)%K===i-1);}
for(let s of order){
 let inp=s.S.map(t=>t+' '+E.weight(t)+' 0').join('\n')+'\n',f=1022^s.M,goal=s.old+1;
 let out=cp.execFileSync(bin,[f,goal],{input:inp,encoding:'utf8',maxBuffer:4e6}).trim();
 let a=out.split(' '),p=JSON.parse(a.slice(5).join(' ')),[l,u]=a.slice(0,2).map(Number);assert.equal(E.signed(s.S,5,s.M,p)[0],l);assert.equal(Math.max(l,s.old),u);console.log(s.id,s.old,s.S.length,s.M,out);
}
