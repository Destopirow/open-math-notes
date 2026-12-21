"use strict";
const D=[..."0123456789"],F=[1,1,2,6,24,120,720,5040,40320,362880], I=n=>Array.from({length:n},(_,i)=>i);
const root="234567988", gate="09876543", sum=x=>x.reduce((s,v)=>s+v,0);
function charge(B,w){
 const bit=1<<w, reused=!!(B.paid&bit);B.b=Math.max(0,B.b-(reused?2:1));B.paid|=bit;
 B.q++;B.reused+=reused;return reused;
}
function board(b=10,paid=0){return {b,paid,q:0,reused:0,G1:0,R1:0};}
function G(q,t,cut){
 let a=0,b=0;
 if(q.length===1){if(cut!==null)throw Error("illegal unary G");return [Number(t.startsWith(q))];}
 if(!Number.isInteger(cut)||cut<1||cut>=q.length)throw Error("bad G strict cut");
 for(let i=0;i<q.length;i++)if(q[i]===t[i]){if(i<cut)a++;else b++;}
 return [a,b];
}
function L(q,t){
 const pos=[];let best=0;
 for(const x of q){const i=t.indexOf(x);if(i<0)continue;
  let length=1;for(const [j,l] of pos)if(j<i)length=Math.max(length,l+1);
  pos.push([i,length]);best=Math.max(best,length);
 }
 return best;
}
function Y(q,t){let r=0;for(const x of q)if(t.includes(x))r++;return r;}
function Rwindows(q,t){
 const v=Array(q.length+3).fill(0);
 for(let n=2;n<=q.length;n++)for(let i=0;i+n<=q.length;i++)if(t.includes(q.slice(i,i+n)))v[n]++;
 return v;
}
function Rwire(q,t){
 const r=Rwindows(q,t), codes=[];
 for(let j=1;j<q.length;j++){
  const mult=r[j+1]-2*r[j+2]+r[j+3];
  if(!Number.isInteger(mult)||mult<0)throw Error("invalid R-code inverse");
  for(let i=0;i<mult;i++)codes.push(j);
 }
 return codes.join(",");
}
function physicalWire(B,m,q,c,t){
 charge(B,q.length);
 if(m==="G"){
  if(q.length===1){B.G1++;return String(10*G(q,t,null)[0]);}   // Author tree key, not another physical hit coordinate.
  const [a,b]=G(q,t,c);return String(10*a+b);
 }
 if(m==="Y")return String(Y(q,t));
 if(m==="L")return String(L(q,t));
 if(m==="R"){B.R1+=q.length===1;return Rwire(q,t);}
 throw Error("unknown mode");
}
function validateCatalog(P){
 for(const [m,w,c] of P.qs){
  if(typeof w!=="string"||w.length<1||w.length>9||!/^\d+$/.test(w)||!["G","L","Y","R"].includes(m))throw Error("bad data wire");
  if(m==="G"){
   if(w.length===1&&c!==1)throw Error("unrecognized encoded unary G");
   if(w.length>1&&(!Number.isInteger(c)||c<=0||c>=w.length))throw Error("noninterior G");
  }
 }
}
function terminal(S,t,B){
 if(typeof S!=="string"||S.length>9||!/^\d*$/.test(S)||new Set(S).size!==S.length||S.includes(""+S.length))throw Error("illegal S "+S);
 return {right:S===t,native:S===t?B.b:-1};
}
function recovery(B,t){
 while(B.b>0){charge(B,1);void Y("0",t);}
 const order=[],p=[];
 for(const a of D){
  charge(B,1);if(Y(a,t)!==1)continue;
  const at=t.indexOf(a);let j=0;
  // A true length-two L on two certified-present distinct names is 2 iff their target indices increase.
  while(j<order.length){charge(B,2);if(!(p[j]<at))break;j++;}
  order.splice(j,0,a);p.splice(j,0,at);
 }
 if(B.b!==0)throw Error("fall-through with positive balance");
 return order.join("");
}
function runTree(P,node,B,t,S,visits,kind){
 while(Array.isArray(node)){
  const [m,q,c]=P.qs[node[0]];
  if(!visits.has(node))visits.set(node,{m,q,c,worlds:0,weights:0,supports:new Set()});
  const v=visits.get(node);v.worlds++;v.weights+=F[9-t.length];v.supports.add(S);
  const tag=physicalWire(B,m,q,c,t);let p=1;
  for(;p<node.length;p+=2)if(String(node[p])===tag)break;
  if(p===node.length)throw Error("missing true tree reply "+JSON.stringify({kind,m,q,c,tag,t}));
  node=node[p+1];
 }
 if(typeof node!=="string")throw Error("bad leaf");
 const rec=node==="~",Sguess=rec?recovery(B,t):node;
 return {...terminal(Sguess,t,B),rec};
}
function stat(){
 return {n:0,W:0,raw:0,positive:0,zero:0,wrong:0,activeS:0,steps:0,reused:0,unaryG:0,unaryR:0,recovery:0,byK:{}};
}
function finish(s,e,B,k,w){
 s.n++;s.activeS++;s.W+=w;s.raw+=w*e.native;s.positive+=e.right&&e.native>0;s.zero+=e.right&&e.native===0;s.wrong+=!e.right;
 s.steps+=B.q;s.reused+=B.reused;s.unaryG+=B.G1;s.unaryR+=B.R1;s.recovery+=!!e.rec;
 const a=s.byK[k]??=[0,0,0,0,0];a[0]++;a[1]+=w;a[2]+=w*e.native;a[3]+=e.right&&e.native>0;a[4]+=!e.right;
}
function literal(T){
 const start=Date.now(), modes=["support","mixed"], flows=T.map(()=>stat()), unused=stat(), empty=stat(), visits=T.map(()=>new Map()), caps={}, ranks={}, cells={A:new Map(),H:new Map(),right:new Map()};
 let all=0,allWeight=0,rp=0;
 function cell(group,label,S,k,w,B){
  const key=label+":"+S, M=cells[group], a=M.get(key)??{n:0,w,b:B.b,paid:B.paid,label,k};
  if(a.w!==w||a.k!==k||a.b!==B.b||a.paid!==B.paid)throw Error("improper cell");
  a.n++;M.set(key,a);
  const t=caps[group]??={n:0,W:0,initialB:B.b,paid:B.paid};
  if(t.initialB!==B.b||t.paid!==B.paid)throw Error("wrong category fee");
  t.n++;t.W+=w;
 }
 for(const p of T)validateCatalog(p);
 for(let k=0;k<=9;k++){
  const ex=1<<k,w=F[9-k];
  function walk(n,m,t){
   if(n){for(let z=1023&~m;z;z&=z-1){const bit=z&-z;walk(n-1,m|bit,t+String(31-Math.clz32(bit)));}return;}
   const S=m^ex;all++;allWeight+=w;
   const B=board();
   charge(B,9);const [left,right]=G(root,t,7);
   if((right>0)!==(k===9&&t.slice(7).includes("8"))||right>1)throw Error("bad right length");
   if(right>0)rp++;
   const gl=[left,right].join(","), r=ranks[gl]??={n:0,W:0};
   r.n++;r.W+=w;
   if(left||right){
    cell(right?"right":"A",gl,S,k,w,B);
    const guess=recovery(B,t), e=terminal(guess,t,B);finish(unused,{...e,rec:true},B,k,w);
    return;
   }
   charge(B,8);const h=L(gate,t), z=r.h??={};
   const row=z[h]??=[0,0];row[0]++;row[1]+=w;
   if(B.paid!==768||B.b!==8)throw Error("root gate width fees not actual");
   if(h===0){
    if(k!==0)throw Error("wrong empty cover");
    const e=terminal("",t,B);finish(empty,e,B,k,w);return;
   }
   if(h!==1){
    cell("H","L"+h,S,k,w,B);
    const guess=recovery(B,t), e=terminal(guess,t,B);finish(unused,{...e,rec:true},B,k,w);
    return;
   }
   for(let i=0;i<2;i++){
    const A={...B};
    const e=runTree(T[i],T[i].tree,A,t,S,visits[i],modes[i]);
    finish(flows[i],e,A,k,w);
   }
  }walk(k,ex,"");
 }
 const seen=visits.map(z=>{
  let nonYUnknown=0,rawThrough=0,targetThrough=0, maxSupports=0;
  for(const a of z.values()){
   if(a.supports.size>1&&a.m!=="Y"){nonYUnknown++;rawThrough+=a.weights;targetThrough+=a.worlds;maxSupports=Math.max(maxSupports,a.supports.size);}
  }
  return {visitedNodes:z.size,nonYUnknown,rawThrough,targetThrough,maxSupports,totalsAreThroughNodesNotDisjoint:true};
 });
 const totals=flows.map(s=>({raw:s.raw+empty.raw+unused.raw,n:s.n+empty.n+unused.n,wrong:s.wrong+empty.wrong+unused.wrong,activeS:s.activeS+empty.activeS+unused.activeS,credit:s.positive+empty.positive+unused.positive,zero:s.zero+empty.zero+unused.zero}));
 return {all,allWeight,rp,caps,cells:Object.fromEntries(Object.entries(cells).map(([k,v])=>[k,[...v.values()]])),ranks,empty,unused,flows,seen,totals,elapsed:Date.now()-start};
}
function priceFrontier(arities,P0,max){
 const start=Array.from({length:max+1},()=>new Map());
 start[0].set(P0,{v:1n,seq:[]});
 for(let spent=0;spent<=max;spent++)for(const [P,{v,seq}] of start[spent])for(let w=1;w<=9;w++){
  const {cost,mask}=actionFee(w,P),d=spent+cost;if(d>max)continue;
  const z=v*BigInt(arities[w-1]);
  if(!start[d].has(mask)||start[d].get(mask).v<z)start[d].set(mask,{v:z,seq:[...seq,w]});
 }
 const frontier=start.map(D=>[...D.values()].reduce((a,b)=>a.v>=b.v?a:b,{v:0n,seq:[]}));
 return {A:frontier.map(q=>q.v),detail:frontier.map(({v,seq},d)=>({d,v:String(v),seq,statesAtDebit:start[d].size}))};
}
function dual(b,B){
 // Represent a line as (an+bn*x)/den, x=1/A.
 const Q=B.slice(0,b).map((a,d)=>({xDen:a,y:BigInt(b-d)}));const fit=[];
 const add=(an,bn,den)=>{
  if(den<0n){an=-an;bn=-bn;den=-den;}
  if(den<=0n||an<0n||bn<0n)return;
  if(Q.some(o=>(an-o.y*den)*o.xDen+bn<0n))return;
  if(!fit.some(o=>o.an*den===an*o.den&&o.bn*den===bn*o.den))fit.push({an,bn,den});
 };
 add(BigInt(b),0n,1n);
 for(let i=0;i<b;i++){
  const p=Q[i];add(0n,p.y*p.xDen,1n);
  for(let j=0;j<i;j++){
   const q=Q[j];
   // Subtract the two exact integer-scaled line equations.
   const det=p.xDen-q.xDen;
   const an=p.y*p.xDen-q.y*q.xDen;
   const bn=(q.y*det-an)*q.xDen;
   add(an,bn,det);
  }
 }
 return fit;
}

function actionFee(w,P){const bit=1<<w;return {cost:P&bit?2:1,mask:P|bit};}
function oracle(cells){
 const ar=[2,4,6,9,12,16,20,25,30], all=new Map(), caps=new Map(), widths=new Map();
 function value(n,b,P){
  const key=[b,P].join(":"), ck=[n,key].join(":");
  if(caps.has(ck))return caps.get(ck);
  if(!all.has(key)){const f=priceFrontier(ar,P,b-1);all.set(key,dual(b,f.A));}
  const vertices=all.get(key),N=BigInt(n);let num=0n,den=1n,found=false;
  for(const a of vertices){const v=a.an*N+a.bn;if(!found||v*den<num*a.den){num=v;den=a.den;found=true;}}
  if(!found)throw Error("no cap line");
  const x=Number(num/den);caps.set(ck,x);return x;
 }
 function states(b,P,y){
  const k=[b,P,y].join(":");if(widths.has(k))return widths.get(k);
  let base=new Map([[b*1024+P,{b,P}]]);
  for(let i=0;i<y;i++){
   const next=new Map();
   for(const a of base.values())for(let w=1;w<=9;w++){
    const f=actionFee(w,a.P);
    if(f.cost>=a.b)continue;
    const c=a.b-f.cost;next.set(c*1024+f.mask,{b:c,P:f.mask});
   }
   base=next;
  }
  const v=[...base.values()];widths.set(k,v);return v;
 }
 const by={};
 for(const [group,rows] of Object.entries(cells)){
  by[group]={forced:[],earlyS:[],extraStopCells:[]};
  for(let y=0;y<=(group==="right"?0:4);y++){
   let strict=0,loose=0,k=0;
   for(const {b,paid,n,w} of rows){
    let best=0;
    for(const a of states(b,paid,y))best=Math.max(best,value(n,a.b,a.P));
    strict+=best*w;
    // Width-Y answers are constant within a granted support; with no subsequent informative order
    // action allowed yet, the most any early correct S can contribute is the original balance once.
    loose+=Math.max(best,b)*w;k+=best<b;
   }
   by[group].forced[y]=strict;by[group].earlyS[y]=loose;by[group].extraStopCells[y]=k;
  }
 }
 const fixed=5786061, L=15442046, comparisons=[];
 for(const a of [2,3])for(const H of [2,3]){
  const strict=fixed+by.A.forced[a]+by.H.forced[H]+by.right.forced[0];
  const early=fixed+by.A.earlyS[a]+by.H.earlyS[H]+by.right.earlyS[0];
  comparisons.push({a,H,strict,gap:strict-L,early,earlyGap:early-L});
 }
 return {by,comparisons,frontierStates:all.size,nativeCellStates:caps.size,chargedStates:widths.size};
}
if(typeof module!=="undefined"&&module.exports){
 const fs=require("node:fs"),[f,g,k]=process.argv.slice(2);
 if(!f||!g||!k)throw Error("pass support tree, mixed first part and mixed second part");
 const read=p=>fs.readFileSync(p,"utf8");
 const data=literal([JSON.parse(read(f)),JSON.parse(read(g)+read(k))]);
 const kt=Date.now(), bounds=oracle(data.cells);bounds.elapsed=Date.now()-kt;
 const out={...data,cells:Object.fromEntries(Object.entries(data.cells).map(([k,a])=>[k,a.length])),bounds};
 if(data.all!==986410||data.rp!==80640||data.flows.map(a=>a.raw).join()!=="1379668,2883021"||
    data.totals.map(a=>a.raw).join()!=="4282708,5786061"||data.totals.some(a=>a.wrong||a.activeS!==986410)||
    bounds.comparisons[3].strict!==14541011||bounds.comparisons[3].early!==15205583)throw Error("literal certificate");
 process.stdout.write(JSON.stringify(out)+"\n");
}
