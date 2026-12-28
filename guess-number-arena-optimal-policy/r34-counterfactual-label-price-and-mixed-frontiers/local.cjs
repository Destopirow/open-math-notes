'use strict';const fs=require('fs'),E=require('./native.cjs'),M=require('./market.cjs');
const names=require('./basis/names-865.json'),alt=require('./basis/witness-865-4765413.json').plan,baseline=require('./predecessor/865.json'),read=f=>JSON.parse(fs.readFileSync(f));
function local(y,u){let S=E.parts(names,...alt.slice(0,2)).get(y),p=alt[2].find(([t])=>E.obs(...alt.slice(0,2),t)==y)[1],C=E.parts(S,...p.slice(0,2)).get(u);return {C,y,u,old:baseline.slice(0,2),q:p.slice(0,2)}}
function eng(C){let B=M.bank(C,5);for(let j=0;j<5;j++)if(!B[j].length)B[j].push({n:1,k:137,w:j+1,q:'9'.repeat(j+1),l:new Uint8Array(C.length)});const W=C.map(E.weight),lo=M.solve47(C,W,B,E,{},true),hi=M.solve47(C,W,B,E,{},false,{cut:47,high:[]}),N=C.length,F=62;return {W,B,lo,hi}}
module.exports={eng,local};
