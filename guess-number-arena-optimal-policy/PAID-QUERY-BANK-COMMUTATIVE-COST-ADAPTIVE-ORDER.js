'use strict';
const A=['Y11267899','Y344555','Y222788','Y1344555','G0','G1','R7161616','G18'];
const X=[...'023456789',...[...'03456789'].flatMap(d=>[d+'1','1'+d])], W=X.map(t=>t.length===1?8:1);
const N=A.length, M=1<<N;
function obs(a,t){const q=a.slice(1);
 if(a[0]==='Y')return [...q].reduce((z,d)=>z+ +t.includes(d),0);
 if(a[0]==='G')return 10*+(q[0]===t[0])+(q.length===2?+(q[1]===t[1]):0);
 if(a[0]==='R')return [...q.slice(1)].reduce((z,_,i)=>z+ +(q.slice(i,i+2)===t),0);
 throw Error('mode');
}
const R=A.map(a=>X.map(t=>obs(a,t)));
const partition=[], stop=[],b=[], ch=[];
function pop(s){let k=0;for(;s;s&=s-1)k++;return k}
for(let s=0;s<M;s++){
 let F=1<<9;
 for(let a=0;a<N;a++)if(s>>a&1)F|=1<<(A[a].length-1);
 b[s]=Math.max(0,9-2*pop(s)+pop(F)-1);
 const D=new Map;
 X.forEach((_,i)=>{let l=R.flatMap((r,a)=>s>>a&1?[r[i]]:[]).join();if(!D.has(l))D.set(l,[]);D.get(l).push(i)});
 partition[s]=[...D.values()];stop[s]=partition[s].map(I=>(b[s]+1)*Math.max(...I.map(i=>W[i]))-I.reduce((x,i)=>x+W[i],0));
}
for(let s=0;s<M;s++){
 ch[s]=Array.from({length:N},(_,a)=>{
  if(s>>a&1)return null;
  let p=partition[s],p2=partition[s|1<<a],inv=[];
  p.forEach((I,j)=>I.forEach(i=>inv[i]=j));
  let ret=p.map(()=>[]);p2.forEach((I,j)=>{if(!I.every(i=>inv[i]===inv[I[0]]))throw Error('refinement');ret[inv[I[0]]].push(j)});return ret;
 });
}
function step(s,a,v){return stop[s].map((x,j)=>Math.max(x,ch[s][a][j].reduce((z,h)=>z+v[h],0)))}
// At zero, compare the ordinary clamped-fee model and an explicit terminal-only control.
function solve(terminalAtZero){
const V=[];
for(let s=M-1;s>=0;s--){
 V[s]=stop[s].slice();
 if(!terminalAtZero||b[s])for(let a=0;a<N;a++)if(!(s>>a&1)){
  let u=step(s,a,V[s|1<<a]); V[s]=V[s].map((v,j)=>Math.max(v,u[j]));
 }
}
let fixed=-Infinity,best,perms=0;
function dfs(s,seq){if(s!==M-1){for(let a=0;a<N;a++)if(!(s>>a&1))dfs(s|1<<a,[...seq,a]);return}
 perms++;let v=stop[s];for(let i=N-1;i>=0;i--){let a=seq[i];s^=1<<a;v=(!terminalAtZero||b[s])?step(s,a,v):stop[s];}
 if(v[0]>fixed){fixed=v[0];best=seq.map(i=>A[i])}
}
dfs(0,[]);
if(V[0][0]!==605||fixed!==552||perms!==40320)throw Error("replay");
return {terminalAtZero, adaptive:V[0][0],fixed,best,perms,fibres:partition.reduce((z,p)=>z+p.length,0),first:A.map((a,i)=>[a,step(0,i,V[1<<i])[0]])};
}
console.log(JSON.stringify([solve(false),solve(true)]));
