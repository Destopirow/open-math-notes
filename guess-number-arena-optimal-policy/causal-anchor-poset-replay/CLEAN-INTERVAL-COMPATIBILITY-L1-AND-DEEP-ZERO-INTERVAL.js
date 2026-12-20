'use strict';
const F=[1,1,2,6,24,120,720,5040,40320,362880],D=[...'0123456789'];const assert=(x,s)=>{if(!x)throw Error(s)};
function literalL(q,t){let a=Array(t.length+1).fill(0);for(let d of q){let p=0;for(let i=1;i<=t.length;i++){let t0=a[i];a[i]=d===t[i-1]?p+1:Math.max(a[i],a[i-1]);p=t0;}}return a[t.length];}
function secondY(w,t){return [...w].reduce((z,d)=>z+ +t.includes(d),0);}
function table(q,w){
 let H=Array.from({length:10},()=>Array(w.length+1).fill(0)),work=0;
 const kind=new Set(q),c=D.map(d=>[...w].filter(x=>x===d).length),a=w.length+1;
 function plus(P,J,d){let z=new Map(P);for(let [x,v] of J){let key=x+a+d;z.set(key,(z.get(key)||0)+v);work++;}return z;}
 for(let k=0;k<10;k++){
  const named=D.filter(d=>+d!==k&&kind.has(d)).sort((a,b)=>q.lastIndexOf(a)-q.lastIndexOf(b)),out=D.filter(d=>!kind.has(d)&&+d!==k);
  const I=[new Map([[0,1]])];
  for(let i=0;i<named.length;i++){let j=i,l=q.indexOf(named[i]);while(j>0&&q.lastIndexOf(named[j-1])>=l)j--;I.push(plus(I[i],I[j],c[+named[i]]));}
  let O=new Map([[0,1]]);for(let d of out)O=plus(O,O,c[+d]);
  for(let [x,v]of I.at(-1))if(x>=a)for(let [y,z]of O)if(Math.floor(x/a)+Math.floor(y/a)===k){
   let b=x%a+y%a;assert(b<a,'count overflow');H[k][b]+=v*z*F[k]/F[Math.floor(x/a)];}
 }
 return {H,work};
}
const cases=[['0213041','011245566'],['0123405','123344567']];
let tried=0,A=cases.map(([q,w])=>Array.from({length:10},()=>Array(w.length+1).fill(0)));
function dfs(t,m){
 let k=t.length;if(!(m>>k&1)){tried++;for(let j=0;j<cases.length;j++){let [q,w]=cases[j];if(literalL(q,t)===1)A[j][k][secondY(w,t)]++;}}
 if(k<9)for(let i=0;i<10;i++)if(!(m>>i&1))dfs(t+i,m|1<<i);
}dfs('',0);
let ans=cases.map(([q,w],i)=>{let {H,work}=table(q,w);assert(JSON.stringify(H)===JSON.stringify(A[i]),'exact histogram');return [q,w,work,H.reduce((z,a)=>z+a.reduce((g,n)=>g+n,0),0),H.map((a,k)=>a.reduce((g,n)=>g+n*F[9-k],0)),H];});
assert(tried===986410,'prior');
console.log(JSON.stringify({tried,ans}));
