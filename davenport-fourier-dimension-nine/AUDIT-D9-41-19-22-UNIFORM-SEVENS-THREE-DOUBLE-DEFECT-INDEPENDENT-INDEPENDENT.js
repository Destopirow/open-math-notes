'use strict';
function check(ok,msg){if(!ok)throw Error(msg);}
const V=Array.from({length:16},(_,i)=>i), nonzero=V.slice(1);
function convolution(A){
 const out=Array(16).fill(0);
 for(let i=0;i<16;i++)if(A[i]){
   out[0]+=A[i]**2;
   for(let j=i+1;j<16;j++)if(A[j])out[i^j]+=2*A[i]*A[j];
 }
 return out;
}
function vec(points){
 const A=Array(16).fill(0);for(const t of points)A[t]++;return A;
}
function multiset(limits,need,fn){
 let tmp=[];
 function dfs(i,n){
  if(i===limits.length){if(!n)fn(tmp.slice());return;}
  for(let k=0;k<=Math.min(limits[i],n);k++){tmp[i]=k;dfs(i+1,n-k);}
 }
 dfs(0,need);
}
function subsets(V,k,fn,p=[]){
 if(!k){fn(p);return;}
 for(let i=0;i<=V.length-k;i++)subsets(V.slice(i+1),k-1,fn,p.concat(V[i]));
}
function add(A,B){return A.map((x,i)=>x+B[i]);}
function sub(A,B){return A.map((x,i)=>x-B[i]);}
const nonneg=A=>A.every(x=>x>=0), below=(A,B)=>A.every((x,i)=>x<=B[i]), code=A=>A.join(',');
const B0=[],BZ=[];
multiset(V.map(()=>3),3,B=>{
 const g=convolution(B);B0.push(add(g,B));BZ.push(add(g,V.map(x=>B[x^1])));
});
check(B0.length===816&&BZ.length===816,'real triple mass universe for each role');
function shifted(a0,strictZ){
 let gen=0,passed=0,looseZ=0,marginalPairs=0,matchingChecks=0,hits=0;
 const residuals=new Set(), stages={};
 const ceilZ=strictZ?Math.floor((7-a0)/(2*a0+2)):Math.floor(6/(2*a0+2));
 multiset(nonzero.map(t=>t===1?ceilZ:Math.floor(8/(2*a0+2))),9-a0,rest=>{
  const A=[a0,...rest];gen++;
  if(A[1]>Math.floor((7-a0)/(2*a0+2)))looseZ++;
  const P=convolution(A),R=V.map(x=>8+17*Number(x===0)-Number(x===1)-P[x]-2*A[x]-A[x^1]);
  if(!nonneg(R))return;
  check(A[1]<=Math.floor((7-a0)/(2*a0+2)),'joint true shifted box already enforces A(z) cap');
  passed++;residuals.add(code(R));
  const A1=B0.filter(X=>below(X,R)), A3=BZ.filter(X=>below(X,R));
  marginalPairs+=A1.length*A3.length;
  const F=new Map;for(const Z of A3){const q=code(Z);F.set(q,(F.get(q)||0)+1);}
  for(let i=0;i<A1.length;i++)for(let j=i;j<A1.length;j++){
    const Z=sub(R,add(A1[i],A1[j]));
    if(!nonneg(Z))continue;
    matchingChecks++;hits+=(F.get(code(Z))||0)*(i===j?1:2);
  }
  const key=A1.length+':'+A3.length;stages[key]=(stages[key]||0)+1;
 });
 return {a0,strictZ,ceilZ,gen,passed,looseZ,marginalPairs,matchingChecks,hits,distinct:residuals.size,residuals:[...residuals].sort(),stages};
}
const at1=shifted(1,false),at2=shifted(2,false),strict2=shifted(2,true);
check(at1.gen===138567&&at1.passed===560&&at1.marginalPairs===149184&&at1.hits===0,'A(0)=1 shuffled physical terminal');
check(at2.gen===6435&&at2.passed===8&&at2.marginalPairs===648&&at2.hits===0,'A(0)=2 safe looser author-entry count');
check(strict2.gen===3432&&strict2.passed===8&&strict2.marginalPairs===648&&strict2.hits===0&&strict2.residuals.join(';')===at2.residuals.join(';'),'strict physical z=0 agrees on all survivors');
for(const t of [at1,at2,strict2])delete t.residuals;
function tripleRecord(points){
 check(points.length===3&&new Set(points).size===3,'real role triple');
 let d=0;
 for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)d|=1<<(points[i]^points[j]);
 check(d.toString(2).replaceAll('0','').length===3,'three true unordered pair directions distinct');
 return {points,mask:points.reduce((v,t)=>v|1<<t,0),d};
}
let generated=0,feasible=0,fullUnordered=0,probeCount=0,sol=0,firsts=0;
const cores={};
subsets(nonzero,9,A=>{
 generated++;
 const g=convolution(vec(A));
 const H=V.map((t)=>t===0?0:8-4*Number(A.includes(t))-g[t]);
 if(!nonneg(H))return;
 check(H.every(x=>x%2===0)&&H.reduce((a,b)=>a+b,0)===12,'nonzero residual has six unordered pairs for nine demanded');
 feasible++;
 const need=H.map(x=>x/2),pattern=need.slice(1).sort((a,b)=>a-b).join('');
 cores[pattern]=(cores[pattern]||0)+1;
 const triples=[];
 subsets(A,3,T=>triples.push(tripleRecord(T)));
 const fullMask=A.reduce((b,t)=>b|1<<t,0),byMask=new Map(triples.map(T=>[T.mask,T]));
 // Every real unordered partition has exactly one sorted triple order:
 // a triple containing the least A point, then one containing least remainder, then complement.
 for(const X of triples){
   if(!(X.mask&1<<A[0]))continue;
   const C=fullMask^X.mask,first=31-Math.clz32(C&-C);
   const K=need.map((v,t)=>v-Number(Boolean(X.d&1<<t)));
   const can=nonneg(K);if(can)firsts++;
   for(const Y of triples)if((Y.mask&C)===Y.mask&&(Y.mask&1<<first)){
      fullUnordered++;
      if(!can)continue;
      probeCount++;
      const Z=byMask.get(C^Y.mask);
      check(Z,'every candidate is a disjoint same-A real triple partition');
      if(K.every((v,t)=>v===Number(Boolean(Y.d&1<<t))+Number(Boolean(Z.d&1<<t))))sol++;
   }
 }
});
check(generated===5005&&feasible===280&&fullUnordered===78400&&probeCount===5600&&sol===0,'exact centered triple-role partition exhaustion');
console.log(JSON.stringify({BRoleUniverse:816,at1,at2,strict2,core9:{generated,feasible,fullUnordered,firsts,probeCount,sol,cores}}));
