
'use strict';
const W=[];
const pop=n=>n.toString(2).replaceAll('0','').length,E='0123456789',h=(m,q)=>[...q].reduce((z,x)=>z+(m>>+x&1),0);
for(let S=0;S<1024;S++){let k=pop(S);if((k===5||k===6)&&!(S>>k&1)&&k-(S>>1&1)===5)W.push(S);}
const pc=(q,P)=>{
 const M=new Map,r=P.map(S=>h(S,q)).map(s=>{if(!M.has(s))M.set(s,M.size);return M.get(s);});
 return r.join('.');
};
let P=pc('788999',W),eq=[],C=new Uint8Array(10);
function first(i,left,w){
 if(i<10){for(let j=0;j<=left;j++){C[i]=j;first(i+1,left-j,w+j);}return;}
 if(!w)return;let q=[...C].map((n,d)=>E[d].repeat(n)).join('');
 if(pc(q,W)===P)eq.push(q);
}
first(0,9,0);
if([...new Set(eq.map(x=>x.length))].sort().join()!=='6,8')throw Error('real complete width class');
function zero(t,q){return [...t].every((x,i)=>x!==q[i]);}
let full=0,n1=0,n2=0,rows=[];
for(let m of W){
 const A=[...E].filter(d=>m>>+d&1),counts=[0,0,0];
 function sub(s,V){
  if(!V.length){
   counts[0]++;if(zero(s,'012345')){counts[1]++;if(zero(s,'12345000'))counts[2]++;}return;
  }
  for(let i=0;i<V.length;i++)sub(s+V[i],V.slice(0,i).concat(V.slice(i+1)));
 }sub('',A);
 if(!counts[2])throw Error('full support survives');
 full+=counts[0];n1+=counts[1];n2+=counts[2];rows.push({m,counts});
}
if(n2>=n1||n1>=full)throw Error('two informative physical head actions');
console.log(JSON.stringify({profileWorlds:[full,n1,n2],supports:W.length,eq,hist:W.reduce((M,x)=>{let r=h(x,'788999');M[r]=(M[r]??0)+1;return M;},{})}));
