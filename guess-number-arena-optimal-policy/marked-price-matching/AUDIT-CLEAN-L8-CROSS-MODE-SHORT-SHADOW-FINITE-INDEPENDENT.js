"use strict";
const D="0123456789",N=10,F=[1];for(let i=1;i<=10;i++)F[i]=i*F[i-1];
function ok(a,s){if(!a)throw Error(s);}
function same(a,b){return JSON.stringify(a)===JSON.stringify(b);}
const bit=Array(1024).fill(0),idx=Array(1024).fill(0);
for(let m=1;m<1024;m++){bit[m]=bit[m>>1]+(m&1);idx[m]=31-Math.clz32(m&-m);}
const Splus=m=>[...D].filter((_,i)=>m>>i&1);
const maskOf=s=>[...s].reduce((z,x)=>z|1<<Number(x),0);
function perm(S,v){
 const a=S.slice();
 function f(i){if(i===a.length){v(a.join(""));return;}
   for(let j=i;j<a.length;j++){[a[i],a[j]]=[a[j],a[i]];f(i+1);[a[i],a[j]]=[a[j],a[i]];}
 }f(0);
}
function lcs(q,t){
 let prev=new Int8Array(t.length+1),cur=new Int8Array(t.length+1);
 for(const d of q){
   for(let i=1;i<=t.length;i++)cur[i]=t[i-1]===d?prev[i-1]+1:Math.max(prev[i],cur[i-1]);
   [cur,prev]=[prev,cur];
 }
 return prev[t.length];
}
function intervalPairs(q){
 const A=[...new Set(q)],bounds=new Map(A.map(x=>[x,[q.indexOf(x),q.lastIndexOf(x)]]));
 return {A,bounds,compatible:S=>S.every((x,i)=>S.slice(i+1).every(y=>{
   const a=bounds.get(x),b=bounds.get(y);return a[1]<b[0]||b[1]<a[0];
 })),descending:S=>S.slice().sort((x,y)=>bounds.get(y)[0]-bounds.get(x)[0]).join("")};
}
function intervalCheck(){
 const q=[],c={queries:0,types:Array(9).fill(0),orders:0,projectedSupports:0,collisions:0};
 function gen(n){
   if(q.length<8){for(let d=0;d<=n;d++){q.push(d);gen(Math.max(d+1,n));q.pop();}return;}
   const q0=q.join(""),X=intervalPairs(q0);c.queries++;c.types[n]++;
   for(let s=1;s<1<<X.A.length;s++){
     const A=X.A.filter((_,i)=>s>>i&1),yes=X.compatible(A),reverse=X.descending(A);
     let count=0;c.projectedSupports++;
     perm(A,t=>{
      c.orders++;
      const got=lcs(q0,t)===1;
      ok(got===(yes&&t===reverse),"exact true L1 physical interval/reverse rule");
      if(got)count++;
     });
     ok(count===Number(yes),"exactly one projected order when disjoint");
     if(yes)c.collisions++;
   }
 }
 gen(0);
 ok(c.queries===4140,"all repeated/injective root L8 equality shapes");
 return c;
}
function ymaxVectors(emit){
 const v=new Uint8Array(10);
 function gen(i,w){
   if(i===9){v[i]=w;emit(v);return;}
   for(let b=0;b<=w;b++){v[i]=b;gen(i+1,w-b);}
 }
 for(let w=1;w<=9;w++)gen(0,w);
}
function finiteMiddle(){
 const cases=new Map;
 let raw=0;const spec=0b111110;
 for(let outside=0;outside<1024;outside++)if(bit[outside]===3&&!(outside>>1&1)){
   const inWord=1023^outside;
   for(let d=0;d<10;d++)if(inWord>>d&1){
     const key=(outside&spec)+":"+(d>=1&&d<=5?d:"ordinary");
     raw++;
     if(cases.has(key)){cases.get(key).classSize++;continue;}
     const q=D[d]+Splus(inWord).filter(x=>x!==D[d]).join("")+D[d], E=intervalPairs(q),masks=[];
     for(let m=0;m<1024;m++){
       const k=bit[m],p=m&inWord,j=bit[p];
       if(k<2||k>5||!j||(m>>k&1))continue;
       if(!E.compatible(Splus(p)))continue;
       // Every L=1 long true root support contributes all distinct extensions
       // of the unique reverse projection inside actual k positions.
       masks.push([m,F[k]*F[9-k]/F[j]]);
     }
     cases.set(key,{q,masks,inWord,outside:Splus(outside).join(""),d,eligible:Splus(inWord&~2).join(""),count:0,best:Infinity,win:null,classSize:1});
   }
 }
 const g=[...cases.values()],Ysum=new Uint8Array(1024);
 let profiles=0,totalWidth=0,widthCounts=Array(10).fill(0),comparisons=0;
 ymaxVectors(v=>{
   const a=v.reduce((s,n)=>s+n,0);totalWidth++;
   if(a===8)return;
   let L=0;for(let i=0;i<10;i++)if(i!==1)L|=1<<v[i];
   if(bit[L]<4)return;
   profiles++;widthCounts[a]++;
   for(let m=1;m<1024;m++)Ysum[m]=Ysum[m&(m-1)]+v[idx[m]];
   for(const e of g){
     let labels=0;for(const c of e.eligible)labels|=1<<v[+c];
     if(bit[labels]!==4)continue;
     e.count++;
     let sum=0;
     for(const [m,w] of e.masks){
       if(labels>>Ysum[m]&1)sum+=w;
       comparisons++;
       if(sum>=e.best)break;
     }
     if(sum<e.best){e.best=sum;e.win=Array.from(v);}
   }
 });
 const best=Math.min(...g.map(x=>x.best));
 ok(same([raw,g.length,profiles,totalWidth,best],[588,62,28476,92377,257640])&&g.every(x=>x.count===10560),"independent exact repeated-role E lower");
 // Test the named concrete minimizer by literal LCS on every real order.
 const witness=[0,0,0,1,1,0,0,1,2,4], ac=[];
 for(const d of [0,1]){
   const q=D[d]+[..."0156789"].filter(x=>x!==D[d]).join("")+D[d],S=maskOf(q);
   let w=0,t=0,labels=0;
   for(const c of Splus(S&~2))labels|=1<<witness[+c];
   for(let m=0;m<1024;m++){
     const k=bit[m];if(k<2||k>5||m>>k&1)continue;
     const a=Splus(m),r=a.reduce((s,x)=>s+witness[+x],0);
     if(!(labels>>r&1))continue;
     perm(a,u=>{if(lcs(q,u)===1){w+=F[9-k];t++;}});
   }
   ok(w===best,"actual named physical E minimum witness");ac.push({q,outside:"234",v:witness,weight:w,targets:t,labels:Splus(labels)});
 }
 return {physicalRolePairs:raw,roles:g.map(({masks,...x})=>({...x,keptSupports:masks.length})),profiles,totalWidth,widthCounts,comparisons,best,witness:ac};
}
function signedFrontier(){
 // Actual length-two orientations are enumerated directly. The safe
 // relaxed columns assign one true order per qualifying support.
 const Q=["01234567","01345678","02345678","03456789"];
 const A=Q.map(q=>{
   const singles=[...D].filter(x=>x!=="1"&&lcs(q,x)===1);
   const twos=[];
   for(let m=0;m<1024;m++)if(bit[m]===2&&!(m>>2&1)){
     const [a,b]=Splus(m),actual=Number(lcs(q,a+b)===1)+Number(lcs(q,b+a)===1);
     if(actual)twos.push([a,b,actual]);
   }
   return {q,singles,twos,tab:Array.from({length:10},()=>Array(5).fill(null)),literal:Array.from({length:10},()=>Array(5).fill(null)),has5:false};
 });
 const minPlus=(T,cost,w,vec)=>{
   cost.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
   let s=0;T[w][0]={value:0};
   for(let c=1;c<=cost.length;c++){
     s+=cost[c-1][0];
     if(T[w][c]===null||s<T[w][c].value)T[w][c]={value:s,v:Array.from(vec),labels:cost.slice(0,c).map(x=>x[1])};
   }
 };
 ymaxVectors(v=>{
   const w=v.reduce((s,x)=>s+x,0);
   for(const R of A){
     const singles=Array(10).fill(0),p=Array(10).fill(0),a=Array(10).fill(0);
     for(const s of R.singles)singles[v[+s]]++;
     for(const [s,t,n] of R.twos){p[v[+s]+v[+t]]++;a[v[+s]+v[+t]]+=n;}
     const L=singles.flatMap((n,j)=>n?[j]:[]);
     if(L.length>4)R.has5=true;
     minPlus(R.tab,L.map(j=>[8*(singles[j]-1)+p[j],j]),w,v);
     minPlus(R.literal,L.map(j=>[8*(singles[j]-1)+a[j],j]),w,v);
   }
 });
 const result=A.map(R=>({
   ...R,perWidth:R.tab.map(w=>w.map(o=>o?.value??null)),
   perWidthTruePairMultiplicity:R.literal.map(w=>w.map(o=>o?.value??null))
 }));
 const w9=result.map(R=>R.perWidth[9].slice(1)),best=Array(5).fill(Infinity);
 for(const R of result)for(let w=1;w<=9;w++)for(let c=0;c<=4;c++){
   const x=R.perWidth[w][c];if(x!==null)best[c]=Math.min(best[c],x);
 }
 ok(same(w9,[[0,2,14,52],[0,3,18,53],[0,2,14,60],[0,3,18,61]])&&
  same(best,[0,0,2,14,52])&&result.every(x=>!x.has5),"relaxed signed Pareto lower in true short fibres");
 // Constructively isolate one actual short with a width-9 query, no need to enumerate all long orders.
 const construction=result.map(R=>({q:R.q,s:R.singles[0],Y:[...D].filter(d=>d!==R.singles[0]).join(""),
   balanceAfterTwo:8}));
 return {width9:w9,minAcrossWidths:best,result,cleanOne:construction};
}
function ledger(E){
 const oldGamma=6975360,C=645120,oldE=30240,GammaTable=[5765760,6209280,6226560,6410880,6606720,6652800,6900480,6612480,6209280];
 const maxC=11*C-4*E,nonmaxC=11*604800,nonempty=11*322560;
 const allGamma=Math.max(...GammaTable.slice(0,8).map((v,i)=>i===6?Math.max(maxC,nonmaxC,nonempty):v));
 const old=21493591649768,lam=660000/11,next=old-lam*(oldGamma-allGamma);
 const sync=[21316587,21402843,21461674,21489082,21488500,Math.floor(next/1e6),21374970,21383859,21191303,362880];
 ok(oldGamma===11*C-4*oldE&&same([maxC,allGamma,lam,next,Math.floor(next/1e6),Math.max(...sync),21493591-Math.max(...sync)],
   [6065760,6652800,60000,21474238049768,21474238,21489082,4509]),"pure single-credit ledger substitution and canonical max");
 return {oldGamma,C,oldE,old,lambda:lam,maxC,nonmaxC,nonempty,GammaTable,allGamma,subpoints:next,raw:Math.floor(next/1e6),sync};
}
const interval=intervalCheck(),middle=finiteMiddle(),frontier=signedFrontier();
console.log(JSON.stringify({interval,middle,frontier,ledger:ledger(middle.best)}));
