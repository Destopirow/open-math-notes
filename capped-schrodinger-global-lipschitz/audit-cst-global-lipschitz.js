"use strict";
const ok=(x,s)=>{if(!x)throw new Error(s)};
const abs=x=>x<0n?-x:x;
const sum=x=>x.reduce((a,b)=>a+b,0n);
const max=x=>x.reduce((a,b)=>a>b?a:b,0n);
let state=87518934;
const r=n=>((state=Math.imul(1664525,state)+1013904223>>>0)>>>16)%n;
const arcs=[[0,1],[1,2],[2,0],[2,3],[3,0],[0,1],[1,3],[3,3]], V=4;
const inc=x=>{const b=Array(V).fill(0n);arcs.forEach(([u,v],i)=>{b[u]+=x[i];b[v]-=x[i]});return b};
const norm=x=>sum(x.map(abs)), offset=arcs.map(()=>BigInt(r(7)-3));
const inst=()=>{
 const w=arcs.map(()=>BigInt(r(6))), c=w.map(v=>BigInt(r(1+3*Number(v))));
 const pi=Array.from({length:V},()=>BigInt(r(9)-4));
 const gap=arcs.map(([u,v],i)=>pi[u]-pi[v]-offset[i]);
 const x=w.map((v,i)=>gap[i]<=0n?0n:v*gap[i]>=c[i]?c[i]:v*gap[i]);
 // Certificate: x minimizes x^2/(2w)+(offset-pi_tail+pi_head)x over its own interval.
 x.forEach((v,i)=>{const slope=v-w[i]*gap[i];ok(v>=0n&&v<=c[i],"box");
   if(c[i]>0n){if(v===0n)ok(slope>=0n,"lower KKT");else if(v===c[i])ok(slope<=0n,"upper KKT");else ok(slope===0n,"interior KKT");}});
 return {w,c,x,b:inc(x)};
};
const test=(o,n)=>{
 const z=n.x.map((a,i)=>a-o.x[i]), good=Array.from({length:V},()=>[]);
 const dd=z.map((_,i)=>max([abs(n.c[i]-o.c[i]),3n*abs(n.w[i]-o.w[i])]));
 let changedReference=0,blockedCap=0,zeroReference=0, moved=0, tau=z.map((v,i)=>{
   if(!v)return 0n;
   const [a,b]=v>0n?[o,n]:[n,o], [u,t]=v>0n?arcs[i]:arcs[i].slice().reverse();
   if(!a.w[i])zeroReference++;
   else if(a.x[i]===a.c[i])blockedCap++;
   else if(a.x[i]*b.w[i]>=b.x[i]*a.w[i])changedReference++;
   else {moved++;good[u].push(t);return 0n}
   ok(abs(v)<=dd[i],"charged discrepancy");
   return v;
 });
 const vis=Array(V).fill(0);
 const dfs=u=>{ok(vis[u]!==1,"good cycle");if(!vis[u]){vis[u]=1;good[u].forEach(dfs);vis[u]=2}};
 for(let u=0;u<V;u++)dfs(u);
 const z0=z.map((v,i)=>v-tau[i]), sz=norm(inc(z0)), B=norm(n.b.map((a,i)=>a-o.b[i])), D=sum(dd);
 ok(2n*norm(z0)<=BigInt(V-1)*sz && 2n*max(z0.map(abs))<=sz,"DAG divergence");
 ok(2n*norm(z)<=BigInt(V-1)*B+2n*BigInt(V)*D && 2n*max(z.map(abs))<=B+2n*D+2n*max(dd),"general bound");
 return [changedReference,blockedCap,zeroReference,moved];
};
const bank=Array.from({length:256},inst), hit=Array(4).fill(0);
let pairs=0;
for(let i=0;i<bank.length;i++)for(let j=0;j<i;j++){
 test(bank[i],bank[j]).forEach((v,k)=>hit[k]+=v);pairs++;
}
ok(hit.every(x=>x>0),"each logical branch reached");
const gcd=(a,b)=>b?gcd(b,a%b):abs(a);
const R=(a,b=1n)=>{ok(b>0n,"positive denominator");const d=gcd(a,b);return [a/d,b/d]};
const ad=([a,b],[c,d])=>R(a*d+b*c,b*d), neg=([a,b])=>[-a,b], su=(a,b)=>ad(a,neg(b));
const mu=([a,b],[c,d])=>R(a*c,b*d), le=([a,b],[c,d])=>a*d<=b*c, lt=(a,b)=>!le(b,a);
const eq=(a,b)=>le(a,b)&&le(b,a), ar=v=>lt(v,R(0n))?neg(v):v, mr=a=>a.reduce((x,y)=>le(x,y)?y:x,R(0n));
const sr=a=>a.reduce(ad,R(0n)), mn=(...a)=>a.reduce((x,y)=>le(x,y)?x:y), pos=x=>mr([x]);
const dv=([a,b],[c,d])=>R(a*d,b*c);
const H=R(1n,2n);
const phy=m=>{
 const a=m?R(2n*m,m*m+1n):R(0n), b=m?R(m*m-1n,m*m+1n):R(1n);
 ok(eq(ad(mu(a,a),mu(b,b)),R(1n)),"unitary");
 const root1=ad(a,b),root2=su(b,a),w=[a,b,b,a];
 const p=[H,H],q=[mu(H,mu(root1,root1)),mu(H,mu(root2,root2))];
 const cap=[mu(a,root1),mu(b,root1),mu(b,root2),mu(a,root2)];
 const x=[cap[0],su(q[0],cap[0]),su(H,cap[0]),ad(su(H,q[0]),cap[0])];
 ok(eq(ad(x[0],x[2]),H)&&eq(ad(x[1],x[3]),H)&&eq(ad(x[2],x[3]),q[1]),"Born marginals");
 ok(x.every((v,i)=>le(R(0n),v)&&le(v,cap[i])),"feasible");
 if(m){
   ok(x.every(v=>lt(R(0n),v)),"positive endpoint plan");
   ok(lt(mu(mu(x[0],x[3]),mu(b,b)),mu(mu(x[1],x[2]),mu(a,a))),"negative entropy derivative at right cap");
 } else ok(eq(x[0],R(0n))&&eq(x[3],R(0n)),"unique from zero reference");
 return {w,p,q,x,c:cap.map((v,i)=>mn(v,p[i%2],q[i>>1])),s:[root1,root1,root2,root2]};
};
const m=[0n,15n,17n,21n,23n,30n,45n,61n,82n], qbank=m.map(phy);
let phyPairs=0, phyBad=0;
for(const a of qbank)for(const b of qbank){
 const dz=a.x.map((v,i)=>su(b.x[i],v));
 const dw=a.w.map((v,i)=>ar(su(b.w[i],v))), eta=mr(dw);
 const B=sr([...a.p.map((v,i)=>ar(su(b.p[i],v))),...a.q.map((v,i)=>ar(su(b.q[i],v)))]);
 const tau=dz.map((z,i)=>{
   if(eq(z,R(0n)))return R(0n);
   const [o,n]=lt(z,R(0n))?[b,a]:[a,b];
   if(o.w[i][0]!==0n&&!eq(o.x[i],o.c[i])&&lt(mu(o.x[i],n.w[i]),mu(n.x[i],o.w[i])))return R(0n);
   const j=i>>1,k=i%2;
   const r=ad(dv(pos(su(n.p[k],o.p[k])),n.p[k]),dv(pos(su(n.q[j],o.q[j])),n.q[j]));
   ok(le(ar(z),ad(mu(n.x[i],r),mu(n.s[i],dw[i]))),"instance relative cap/reference charge");
   phyBad++;
   return ar(z);
 });
 ok(le(sr(tau),ad(B,mu(R(8n),eta))),"relative total charge");
 ok(le(mr(tau),ad(mu(H,B),mu(R(2n),eta))),"relative single charge");
 const d1=sr(dz.map(ar)), dinf=mr(dz.map(ar));
 ok(le(dinf,ad(mu(R(2n),B),mu(R(10n),eta))),"strong CST max");
 ok(le(mu(H,d1),ad(mu(R(11n,4n),B),mu(R(16n),eta))),"strong CST TV");
 phyPairs++;
}
console.log({weightedNetworkPairs:pairs,branchHits:{normalizedOrder:hit[0],activeCap:hit[1],zeroReference:hit[2],good:hit[3]},physicalPlans:qbank.length,orderedPhysicalPairs:phyPairs,physicalBadCharges:phyBad});
