'use strict';
// Independent finite checks, Node >=18. These do not replace the general proof.
const assert = require('node:assert/strict');
const bit = (x,i) => x >>> i & 1;
function count(x){let t=0;while(x){x&=x-1;t++;}return t;}
function update(nbr,f,seed,n){
 let out=0;
 for(let v=0;v<n;v++){
  const before=bit(seed,v), degree=count(nbr[v]);
  const ones=count(nbr[v]&seed), opp=before?degree-ones:ones;
  const after=opp>=f[v]?1-before:before;
  out|=after<<v;
 }
 return out;
}
function encoded(nbr,f,seed,n){
 for(let v=0;v<n;v++){
  const a=2*f[v]-count(nbr[v])-1;
  if(count(nbr[v]&seed)+a*bit(seed,v)<f[v])return false;
 }
 return true;
}
let arbitraryGraphs=0,thresholdVectors=0,transitionTests=0;
for(let n=1;n<=4;n++){
 const edges=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)edges.push([i,j]);
 for(let g=0;g<1<<edges.length;g++){
  arbitraryGraphs++;const nbr=Array(n).fill(0), f=Array(n);
  for(let j=0;j<edges.length;j++)if(bit(g,j)){
   const [u,v]=edges[j];nbr[u]|=1<<v;nbr[v]|=1<<u;
  }
  function thresholds(v){
   if(v<n){for(let z=1;z<=count(nbr[v])+1;z++){f[v]=z;thresholds(v+1);}return;}
   thresholdVectors++;
   for(let s=0;s<1<<n;s++){
    transitionTests++;
    assert.equal(update(nbr,f,s,n)===(1<<n)-1, encoded(nbr,f,s,n));
   }
  }
  thresholds(0);
 }
}
function lower(U,sets,t){
 const V=[],nbr=[],f=[],E=[];
 function vx(side){const x=V.length;V.push(side);nbr.push(0);return x;}
 function edge(v,w){
  assert.notEqual(V[v],V[w]);assert.equal(bit(nbr[v],w),0);
  nbr[v]|=1<<w;nbr[w]|=1<<v;E.push([v,w]);
 }
 const lists=Array.from({length:U},(_,j)=>sets.flatMap((a,i)=>bit(a,j)?[i]:[]));
 const left=Array.from({length:1+Math.max(...sets.map(count))},()=>vx(0));
 const right=Array.from({length:Math.max(...lists.map(x=>x.length))},()=>vx(1));
 const bank=[...left,...right],b=bank.length;
 for(const x of left)edge(x,right[0]);
 for(const y of right.slice(1))edge(left[0],y);
 const leaves=bank.map(v=>{const u=vx(1-V[v]);edge(v,u);f[u]=1;return u;});
 const copies=[];
 for(let j=0;j<t;j++){
  const ev=lists.map(()=>vx(0)),ov=sets.map(()=>vx(1)),dv=lists.map(()=>vx(1));
  for(let e=0;e<U;e++){
   edge(ev[e],dv[e]);
   for(const i of lists[e])edge(ev[e],ov[i]);
   for(let r=0;r<lists[e].length;r++)edge(ev[e],right[r]);
   f[ev[e]]=1+lists[e].length;
  }
  const d=[...sets.map(count),...lists.map(()=>1)];
  const av=[...ov,...dv];
  for(let p=0;p<av.length;p++){
   for(let s=0;s<=d[p];s++)edge(av[p],left[s]);f[av[p]]=d[p]+1;
  }
  copies.push({ev,ov,dv});
 }
 for(const v of bank)f[v]=count(nbr[v]);
 const n=V.length, all=(1<<n)-1;
 assert.ok(n<30);
 assert.ok(nbr.every((x,v)=>1<=f[v]&&f[v]<=count(x)&&2*f[v]>=count(x)+1));
 let reach=1;for(;;){let k=reach;for(let v=0;v<n;v++)if(bit(reach,v))k|=nbr[v];if(k===reach)break;reach=k;}
 assert.equal(reach,all);
 let optimum=999,scOpt=999,scW;
 for(let s=0;s<1<<sets.length;s++){
  let union=0;for(let i=0;i<sets.length;i++)if(bit(s,i))union|=sets[i];
  if(union===(1<<U)-1&&count(s)<scOpt){scOpt=count(s);scW=s;}
 }
 const forced=bank.reduce((m,v)=>m|1<<v,0);
 let witness=forced;
 for(const X of copies)for(let i=0;i<sets.length;i++)if(bit(scW,i))witness|=1<<X.ov[i];
 assert.equal(update(nbr,f,witness,n),all);
 assert.equal(count(witness),b+t*scOpt);
 let feasible=0;
 for(let s=0;s<=all;s++)if(update(nbr,f,s,n)===all){
  feasible++;const sz=count(s);optimum=Math.min(optimum,sz);
  assert.equal(s&forced,forced);
  assert.equal(update(nbr,f,s & ~copies.flatMap(x=>x.ev).reduce((a,v)=>a|1<<v,0),n),all);
  const decoded=[];
  for(const X of copies){
   let m=0, sel=0;for(let i=0;i<sets.length;i++)if(bit(s,X.ov[i])){m|=1<<i;sel++;}
   for(let j=0;j<U;j++)if(bit(s,X.dv[j])){m|=1<<lists[j][0];sel++;}
   let cover=0;for(let i=0;i<sets.length;i++)if(bit(m,i))cover|=sets[i];
   assert.equal(cover,(1<<U)-1);assert.ok(count(m)<=sel);
   decoded.push(count(m));
  }
  assert.ok(Math.min(...decoded)<=Math.floor((sz-b)/t));
 }
 assert.equal(optimum,b+t*scOpt);
 return {U,sets,t,n,edges:E.length,bank:b,scOpt,optimum,feasible};
}
const fixtures=[lower(1,[1],1),lower(1,[1],2),lower(2,[1,2],1),lower(2,[1,2],2),lower(2,[3],1),lower(2,[1,3],1),lower(2,[2,3],1),lower(2,[1,2,3],1)];
console.log(JSON.stringify({arbitraryGraphs,thresholdVectors,transitionTests,fixtures,seedChecks:fixtures.reduce((a,x)=>a+2**x.n,0)}));
