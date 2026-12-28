'use strict';
function dense(C,E,p0,b0,M0,opt={}){let N=C.length,A0=C.map((_,i)=>i),W=C.map(E.weight),P=C.map(t=>Uint8Array.from({length:10},(_,d)=>t.indexOf(String(d))+1)),wordseen=new Set(),partseen=new Set(),rows=[],oldw=new Map(),oldmap=new Map(),ix=new Map(C.map((t,i)=>[t,i])),dirs=[],stats={states:0,menus:0,tested:0,perfect:0},s=opt.seed||731273;
function rnd(n){s=(Math.imul(1664525,s)+1013904223)>>>0;return Math.floor(s*n/4294967296)}
let red=Array.from({length:10},(_,w)=>{let m=new Map();return Uint8Array.from({length:1<<Math.max(0,w-1)},(_,a)=>{let run=0,z=0;for(let i=0;i<w;i++){if(a>>i&1)run++;else if(run){z+=10**(run-1);run=0}}if(!m.has(z))m.set(z,m.size);return m.get(z)})});
function add(k,q){let w=q.length,ky=k+'/'+q;if(!w||w>9||wordseen.has(ky))return;wordseen.add(ky);let d=Uint8Array.from(q,Number),l=new Uint8Array(N),m=new Map(),cut=k-128;
for(let i=0;i<N;i++){let p=P[i],y=0;if(k<137){for(let j=0;j<w;j++)if(p[d[j]]===j+1)y+=j<cut?10:1}
else if(k===139){let a=0;for(let j=1;j<w;j++){let v=p[d[j-1]];if(v&&p[d[j]]===v+1)a|=1<<(j-1)}y=red[w][a]}
else if(k===138){let a=0;for(let j=0;j<w;j++){let v=p[d[j]];if(v){let b=a&-(1<<v);a=(a^(b&-b))|1<<v}}for(;a;a&=a-1)y++}
else for(let j=0;j<w;j++)y+=+(p[d[j]]>0);
if(!m.has(y))m.set(y,m.size);l[i]=m.get(y)}if(m.size<2)return;let key=w+'/'+String.fromCharCode(...l);if(partseen.has(key))return;partseen.add(key);let r={k,q,w,l,rank:m.size,id:rows.length};rows.push(r)}
function split(A,r){let m=new Map();for(let i of A){let y=r.l[i],z=m.get(y);if(!z)m.set(y,z=[]);z.push(i)}return [...m.values()]}
function stop(A,b){let h=0,m=0;for(let i of A){m+=W[i];h=Math.max(h,W[i])}return Math.max(0,(b+1)*h-m)}
function index(A,p){if(!p)return null;let [k,q,ch]=p;oldw.set(k+'/'+q,[k,q]);add(k,q);let l=C.map(t=>E.obs(k,q,t)),g=new Map();for(let i of A){let y=l[i];if(!g.has(y))g.set(y,[]);g.get(y).push(i)}let m=new Map(),d={k,q,l,m,hit:new Set(A),n:A.length,id:dirs.length};dirs.push(d);oldmap.set(A.join('.'),d);for(let [t,u]of ch)m.set(l[ix.get(t)],index(g.get(l[ix.get(t)]),u));return d}if(opt.roots)for(let [k,q]of opt.roots)add(k,q);let old=index(A0,p0);
let gs=Array.from({length:10},(_,w)=>{let a=new Map();for(let t of C)for(let j=0;j+w<=t.length;j++){let x=t.slice(j,j+w);a.set(x,(a.get(x)||0)+1)}return [...a].sort((a,b)=>b[1]-a[1]).map(x=>x[0])});
for(let w=1;w<=4;w++){let mx=w<=3||opt.full4?10**w:1000;for(let j=0;j<mx;j++){let q=String(w===4&&!opt.full4?rnd(10000):j).padStart(w,'0');for(let k of [137,138,139,...(w===1?[128]:Array.from({length:w-1},(_,i)=>129+i))])add(k,q)}}
for(let w=3;w<=9;w++){for(let q of gs[w]){add(139,q);add(138,q);for(let t=1;t<w;t++)add(128+t,q)}
for(let j=0;j<(opt.tries||2200);j++){let cut=1+rnd(w-1),g=gs[cut],h=gs[w-cut];if(g.length&&h.length){let q=g[rnd(g.length)]+h[rnd(h.length)];add(139,q);if(j%3===0)add(138,q)}let q=Array.from({length:w},(_,j)=>C[rnd(N)][j]||String(rnd(10))).join('');add(128+cut,q)}}
for(let [k,q]of oldw.values())for(let j=0;j<q.length;j++)for(let d of '0123456789'){let v=q.slice(0,j)+d+q.slice(j+1);add(k,v)}
rows.sort((a,b)=>b.rank-a.rank||a.id-b.id);let bins=new Uint16Array(80),cnt=new Uint16Array(80),hh=new Uint16Array(80),labs=new Uint8Array(80),cache=new Map(),rootLog=[];
function ret(A,b,M,d){let hold=stop(A,b);if(!d||A.length<2||b<2)return [hold,null];let w=d.q.length,b1=b-1-(M>>w&1);if(b1<=0)return [hold,null];let g=new Map(),v=0,ch=[];for(let i of A){let y=d.l[i];if(!g.has(y))g.set(y,[]);g.get(y).push(i)}for(let [y,T]of g){let [f,p]=ret(T,b1,M|1<<w,d.m.get(y));v+=f;if(p)ch.push([C[T[0]],p])}return v>hold?[v,[d.k,d.q,ch]]:[hold,null]}
function base(A,b,M){let z=oldmap.get(A.join('.'));if(z)return ret(A,b,M,z);let best=[stop(A,b),null];if(A.length<5)return best;let cand=[];for(let d of dirs){if(d.n<A.length/3||d.n>A.length*3)continue;let ov=0;for(let i of A)if(d.hit.has(i))ov++;if(ov)cand.push([ov/(d.n+A.length),d])}cand.sort((a,b)=>b[0]-a[0]||a[1].id-b[1].id);for(let [,d]of cand.slice(0,3)){let r=ret(A,b,M,d);if(r[0]>best[0])best=r}return best}
let costs=Array.from({length:N+1},(_,n)=>n<=1?0:n<=4?1:1+Math.log(n/4)/Math.log(4.9));
function work(A,b,M,dep,root=false){let key=b+';'+M+';'+dep+';'+A.join('.'),res=cache.get(key);if(res)return res;stats.states++;let mass=0;for(let i of A)mass+=W[i];let best=base(A,b,M),ideal=Math.max(best[0],(b-1)*mass);if(A.length<2||b<2||best[0]>=ideal){cache.set(key,best);return best}
let B=root?(opt.rootBeam||28):dep>=2?(opt.beam||8):dep===1?3:1,denseFloor=best[0],lists=Array.from({length:10},()=>[]),marks=Array.from({length:10},()=>new Set()),topcap=root?B:Math.min(B+2,10);
outer:for(let fee of [1,2]){let b1=b-fee;if(b1<=0||b1*mass<=best[0])continue;for(let r of rows){if(1+(M>>r.w&1)!==fee)continue;
let nlab=0;for(let i of A){let v=r.l[i];if(!cnt[v]++)labs[nlab++]=v;bins[v]+=W[i];hh[v]=Math.max(hh[v],W[i])}
let val=0,upper=0,est=0;for(let t=0;t<nlab;t++){let u=labs[t],n=cnt[u],m=bins[u],z=Math.max(0,(b1+1)*hh[u]-m);val+=z;upper+=Math.max(z,(b1- +(n>1))*m);est+=Math.max(z,(b1-costs[n])*m);cnt[u]=bins[u]=hh[u]=0}
if(val>best[0]){best=[val,[r.k,r.q,[]]];if(best[0]>=ideal){stats.perfect++;break outer}}
if(upper<=best[0]||nlab<2||b1<2)continue;let list=lists[r.w];if(list.length===topcap&&list[list.length-1].est>=est)continue;let can=new Map(),sig='';for(let i of A){let y=r.l[i];if(!can.has(y))can.set(y,can.size);sig+=String.fromCharCode(65+can.get(y))}if(marks[r.w].has(sig))continue;marks[r.w].add(sig);list.push({est,upper,r,sig});list.sort((a,b)=>b.est-a.est||a.r.id-b.r.id);if(list.length>topcap)list.pop()}}
if(best[0]<ideal){let rank=lists.flat().sort((a,b)=>b.est-a.est||a.r.id-b.r.id),chosen=rank.slice(0,B),use=new Set(chosen.map(x=>x.r.w));if(dep>=1)for(let z of rank)if(!use.has(z.r.w)){chosen.push(z);use.add(z.r.w);if(chosen.length>=B+3)break}
if(root&&opt.roots){chosen=opt.roots.map(([k,q])=>rows.find(r=>r.k===k&&r.q===q)).filter(Boolean).map(r=>({r,upper:ideal}));}for(let {r,upper}of chosen){if(upper<=best[0]&&!root)continue;let b1=b-1-(M>>r.w&1),m=M|1<<r.w,v=0,ch=[];for(let T of split(A,r)){let [f,p]=work(T,b1,m,Math.max(0,dep-1));v+=f;if(p)ch.push([C[T[0]],p])}
if(root)rootLog.push([r.k,r.q,v]);stats.tested++;if(v>best[0])best=[v,[r.k,r.q,ch]];if(v>=ideal)break}}
cache.set(key,best);return best}
let [v,plan]=work(A0,b0,M0,opt.depth??2,true),signed=E.signed(C,b0,M0,plan);if(v!==signed[0])throw Error('not physical');return {n:N,b:b0,M:M0,prior:E.score(C,b0,M0,p0),signed,plan,menu:rows.length,stats,rootLog}}
module.exports={dense};