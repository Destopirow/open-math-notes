"use strict";
const D=[..."0123456789"],N=[..."1234567"],O=[..."089"], F=[1,1,2,6,24,120,720,5040,40320,362880];
const mode={h1Old:"old",h1New:"pair",h2Old:"old",h2New:"conditional"};
const outsets=O.reduce((L,x)=>L.concat(L.map(y=>y+x)),[""]);
function L(q,t){
 let at=[],lens=[],best=0;
 for(const x of q){const i=t.indexOf(x);if(i<0)continue;let v=1;for(let j=0;j<at.length;j++)if(at[j]<i)v=Math.max(v,lens[j]+1);at.push(i);lens.push(v);best=Math.max(v,best);}
 return best;
}
function Y(q,t){let r=0;for(const x of q)if(t.includes(x))r++;return r;}
function reply(m,q,t,cut){
 if(typeof q!=="string"||q.length<1||q.length>9||!/^\d+$/.test(q))throw Error("bad word");
 if(m==="L"){if(cut!==null)throw Error("L cut");return L(q,t);}
 if(m==="Y"){if(cut!==null)throw Error("Y cut");return Y(q,t);}
 if(m!=="G")throw Error("unsupported physical action");
 if(q.length===1){if(cut!==null)throw Error("unary cut");return [q[0]===t[0]?1:0];}
 if(!Number.isInteger(cut)||cut<1||cut>=q.length)throw Error("bad true cut");
 let a=0,b=0;for(let i=0;i<q.length;i++)if(q[i]===t[i]){if(i<cut)a++;else b++;}
 return [a,b];
}
function subsets(L,n){if(!n)return [""];const out=[];for(let i=0;i<=L.length-n;i++)for(const r of subsets(L.slice(i+1),n-1))out.push(L[i]+r);return out;}
function perms(k,mask,fn,s=""){
 if(k===0){fn(s);return;}
 for(let free=(1023^mask);free;free&=free-1){const bit=free&-free;perms(k-1,mask|bit,fn,s+(31-Math.clz32(bit)));}
}
function innerRank(s){return [L("1234567",s),L("76543211",s)];}
const memberships={};
for(const h of [1,2])for(let a=0;a<4;a++){
 memberships[h+":"+a]=(h===1?[2]:[3,4]).flatMap(j=>subsets(N.filter(v=>+v!==j+a),j));
}
const old=["122777777","355","4666"];
function carry(a){const k=3+a,l=4+a, rem=N.filter(x=>+x!==k&&+x!==l);return [rem[0]+(""+l).repeat(2)+(""+k).repeat(3),rem[1]+rem[2].repeat(2),rem[3]+rem[4].repeat(3)];}
function codes(h,a,m){if(m==="old"||m==="conditional"&&a>1)return old;if(m==="conditional")return carry(a);
 const d=N.filter(v=>+v!==2+a);return [d[3]+d[4].repeat(2)+d[5].repeat(3)];
}
function head(h,outs,m,ask){
 const a=outs.length;
 let C=memberships[h+":"+a], got=[];
 for(const q of codes(h,a,m)){
  if(C.length===1)break;const r=ask("Y",q);got.push([q,r]);C=C.filter(S=>Y(q,S)===r);
 }
 if(h===1&&m==="pair"&&C.length>1){
  const n=N.filter(v=>+v!==2+a),r0=got[0][1];if((r0===3)!==(C.length===4))throw Error("paired branch count");
  const q=n[1]+n[2].repeat(2)+(r0===3?n[5]:""), r=ask("Y",q);got.push([q,r]);C=C.filter(S=>Y(q,S)===r);
 }
 if(C.length!==1)throw Error("no unique visible support "+JSON.stringify({h,outs,m,got,C}));
 return C[0];
}
function leafKey(h,S,a,b,paid){return [h,S.length,a,b,paid].join(":");}
function stat(){
 return {n:0,W:0,raw:0,positive:0,zero:0,wrong:0,activeS:0,unaryG:0,twoG:0,zeroRecoveryActions:0,paidFresh:0,paidReuse:0,querySteps:0,membershipWidthsByA:{},byA:{},byK:{},entry:{}};
}
function bins(obj,k,w,b,wrong){const r=obj[k]??=[0,0,0,0,0,0];r[0]++;r[1]+=w;r[2]+=w*(wrong?-1:b);r[3]+=!wrong&&b>0;r[4]+=!wrong&&b===0;r[5]+=wrong;}
const kparams=[];
function literalRun(policies=null){
 const start=Date.now(), census={all:0,W:0,r2:0,r2Weight:0,h:{},h1outs:{},h2outs:{},h2named:{},keys:{}}, 
 modes=Object.keys(mode), statBy=Object.fromEntries(modes.map(v=>[v,stat()]));
 for(let k=0;k<=9;k++)perms(k,1<<k,t=>{
  const w=F[9-k];census.all++;census.W+=w;
  if(reply("L","1234567",t,null)!==2)return;
  census.r2++;census.r2Weight+=w;
  const h=reply("L","76543211",t,null), hn=census.h[h]??=[0,0];hn[0]++;hn[1]+=w;
  if(h>2)return;
  const y=reply("Y","088999999",t,null), vs=outsets.filter(U=>Y("088999999",U)===y);
  if(vs.length!==1)throw Error("no unique outside support");const outs=vs[0];
  if(outs!==O.filter(x=>t.includes(x)).join(""))throw Error("false outsider support");
  const a=outs.length;bins(census["h"+h+"outs"],a,w,0,false);
  if(h===2)bins(census.h2named,k-a,w,0,false);
  for(const name of modes.filter(v=>v[1]===String(h))){
   let s=statBy[name], b=10, paid=0, step=0;
   const ask=(m,q,cut=null)=>{
    const bit=1<<q.length,f=!(paid&bit);b=Math.max(0,b-(f?1:2));paid|=bit;step++;
    if(policies){s.paidFresh+=f;s.paidReuse+=!f;s.querySteps++;if(m==="G")q.length===1?s.unaryG++:s.twoG++;}
    return reply(m,q,t,cut);
   };
   if(ask("L","1234567")!==2||ask("L","76543211")!==h||ask("Y","088999999")!==y)throw Error("nonliteral prefix");
   if(b!==7||paid!==896)throw Error("invalid prefix fees");
   const S=head(h,outs,mode[name],ask), A=[...S,...outs], neutral=D.find(x=>!A.includes(x));
   if(S!==[...t].filter(v=>N.includes(v)).sort().join("")||A.length!==k||A.includes(""+k))throw Error("nonphysical named support");
   const K=leafKey(h,S,a,b,paid);census.keys[K]=(census.keys[K]||0)+1;
   if(!policies)continue;
   s.entry[K]=(s.entry[K]||0)+1;
   const charge=[a,step-3,paid,b].join(":");s.membershipWidthsByA[charge]=(s.membershipWidthsByA[charge]||0)+1;
   let P=policies[K];if(P===undefined)throw Error("missing fixed strategy "+K);
   while(typeof P==="object"){
    const q=[...P.q].map(x=>x==="9"?neutral:A[+x]).join("");if(q.length!==P.q.length)throw Error("bad action substitution");
    const R=ask("G",q,P.c),enc=R[0]+2*(R[1]??0);
    P=P.K[enc];if(P===undefined)throw Error("unseen true G label");
   }
   let Sguess;
   if(P==="ZERO"){
    const before=step;while(b>0)ask("Y","0");
    const real=[];
    for(const x of D)if(ask("Y",x)){
     let c=0;while(c<real.length&&ask("L",real[c]+x)===2)c++;real.splice(c,0,x);
    }
    Sguess=real.join("");s.zeroRecoveryActions+=step-before;
   } else Sguess=[...P].map(x=>A[+x]).join("");
   if(Sguess.length>9||new Set(Sguess).size!==Sguess.length||Sguess.includes(""+Sguess.length))throw Error("illegal explicit S");
   const wrong=Sguess!==t;
   s.activeS++;s.n++;s.W+=w;s.raw+=w*(wrong?-1:b);s.positive+=!wrong&&b>0;s.zero+=!wrong&&b===0;s.wrong+=wrong;
   bins(s.byA,a,w,b,wrong);bins(s.byK,k,w,b,wrong);
  }
 });
 return {census, stats:policies?statBy:null, ms:Date.now()-start};
}
function independentSide(){
 const records={codes:{},slots:{},outsideMap:outsets.map(U=>[U,Y("088999999",U)])};
 for(let a=0;a<4;a++){
  records.codes[a]=[];
  for(const [h,m] of [[1,"old"],[1,"pair"],[2,"old"],[2,"conditional"],[2,"carry"]]){
   const C=memberships[h+":"+a], core=m==="carry"?carry(a):null, nodes={};
   if(m==="carry"){
    const map=new Map();for(const U of C){const v=core.map(q=>Y(q,U)).join(",");if(map.has(v))throw Error("real colliding carry support");map.set(v,U);}
    records.codes[a].push({h,m,universe:C.length,widths:core.map(x=>x.length),code:core,injectiveTags:map.size});continue;
   }
   for(const U of C){let path=[];const R=head(h,"089".slice(0,a),m,(t,q)=>{const v=Y(q,U);path.push([q.length,v]);return v;});
    if(R!==U)throw Error("support collision");const p=JSON.stringify(path);nodes[p]=(nodes[p]||0)+1;}
   records.codes[a].push({h,m,universe:C.length,injectiveLeaves:Object.values(nodes).every(n=>n===1),routes:Object.keys(nodes).length});
  }
 }
 for(const j of [2,3,4]){
  const Ls=N.slice(0,j).join(""), ps=[];
  perms(j,D.reduce((m,x)=>m|(!Ls.includes(x)?1<<x:0),0),t=>{const [r,h]=innerRank(t);if(r===2)ps.push([t,h]);});
  records.slots[j]=ps;
 }
 return records;
}
function supportBarrier(){
 const out=[];
 for(let a=0;a<4;a++){
  const C=memberships["2:"+a], best=[];
  for(let width=0;width<=6;width++){
   const w=Array(7).fill(0);let m=Infinity,count=0,witness=null;
   function rec(i,left){
    if(i===6){w[i]=left;const cnt=Array(width+1).fill(0);
     for(const U of C){let r=0;for(let j=0;j<7;j++)if(U.includes(N[j]))r+=w[j];cnt[r]++;}
     const peak=Math.max(...cnt);
     if(peak<m){m=peak;count=0;witness=w.slice();}
     if(peak===m)count++;
     return;
    }
    for(let v=0;v<=left;v++){w[i]=v;rec(i+1,left-v);}
   }
   rec(0,width);best.push({width,m,count,witness});
  }out.push({a,best});
 }
 // Bad tag orientation: preserve the prior legal-cardinality rules for actual a0.
 const old=["245","1235"], q="133444";
 const bad=old.map(U=>({U,valid:memberships["2:0"].includes(U),reply:Y(q,U)}));
 if(!bad.every(v=>v.valid)||bad[0].reply!==bad[1].reply)throw Error("bad carry negative control");
 return {out,bad};
}
if(typeof module!=="undefined"&&module.exports){
 const fs=require("node:fs");
 const policy=JSON.parse(fs.readFileSync(process.argv[2],"utf8"));
 const out={...literalRun(policy),side:independentSide(),supportBarrier:supportBarrier()};
 process.stdout.write(JSON.stringify(out)+"\n");
}
