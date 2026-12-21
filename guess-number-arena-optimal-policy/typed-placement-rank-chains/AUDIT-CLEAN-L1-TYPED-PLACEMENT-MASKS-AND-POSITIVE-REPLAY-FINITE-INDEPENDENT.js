"use strict";
const D="0123456789",F=[1],LROOT="1234567",OUTQ="08899999",PACK=["122777777","355","4666"],OUT_NAMES="089";
for(let k=1;k<=10;k++)F[k]=k*F[k-1];
function ok(a,s){if(!a)throw Error(s);}
function same(a,b){return JSON.stringify(a)===JSON.stringify(b);}
function names(v){return [...D].filter((x,i)=>v>>i&1);}
function size(v){let r=0;for(;v;v&=v-1)r++;return r;}
function perm(S,v){
 const a=S.slice();
 function f(i){if(i===a.length){v(a.join(""));return;}
   for(let j=i;j<a.length;j++){[a[i],a[j]]=[a[j],a[i]];f(i+1);[a[i],a[j]]=[a[j],a[i]];}
 }f(0);
}
function Y(t,Q){let a=0;for(const x of Q)a+=+t.includes(x);return a;}
function G(t,Q,c){
 if(Q.length===1){ok(c===0,"physical unary scalar with no cut");return +t.startsWith(Q);}
 ok(c>0&&c<Q.length,"real strict cut");
 let a=0,b=0;for(let i=0;i<Q.length;i++)if(t[i]===Q[i]){if(i<c)a++;else b++;}return [a,b];
}
function L(t,Q){
 const row=[];
 for(const a of Q){const i=t.indexOf(a);if(i<0)continue;let j=0;while(j<row.length&&row[j]<i)j++;row[j]=i;}
 return row.length;
}
function R(t,Q){
 const counts=[];
 for(let len=Q.length;len>=2;len--){
   let n=0;for(let j=0;j+len<=Q.length;j++)n+=+t.includes(Q.slice(j,j+len));counts.push(n);
 }
 return counts;
}
function bank(t){
 let b=10,m=0,n=0;
 function ask(mode,q,c=0){
   ok(q.length>=1&&q.length<=9&&[...q].every(d=>D.includes(d)),"legal word/width");
   const bit=1<<q.length,fee=1+ +Boolean(m&bit);b=Math.max(0,b-fee);m|=bit;n++;
   if(mode==="L"){ok(c===0,"L no cut");return L(t,q);}
   if(mode==="Y"){ok(c===0,"Y no cut");return Y(t,q);}
   if(mode==="G")return G(t,q,c);
   if(mode==="R"){ok(c===0,"R no cut");return R(t,q);}
   throw Error("illegal mode");
 }
 return {ask,state:()=>({b,m,n}),submit:s=>s===t?b:-1};
}
function rootWorlds(){
 const live=[],sup=[],rCount=Array(8).fill(0),rWeight=Array(8).fill(0);
 let total=0,totalW=0,oneFormula=0;
 for(let m=0;m<1024;m++){
   const k=size(m);if(k>9||m>>k&1)continue;
   const S=names(m),inside=S.filter(x=>LROOT.includes(x)),w=F[9-k],n=F[k];
   if(inside.length){sup.push(S.join(""));oneFormula+=F[k]/F[inside.length];}
   perm(S,t=>{
     total++;totalW+=w;
     const r=L(t,LROOT);rCount[r]++;rWeight[r]+=w;
     if(r===1){
       const cw=[...t].filter(x=>LROOT.includes(x)).join("");
       ok(cw===[...inside].reverse().join(""),"actual root proves exactly this chain only");
       live.push({t,k,w,S:S.join("")});
     }
   });
 }
 ok(total===986410&&totalW===3628800&&live.length===11856&&oneFormula===11856&&rWeight[1]===888432,"true complete physical root census");
 return {live,sup,total,totalW,rCount,rWeight,oneFormula};
}
function router(supports){
 const A=new Map;
 for(const S of supports){
   const code=Y(S,OUTQ);
   if(!A.has(code))A.set(code,[]);
   A.get(code).push(S);
 }
 for(const v of A.values()){
   const out=v[0].split("").filter(x=>OUT_NAMES.includes(x)).join("");
   ok(v.every(S=>[...S].filter(x=>OUT_NAMES.includes(x)).join("")===out),"visible first Y proves true outsider membership");
 }
 return A;
}
function route(t,A,B){
 ok(B.ask("L",LROOT)===1&&B.state().b===9,"first real width7");
 const z=B.ask("Y",OUTQ);ok(B.state().b===8&&B.state().m===((1<<7)|(1<<8)),"fresh outsider width8");
 let S=A.get(z).slice(),head=0;
 while(S.length>1&&head<PACK.length){
   const q=PACK[head++],r=B.ask("Y",q);
   S=S.filter(u=>Y(u,q)===r);
 }
 ok(S.length===1&&S[0]===[...t].sort().join(""),"actual common observed replies prove support before placement");
 const {b,m}=B.state(),outside=[...S[0]].filter(x=>OUT_NAMES.includes(x)),
 chain=[...S[0]].filter(x=>LROOT.includes(x)).reverse().join(""),
 key=[S[0].length,outside.length,b,m].join(":");
 return {z,S:S[0],outside,chain,key,head};
}
function assignments(a,allowed){
 const out=[];
 function f(i,P,used){
   if(i===a){out.push(P.slice());return;}
   for(const v of allowed[i])if(!(used>>v&1)){P.push(v);f(i+1,P,used|1<<v);P.pop();}
 }
 f(0,[],0);return out;
}
function resultWord(pos,outs,chain){
 const L=Array(outs.length+chain.length).fill(null);
 for(let i=0;i<outs.length;i++)L[pos[i]]=outs[i];
 let j=0;return L.map(d=>d===null?chain[j++]:d).join("");
}

function replayRoots(data){
  const W=rootWorlds(),A=router(W.sup),stats=[];
  const opts=data.map(o=>o.templates);
  ok(data.length===2&&!data[0].mix&&data[1].mix,"matched stored clean own variants");
  let endpoint={gainWorlds:0,lossWorlds:0,equalWorlds:0};
  const keyCounts={},unsupported=new Set();
  for(let mode=0;mode<2;mode++)stats.push({n:0,W:0,v:0,pos:0,zero:0,wrong:0,activeS:0,
    ordinary:0,recover:0,unary:0,outsiderRows:Array.from({length:9},()=>({n:0,W:0,v:0,pos:0,zero:0,wrong:0,recover:0}))});
  for(const {t,w} of W.live){
    const banks=[bank(t),bank(t)],answer=[];
    const rt=route(t,A,banks[0]);
    ok(same(rt,route(t,A,banks[1]))&&same(banks[0].state(),banks[1].state()),"paired strategies same actual membership, fees, posterior");
    keyCounts[rt.key]=(keyCounts[rt.key]??0)+1;
    for(let mode=0;mode<2;mode++){
      const p=stats[mode],row=p.outsiderRows[rt.z],B=banks[mode];
      let z=opts[mode][rt.key],n=0;
      ok(z!==undefined,"actual placement tail template for every real typed state");
      while(Array.isArray(z)){
        const [j,l,w,c,next]=z,asked=rt.outside[j].repeat(c)+rt.outside[l].repeat(w-c);
        ok(j>=0&&j<rt.outside.length&&l>=0&&l<rt.outside.length&&w===asked.length&&(mode||j===l),"two-block physical alphabet, width and mode");
        const before=B.state(), fee=1+ +Boolean(before.m>>w&1);
        ok(before.b>fee,"placement action truth: physical reuse charged and strictly positive suffix bank");
        const r=w===1?B.ask("G",asked):B.ask("G",asked,c);
        if(w===1)p.unary++;
        let enc;
        if(mode)enc=w===1?r:r[0]+2*r[1];
        else enc=w===1?r?0:2:r[0]?0:r[1]?1:2;
        ok(Object.hasOwn(next,enc)&&B.state().b===before.b-fee,"actual counted G reply has true child");
        z=next[enc];n++;
      }
      p.ordinary+=B.state().n;
      let s;
      if(z===0){
        const q0=B.state().n;
        while(B.state().b>0)B.ask("Y","0");
        const eligible=[...D].filter(x=>B.ask("Y",x)!==0),order=[];
        for(const x of eligible){
          let j=0;while(j<order.length){
            // Reverse the comparison wording relative to the proposer;
            // it gives the same order and the same number of real L calls.
            if(B.ask("L",x+order[j])===2)break;j++;
          }
          order.splice(j,0,x);
        }
        s=order.join("");
        const rec=B.state().n-q0;p.recover+=rec;row.recover+=rec;
        ok(B.state().b===0,"actual zero recovery bank");
      }else{
        ok(z&&z.pos&&z.pos.length===rt.outside.length&&new Set(z.pos).size===z.pos.length&&
          z.pos.every(i=>i>=0&&i<rt.S.length),"true known-outside placement terminal");
        s=resultWord(z.pos,rt.outside,rt.chain);
      }
      const signed=B.submit(s);
      p.activeS++;
      for(const q of [p,row]){
        q.n++;q.W+=w;q.v+=signed*w;
        if(signed>0)q.pos++;else if(signed===0)q.zero++;else q.wrong++;
      }
      answer.push(signed);
    }
    const change=answer[1]-answer[0];
    if(change>0)endpoint.gainWorlds++;else if(change<0)endpoint.lossWorlds++;else endpoint.equalWorlds++;
  }
  const short=stats.map(x=>[x.n,x.W,x.v,x.pos,x.zero,x.wrong,x.activeS,x.recover]);
  ok(same(short,[[11856,888432,3404102,5006,6850,0,11856,148567],[11856,888432,3595130,7785,4071,0,11856,92266]]),"independent full actual paid branch replay");
  const delta=stats[1].outsiderRows.map((x,j)=>x.v-stats[0].outsiderRows[j].v);
  ok(same(delta,[0,0,0,46732,0,0,47074,46704,50518]),"independent true per outsider replay");
  ok(R("89","8").length===0,"physical width-one R returns no named membership");
  return {all:W.total,totalW:W.totalW,rCount:W.rCount,rWeight:W.rWeight,trueRootFormula:W.oneFormula,
    visibleSupportCount:W.sup.length,templateKeys:Object.keys(keyCounts).length,keyCounts,
    stats,delta,gain:stats[1].v-stats[0].v,endpoint};
}

function replaySmall(data){
  const W=rootWorlds().live.filter(x=>Y(x.t,OUTQ)===0),nByK=Array.from({length:6},(_,i)=>W.filter(x=>x.k===i+1).length);
  ok(W.length===63&&W.reduce((a,x)=>a+x.w,0)===333870&&same(nByK,[6,15,20,15,6,1]),"every actual root 1 / outsider 0 target");
  const results=[];
  for(const {name,tree} of data){
    const R={name,score:0,positive:0,correctZero:0,wrong:0,activeS:0,gUsed:0,fee:{}};
    for(const {t,w} of W){
      const B=bank(t);
      ok(B.ask("L",LROOT)===1&&B.ask("Y",OUTQ)===0&&B.state().b===8&&B.state().m===((1<<7)|(1<<8)),"both actual gate questions");
      let T=tree,depth=0;
      while(T&&typeof T==="object"){
        const m=T.m??"Y",q=T.s??T.Y,children=T.T??T.children;
        ok(q&&children&&B.state().b>0&&depth<3,"actual stored small policy horizon");
        const fee=1+ +Boolean(B.state().m>>q.length&1);ok(B.state().b>fee,"real paid width before positive stop");
        let s;
        if(m==="G"){
          const r=B.ask("G",q,q.length===1?0:1);s=q.length===1?r:r[0]+2*r[1];R.gUsed++;
        }else if(m==="R"){
          const r=B.ask("R",q);s=r.reduce((x,y)=>16*x+y,0);
        }else s=B.ask(m,q);
        ok(Object.hasOwn(children,s),"true joined-literal small policy branch");
        T=children[s];depth++;
      }
      ok(typeof T==="string"&&T!=="ZERO","true explicit S, no fallback needed by these four policies");
      const point=B.submit(T),z=B.state().n,f=R.fee[z]??[0,0];f[0]++;f[1]+=w;R.fee[z]=f;
      R.activeS++;R.score+=point*w;if(point>0)R.positive++;else if(point===0)R.correctZero++;else R.wrong++;
    }
    results.push(R);
  }
  const expected=[[1756926,51,12],[1729428,63,0],[1754028,55,8],[1728828,63,0]];
  ok(same(results.map(x=>[x.score,x.positive,x.wrong]),expected)&&results.every(x=>x.activeS===63&&x.correctZero===0),"independent full matched 63 literal scores");
  const get=(name)=>results.find(x=>x.name===name).score;
  return {worlds:W.length,nByK,results,gains:{signed:get("signed-mixed")-get("signed-pure"),correct:get("correct-mixed")-get("correct-pure")}};
}

const data=typeof policies!=="undefined"?policies:JSON.parse(require("node:fs").readFileSync(process.argv[2],"utf8"));
const sdata=typeof smallPolicies!=="undefined"?smallPolicies:JSON.parse(require("node:fs").readFileSync(process.argv[3],"utf8"));
console.log(JSON.stringify({main:replayRoots(data),small:replaySmall(sdata)},null,2));
