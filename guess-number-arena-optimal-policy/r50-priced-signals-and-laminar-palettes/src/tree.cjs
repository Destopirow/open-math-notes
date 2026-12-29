const fs=require('fs'),E=require('../inputs/native.cjs'),S=require('../inputs/names.json'),P0=require('../inputs/r49-policy.json'),ids=new Map(S.map((s,i)=>[s,i]));const sw=s=>s.replace(/[12]/g,x=>x==='1'?'2':'1'),cj=p=>p&&[p[0],sw(p[1]),p[2].map(([t,u])=>[sw(t),cj(u)])];let P=process.argv[2]?cj(P0):P0;let nodes=[],ord=[];function build(C,b,M,p){let u=nodes.length,z={b,x:C.length,y:C.filter(t=>E.weight(t)>1).length,children:[],names:[]};nodes.push(z);
if(p&&b>=(1+(M>>p[1].length&1))){let [k,q,edges]=p,g=E.parts(C,k,q),mp=new Map(edges.map(([t,v])=>[E.obs(k,q,t),v]));for(let [y,T] of g){z.children.push(build(T,b-1-(M>>q.length&1),M|1<<q.length,mp.get(y)))}}
else{z.names=C.map(t=>ids.get(t));ord.push(...z.names);}return u;}
build(S,6,768,P);
fs.writeFileSync((process.argv[2]?'work/treeB.txt':'work/tree.txt'),nodes.map(z=>[z.b,z.x-z.y,z.y,z.children.length,...z.children,z.names.length,...z.names].join(' ')).join('\n')+'\n');
