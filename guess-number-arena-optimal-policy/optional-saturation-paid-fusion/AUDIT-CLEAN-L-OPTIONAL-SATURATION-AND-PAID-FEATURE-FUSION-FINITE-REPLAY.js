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

function replay(policy){
  ok(Array.isArray(policy)&&same(policy.slice(0,3),["Y","44855",0]),"original baseline literal width-5 feature");
  const {W,byStage}=prefixTargets(), cohort=new Set(W);
  const oldH=new Map,newH=new Map,plain={activeS:0},fused={activeS:0},changes={},skips={n:0,oldPositive:0,oldWrong:0,bothWrong:0,oldZero:0,useTailWidth6:0};
  const escape={};
  function pair(a,r,expected){
    ok(Array.isArray(a)&&same(a.slice(0,3),expected)&&Object.hasOwn(a[3],r),"original real feature transducer");
    return a[3][r];
  }
  function play(t,feature,version,report){
    let b=10,P=new Set,ordinary=true,trace=[],atTail=false,tailStart,tailWidths=[];
    function ask(a,q,c=0){
      const w=q.length;ok(w>=1&&w<=9&&[...q].every(x=>D.includes(x)),"physical width and digits");
      const fee=1+ +P.has(w);
      if(ordinary){ok(b>0&&fee<=b,"priced ordinary query");inc(report,"ordinary");}
      else inc(report,"recovery");
      b=Math.max(0,b-fee);P.add(w);
      let label;
      if(a==="Y"){ok(c===0,"Y no cut");label=Y(t,q);}
      else if(a==="L"){ok(c===0,"L no cut");label=L(t,q);}
      else if(a==="R"){ok(c===0,"R no cut");label=R(t,q);}
      else if(a==="G"){label=G(t,q,c);}
      else throw Error("physical mode");
      if(atTail){trace.push(a+":"+q+":"+c+":"+label);tailWidths.push(w);}
      return label;
    }
    function submit(s){ok(cohort.has(s),"actual legal r4 active S in matched cell");
      report.activeS++;const correct=s===t;
      if(!correct){inc(report,"wrong");inc(report,"score",-1);inc(report.bank,-1);}
      else {inc(report,b>0?"positive":"correctZero");inc(report,"score",b);inc(report.bank,b);}
      return {s,b,correct,signed:correct?b:-1,trace,tailStart,tailWidths};
    }
    ok(ask("Y",ROOT)===4&&ask("Y",PY)===7&&ask("Y",PZ)===4&&b===7&&same([...P].sort(),[7,8,9]),"actual visible starting cell");
    let z,code;
    if(version==="baseline"){
      const y=ask("Y","44855"), l=ask("L","011111");
      code=[y,l];
      const tail=pair(policy,y,["Y","44855",0]);z=pair(tail,l,["L","011111",0]);
    }else{
      const r=ask("L","40414");
      if(r===1){
        const s=ask("Y","888888");ok(s===0||s===6,"actual fused conditional membership");code=[s/6,1];
      }else if(r===2){
        const s=ask("L","808188");ok(s>=1&&s<=3,"actual conditional saturated feature");code=s===1?[2,1]:s===3?[1,2]:[0,2];
      }else{ok(r===3,"actual skip");code=[2,2];}
      z=pair(pair(policy,code[0],["Y","44855",0]),code[1],["L","011111",0]);
    }
    ok(same(code,feature.z),"transport attaches exact same actual decoded feature; no target dependence");
    const H=version==="baseline"?oldH:newH,id=code.join(":");
    if(!H.has(id))H.set(id,[]);H.get(id).push(t);
    tailStart={b,paid:[...P].sort()};
    atTail=true;
    while(Array.isArray(z)){
      const [a,q,c,ket]=z;
      let label;
      if(a==="G"&&q.length===1){ok(c===1,"author stored branch encoding");label=10*ask(a,q,0);inc(report,"unary");}
      else label=ask(a,q,c);
      ok(Object.hasOwn(ket,label),"every true ordinary label has successor");z=ket[label];
    }
    atTail=false;
    if(z===0){
      ordinary=false;
      while(b>0)ask("Y","0");
      // A true zero-balance reconstruction using single-name Y and observed pair order in L.
      const S=[];
      for(const d of D)if(ask("Y",d)){
        let a=0,z=S.length;
        while(a<z){const c=(a+z)>>1;if(ask("L",S[c]+d)===2)a=c+1;else z=c;}
        S.splice(a,0,d);
      }
      const s=S.join("");ok(s===t&&b===0,"actual correct active S after zero recovery");return submit(s);
    }
    return submit(z);
  }
  plain.bank={};fused.bank={};
  for(const t of W){
    const x=rootFeature(t),a=play(t,x,"baseline",plain),b=play(t,x,"fused",fused);
    ok(a.s===b.s&&same(a.trace,b.trace),"the same literal downstream action/label path and S");
    if(x.r===3){
      skips.n++;
      ok(same(a.tailStart,{b:5,paid:[5,6,7,8,9]})&&same(b.tailStart,{b:6,paid:[5,7,8,9]}),"actual skip pays one less before tail");
      if(a.correct&&a.b>0){skips.oldPositive++;ok(b.signed-a.signed===1,"actual old positive gains one");}
      else if(!a.correct){skips.oldWrong++;if(!b.correct)skips.bothWrong++;}
      else skips.oldZero++;
      if(a.tailWidths.includes(6))skips.useTailWidth6++;
    }else ok(same(a.tailStart,b.tailStart)&&a.signed===b.signed,"all matched non-skip banks and masks identical");
    inc(changes,b.signed-a.signed);
    if(b.signed!==a.signed)escape[t]=[a.signed,b.signed];
  }
  ok(oldH.size===6&&[...oldH].every(([id,T])=>same(T,newH.get(id))),"true same full posterior fibres");
  ok(same([plain.score,fused.score,plain.positive,fused.positive,plain.wrong,fused.wrong,plain.correctZero,fused.correctZero,plain.activeS,fused.activeS],
    [584,634,284,284,68,68,8,8,360,360]),"independent exact two policy signed replay");
  ok(same([skips.n,skips.oldPositive,skips.oldWrong,skips.bothWrong,skips.oldZero],[60,50,10,10,0])&&same(changes,{0:310,1:50}),"true pointwise gains");
  return {worlds:W.length,physicalSupportCounts:byStage,plain,fused,changes,skips,changedTargets:escape,
    nativeDelta:fused.score-plain.score,rawDelta:24*(fused.score-plain.score),
    benchmarkIfSamePhysicalShape1076:1076,benchmarkGap:1076-fused.score};
}
const supplied=typeof policy!=="undefined"?policy:JSON.parse(require("node:fs").readFileSync(process.argv[2],"utf8"));
console.log(JSON.stringify(replay(supplied),null,2));

