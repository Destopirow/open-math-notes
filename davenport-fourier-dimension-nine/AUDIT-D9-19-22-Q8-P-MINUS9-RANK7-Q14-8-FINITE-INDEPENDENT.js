"use strict";
const t0=Date.now();
const I=n=>Array.from({length:n},(_,i)=>i);
const sum=a=>a.reduce((s,x)=>s+x,0), sx=a=>a.reduce((s,x)=>s^x,0);
const ranks=a=>{const s=new Set([0]);for(const x of a)for(const y of [...s])s.add(x^y);return Math.log2(s.size)};
const ar=pts=>ranks(pts.map(x=>x^pts[0]));
const supp=a=>I(a.length).filter(i=>a[i]>0);
const parityMom=a=>sx(I(a.length).filter(i=>a[i]%2));
function bits(mask,n){return I(n).filter(i=>(mask>>>i)&1);}
function count(mask){let c=0;for(let u=mask>>>0;u;u=(u&(u-1))>>>0)c++;return c;}
function mask(a){let m=0;for(const x of a)m|=1<<x;return m>>>0;}
function subsets(items,k,f){const p=[];(function rec(start){if(p.length===k){f(p);return;}for(let i=start;i<=items.length-(k-p.length);i++){p.push(items[i]);rec(i+1);p.pop();}})(0);}
function chooseWeights(allowed,mass,cap,f){
 const a=new Uint8Array(allowed.length);
 function fill(p,left){
  if(p===a.length){if(!left)f(a);return;}
  for(let w=Math.max(0,left-(a.length-1-p)*cap);w<=Math.min(left,cap);w++){a[p]=w;fill(p+1,left-w);}
 }fill(0,mass);
}
function conv(x,y){const z=Array(x.length).fill(0);for(const i of supp(x))for(const j of supp(y))z[i^j]+=x[i]*y[j];return z;}
function coordData(){
 const basis=[0,1,2,4,8,16],extra=I(32).filter(x=>!basis.includes(x));
 const out={basisCompletions:0,types:[0,0,0],tooFewShifts:0,representatives:Array(3).fill(null),goodShapesWithFewerThanTwoPlanes:0};
 subsets(extra,2,Q=>{
  out.basisCompletions++;
  const P=basis.concat(Q), relations=[];
  subsets(I(8),4,k=>{if(sx(k.map(i=>P[i]))===0)relations.push(mask(k));});
  const translateAvoid=I(32).filter(d=>P.every(c=>!P.includes(c^d)));
  if(relations.length<2){out.tooFewShifts++;if(translateAvoid.length>=7)out.goodShapesWithFewerThanTwoPlanes++;return;}
  const j=count(relations[0]&relations[1]);
  if(j>2||!relations.every(a=>relations.every(b=>a===b||count(a&b)===j)))throw Error("unexpected relation overlap");
  out.types[j]++;
  if(out.representatives[j]===null)out.representatives[j]=P;
 });
 const outRows=out.representatives.map(P=>{
  const D=I(32).filter(d=>P.every(c=>!P.includes(c^d)));
  const partitions=[];subsets(P,3,p=>partitions.push([p.slice(),P.filter(v=>!p.includes(v))]));
  const capRow=(U,z,ceiling)=>{const a=new Uint8Array(32);for(const x of U)for(const s of z)if(++a[x^s]>ceiling)return false;return true};
  const small=[0,0,0], doubled=[0,0,0];
  const bCounts=[];
  for(const b of I(32).filter(b=>!P.includes(b))){
   const M=D.filter(d=>!P.includes(d^b)); bCounts.push([b,M.length]);
   subsets(M,7,X=>{small[0]++;for(const [a,c] of partitions){small[1]++;if(capRow(X,a,2)&&capRow(X,c,2))small[2]++;}});
   chooseWeights(M,14,2,x=>{
    doubled[0]++;
    for(const [,Z5] of partitions){
     doubled[1]++;
     const a=new Uint8Array(32);a[b]=2;
     let ok=true;outer: for(let i=0;i<M.length;i++) if(x[i]) for(const z of Z5){const u=M[i]^z;a[u]+=x[i];if(a[u]>4||P.includes(u)){ok=false;break outer;}}
     if(ok)doubled[2]++;
    }
   });
  }
  return {P,D,bCounts,small,doubled};
 });
 return {...out, rows:outRows};
}
function pairData(){
 const N=16,D=[0,1], n=[0,0,0,0,0,0],doubled=[0,0], roomHistogram={}, leafHistogram={};
 function placements(M,C,b,K,W,S,onGood){
  const budget=I(N).map(u=>D.includes(u)?0:K-S*(u===b));
  const load=new Uint8Array(N), w=new Uint8Array(N);
  const ccols=M.map(m=>C.map(z=>z^m));
  function step(pos,left){
   if(pos===M.length){if(left===0)onGood(w);return;}
   const q=M[pos], hits=ccols[pos];
   for(let v=Math.min(W,left,...hits.map(u=>budget[u]-load[u]));v>=Math.max(0,left-W*(M.length-pos-1));--v){
    w[q]=v;for(const u of hits)load[u]+=v;
    step(pos+1,left-v);
    for(const u of hits)load[u]-=v;
   }w[q]=0;
  }step(0,W===2?7:14);
 }
 for(let cm=0;cm<(1<<N);cm++){
  if(count(cm)!==6)continue;
  const C=bits(cm,N);if(sx(C)!==1||ranks(C.concat(1))!==4)continue;
  n[0]++;
  for(let b=2;b<N;b++){
   const M=I(N).filter(v=>![v,v^1,v^b].some(u=>(cm>>>u)&1));
   if(M.length<4)continue;
   n[1]++;roomHistogram[M.length]=(roomHistogram[M.length]??0)+1;
   const clamp=I(N).map(u=>(cm>>>u)&1?0:4);
   const p=[], limit=(x,y)=>I(N).every(u=>x[u]+x[u^1]+2*y[u^b]<=clamp[u]);
   placements(M,C,b,4,2,2,x=>p.push(Uint8Array.from(x)));
   n[2]+=p.length;leafHistogram[p.length]=(leafHistogram[p.length]??0)+1;
   let found=false;
   for(const x of p){
    if(limit(x,x))n[3]++;
    for(const y of p)if(limit(x,y)&&limit(y,x)){n[4]++;found=true;}
   }
   if(found)n[5]++;
   placements(M,C,b,8,4,4,x=>{doubled[0]++;if(I(N).every(u=>x[u]+x[u^1]+2*x[u^b]<=2*clamp[u]))doubled[1]++;});
  }
 }
 return {n,doubled,roomHistogram,leafHistogram};
}
function lists(m,n){
 const r=[];chooseWeights(I(n),m,m,a=>r.push(Array.from(a)));return r;
}
function character(k,i){return count(k&i)%2?-1:1;}
function transform(x){return I(x.length).map(k=>sum(x.map((v,i)=>v*character(k,i))));}
const add=(a,b)=>a.map((v,i)=>v+b[i]), times=(a,k)=>a.map(v=>k*v);
const delta=(N,b)=>I(N).map(i=>+(i===b));
function factors(n){
 const dict=new Map();
 for(const f of lists(8,n))for(const g of lists(6,n)){
  const ff=transform(f), gg=transform(g), key=ff.map((v,i)=>v*gg[i]).join(",");
  if(!dict.has(key))dict.set(key,[]);
  dict.get(key).push([f,g]);
 }
 return dict;
}
function center(A,X,Z,b){
 const n=A.length, cap=256/n;
 const W=add(times(A,2),X), U=add(A,times(X,2)), V=add(times(Z,2),delta(n,b));
 const ordinary=conv(W,Z), R=I(n).map(u=>cap-ordinary[u]-U[u^b]);
 return {U,V,R,cap};
}
function exterior(f,g,U,V,cap){
 const L=add(conv(f,U),conv(g,V)).map(x=>x-cap), H=add(conv(g,U),conv(f,V)).map(x=>x-cap);
 return (L.concat(H).every(v=>v>=0&&v%3===0))?[times(L,1/3),times(H,1/3)]:null;
}
function marginX(n,wantRank=Math.log2(n)){
 const out={n,wantRank,scanned:0,stats:{},winners:[]};
 const X=times(delta(n,0),14), dict=factors(n), massA=lists(4,n), massZ=lists(8,n);
 for(const b of I(n))for(const A of massA){
  if(parityMom(A)!==0||ranks(supp(A))!==Math.log2(n))continue;
  for(const Z of massZ){
   if(ar(supp(Z))!==wantRank)continue;
   out.scanned++;
   const {U,V,R,cap}=center(A,X,Z,b);
   if(Math.min(...R)<0)continue;
   const k=[...A].sort((a,b)=>a-b).join(",");
   if(!out.stats[k])out.stats[k]=[0,0,0];
   out.stats[k][0]++;
   for(const [f,g] of dict.get(transform(R).join(","))??[]){
    out.stats[k][1]++;
    const ex=exterior(f,g,U,V,cap);
    if(ex){out.stats[k][2]++;out.winners.push({b,A,Z,R,f,g,ex});}
   }
  }
 }
 return out;
}
function double6(){
 const dict=factors(4), details=[], unique=new Set();
 const stats=[0,0,0,0,0], shapes={}, coarseGroups=new Set();
 for(let beta=0;beta<2;beta++)for(let a=1;a<14;a++)for(let z=1;z<8;z++)for(const A of lists(4,4)){
  const X=[a,0,14-a,0], Z=[z,8-z,0,0], b=2*beta;
  const {U,V,R,cap}=center(A,X,Z,b);
  if(Math.min(...R)<0)continue;
  const possible=dict.get(transform(R).join(","))??[];
  stats[0]++;
  if(possible.length)stats[1]++;
  stats[2]+=possible.length;
  let found=false;
  for(const [f,g] of possible){
   const ex=exterior(f,g,U,V,cap);
   if(!ex)continue;
   found=true;stats[3]++;
   const row={b,X,Z,A,R,f,g,ex,xf:parityMom(f),xg:parityMom(g)};
   unique.add([b,X,Z,A,R].map(a=>Array.isArray(a)?a.join(","):a).join("|"));
   coarseGroups.add(JSON.stringify([b,X,Z,A,[f[0]+f[1],f[2]+f[3]],[g[0]+g[1],g[2]+g[3]]]));
   const name=JSON.stringify([X,Z,A,R,row.xf,row.xg]);
   shapes[name]=(shapes[name]??0)+1;details.push(row);
  }
  if(found)stats[4]++;
 }
 return {stats,unique:unique.size,originalCoarseGroups:coarseGroups.size,shapes,details};
}
const result={plane:coordData(),pair:pairData(),margin4:marginX(4),margin2:marginX(2),nested56:marginX(4,1),nested66:marginX(2,0),double6:double6()};
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
if(!eq(result.plane.rows.map(x=>x.small),[[0,0,0],[72,4032,0],[408,22848,0]])||
   !eq(result.plane.rows.map(x=>x.doubled),[[0,0,0],[324,18144,0],[6960,389760,0]])||
   !eq(result.pair.n,[476,3080,11648,0,0,0])||!eq(result.pair.doubled,[29120,0])||
   !eq(result.margin4.stats["0,0,2,2"],[156,6816,0])||!eq(result.margin4.stats["1,1,1,1"],[36,0,0])||
   result.margin2.winners.length!==4||result.double6.stats[3]!==68||result.double6.stats[4]!==4||result.double6.originalCoarseGroups!==22||
   result.plane.goodShapesWithFewerThanTwoPlanes!==0)throw Error(JSON.stringify(result));
result.elapsedMs=Date.now()-t0;
if(typeof module!=="undefined"&&module.exports) process.stdout.write(JSON.stringify(result)+"\n");
return result;