const fs=require('fs'),E=require('../inputs/native.cjs'),P=require('../inputs/old.json'),C=require('../inputs/names.json');
let G=E.parts(C,...P.slice(0,2)),rows=[];
for(let y of [2,31,0,1,10,11,20,21,30]){let A=G.get(y),p=P[2].find(([t])=>E.obs(...P.slice(0,2),t)===y)[1],gs=E.parts(A,...p.slice(0,2));for(let[r,S]of gs){let z=p[2].find(([t])=>E.obs(...p.slice(0,2),t)===r)?.[1],M=896|1<<p[1].length,F=1022^M,id='k'+y+'_'+r,w=S.reduce((v,t)=>v+E.weight(t),0),old=E.score(S,6,M,z);
if(S.length>1&&S.length<53&&w*5>old&&!S.some(t=>E.weight(t)>2)){fs.writeFileSync('work/'+id+'.in',S.map(t=>t+' '+E.weight(t)).join('\n')+'\n');rows.push({y,r,id,n:S.length,w,M,F,old});}}}
fs.writeFileSync('work/siblings.json',JSON.stringify(rows)+'\n');console.log(rows.length)
