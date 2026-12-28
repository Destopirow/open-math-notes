'use strict';const fs=require('node:fs'),path=require('node:path'),rd=p=>JSON.parse(fs.readFileSync(path.join(__dirname,p),'utf8')),E=require('./native.cjs'),parents=[1507,817,865,7329];
function basic(n){let C=rd('basis/names-'+n+'.json'),P=rd('basis/tree-'+n+'.json'),entry=rd('basis/physical.json').find(z=>z.n===n);return {C,P,entry}}
function actual(n,path0){let {C,P}=basic(n),b=8,M=768;for(let [k,q,y]of path0){let old=P&&P[0]===k&&P[1]===q?new Map(P[2].map(([t,u])=>[E.obs(k,q,t),u])):null;C=C.filter(t=>E.obs(k,q,t)===y);P=old?.get(y)||null;b-=1+(M>>q.length&1);M|=1<<q.length}return {C,P,b,M}}
function visit(n,cb){let {C,P}=basic(n);function rec(A,b,M,p,path){cb({n,b,M,N:A.length,m:A.reduce((s,t)=>s+E.weight(t),0),v:E.score(A,b,M,p),A,p,sample:A[0],path});if(!p||b<2)return;let [k,q,ch]=p,cm=new Map(ch.map(([t,u])=>[E.obs(k,q,t),u]));for(let [y,T]of E.parts(A,k,q))rec(T,b-1-(M>>q.length&1),M|1<<q.length,cm.get(y)||null,path.concat([[k,q,y]]))}rec(C,8,768,P,[])}
function sites(){let sc=[];for(let n of [817,865,1507,7329])visit(n,z=>{if(z.b===5&&z.M===992&&z.N>=8)sc.push(z)});return sc}
function inject(){let sc=[];for(let n of [817,865,1507,7329])visit(n,z=>{if(z.b>=3&&z.N>=5&&z.N<=22&&(z.b-2)*z.m>z.v)sc.push({...z,potential:(z.b-2)*z.m-z.v})});return sc}
function candidates(n){return rd('sources/index.json').filter(z=>z.n===n).flatMap(z=>rd('sources/'+z.file))}
module.exports={rd,E,basic,actual,visit,sites,inject,candidates,parents};
