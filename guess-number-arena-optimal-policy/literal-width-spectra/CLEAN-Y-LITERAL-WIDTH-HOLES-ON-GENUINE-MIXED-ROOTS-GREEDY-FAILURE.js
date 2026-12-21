
'use strict';
const E='0123456789',h=(s,q)=>[...q].reduce((z,d)=>z+(s>>+d&1),0),S=[];
for(let m=0;m<1024;m++){
 let k=m.toString(2).replaceAll('0','').length;
 if((k===5||k===6)&&!(m>>k&1)&&k-(m>>1&1)===5)S.push(m);
}
const W=S.filter(s=>h(s,'0237')===2),L=[];
function eq(q){let P=new Map;return W.map(s=>h(s,q)).map(r=>{if(!P.has(r))P.set(r,P.size);return P.get(r);}).join('.');}
const goal=eq('7899'),C=new Uint8Array(10);
function g(j,l,w){if(j<10){for(let i=0;i<=l;i++){C[j]=i;g(j+1,l-i,w+i);}return;}if(!w)return;
 const q=[...C].map((n,j)=>E[j].repeat(n)).join('');if(eq(q)===goal)L.push(q);
}
g(0,9,0);
if([...new Set(L.map(q=>q.length))].sort().join()!=='4,8,9')throw Error('exact child widths');
let full=0,afterG=0,afterA=0,B=[0,0,0,0,0],sample=null;
for(let s of S){
 const A=[...E].filter(d=>s>>+d&1);let pass=0;
 function p(t,A){
  if(A.length){for(let i=0;i<A.length;i++)p(t+A[i],A.slice(0,i).concat(A.slice(i+1)));return;}
  full++;
  if(![...t].every((x,i)=>x!=='01234500'[i]))return;
  afterG++;pass++;
  if(h(s,'0237')===2){
   if(h(s,'45689')!==3)throw Error('semantic first label');
   afterA++;B[h(s,'7899')]++;if(sample===null)sample=t;
  }
 }
 p('',A);if(!pass)throw Error('preserved all supports');
}
console.log(JSON.stringify({scopes:[S.length,W.length],sizes:[full,afterG,afterA],B,eq:L,sample,
 choices:[{A:'0237',first:1,B:'7899',second:2,bal:5},{A:'45689',first:1,B:'7899',second:1,bal:6}]}));
