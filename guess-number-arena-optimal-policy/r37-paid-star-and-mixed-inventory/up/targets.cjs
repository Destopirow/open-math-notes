'use strict';
const E=require('./native.cjs'),fs=require('fs'),assert=require('node:assert/strict'),rd=f=>JSON.parse(fs.readFileSync(f)),C=rd('basis/names-7329.json'),P=rd('basis/7329.json');
function step(C,p,b,M,y){let[k,q,l]=p,g=E.parts(C,k,q),lookup=new Map(l.map(([t,c])=>[E.obs(k,q,t),c]));return [g.get(y),lookup.get(y)||null,b-1-((M>>q.length)&1),M|1<<q.length];}
function descend(n,first,second){let y=n===1132?1:11,q=n===1132?'280584':'825264',A=step(C,P,8,768,y);assert.equal(A[0].length,n);let pa=rd('basis/'+n+'-'+q+'.json'),B=step(A[0],pa,A[2],A[3],first),D=step(...B,second);let source=A[1].slice(0,2),colors=D[0].map(t=>E.obs(...source,t)),labels=[...new Set(colors)].sort((a,b)=>a-b);return{C:D[0],p:D[1],b:D[2],M:D[3],S:D[0].map((t,i)=>[t,E.weight(t),labels.indexOf(colors[i])]),source,labels,earn:E.signed(D[0],D[2],D[3],D[1])};}
let T=descend(1132,11,10),H=descend(1259,0,1);if(require.main===module){for(let d of [T,H]){console.log(d.C.length,d.b,d.M,d.labels,d.earn,d.source,d.p?.slice(0,2));fs.writeFileSync('basis/t'+d.C.length+'.txt',d.S.map(x=>x.join(' ')).join('\n')+'\n');}}
module.exports={E,rd,C,P,step,descend,T,H};
