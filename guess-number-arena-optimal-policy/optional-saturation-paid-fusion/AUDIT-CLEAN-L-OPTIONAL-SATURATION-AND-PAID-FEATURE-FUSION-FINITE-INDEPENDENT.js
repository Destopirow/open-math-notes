"use strict";
const D="0123456789",ROOT="023456789",PY="1111223",PZ="00006675";
function ok(x,s){if(!x)throw Error(s);}
function same(a,b){return JSON.stringify(a)===JSON.stringify(b);}
function wp(x){let z=0;for(;x;x&=x-1)z++;return z;}
function inc(a,i,d=1){a[i]=(a[i]??0)+d;}
function comb(pool,n,visit,p=[],start=0){
  if(!n){visit(p);return;}
  for(let i=start;i<=pool.length-n;i++)comb(pool,n-1,visit,p.concat(pool[i]),i+1);
}
function perm(S,visit){
  const A=S.slice();
  function f(i){if(i===A.length){visit(A.join(""));return;}
    for(let j=i;j<A.length;j++){[A[i],A[j]]=[A[j],A[i]];f(i+1);[A[i],A[j]]=[A[j],A[i]];}
  }f(0);
}
function Y(t,w){let z=0;for(const c of w)z+=+t.includes(c);return z;}
function L(t,w){
  const at=new Map([...t].map((x,i)=>[x,i])), tails=[];
  for(const d of w){const i=at.get(d);if(i===undefined)continue;
    let j=0;while(j<tails.length&&tails[j]<i)j++;tails[j]=i;}
  return tails.length;
}
function G(t,w,c){
  if(w.length===1){ok(c===0,"literal unary G has no cut");return +t.startsWith(w);}
  ok(c>0&&c<w.length,"G interior cut");
  let a=0,b=0;for(let i=0;i<w.length;i++)if(t[i]===w[i]){if(i<c)a++;else b++;}
  return 10*a+b;
}
function R(t,w){
  const at=new Map([...t].map((x,i)=>[x,i]));
  let label=0;
  for(let len=w.length;len>=2;len--){
    let count=0;
    for(let i=0;i+len<=w.length;i++){
      const p=at.get(w[i]);if(p===undefined)continue;
      let j=1;while(j<len&&at.get(w[i+j])===p+j)j++;if(j===len)count++;
    }
    label=16*label+count;
  }
  return label;
}
function prefixTargets(){
  const W=[],byStage=[0,0,0];
  for(const k of [4,5]){
    const v=[...D].filter(x=>x!=="1"&&x!==String(k));
    comb(v,4,S=>{
      const s=k===4?S:S.concat("1"),named=s.join("");
      if(Y(named,ROOT)!==4)return;byStage[0]++;
      if(Y(named,PY)!==7)return;byStage[1]++;
      if(Y(named,PZ)!==4)return;byStage[2]++;
      ok(k===5&&[..."0123"].every(x=>s.includes(x))&&s.filter(x=>"489".includes(x)).length===1,"true three-stage cell core+one");
      perm(s,t=>W.push(t));
    });
  }
  W.sort();
  ok(W.length===360&&new Set(W).size===360,"true r4 360 cohort");
  return {W,byStage};
}
function rootFeature(t){
  const option=[...t].find(d=>"489".includes(d)),normal=t.indexOf("0")<t.indexOf("1");
  const y=Y(t,"44855"), l=L(t,"011111");
  const r=L(t,"40414");
  let s=null, z;
  if(r===1){
    s=Y(t,"888888");z=[s===6?1:0,1];
  }else if(r===2){
    s=L(t,"808188");z=s===1?[2,1]:s===3?[1,2]:[0,2];
  }else{
    ok(r===3,"every actual fused first reply legal");z=[2,2];
  }
  ok(y===({"4":2,"8":1,"9":0}[option])&&l===(normal?2:1)&&same(z,[y,l]),"literal posterior from feature transport");
  return {option,normal,y,l,r,s,z};
}
function mainHead(){
  const {W,byStage}=prefixTargets(),B=new Map,C=new Map;
  const labels={};let skips=0;
  for(const t of W){
    const x=rootFeature(t), index=x.y+":"+x.l,index2=x.z.join(":");
    if(!B.has(index))B.set(index,[]);B.get(index).push(t);
    if(!C.has(index2))C.set(index2,[]);C.get(index2).push(t);
    inc(labels,x.r+"/"+(x.s??"skip"));if(x.r===3)skips++;
  }
  ok([...B].every(([id,T])=>same(T,C.get(id)))&&B.size===6&&[...B.values()].every(t=>t.length===60)
    &&skips===60,"same literal posterior, same six 60-atom cells");
  return {worlds:W.length,byStage,labels,skips,featureSizes:[...B].map(([k,t])=>[k,t.length]),
    priming:{widths:[9,7,8],fees:[1,1,1],bank:7},matched:{widths:[5,6],fees:[1,1],bank:5},
    skip:{widths:[5],fees:[1],bank:6}};
}

function finiteLanguage(c,r,h){
  const core=[...D.slice(0,c)],extras=[...D.slice(c,c+r)],alph=core.concat(extras),p=core.join("");
  const positives=[], forbidden=new Set, words=new Set([""]);
  let checks=0;
  function sub(t,k){const v=[];comb([...t],k,s=>v.push(s.join("")));return v;}
  function insert(w){for(let j=w.length;j>0;j--)words.add(w.slice(0,j));}
  for(let n=0;n<=h;n++)comb(extras,n,S=>{
    perm(core.concat(S),t=>{
      const v=L([...t].filter(d=>core.includes(d)).join(""),p)+S.length;
      const req=sub(t,v);
      for(const q of req)insert(q);
      for(const q of sub(t,v+1)){forbidden.add(q);insert(q);}
      positives.push(req);checks++;
    });
  });
  const a=[...words], bs=new Map(a.map((q,i)=>[q,1n<<BigInt(i)]));
  const tests=[...new Set(positives.map(U=>U.reduce((m,x)=>m|bs.get(x),0n)))];
  const forbid=[...forbidden].reduce((m,x)=>m|bs.get(x),0n);
  const transfers=alph.map(d=>a.filter(x=>x.endsWith(d)).map(x=>[bs.get(x.slice(0,-1)),bs.get(x)]));
  const Q=[{m:1n,q:""}], seen=new Set([1n]);let dead=0;
  for(let i=0;i<Q.length;i++){
    const {m,q}=Q[i];
    if(tests.every(s=>(m&s)!==0n)){
      for(let z=0;z<=h;z++)comb(extras,z,S=>perm(core.concat(S),t=>{
        const want=L([...t].filter(d=>core.includes(d)).join(""),p)+z;
        ok(L(t,q)===want,"BFS witness over all relevant placements and ranks");
      }));
      return {c,r,h,min:q.length,word:q,states:Q.length,visited:i+1,prunedForbidden:dead,
        trueProjectionCases:checks,mandatorySetTests:tests.length,forbiddenSubsequences:forbidden.size};
    }
    for(let d=0;d<alph.length;d++){
      let m2=m;
      for(const [x,y] of transfers[d])if((x&m)!==0n)m2|=y;
      if((m2&forbid)!==0n){dead++;continue;}
      if(!seen.has(m2)){seen.add(m2);Q.push({m:m2,q:q+alph[d]});}
    }
  }
  throw Error("no query of any width");
}
function tariff(n){
  const types=[...D.slice(2,n+2)], all=(1<<(2*n))-1, probes=[];
  for(let w=0;w<1<<n;w++){
    const k=wp(w);if(k>3)continue;
    const B=types.filter((d,i)=>w>>i&1).join("");
    for(let rev=0;rev<2;rev++){
      const p=rev?"10":"01",q=B?p[0]+B+p+B:p;
      // For a nonempty B this is a B a b B; all lengths from this minimum pad at the last letter.
      const m=k===0?2:3+2*k;
      ok(q.length===m,"actual saturation word width");
      const masks=[0,0,0,0];let labels=0;
      for(let type=0;type<n;type++)for(let o=0;o<2;o++){
        const core=o===1?"01":"10",d=types[type], lab=L(core+d,q),expect=1+(o^rev)+Number((w>>type&1)===1);
        for(let j=0;j<=2;j++){
          const t=core.slice(0,j)+d+core.slice(j);
          ok(L(t,q)===lab,"saturated feature code true for all positions");
          for(let width=m;width<=9;width++)ok(L(t,q+q.at(-1).repeat(width-m))===lab,"actual true padding");
        }
        ok(lab===expect,"physical sensor outcome");
        masks[lab]|=1<<(2*type+o);labels++;
      }
      ok(labels===2*n,"physical feature input");
      probes.push({w,rev,m,masks:masks.slice(1)});
    }
  }
  const memo=new Map;
  function canon(M){
    const t=Array(4).fill(0);
    for(let i=0;i<n;i++)t[M>>(2*i)&3]++;
    let a=0,turn=0;
    for(let j=1;j<4;j++)for(let k=0;k<t[j];k++)a|=j<<(2*turn++);
    return [a,(1<<turn)-1];
  }
  function solve(X,p){
    const size=wp(X);
    if(size<2)return [0,0];
    const [S,live]=canon(X), key=S*1024+p, got=memo.get(key);if(got)return got;
    let worst=Infinity,total=Infinity;
    for(const {w,m,masks} of probes){
      if(w&~live)continue;
      const children=masks.map(x=>S&x).filter(Boolean);
      if(children.length<=1)continue;
      for(let width=m;width<=9;width++){
        const fee=1+(p>>width&1), P=p|(1<<width);
        let a=0,b=fee*size;
        for(const z of children){const f=solve(z,P);a=Math.max(a,f[0]);b+=f[1];}
        worst=Math.min(worst,a+fee);total=Math.min(total,b);
      }
    }
    ok(Number.isFinite(worst)&&Number.isFinite(total),"restricted feature palette always distinguishable");
    const result=[worst,total];memo.set(key,result);return result;
  }
  const r=solve(all,(1<<7)|(1<<8)|(1<<9));
  return {n,worst:r[0],sum:r[1],average:r[1]+"/"+2*n,states:memo.size,physicalProbes:probes.length};
}
function finiteMath(){
  const language=[[2,1,1],[2,2,1],[2,3,1],[2,2,2],[3,2,1]].map(a=>finiteLanguage(...a));
  ok(same(language.map(x=>x.min),[5,7,9,10,9]),"constrained minima preserve the full exact L language");
  const fees=Array.from({length:6},(_,i)=>tariff(i+2));
  ok(same(fees.map(x=>x.worst),[2,2,4,4,5,5])&&same(fees.map(x=>x.sum),[6,11,23,36,49,65]),"exact worst and independent summed optimal restricted tariffs");
  return {language,fees};
}

console.log(JSON.stringify({head:mainHead(),math:finiteMath()},null,2));
