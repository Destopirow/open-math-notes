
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

const q='012749',b=7,paid=896,used=paid|1<<q.length,f=1+(paid>>q.length&1),bb=b-f;
const opt=[['Y','459',0],['L','012749',0],['R','012749',0],['G','459012',3],['L','79120',0],['R','14720',0]];
for(let x of digits)opt.push(['G',x,0]);
const A=opt.map(Q=>{
 const C=new Map,r=W.map(t=>{let s=score(t,...Q);if(!C.has(s))C.set(s,C.size);return C.get(s);});
 let width=Q[1].length,c=1+(used>>width&1);
 return {Q,r,a:C.size,c};
});
const tape=new Map;
for(let i=0;i<W.length;i++)for(let l=2;l<=W[i].length;l++)for(let j=0;j+l<=W[i].length;j++){
 const z=W[i].slice(j,j+l);if(!tape.has(z))tape.set(z,[]);tape.get(z).push(i);
}
const sig=W.map(t=>score(t,'R',q,0));
function val(r){
 const H=new Map;
 for(let i=0;i<W.length;i++){
  if(!H.has(r[i]))H.set(r[i],[]);H.get(r[i]).push(i);
 }
 let v=0;
 for(let I of H.values()){
  let z=Math.max(0,bb+1-I.length);
  for(let Q of A){
   const b0=bb-Q.c;if(b0<=0)continue;
   let C=new Uint16Array(Q.a);
   for(let i of I)C[Q.r[i]]++;
   let s=0;for(let n of C)if(n)s+=Math.max(0,b0+1-n);
   z=Math.max(z,s);
  }
  v+=z;
 }
 return v;
}
let orig=val(sig),best={v:orig,q},tested=0,editLoads=0;
for(let j=0;j<q.length;j++)for(let x of digits)if(x!==q[j]){
 const Q=q.slice(0,j)+x+q.slice(j+1),d=new Map;
 for(let l=2;l<=q.length;l++)for(let h=Math.max(0,j-l+1);h<=j&&h+l<=q.length;h++){
  let a=q.slice(h,h+l),b=Q.slice(h,h+l),c=1<<(4*(l-2));
  for(let i of tape.get(a)??[])d.set(i,(d.get(i)??0)-c);
  for(let i of tape.get(b)??[])d.set(i,(d.get(i)??0)+c);
 }
 const w=sig.map((v,i)=>v+(d.get(i)??0));
 if(w.some((z,i)=>z!==score(W[i],'R',Q,0)))throw Error('window edit disagrees with literal R');
 const v=val(w);if(v>best.v)best={v,q:Q,c:0};
 tested++;editLoads+=d.size;
}
console.log(JSON.stringify({n:W.length,b,paid,f,tested,original:orig,best,editLoads,second:A.length}));
function replay(q,c){
 const H=new Map;
 for(let t of W){const r=score(t,'R',q,c);if(!H.has(r))H.set(r,[]);H.get(r).push(t);}
 const plans=new Map;
 const terminal=(A,b)=>Math.max(0,b+1-A.length);
 for(let [r,S] of H){
  let P={v:terminal(S,bb),g:terminal(S,bb)?S[0]:null};
  for(let Q of opt){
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
  const r=act('R',q,c),P=plans.get(r);if(!P)throw Error('missing first true label');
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
const U=replay(q,0),V=replay(best.q,0);
if(U.val!==orig||V.val!==best.v)throw Error('exact signed replay');
console.log(JSON.stringify({reference:U,edited:V}));
