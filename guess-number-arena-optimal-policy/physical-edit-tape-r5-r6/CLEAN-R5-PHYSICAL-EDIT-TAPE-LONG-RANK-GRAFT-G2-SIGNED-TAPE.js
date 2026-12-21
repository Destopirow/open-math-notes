
'use strict';
const digits='0123456789',W=[];
const Y=(t,q)=>[...q].reduce((z,x)=>z+t.includes(x),0);
function gen(s){
 if(s.length===6){
  if(Y(s,'023456789')===5&&Y(s,'1111223')===6&&Y(s,'00007786')===6)W.push(s);return;}
 for(let d of digits)if(d!=='6'&&!s.includes(d))gen(s+d);
}
gen('');
if(W.length!==2160)throw Error('real r5 shared cell');
const score=(t,m,q,c=0)=>{
 if(m==='Y')return Y(t,q);
 if(m==='G')return q.length===1?+t.startsWith(q):[...q].reduce((z,x,j)=>z+(t[j]===x?(j<c?10:1):0),0);
 if(m==='R'){
  let z=0;for(let l=2;l<=q.length;l++)for(let j=0;j+l<=q.length;j++)if(t.includes(q.slice(j,j+l)))z+=1<<(4*(l-2));return z;}
 let D=Array.from({length:t.length+1},()=>Array(q.length+1).fill(0));
 for(let j=1;j<=q.length;j++)for(let i=1;i<=t.length;i++)D[i][j]=(t[i-1]===q[j-1])?D[i-1][j-1]+1:Math.max(D[i-1][j],D[i][j-1]);
 return D[t.length][q.length];
};
const q='012107',cut=3,b=7,paid=896;const used=paid|1<<q.length,f=1+(paid>>q.length&1),bb=b-f;
let prior=W.map(t=>score(t,'G',q,cut)),types=[['Y','459',0],['L','012749',0],['R','012749',0],['G','459012',3],['L','79120',0],['R','14720',0]];
for(let x of digits)types.push(['G',x,0]);
const A=types.map(Q=>{
 const C=new Map,r=W.map(t=>{let s=score(t,...Q);if(!C.has(s))C.set(s,C.size);return C.get(s);});
 let width=Q[1].length,c=1+(used>>width&1);
 const D=new Int32Array(64*C.size);
 for(let i=0;i<r.length;i++)D[prior[i]*C.size+r[i]]++;
 return {Q,r,a:C.size,D,c};
});
const tape=Array.from({length:6},()=>Array.from({length:10},()=>[]));
for(let i=0;i<W.length;i++)for(let j=0;j<6;j++)tape[j][+W[i][j]].push(i);
function payoff(H,As){
 let v=0;
 for(let h=0;h<64;h++){
  let z=Math.max(0,bb+1-H[h]);if(!H[h])continue;
  for(let f of As){let t=0,b0=bb-f.c;if(b0<=0)continue;
   for(let j=0;j<f.a;j++)if(f.D[h*f.a+j])t+=Math.max(0,b0+1-f.D[h*f.a+j]);
   z=Math.max(z,t);}
  v+=z;
 }
 return v;
}
const H=new Int32Array(64);for(let z of prior)H[z]++;
const original=payoff(H,A);let peak={v:original,q,cut},tested=0,editLoads=0;
function probe(edit,Q,C){
 let B=A.map(a=>({...a,D:new Int32Array(a.D)})),X=new Int32Array(H),r=prior.slice();
 for(let [I,delta] of edit)for(let i of I){let old=r[i],z=old+delta;r[i]=z;X[old]--;X[z]++;
  for(let a of B){let j=a.r[i];a.D[old*a.a+j]--;a.D[z*a.a+j]++;}
 }
 const y=W.map(t=>score(t,'G',Q,C));
 if(!r.every((x,i)=>x===y[i]))throw Error('real label shift');
 for(let a of B){
  let D=new Int32Array(a.D.length);
  for(let i=0;i<y.length;i++)D[y[i]*a.a+a.r[i]]++;
  if(!D.every((x,i)=>x===a.D[i]))throw Error('true same-word joint counts');
 }
 let v=payoff(X,B);if(v>peak.v)peak={v,q:Q,cut:C};tested++;editLoads+=new Set(edit.flatMap(([I])=>I)).size;
}
for(let j=0;j<6;j++)for(let x of digits)if(x!==q[j]){
 let a=j<cut?10:1;probe([[tape[j][+q[j]],-a],[tape[j][+x],a]],q.slice(0,j)+x+q.slice(j+1),cut);
}
for(let c=1;c<6;c++)if(c!==cut){let E=[];
 for(let j=Math.min(c,cut);j<Math.max(c,cut);j++)E.push([tape[j][+q[j]],c>cut?9:-9]);
 probe(E,q,c);
}
console.log(JSON.stringify({n:W.length,b,paid,f,tested,original,peak,editLoads,second:types.length}));

function replay(q,c){
 const H=new Map;
 for(let t of W){const r=score(t,'G',q,c);if(!H.has(r))H.set(r,[]);H.get(r).push(t);}
 const plans=new Map;
 const terminal=(A,b)=>Math.max(0,b+1-A.length);
 for(let [r,S] of H){
  let P={v:terminal(S,bb),g:terminal(S,bb)?S[0]:null};
  for(let Q of types){
   let b=bb-1-(used>>Q[1].length&1);if(b<=0)continue;
   let J=new Map;for(let t of S){let z=score(t,...Q);if(!J.has(z))J.set(z,[]);J.get(z).push(t);}
   let v=0,G=new Map;for(let [z,A] of J){let f=terminal(A,b);v+=f;G.set(z,f?A[0]:null);}
   if(v>P.v)P={v,Q,G};
  }
  plans.set(r,P);
 }
 let val=0,N=[0,0,0];
 for(let t of W){
  let b=10,p=0;
  function act(m,q,c){b=Math.max(0,b-1-(p>>q.length&1));p|=1<<q.length;return score(t,m,q,c);}
  if(act('Y','023456789',0)!==5||act('Y','1111223',0)!==6||act('Y','00007786',0)!==6)throw Error('real entrance');
  const r=act('G',q,c),P=plans.get(r);if(!P)throw Error('missing first true label');
  let g=P.Q?P.G.get(act(...P.Q)):P.g;
  if(g===undefined)throw Error('missing second true label');
  if(g!==null){val+=g===t?b:-1;N[g===t?0:1]++;}
  else{
   while(b)act('Y','0',0);let X=[];
   for(let d of digits)if(act('Y',d,0)){let j=0;while(j<X.length&&act('L',X[j]+d,0)===2)j++;X.splice(j,0,d);}
   if(X.join('')!==t)throw Error('active zero terminal');N[2]++;
  }
 }
 return {q,c,val,N};
}
const U=replay(q,cut),V=replay(peak.q,peak.cut);
if(U.val!==original||V.val!==peak.v)throw Error('exact signed replay');
console.log(JSON.stringify({reference:U,edited:V}));
