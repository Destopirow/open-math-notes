"use strict";
// Node audit.js: independent written-rule census only, no policy generator.
function audit() {
const started=Date.now(), D="0123456789", fact=[1];for(let n=1;n<10;n++)fact.push(n*fact[n-1]);
const ck=(x,msg)=>{if(!x)throw Error(msg);};
const add=(m,key,v=1)=>m[key]=(m[key]||0)+v;
const empty="0:0:0:0:0:0:0";
function windows(q,t,vectorWidth=q.length){
  const ans=Array(vectorWidth-1).fill(0);
  for(let i=0;i<q.length;i++)for(let j=i+2;j<=q.length;j++)if(t.includes(q.slice(i,j)))ans[j-i-2]++;
  return ans.join(":");
}
function normalized(t,q){return windows(q,t,8);}
function pairL(target,a,b) {
  const x=target.indexOf(a),y=target.indexOf(b);
  return x<0&&y<0?0:x>=0&&y>x?2:1;
}
const tab=Array.from({length:10},()=>({byLength:{},labels:{},zeroRelay:[0,0,0],raw:0,worlds:0,examples:{}}));
const qs=Array.from({length:10},(_,r)=>r>=2&&r<=8?"10"+r+"0"+(r+1)+"0"+(r+1)+"0":null);
const r8={width7:{},width8:{},zeroRelayWorlds:[0,0,0],zeroRecovery:{passed:0,questions:0,zeroBalanceSubmit:0,maxQuestions:0,fresh1:0,reused1:0,reused2:0,other:0}};
const r8q7="0808090", r8q8=qs[8], lead="023456789", naive="010809090";
const charges={};function state(){return {b:10,paid:0,asked:0,fresh1:0,reused1:0,reused2:0,other:0};}
function charge(s,q,m){
  ck(q.length>=1&&q.length<=9&&["L","R","Y"].includes(m),"physical question");
  const w=q.length,bit=1<<w,fee=s.paid&bit?2:1;
  s.b=Math.max(0,s.b-fee);s.paid|=bit;s.asked++;
  if(w===1&&fee===1)s.fresh1++;else if(w===1)s.reused1++;else if(w===2&&fee===2)s.reused2++;else s.other++;
  return fee;
}
for(const [name,q,withRelay] of [["W7",r8q7,false],["W8",r8q8,false],["closedW9",naive,false],["relay",r8q8,true],["mimicY11",r8q8,true]]){
 const s=state(), costs=[charge(s,lead,"Y"),charge(s,q,"R")];
 if(withRelay)costs.push(charge(s,name==="relay"?"18":"11",name==="relay"?"L":"Y"));
 charges[name]={costs,balance:s.b,paid:s.paid};
}
function submit(s,guess,t){ck(s.b>=0,"balance");return guess===t?s.b:-1;}
let universe=0,prior=0;
function collect(t,mask,k) {
  universe++;const weight=fact[9-k];prior+=weight;
  const r=k-((mask>>>1)&1);
  if(r<2||r>8)return;
  const q=qs[r],v=normalized(t,q), a=tab[r];
  a.raw+=weight;a.worlds++;
  add(a.byLength,k,weight);add(a.labels,k+"/"+v,weight);
  if(v===empty){
    const l=pairL(t,"1",String(r));
    const typemembership=Boolean(mask&2);
    ck((l!==0)===typemembership,"L0 exactly short");
    ck((2*(l!==0))===2*((mask>>>1)&1),"same-width Y11 emulation");
    if(l===1&&t.includes(String(r)))a.examples.presentReverse??=t;
    if(l===1&&!t.includes(String(r)))a.examples.absentGuard??=t;
    if(l===2)a.examples.presentForward??=t;
    a.zeroRelay[l]+=weight;
    if(r===8){
      r8.zeroRelayWorlds[l]++;
      const s=state();
      charge(s,lead,"Y");charge(s,r8q8,"R");charge(s,"18","L");
      while(s.b)charge(s,"0","Y");
      let known="";
      for(const d of D){
        charge(s,d,"Y");if(!(mask&(1<<Number(d))))continue; // literal unary membership
        let lo=0,hi=known.length;
        while(lo<hi){const j=(lo+hi)>>1;const probe=known[j]+d;charge(s,probe,"L");
          if(pairL(t,probe[0],probe[1])===2)lo=j+1;else hi=j;}
        known=known.slice(0,lo)+d+known.slice(lo);
      }
      const result=submit(s,known,t);ck(result===0&&s.b===0,"zero requires correct actual S");
      // Counterfactual wrong S after the same zero path is penalized.
      ck(submit(s,"",t)===-1,"wrong S remains -1 at zero");
      const b=r8.zeroRecovery;b.passed++;b.zeroBalanceSubmit++;b.questions+=s.asked;
      b.maxQuestions=Math.max(b.maxQuestions,s.asked);
      for(const name of ["fresh1","reused1","reused2","other"])b[name]+=s[name];
    }
  }
  if(r===8){
    add(r8.width8,k+"/"+v,weight);
    add(r8.width7,k+"/"+windows(r8q7,t),weight);
  }
}
function words(k,left,mask,t) {
 if(t.length===k){collect(t,mask,k);return;}
 for(let n=left;n;n&=n-1){const bit=n&-n, size=31-Math.clz32(bit);words(k,left^bit,mask|bit,t+D[size]);}
}
for(let k=0;k<=9;k++)words(k,1023^(1<<k),0,"");
const literalDone=Date.now();
let positive=0,forward=0;
for(let r=2;r<=8;r++){
 const a=tab[r],S=1440*(9-r)*(r-1),J=720*(r-1),L=5040*r+1440*r*(r-1)-2*J;
 ck(a.raw===403200&&a.byLength[r]===40320*(9-r)&&a.byLength[r+1]===40320*(r+1),"actual Y branch prior");
 ck(Object.keys(a.labels).length===5&&a.labels[r+"/2:0:0:0:0:0:0"]===S&&a.labels[(r+1)+"/1:0:0:0:0:0:0"]===L&&a.labels[(r+1)+"/2:1:0:0:0:0:0"]===J,"true positive labels");
 ck(a.zeroRelay[0]===a.byLength[r]-S&&a.zeroRelay[1]+a.zeroRelay[2]===a.byLength[r+1]-L-J&&a.zeroRelay[2]===1440*r*r+4320*r-720,"true relay counts");
 ck(Boolean(a.examples.absentGuard)===(r<8)&&Boolean(a.examples.presentReverse),"zero-L1 opposite-order scope");
 positive+=S+J+L;forward+=a.zeroRelay[2];
}
ck(universe===986410&&prior===3628800&&positive===519120&&forward===438480,"population and same-root exposed mass");
const cohorts=["02345679","012345678"].map(s=>{
 const out=[],sites=["",...[...s].filter(x=>x!=="0")];
 for(const l of sites)for(const r of sites)if(l!==r)out.push({l,r,word:l+"0"+r,n:fact[s.length-2]});
 return out;
});
const heads=[];
for(let w=1;w<=9;w++){
 const seen=new Set(),out={width:w,tested:0,eligible:0,best:0,both:0,oneBest:null,oneBoth:null};
 function candidates(s,next0){
  if(s.length<w){if(next0)candidates(s+"0",false);else for(const a of "189")candidates(s+a,true);return;}
  if(seen.has(s))return;seen.add(s);out.tested++;
  const W=cohorts.map(A=>A.map(o=>windows(s,o.word)));
  const z="0:".repeat(w-1).slice(0,-1), tgt=cohorts[0].some((o,i)=>(o.r==="9"||o.l==="9")&&W[0][i]===z);
  if(tgt)return;
  const second=new Set(W[1]);if(W[0].some(t=>t!==z&&second.has(t)))return;
  out.eligible++;
  let n=0;for(let i=0;i<2;i++)for(let j=0;j<W[i].length;j++)if(W[i][j]!==z)n+=cohorts[i][j].n;
  const both=[..."18"].every(g=>cohorts[1].some((o,i)=>(o.l===g&&!"18".includes(o.r)||o.r===g&&!"18".includes(o.l)||o.l===g&&!o.r||o.r===g&&!o.l)&&W[1][i]!==z));
  if(n>out.best){out.best=n;out.oneBest=s;}
  if(both&&n>out.both){out.both=n;out.oneBoth=s;}
 }
 candidates("",true);candidates("",false);heads.push(out);
}
const got=heads.map(x=>x.best);
ck(got.join()==="0,0,10080,10080,10080,50400,90720,126000,126000","restricted star-head frontier");
ck(heads.find(x=>x.both>0).width===8,"first two exclusive long guards");
const bad={query:naive,short:"90234567",long:"801234567"};
ck(bad.short.length===8&&bad.long.length===9,"collision length");
ck([...bad.short].sort().join("")==="02345679"&&[...bad.long].sort().join("")==="012345678","collision supports");
bad.responseShort=windows(naive,bad.short);bad.responseLong=windows(naive,bad.long);
ck(bad.responseShort===bad.responseLong,"early W9 physical label collides");
return {universe,prior,positive,forward,union:positive+forward,counts:tab.slice(2,9),r8,charges,heads,bad,msLiteral:literalDone-started,msBound:Date.now()-literalDone};
}
if(typeof process!=="undefined"&&process.versions?.node)console.log(JSON.stringify(audit(),null,2));
