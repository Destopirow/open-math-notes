'use strict';
const fs=require('fs'),E=require('../inputs/native.cjs'),P=require('../inputs/old.json'),C=require('../inputs/names.json'),A=require('assert/strict');
const G=E.parts(C,...P.slice(0,2)), phys=require('../inputs/physical.json').find(z=>z.n===7329);
A.deepEqual(E.route([{id:7329,C,M:768,b:8,transcript:phys.prefix}]).counts,[[7329,7329]]);
A.deepEqual(E.signed(C,8,768,P),[21919,7301,7,21]);
function wr(id,S){fs.writeFileSync('work/'+id+'.in',S.map(t=>t+' '+E.weight(t)).join('\n')+'\n')}
let rows=[];for(let y of [41,32,40])wr('l'+y,G.get(y));for(let y of [22,12]){let S=G.get(y),p=P[2].find(([t])=>E.obs(...P.slice(0,2),t)===y)[1];wr('p'+y,S);A.equal(p[1].length,5);for(let[r,T] of E.parts(S,...p.slice(0,2))){let id='n'+y+'_'+r,z=p[2].find(([t])=>E.obs(...p.slice(0,2),t)===r)?.[1],v=E.score(T,6,928,z);
wr(id,T);rows.push({id,y,r,n:T.length,m:T.reduce((s,t)=>s+E.weight(t),0),old:v});}}fs.writeFileSync('work/nodes.json',JSON.stringify(rows)+'\n');
