const tree=JSON.parse(require('node:fs').readFileSync(process.argv[2],'utf8'));
'use strict';
const q0='023456789',stats={},len={},alph='0123456789';
let total=0,matches=0,value=0,correct=0,positive=0,wrong=0;
function response(a,q,c,t){
 if(a==='Y')return [...q].reduce((x,y)=>x+(t.includes(y)?1:0),0);
 if(a==='G'){let u=[0,0];[...q].forEach((x,i)=>{if(x===t[i])u[+(i>=c)]++;});return 10*u[0]+u[1];}
 if(a==='L'){let best=0;for(let M=0;M<1<<t.length;M++){let s=[...t].filter((_,j)=>M>>j&1),i=0;for(let x of q)if(s[i]===x)i++;if(i===s.length)best=Math.max(best,i);}return best;}
 if(a==='R'){let z=0;for(let l=2;l<=q.length;l++)for(let i=0;i+l<=q.length;i++){let x=q.slice(i,i+l);if(t.includes(x))z+=1<<((l-2)*4);}return z;}
 throw Error('mode');
}
function score(t){total++;if(response('Y',q0,0,t)!==4)return;matches++;let w=[362880,40320,5040,720,120,24,6,2,1,1][t.length],A=tree,b=9,paid=new Set([9]),trace=[],steps=0;
 while(A.a){let {a,q,c}=A,m=q.length;steps++;if(!m||m>9||[...q].some(d=>!alph.includes(d)))throw Error('literal');
  if(a==='G'&&m>1&&(c<1||c>=m||!Number.isInteger(c)))throw Error('cut');
  b=Math.max(0,b-1-(paid.has(m)?1:0));paid.add(m);trace.push(response(a,q,c,t));A=A.next[trace.at(-1)];if(!A||steps>70)throw Error('history');}
 if(A.zero){while(b>0){b=Math.max(0,b-1-(paid.has(1)?1:0));paid.add(1);response('Y','0',0,t);}const P=[];for(let x of alph)if(response('Y',x,0,t)===1){let j=0;while(j<P.length&&response('L',P[j]+x,0,t)===2)j++;P.splice(j,0,x);}if(P.join('')!==t)throw Error('zero');A={guess:P.join('')};}
 if(typeof A.guess!=='string')throw Error('inactive');let yes=A.guess===t,p=w*(yes?b:-1);value+=p;correct+=yes;positive+=yes&&b>0;wrong+=!yes;
 const L=len[t.length]??=[0,0,0,0,0];L[0]++;L[1]+=w;L[2]+=p;L[3]+=yes&&b>0;L[4]+=!yes;stats[trace.slice(0,2).join(',')]=(stats[trace.slice(0,2).join(',')]??0)+p;
}
for(let k=0;k<10;k++){function go(t,S){if(t.length===k){score(t);return;}for(let z=0;z<10;z++)if(!(S>>z&1))go(t+z,S|1<<z);}go('',1<<k);}
if(total!==986410||!([10080,47040].includes(matches))||tree.p!==value)throw Error('score');
console.log(JSON.stringify({total,matches,value,correct,positive,wrong,len,stats}));
