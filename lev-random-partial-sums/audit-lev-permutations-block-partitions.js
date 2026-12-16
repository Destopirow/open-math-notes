"use strict";
const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
const bitcount=i=>i===0?0:1+bitcount(i&(i-1));
const fact=x=>x<=1?1:x*fact(x-1);
function test(mods){
 const n=mods.reduce((a,b)=>a*b,1),C=Array.from({length:n},(_,k)=>{
  let x=k;return mods.map(m=>{const a=x%m;x=Math.floor(x/m);return a;});});
 const plus=C.map(p=>C.map(q=>p.reduceRight((s,a,j)=>s*mods[j]+(a+q[j])%mods[j],0)));
 const T=C.reduce((s,_,i)=>plus[s][i],0), full=(1<<n)-1, perms=fact(n);
 const all=Array.from({length:1<<n},(_,i)=>bitcount(i));
 const sa=[0];for(let m=1;m<=full;m++){let b=m&-m;sa[m]=plus[sa[m^b]][31-Math.clz32(b)];}
 let tests=[];
 for(let m=1;m<1<<(n-1);m++)if(all[m]<=3||m===(1<<(n-1))-1) {
  const cuts=[];for(let j=1;j<n;j++)if(m>>(j-1)&1)cuts.push(j);
  const ends=[0,...cuts,n],sizes=cuts.concat(n).map((x,i)=>x-ends[i]);
  const R=sizes.indexOf(Math.max(...sizes));
  tests.push({cuts,sizes,R,observed:new Map()});
 }
 const enc=xs=>xs.reduce((s,x)=>s*n+x,0);
 const X=Array(n), P=Array(n), H=Array(n).fill(0), seenCounts=Array(n).fill(0), np=Array(n+1).fill(0);
 let leaves=0, finalRepeat=0;
 function gen(mask,idx,last) {
  if(idx===n) {
   assert(last===T,"wrong endpoint");
   ++leaves; ++H[P[n-2]]; // S_(n-1)
   let seen=0;for(let j=0;j<n-1;j++)seen|=1<<P[j];
   const k=all[seen], kFull=all[seen|1<<T];
   if(kFull===k)++finalRepeat;
   np[kFull]++;
   for(let x=0;x<n;x++)if(!(seen>>x&1))seenCounts[x]++;
   for(const o of tests){
    const k=enc(o.cuts.map(t=>P[t-1]));
    o.observed.set(k,(o.observed.get(k)||0)+1);
   }
   return;
  }
  for(let x=0;x<n;x++)if(!(mask>>x&1)){
   X[idx]=x; P[idx]=plus[last][x];gen(mask|1<<x,idx+1,P[idx]);
  }
 }
 gen(0,0,0);assert(leaves===perms&&H.every(x=>x===fact(n-1)),"terminal but one uniformity");
 const missingIE=Array(n).fill(perms);
 let leaves2=0, distinctTuples=0, interiorR=0;
 for(const o of tests) {
  const expected=new Map(),ums=[],f=o.sizes.reduce((z,k)=>z*fact(k),1);
  if(o.R>0&&o.R<o.sizes.length-1)++interiorR;
  function genSets(remaining,i) {
   if(i===o.sizes.length-1){
    const us=[...ums,sa[remaining]], seen=[0];
    for(const s of us)seen.push(plus[seen[seen.length-1]][s]);
    assert(seen.at(-1)===T,"partition total");
    ++leaves2;
    const k=enc(seen.slice(1,-1));
    const rest=enc(us.filter((_,j)=>j!==o.R));
    const prev=expected.get(k);
    if(prev)assert(prev.rest===rest,"omitted reservoir not determined");
    expected.set(k,{c:(prev?.c||0)+f,rest});
    return;
   }
   for(let m=remaining;m>0;m=(m-1)&remaining)if(all[m]===o.sizes[i]){
    ums.push(sa[m]);genSets(remaining^m,i+1);ums.pop();
   }
  }
  genSets(full,0);
  assert(expected.size===o.observed.size,"distinct tuple disagreement");
  const r=o.cuts.length,L=o.sizes[o.R]+1; let cc=0;
  const restSeen=new Set();
  for(const [k,v] of expected){
   ++distinctTuples;cc+=v.c;
   assert(!restSeen.has(v.rest),"bad reservoir reconstruction");
   restSeen.add(v.rest);
   assert(o.observed.get(k)===v.c,"distribution mismatch");
   assert(v.c*L**r<=perms,"short-block upper bound");
  }
  assert(cc===perms,"partition total mass");
  // Full inclusion-exclusion from the independent subset partition counts,
  // on cases with all cuts (all numbers of times were enumerated).
  if(n<=5) for(let x=0;x<n;x++) {
   const k=enc(o.cuts.map(()=>x));
   missingIE[x]+=(r%2?-1:1)*(expected.get(k)?.c||0);
  }
 }
 if(n<=5)assert(seenCounts.every((x,j)=>x===missingIE[j]),"full inclusion-exclusion");
 return {group:mods.join("x"),n,T,perms,checkedCutSets:tests.length,interiorR,distinctTuples,blockAssignments:leaves2,
  finalRepeat, expectedNDistinctNumerator:np.reduce((s,x,j)=>s+x*j,0)};
}
const sol=[[4],[2,2],[5],[6],[7],[8],[2,4],[2,2,2]].map(test);
let signChecks=0;
for(let ch=1;ch<16;ch++)for(let m=0;m<1<<16;m++){
 const n=16-bitcount(m);if(n<12)continue;
 const p=Array.from({length:16},(_,a)=>a).filter(a=>!(m>>a&1)&&bitcount(ch&a)%2===0).length,q=n-p;
 const v=p*(p-1)+q*(q-1);
 assert(4*v<=3*n*(n-1),"two-torsion expected switch contraction");++signChecks;
}
console.log({sol,orderTwoConditionalSignChecks:signChecks});
