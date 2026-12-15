'use strict';
// Finite deterministic audit. Average exactly over all erasure masks with q=1/3.
// For a fixed original order, independent inclusion-exclusion gives P(no delay).
const ok=(a,msg)=>{if(!a)throw Error(msg);};
function subsets(n,k,lo=0,cur=[]){
  if(!k)return [cur];
  const out=[];for(let i=lo;i<=n-k;i++)out.push(...subsets(n,k-1,i+1,[...cur,i]));return out;
}
const n=5,d=2,F=subsets(n,d),S=subsets(n,d+1),B=F.length,M=S.length;
const full=(1<<M)-1,faceFull=(1<<B)-1;
const cover=S.map(z=>F.reduce((s,f,j)=>f.every(v=>z.includes(v))?s|(1<<j):s,0));
const coface=F.map((_,j)=>cover.reduce((m,u,i)=>u&(1<<j)?m|(1<<i):m,0));
const pop=Array.from({length:1<<M},(_,i)=>i.toString(2).replace(/0/g,'').length);
// Uniform original labels are represented here by concrete distinct rational choices U=(rank)/(M+1).
let seed=317;
function order(){
  const perm=S.map((_,i)=>i);
  for(let i=M-1;i>0;i--){
    seed=(Math.imul(seed,1664525)+1013904223)>>>0;let j=seed%(i+1);
    [perm[i],perm[j]]=[perm[j],perm[i]];
  }
  return perm;
}
let decomp=0, path=0, finiteLate=0, same=0, IE=0,relabel=0;
for(let rep=0;rep<24;rep++){
  const perm=order();
  const ranks=[];perm.forEach((v,i)=>ranks[v]=i+1);
  const first=coface.map(m=>Math.min(...perm.filter(i=>(m>>i)&1).map(i=>ranks[i])));
  const T=Math.max(...first);
  let hit=perm.slice(0,T).reduce((z,i)=>z|(1<<i),0),exactSame=0n;
  for(let keep=0;keep<=full;keep++){
    let used=0,covered=0,firstStage=Infinity,mAtT=0,coveredAtT=0;
    for(let j=0;j<M;j++){
      const i=perm[j];
      if((keep>>i)&1){
        used|=1<<i;covered|=cover[i];
        if(covered===faceFull&&firstStage===Infinity)firstStage=j+1;
      }
      if(j+1===T){mAtT=used;coveredAtT=covered;}
      // At cutoff U=(j+1)/(M+1), compare V<=2U/3 using integer numerators.
      let viaV=0;
      for(let k=0;k<M;k++){
        const V=((keep>>k)&1)?2*ranks[k]:2*(M+1)+ranks[k];
        if(V<=2*(j+1))viaV|=1<<k;
      }
      ok(viaV===used,'retained filtration is not the rescaled prefix');relabel++;
    }
    ok(mAtT===(hit&keep),'deletion at original hit differs from retained state');
    const firstRet=coface.map(m=>Math.min(...perm.filter(i=>((m&keep)>>i)&1).map(i=>ranks[i])));
    const T2=Math.max(...firstRet);
    ok(T2===firstStage&&(T2===T)===(coveredAtT===faceFull),'exact stopping equality');
    path++;if(T2===T){same++;exactSame+=2n**BigInt(pop[keep]);}
    if(T2>T&&Number.isFinite(T2))finiteLate++;
    for(let K=1;K<T;K++){
      let good=true, Z=-Infinity;
      for(let j=0;j<B;j++){
        if(first[j]<=K)Z=Math.max(Z,firstRet[j]);
        else if(first[j]!==firstRet[j])good=false;
      }
      if(good){
        ok(T2===Math.max(T,Z)&&(T2===T)===(Z<=T),'early/late identity');
        decomp++;
      }
    }
  }
  let byIE=0n;
  for(let bad=0;bad<=faceFull;bad++){
    let force=0;
    for(let j=0;j<B;j++)if((bad>>j)&1)force|=coface[j]&hit;
    // P(all these potential cofaces are erased) = 3^{-pop(force)}.
    byIE+=(pop[bad]%2?-1n:1n)*3n**BigInt(M-pop[force]);
  }
  ok(byIE===exactSame,'exact P(no delay) inclusion-exclusion denominator 3^M');
  IE++;
}
console.log({path,relabel,decomp,IE,same,finiteLate});

// Show the topo event isn't deterministically the no-isolate event in small n:
// over Q a connected 1-skeleton with B edges has cycle dimension B-(n-1).
// If fewer than that many triangles cover all edges, H^1(Q) is nonzero.
let witness=null;
for(let m=0;m<=full;m++){
  if(pop[m]>=B-(n-1))continue;
  let u=0;for(let i=0;i<M;i++)if((m>>i)&1)u|=cover[i];
  if(u===faceFull){witness=S.filter((_,i)=>(m>>i)&1);break;}
}
ok(witness!==null,'small example of no isolated faces but nonzero H^1 absent');
console.log({witness,oneCycleRank:B-(n-1),cohomologyRankAtLeast:B-(n-1)-witness.length});
