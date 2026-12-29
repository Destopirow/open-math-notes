const fs=require('fs'),crypto=require('crypto'),E=require('../inputs/native.cjs'),P=require('../inputs/old.json'),C=require('../inputs/names.json');
let G=E.parts(C,...P.slice(0,2));let cells=new Map(),recs=[];const hash=txt=>'h'+crypto.createHash('sha256').update(txt).digest('hex').slice(0,24);
for(let [y,pat,k]of [[22,'x0x75',130],[12,'0x6x6',131]]){
 let S=G.get(y),parts=new Map();
 for(let a=0;a<10;a++)for(let b=0;b<10;b++){let q=pat.replace('x',a).replace('x',b);let gs=[];
 for(let [r,T]of E.parts(S,k,q)){let txt=T.map(t=>t+' '+E.weight(t)).join('\n')+'\n',id=hash(txt),m=T.reduce((s,t)=>s+E.weight(t),0),n=T.length;
    if(n>1){fs.writeFileSync('work/'+id+'.in',txt);if(cells.has(id)&&cells.get(id).text!==txt)throw Error('hash collision');cells.set(id,{id,n,m,F:94,old:0,text:txt});}
    gs.push({r,id,n,m,rep:T[0]});}
 let key=gs.map(g=>g.id).sort().join(':');if(!parts.has(key)){let row={y,k,q,heads:[],groups:gs};parts.set(key,row);recs.push(row);}parts.get(key).heads.push(q);}}
fs.writeFileSync('work/atlas-cells.json',JSON.stringify([...cells.values()].map(({text,...z})=>z))+'\n');fs.writeFileSync('work/atlas-groups.json',JSON.stringify(recs)+'\n');console.log(cells.size,recs.length);
