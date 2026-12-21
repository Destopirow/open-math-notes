"use strict";
const I=n=>Array.from({length:n},(_,i)=>i);
const sum=x=>x.reduce((s,v)=>s+v,0), xsum=x=>x.reduce((s,v)=>s^v,0);
const dot=(a,b)=>a.map((v,i)=>v+b[i]), mult=(a,k)=>a.map(v=>v*k);
const positive=x=>I(x.length).filter(i=>x[i]>0);
function weight(x){let c=0;for(;x;x&=x-1)c++;return c;}
function cmp(a,b){return a-b;}
function span(S){const a=new Set([0]);for(const x of S)for(const y of [...a])a.add(x^y);return Math.log2(a.size);}
function affine(S){return S.length?span(S.map(x=>x^S[0])):-1;}
const ps=(a,b)=>positive(a).reduce((s,v)=>s+a[v]*b[v],0);
const conv=(a,b)=>I(a.length).map(x=>ps(a,b.map((_,y)=>b[x^y])));
function wht(a){
 const z=a.slice();
 for(let w=1;w<a.length;w*=2)for(let i=0;i<a.length;i+=2*w)for(let j=i;j<i+w;j++){
  const p=z[j],q=z[j+w];z[j]=p+q;z[j+w]=p-q;
 }
 return z;
}
const sq=new Map();
function weak(total,n){
 const key=total+":"+n;
 if(sq.has(key))return sq.get(key);
 const out=[], bars=[];
 function f(start){
  if(bars.length===n-1){
   const stops=[-1,...bars,total+n-1];
   out.push(stops.slice(1).map((v,i)=>v-stops[i]-1));return;
  }
  for(let j=start;j<=total+bars.length;j++){bars.push(j);f(j+1);bars.pop();}
 }
 f(0);sq.set(key,out);return out;
}
function dv(n,k){return I(n).map(i=>+(i===k));}
function rowsValid(F,G,U,V,cap){
 const a=dot(conv(F,U),conv(G,V)), b=dot(conv(G,U),conv(F,V));
 return a.concat(b).every(x=>x>=cap&&(x-cap)%3===0);
}
function givenThree(A,X,Z,F,G,b){
 const n=A.length,cap=256/n;
 const W=dot(mult(A,2),X), U=dot(A,mult(X,2)), V=dot(mult(Z,2),dv(n,b));
 const central=dot(dot(conv(W,Z),U.map((_,i)=>U[i^b])),conv(F,G));
 return central.every(v=>v===cap)&&rowsValid(F,G,U,V,cap);
}
const pq=new Map();
for(let x=0;x<=14;x++)for(let y=0;y<=14;y++)if(x+y<=14)pq.set([8*x+2*y,8*y+2*x].join(","),[x,y]);
function coarse(m){
 const entries=[],cap=256/m;
 for(const f of weak(8,m))for(const g of weak(6,m)){
  const fg=conv(f,g);
  for(const a of weak(4,m))for(let b=0;b<=1;b++){
   const h=I(m).map(i=>cap-fg[i]-16*a[i]-a[i^b]);let x;
   if(!b)x=h.map(v=>v/10);
   else {
    x=[];for(let i=0;i<m;i+=2){const p=pq.get([h[i],h[i^1]].join(","));if(!p)break;x.push(...p);}
   }
   if(x.length!==m||sum(x)!==14||x.some(v=>!Number.isInteger(v)||v<0))continue;
   if(!givenThree(a,x,mult(dv(m,0),8),f,g,b))continue;
   entries.push({x,f,g,a,b,sp:affine(positive(x))});
  }
 }
 return entries;
}
function refine(a,n){
 let r=[[]];
 for(const v of a){const next=[];for(const p of r)for(const q of weak(v,n))next.push(p.concat(q));r=next;}
 return r;
}
function namedShape(x,a,b){
 if(b===0)return "b0";
 const pp=[];for(let i=0;i<x.length;i+=2)pp.push([JSON.stringify([x[i],a[i]]),JSON.stringify([x[i+1],a[i+1]])].sort().join("/"));
 return pp.sort().join("|");
}
function preparation(m,n,E){
 const ic=m*n, cap=256/ic, pow=Math.log2(n);
 const stat=[0,0,0,0,0], attr={};
 for(const {a,x,f,g,b,sp} of E){
  if(sp!==Math.log2(m))continue;
  const zSet=weak(8,n).filter(z=>affine(positive(z))===pow&&(!x.some(X=>z.some(Z=>X*Z>cap))));
  if(!zSet.length)continue;
  let compiled=null;
  for(const A of refine(a,n))for(const z of zSet){
   const R=Array(ic).fill(cap);
   for(let i=0;i<m;i++)for(let j=0;j<n;j++){
    const u=i*n+j;
    R[u]-=x[i]*z[j]+A[u^(b*n)]+(j===0?2*x[i^b]:0);
    for(let k=0;k<n;k++)R[u]-=2*A[i*n+k]*z[j^k];
   }
   if(R.some(v=>v<0))continue;
   stat[0]++;
   if(n===4&&m===4){attr[namedShape(x,a,b)]=R;continue;}
   if(!compiled)compiled=prepareFactors(f,g,n);
   const lhs=wht(R), matches=searchFactors(compiled,lhs);
   if(!matches.length)continue;
   stat[1]++;stat[2]+=matches.length;
   const U=A.map((v,i)=>v+(i%n===0?2*x[i/n]:0)), V=I(ic).map(i=>(i<n?2*z[i]:0)+Number(i===b*n));
   let ok=false;
   for(const [F,G] of matches)if(rowsValid(F,G,U,V,cap)){stat[3]++;ok=true;}
   if(ok)stat[4]++;
  }
 }
 return {m,n,stat,attr};
}
// Independent exact Walsh-factor lookup. The entire rectangle R is tested;
// zero Walsh coefficients contribute a genuine unpinned variable, not division by zero.
const prepareCache=new Map();
function prepareFactors(f,g,n){
 const K=[f.join(","),g.join(","),n].join("/");
 if(prepareCache.has(K))return prepareCache.get(K);
 const ds=refine(f,n).map(F=>{const v=wht(F), idx=I(v.length).filter(k=>v[k]!==0);return {F,v,idx,mask:sum(idx.map(k=>1<<k))}});
 const es=refine(g,n).map(G=>[G,wht(G)]);
 const gs=new Map(), ready={ds,es,gs};
 prepareCache.set(K,ready);return ready;
}
function searchFactors({ds,es,gs},target){
 const matches=[], targetMask=sum(I(target.length).filter(i=>target[i]!==0).map(k=>1<<k));
 for(const {F,v,idx,mask} of ds){
  if((targetMask&~mask)!==0)continue;
  const val=[];let ok=true;
  for(const k of idx){
   if(target[k]%v[k]!==0||Math.abs(target[k]/v[k])>6){ok=false;break;}
   val.push(target[k]/v[k]);
  }
  if(!ok)continue;
  if(!gs.has(mask)){
   const tab=new Map();for(const [G,g] of es){const key=idx.map(i=>g[i]).join(",");const r=tab.get(key)??[];if(!tab.has(key))tab.set(key,r);r.push(G);}gs.set(mask,tab);
  }
  for(const G of gs.get(mask).get(val.join(","))??[])matches.push([F,G]);
 }
 return matches;
}
function highTwo(){
 const rows=[];
 for(let b=0;b<2;b++)for(let x=0;x<=14;x++)for(let f=0;f<=8;f++)for(let g=0;g<=6;g++){
  if(givenThree([4,0],[x,14-x],[8,0],[f,8-f],[g,6-g],b))rows.push([b,x,f,g]);
 }
 return rows;
}
function highFour(){
 const feasible=[];
 for(let b=0;b<4;b++)for(const x of weak(14,4)){
  // C=8 at the origin of the quotient by its own direction. Aggregate only real positive terms.
  const real=I(4).map(u=>64*Number(u===0)+8*x[u]+4*Number(u===b)+2*x[u^b]);
  if(real.every(r=>r<=64))feasible.push([b,x,real]);
 }
 return feasible;
}
function highFive(){
 const basis=[0,1,2,4,8,16], choices=I(32).filter(x=>!basis.includes(x));
 const reduced={}, census={}, B=[], unique={};
 for(let i=0;i<choices.length;i++)for(let j=i+1;j<choices.length;j++){
  const C=basis.concat([choices[i],choices[j]]);
  const W=I(256).filter(m=>m>0&&weight(m)%2===0&&xsum(C.filter((x,k)=>m&(1<<k)))===0).map(weight).sort(cmp);
  const K=W.join(",");census[K]=(census[K]||0)+1;
  if(!reduced[K])reduced[K]=C;
  // Direct finite checks of every normalized affine-basis completion, without importing representatives.
  const mask=new Uint8Array(32);for(const x of C)mask[x]=1;
  const diffs=new Uint8Array(32);for(const x of C)for(const y of C)diffs[x^y]=1;
  for(const b of I(32)){
   if(mask[b])continue;
   const M=I(32).filter(q=>!diffs[q]&&!mask[q^b]);
   if(affine(M)!==5)continue;
   const best=[], maxW=4;
   for(const u of I(32)){
    const cs=M.map(q=>mask[u^q]+2*Number(q===(u^b))).sort(cmp);
    let load=0, left=14;
    for(const c of cs){const add=Math.min(left,maxW);load+=add*c;left-=add;if(left===0)break;}
    if(left===0&&load>8)best.push([u,load,cs.filter(x=>x===0).length]);
   }
   const key=K+":"+b+":"+M.length;
   unique[key]=(unique[key]??0)+1;
   B.push({K,C,b,M,best});
  }
 }
 const rep=Object.entries(reduced).map(([K,C])=>({K,C,b:B.filter(r=>r.C===C).map(({b,M,best})=>({b,M,best}))}));
 return {census,rep,normalizedB:B.length,minimumGuaranteedSlot:Math.min(...B.map(r=>Math.max(0,...r.best.map(q=>q[1])))),uncovered:B.filter(r=>r.best.length===0),unique};
}
const t0=Date.now(), C4=coarse(4), C2=coarse(2), t1=Date.now();
const result={coarse:{4:C4,2:C2},byType:C4.reduce((o,{x,a,b})=>{const k=namedShape(x,a,b);o[k]=(o[k]??0)+1;return o;},{}),
 lower:[], high:null, timing:{coarse:t1-t0}};
for(const [m,n] of [[4,4],[4,2],[2,4]]){
 const now=Date.now();
 result.lower.push({...preparation(m,n,m===4?C4:C2),ms:Date.now()-now});
}
const t2=Date.now();result.high={rank3:highFour(),rank4:highTwo(),rank5:highFive()};
result.timing.high=Date.now()-t2;result.timing.total=Date.now()-t0;
if(typeof module!=="undefined"&&module.exports)process.stdout.write(JSON.stringify(result)+"\n");
return result;