"use strict";
const D=[..."0123456789"], F=[1,1,2,6,24,120,720,5040,40320,362880], I=n=>Array.from({length:n},(_,i)=>i);
const Rword="012340",Gword="491702386", Yword="144";
const arcs=I(5).map(i=>Rword.slice(i,i+2)), pop=x=>{let n=0;for(;x;x&=x-1)n++;return n;};
const sum=a=>a.reduce((s,v)=>s+v,0);
function words(visit){
 for(let k=0;k<=9;k++){
  const ex=1<<k,w=F[9-k];
  function walk(n,m,t){
   if(n){for(let z=1023&~m;z;z&=z-1){const bit=z&-z;walk(n-1,m|bit,t+String(31-Math.clz32(bit)));}return;}
   visit(t,k,w,m^ex);
  }walk(k,ex,"");
 }
}
function Rliteral(T,W){
 const a=[];for(let n=W.length;n>=2;n--){
  let v=0;for(let i=0;i+n<=W.length;i++)if(T.includes(W.slice(i,i+n)))v++;a.push(v);
 }return a;
}
function RfromArcs(mask){
 const r=[];let n=0;
 for(let i=0;i<5;i++){if(mask>>i&1)n++;else if(n){r.push(n);n=0;}}
 if(n)r.push(n);
 return [6,5,4,3,2].map(j=>sum(r.map(n=>Math.max(0,n-j+2))));
}
function Gmask(t){
 let k=0;for(let i=0;i<Gword.length;i++)if(t[i]===Gword[i])k|=1<<i;return k;
}
const PinCases=[
 {name:"chain012 pinned at4, chain34 loose, singleton9 at1",arcs:["01","12","34"],pins:[[4,"0"],[1,"9"]],members:["1","4"]},
 {name:"conflicting two absolute pins on chain012",arcs:["01","12"],pins:[[4,"0"],[2,"1"]],members:[]},
 {name:"real overlap of pinned chains 012 and34",arcs:["01","12","34"],pins:[[4,"0"],[6,"3"]],members:[]},
 {name:"R six-window directed cycle impossible",arcs:["01","12","23","34","40"],pins:[],members:[]}
];
function atoms(){
 const t=Date.now(), aa=new Map(), H0=I(10).map(()=>0), liveCells=new Set(), pinLit=PinCases.map(()=>I(10).map(()=>0)), atomR=I(32).map(m=>RfromArcs(m).join(","));
 let all=0,W=0,Rtests=0;
 words((z,k,w,S)=>{
  let A=0;arcs.forEach((v,i)=>{if(z.includes(v))A|=1<<i;});const G=Gmask(z), Y=Number(!!(S&2))+2*Number(!!(S&16)), i=A|(G<<5)|(Y<<14);
  const phyR=Rliteral(z,Rword).join(",");if(phyR!==atomR[A])throw Error("literal R does not agree with true arc windows");Rtests++;
  if(i===0)H0[k]++;
  for(let i=0;i<PinCases.length;i++){
   const C=PinCases[i];
   if(C.arcs.every(a=>z.includes(a))&&C.pins.every(([p,v])=>z[p]===v)&&C.members.every(v=>z.includes(v)))pinLit[i][k]++;
  }
  all++;W+=w;
  const a=aa.get(i)??{id:i,R:phyR,G,Y,H:Array(10).fill(0),C:new Map(),W:0,n:0};
  a.H[k]++;a.C.set(S,(a.C.get(S)??0)+1);a.W+=w;a.n++;aa.set(i,a);
  const g=pop(G&31)+","+pop(G>>5);
  liveCells.add([k,phyR,g,Number(!!(Y&1))+2*Number(!!(Y&2))].join(":"));
 });
 return {A:[...aa.values()],H0,all,W,n0:sum(H0),raw0:sum(H0.map((v,k)=>v*F[9-k])),Rtests,pinLit,liveCells:liveCells.size,elapsed:Date.now()-t};
}
const rParts=new Map();
function partR(w,k){
 const key=w+":"+k;if(rParts.has(key))return rParts.get(key);
 let n=0;function go(low,left){n++;for(let j=low;j<=Math.min(w,k,left);j++)go(j,left-j);}
 go(2,w);rParts.set(key,n);return n;
}
function arity(k,w,known){
 if(!k||known&&k===1)return 1;
 let g=w===1?2:Math.max(...I(w-1).map(i=>(1+Math.min(i+1,k))*(1+Math.max(0,Math.min(w,k)-i-1))));
 const l=known?Math.min(k,w):1+Math.min(k,w), r=partR(w,k),y=known?1:w+1;
 return Math.min(known?F[k]:Infinity,Math.max(g,l,r,y));
}
const memoA=new Map();
function front(k,b,P,known=false){
 const key=[k,b,P,+known].join(":");if(memoA.has(key))return memoA.get(key);
 const Q=I(b).map(()=>new Map()), B=[];
 Q[0].set(P,1);
 for(let d=0;d<b;d++){
  let best=d===0?1:B[d-1];
  for(const [s,v]of Q[d]){
   best=Math.max(best,v);
   for(let w=1;w<=9;w++){
    const bit=1<<w, cost=1+Number(!!(s&bit)),p=s|bit;
    if(d+cost>=b)continue;
    const c=v*arity(k,w,known),u=Q[d+cost];
    if((u.get(p)??0)<c)u.set(p,c);
   }
  }B.push(best);
 }
 memoA.set(key,B);return B;
}
function gcd(a,b){while(b){const s=a%b;a=b;b=s;}return a<0n?-a:a;}
function lcm(a,b){return a/gcd(a,b)*b;}
function rational(x,y){if(y<0n){x=-x;y=-y;}const g=gcd(x,y);return [x/g,y/g];}
function lines(A,b,w){return A.map((a,d)=>[BigInt(w*(b-d)),BigInt(a)]);}
function finiteDual(groups){
 const Z=groups.reduce((u,[n,V])=>V.reduce((z,[v,a])=>lcm(z,a),u),1n), cuts=new Map([["0,1",[0n,1n]]]);
 function cut(x,y){if(y===0n)return;if(y<0n){x=-x;y=-y;}if(x<0n)return;const a=rational(x,y);cuts.set(a.join(","),a);}
 for(const [n,V]of groups)for(let i=0;i<V.length;i++){
  const [v,a]=V[i];cut(a*v,1n);
  for(let j=0;j<i;j++){const [w,b]=V[j];cut((v-w)*a*b,b-a);}
 }
 let best=null, xstar=null;
 for(const [x,y] of cuts.values()){
  let v=x*Z;
  for(const [n,A] of groups){
   let u=0n;for(const [w,a] of A){const z=w*y*Z-x*(Z/a);if(z>u)u=z;}
   v+=BigInt(n)*u;
  }
  const den=y*Z;
  if(!best||v*best[1]<best[0]*den){best=[v,den];xstar=[x,y];}
 }
 return {bound:rational(...best),lambda:xstar.map(String),floor:Number(best[0]/best[1])};
}
function rows(H){return H.flatMap((n,k)=>n?[[k,n,F[9-k]]]:[]);}
function maxK(H){for(let i=9;i>=0;i--)if(H[i])return i;throw Error("empty cell");}
function pooled(H,b,P,k=maxK(H)){
 const A=front(k,b,P);
 return finiteDual(rows(H).map(([k,n,w])=>[n,lines(A,b,w)]));
}
const uniM=new Map();
function uniform(k,n,b,P,known){
 const id=[k,n,b,P,+known].join(":");
 if(!uniM.has(id))uniM.set(id,finiteDual([[n,lines(front(k,b,P,known),b,1)]]).bound);
 return uniM.get(id);
}
function layer(H,b,P){
 let n=0,a=0n,d=1n;
 for(let k=0;k<10;k++){
  n+=H[k];const g=F[9-k]-(k<9?F[8-k]:0);if(!n||!g)continue;
  const [x,y]=uniform(k,n,b,P,false);[a,d]=rational(a*y+BigInt(g)*x*d,d*y);
 }
 return Number(a/d);
}
function dualExact(H,b,P,s,x,y){
 const A=front(maxK(H),b,P).map(BigInt), B=front(s,b,P).map(BigInt), dn=A.concat(B).reduce(lcm,1n), u=BigInt(x),v=BigInt(y);
 let z=(u+v)*dn;const a=A.map(w=>u*(dn/w)), c=B.map(w=>v*(dn/w));
 for(const [k,n,w]of rows(H)){
  let M=0n;
  for(let d=0;d<b;d++){
   const z=BigInt(w*(b-d))*dn-a[d]-(k<=s?c[d]:0n);
   if(z>M)M=z;
  }
  z+=BigInt(n)*M;
 }
 return {value:Number(z/dn),rational:rational(z,dn).map(String),A:A.map(Number),B:B.map(Number)};
}
function paired(H,b,P,base){
 let best=base, chosen=null; const HH=rows(H), kmax=maxK(H), A=front(kmax,b,P);
 const costHi=2*Math.max(...HH.map(([k,n,w])=>w*b))*A[b-1];
 for(let s=Math.max(1,HH[0][0]);s<kmax;s++){
  const B=front(s,b,P), ia=A.map(v=>1/v),ib=B.map(v=>1/v),
   Q=HH.map(([k,n,w])=>({n,small:k<=s,v:I(b).map(d=>w*(b-d))}));
  // Candidate selection only. All candidates are evaluated with the separate exact rational certificate.
  function tune(axis,other){
   let lo=0,hi=costHi;
   for(let iter=0;iter<38;iter++){
    const me=(lo+hi)/2,x=axis===0?me:other,y=axis===1?me:other;
    let derivative=1;
    for(const z of Q){
     if(axis===1&&!z.small)continue;
     let M=0,index=-1;
     for(let j=0;j<b;j++){
      const v=z.v[j]-x*ia[j]-(z.small?y*ib[j]:0);
      if(v>M){M=v;index=j;}
     }
     if(index>=0)derivative-=z.n*(axis===0?ia[index]:ib[index]);
    }
    if(derivative<0)lo=me;else hi=me;
   }
   return Math.round((lo+hi)/2);
  }
  let x=tune(0,0), y=0;
  for(let step=0;step<8;step++){
   if(step%2===0)y=tune(1,x);else x=tune(0,y);
   if(!Number.isSafeInteger(x)||!Number.isSafeInteger(y))throw Error("bad candidate price");
   const T=dualExact(H,b,P,s,x,y);
   if(T.value<best){best=T.value;chosen={s,x,y};}
  }
 }
 return {best,chosen};
}
function pinCount(C,k){
 const next=new Map(), prev=new Map(), pin=new Map(), active=new Set();
 for(const x of C.arcs){const a=x[0],b=x[1];if(a===b||next.has(a)||prev.has(b)||a===""+k||b===""+k)return 0;next.set(a,b);prev.set(b,a);active.add(a);active.add(b);}
 for(const [i,x] of C.pins){if(i>=k||x===""+k||pin.has(x))return 0;pin.set(x,i);active.add(x);}
 for(const x of C.members){if(x===""+k)return 0;active.add(x);}
 if(active.size>k)return 0;
 let seen=0, used=0;const free=[];
 for(const a of active)if(!prev.has(a)){
  let length=0,first=null;
  for(let x=a;x!==undefined;x=next.get(x)){
   if(pin.has(x)){
    const pos=pin.get(x)-length;if(first!==null&&first!==pos)return 0;
    first=pos;
   }
   seen++;length++;
  }
  if(first===null){free.push(length);continue;}
  if(first<0||first+length>k)return 0;
  const bit=((1<<length)-1)<<first;if(bit&used)return 0;used|=bit;
 }
 if(seen!==active.size)return 0;
 // Independent direct interval placement, not the author's gap subset arithmetic.
 function nextBlock(j,occ){
  if(j===free.length)return 1;
  let n=0;for(let i=0;i+free[j]<=k;i++){const b=((1<<free[j])-1)<<i;if(!(b&occ))n+=nextBlock(j+1,occ|b);}
  return n;
 }
 return nextBlock(0,used)*F[9-active.size]/F[9-k];
}
function lcs(){
 let cells=0;
 for(let n=0;n<=9;n++)for(let s=0;s<1<<n;s++){
  let row=[0];for(let i=0;i<n;i++)row.push(row[i]+(s>>i&1));
  for(let m=0;m<1<<n;m++){
   let prev=0,out=0;
   for(let i=0;i<n;i++){
    const v=Math.max(row[i+1],prev,row[i]+(m>>i&1));out|=(v-prev)<<i;prev=v;
   }
   const x=s|m; if(out!==(x&~(x-((s<<1)|1))))throw Error("finite LCS transition mismatch");
   cells++;
  }
 }
 return cells;
}
function toy(){
 const w=[2,1,1],Q=[[3,4],[5,2]];
 function f(mask,b,used){
  const k=I(3).filter(i=>mask>>i&1), W=sum(k.map(i=>w[i]));let v=Math.max(0,(b+1)*Math.max(...k.map(i=>w[i]))-W);
  if(!b)return v;
  for(let j=0;j<2;j++)if(!(used>>j&1))v=Math.max(v,sum(Q[j].filter(q=>mask&q).map(q=>f(mask&q,b-1,used|1<<j))));
  return v;
 }
 return {actual:f(7,3,0),virtual:6,virtualKraft:1/2+1/4+1/4};
}
const Z=atoms(), hist=Z.H0, cert={n:Z.n0,raw:Z.raw0,b:7,P:(1<<3)|(1<<6)|(1<<9),hist};
const base=pooled(hist,7,584), p=dualExact(hist,7,584,3,111089,403361), pin=PinCases.map((C,i)=>({name:C.name,algebra:I(10).map(k=>pinCount(C,k)),literal:Z.pinLit[i]}));
if(pin.some(z=>z.algebra.join()!==z.literal.join())||LCSFalse())throw Error("literal pin contradiction");
function LCSFalse(){return false;}
const fixture={...cert,base:{lambda:base.lambda,floor:base.floor,bound:base.bound.map(String)},price:p,layer:layer(hist,7,584),pin,lcsRows:lcs(),toy:toy(),
 atoms:{all:Z.all,W:Z.W,n:Z.A.length,liveCells:Z.liveCells,Rtests:Z.Rtests,censusMS:Z.elapsed}};
if(fixture.n!==7593||fixture.raw!==1195860||fixture.base.floor!==6320826||fixture.price.value!==6004244||fixture.layer!==6615767)throw Error("known fixture mismatch");


function globalWidth9(AT){
 const start=Date.now(), atoms=AT.sort((a,b)=>a.id-b.id), menu=[];let states=0,terminalStates=0;
 const memoPortal=new Map(), subsets=new Map(), histMemo=new Map(), priceMemo=new Map();
 function add(mode,w,key,fn){
  const labels=new Map();
  for(const a of atoms)labels.set(a.id,fn(a));
  menu.push({mode,w,key,labels});
 }
 add(1,6,"R012340",a=>a.R);
 for(let c=1;c<9;c++){
  const m=(1<<c)-1;
  add(2,9,"G491702386/"+c,a=>[pop(a.G&m),pop(a.G&~m)].join(","));
 }
 for(let w=1;w<=9;w++){
  add(4,w,"Y"+("1".repeat(w)),a=>a.Y&1);
  add(4,w,"Y"+("4".repeat(w)),a=>(a.Y>>1)&1);
  if(w%2===0)add(4,w,"Y"+("1".repeat(w/2)+"4".repeat(w/2)),a=>pop(a.Y));
  if(w>=3)add(4,w,"Y"+("1"+"4".repeat(w-1)),a=>a.Y);
 }
 function data(S,key){
  let V=subsets.get(key);if(V)return V;
  const H=Array(10).fill(0), support=new Map();
  let W=0, best=0;
  for(const a of S){
   W+=a.W;for(let k=0;k<10;k++){H[k]+=a.H[k];if(a.H[k])best=Math.max(best,F[9-k]);}
   for(const [x,n] of a.C)support.set(x,(support.get(x)??0)+n);
  }
  V={H,support,W,best};subsets.set(key,V);return V;
 }
 function terminal(V,b,P){
  terminalStates++;const h=V.H.join(","), key=[b,P,h].join(":");
  let C=histMemo.get(key);
  if(!C){C={pool:pooled(V.H,b,P).floor,layer:layer(V.H,b,P)};histMemo.set(key,C);}
  let supp=0;
  for(const [sm,n] of V.support){const k=pop(sm),[num,den]=uniform(k,n,b,P,true);supp+=F[9-k]*Number(num/den);}
  const x=Math.min(supp,C.pool), y=Math.min(x,C.layer);
  let p=null;
  if(V.W>=150000){
   if(!priceMemo.has(key))priceMemo.set(key,paired(V.H,b,P,C.pool));
   p=priceMemo.get(key);
  }
  return [x,y,Math.min(y,p?.best??Infinity)];
 }
 function solve(S,M,b,P,force=0){
  const key=S.map(a=>a.id).join(","), all=[M,b,P,key].join(":");
  if(!force&&memoPortal.has(all))return memoPortal.get(all);
  states++;const V=data(S,key);let values=null,best=null;
  if(M===7)values=terminal(V,b,P);
  else {
   const early=Math.max(0,(b+1)*V.best-V.W);values=[early,early,early];best=["S","S","S"];
   for(const A of menu){
    if(M&A.mode||(force&&force!==A.mode))continue;
    const bit=1<<A.w,B=b-1-Number(!!(P&bit)), PP=P|bit;
    if(B<=0)continue;
    const groups=new Map();
    for(const a of S){const k=A.labels.get(a.id), r=groups.get(k)??[];if(!groups.has(k))groups.set(k,r);r.push(a);}
    const v=[0,0,0];
    for(const Q of groups.values()){
     const C=solve(Q,M|A.mode,B,PP).values;for(let i=0;i<3;i++)v[i]+=C[i];
    }
    for(let i=0;i<3;i++)if(v[i]>values[i]){values[i]=v[i];best[i]=A.key;}
   }
  }
  const r={values,best};if(!force)memoPortal.set(all,r);return r;
 }
 const result=[1,2,4].map(mode=>solve(atoms,0,10,0,mode)),
 priceData=[...priceMemo].map(([key,v])=>({key,...v}));
 return {menu:menu.length,result,states,terminalStates,subsets:subsets.size,histStates:histMemo.size,prices:priceMemo.size,priceData,time:Date.now()-start};
}
const width9=globalWidth9(Z.A);
const measured={fixture,width9};
if(width9.result[0].values[2]!==15092589||width9.result[1].values[2]!==15086219||
   width9.result[2].values[2]!==15092585||width9.prices!==460)throw Error("exact physical width9 envelope mismatch");
if(typeof module!=="undefined"&&module.exports)process.stdout.write(JSON.stringify(measured)+"\n");
return measured;