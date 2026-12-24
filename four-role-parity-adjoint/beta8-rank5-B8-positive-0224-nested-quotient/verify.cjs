// Four- and eight-site physical quotient certificate for positive [0,2,2,4] B8.
// Each recursive sign or integer split is over a multiset of actual charges.
'use strict';
const R=[0,1,2,3],tot=a=>a.reduce((s,x)=>s+x,0),eq=(a,b)=>String(a)===String(b),J=[1,1,1,1],N=[0,0,0,0],B=[2,4,2,0],comp=n=>{let a=[];for(let i=0;i<=n;i++)for(let j=0;j<=n-i;j++)for(let k=0;k<=n-i-j;k++)a.push([i,j,k,n-i-j-k]);return a},cv=(a,b)=>R.map(j=>R.reduce((s,i)=>s+a[i]*b[i^j],0)),sh=(a,u)=>a.map((_,i)=>a[i^u]),add=(a,b,d=1)=>a.map((x,i)=>x+d*b[i]),imp=g=>R.map(j=>+(j===0)+ +(j===g));
// Projected ordinary cells: four-site C parity, fixed masses, and the opposite cap.
function entries(row,i,K,theta){const o=[];let w=row.w[i];for(let c of comp(row.C[i])){if(c.some((x,j)=>((x+ +(i===0&&j===0)-w/4)%2)!==0))continue;for(let d of comp(row.D[i])){const t=add(c,d,2),z=add(d,c,2),f=sh(cv(B,z),theta);if(f.some((x,j)=>x>32+3*K[i^row.v][j]))continue;o.push({c,d,t,z,f});}}return o}
// Cross all four labels by their common f; then match two plus two T contributions.
function h0(row,theta){const H=[1,0,0,0],K=R.map(()=>H),cells=R.map(i=>entries(row,i,K,theta)),maps=cells.map(cell=>{let m=new Map();for(const o of cell){let k=o.f.join(',');if(!m.has(k))m.set(k,[]);m.get(k).push(o)}return m});
let n=0;for(const [k,l] of maps[0]){const g=maps.map(m=>m.get(k));if(g.some(a=>!a))continue;let f=l[0].f;const t=new Set();for(const a of g[0])for(const b of g[1])t.add(add(a.t,b.t).join(','));for(const a of g[2])for(const b of g[3])if(t.has(R.map(j=>32+3*H[j]-f[j]-a.t[j]-b.t[j]).join(',')))n++;}return n}
// Ordinary two-label blocks (used before any signed witness search).
function h1(row,theta,g){const H=imp(g),K=[H,H,N,N],cells=R.map(i=>entries(row,i,K,theta));let blocks=[0,2].map(i=>{let a=[];for(const l of cells[i])for(const r of cells[i+1]){
if(!eq(l.f,r.f))continue;const s=add(l.t,r.t),q=R.map(j=>32+3*K[i][j]-s[j]-s[j^g]);if(q.every(x=>x>=0))a.push({q,f:l.f});}return a});let n=0;if(row.v<2){if(blocks.every(a=>a.some(k=>eq(k.f,k.q))))n=1}else{const left=new Set(blocks[0].map(k=>k.q.concat(k.f).join(',')));for(const k of blocks[1])if(left.has(k.f.concat(k.q).join(',')))n++;}return n}
// Fiberwise positive/negative-charge choices for a fixed unsigned composition.
function signs(m,n){let a=[];function rec(i,v,s){if(i===4){if(s===n)a.push(v);return}for(let j=-m[i];j<=m[i];j+=2)rec(i+1,[...v,j],s+j)}rec(0,[],0);return a}
// Return each actual-compatible SIGNED coarse configuration (never just a spectral signature).
function decone(r,i,o){
const P=signs(o.c,r.p[i]),Q=signs(o.d,r.q[i]),a=[];
for(const p of P)for(const q of Q){let w=add(p,q,2);if(!i)w[0]-=3;
if(w[0]+w[2]!==r.w[i]/2||w[1]+w[3]!==r.w[i]/2||((w[0]-w[2])%4)||((w[1]-w[3])%4))continue;
a.push({...o,w,p,q,n:cv(B,add(q,p,2)).map(x=>r.sn*x)});}
return a}
// H2: enumerate A, alpha, loose K and common offset. Check all self/pair physical equations.
function h2all(r){let cases=0,ok=[];const As=[[4,0,0,0],[2,2,0,0],[2,0,2,0],[2,0,0,2],[1,1,1,1]];
for(const [aidx,A] of As.entries()){const pas=(1-2*(r.am%2))*2;let acs= signs(A,pas).filter(a=>tot(a.map(x=>x*x))===4&&a.every((x,i)=>(x-A[i])%2===0));
for(const alpha of acs){const ks=R.filter(j=>Math.abs(alpha[j])===2).flatMap(j=>R.map(k=>R.map(x=>2*+(x===j)+2*+(x===k))));if(!ks.length)ks.push(A);for(const theta of (r.v===0?R:[0])){
const memo=new Map();for(const k of ks){cases++;let K=[k,N,N,N];let pairOK=true;for(const i of (r.v===0?[1,2,3,0]:[2,0])){
const j=i^r.v;const ts=x=>{const mk=[x,K[x],K[x^r.v]].join("/");if(memo.has(mk))return memo.get(mk);let arr=[];for(const o of entries(r,x,K,theta))for(const u of decone(r,x,o)){const req=cv(A,u.t).map((y,l)=>32+3*K[x][l]-y);if(req.some(x=>x<0))continue;const y=cv(alpha,u.w).map(x=>-x);arr.push({send:u.f.concat(sh(u.n,theta)),want:req.concat(y)})}memo.set(mk,arr);return arr};let l=ts(i);
if(i===j){if(!l.some(u=>eq(u.send,u.want))){pairOK=false;break}}else{let a=new Set(l.map(u=>u.send.concat(u.want).join(',')));if(!ts(j).some(u=>a.has(u.want.concat(u.send).join(',')))){pairOK=false;break}}
}if(pairOK)ok.push([aidx,alpha,k,theta]);}
}}}return {cases,ok}}
// H1 baseline: ordinary pair signatures, then signed pair signatures, retaining all matched records.
function h1signed(r){if(r.v!==2||r.w.some(x=>x!==0))throw Error('wrong inlet');let cases=0,ok=[],sizes=[];
for(const g of R){
const H=imp(g),K=[H,H,N,N];
const cells=R.map(i=>entries(r,i,K,0));let blocks=[0,2].map(i=>{const a=[];for(const l of cells[i])for(const v of cells[i+1])if(eq(l.f,v.f)){const s=add(l.t,v.t),q=R.map(j=>32+3*K[i][j]-s[j]-s[j^g]);if(q.every(x=>x>=0))a.push({l,v,q,f:l.f,key:(i?l.f.concat(q):q.concat(l.f)).join(',')})}return a});
let use=blocks.map(a=>new Set(a.map(k=>k.key)));blocks=blocks.map((a,i)=>a.filter(k=>use[i^1].has(k.key))); 
for(const a0 of signs(H,(r.am<2?(r.am%2?-2:2):0)))for(const a1 of signs(H,(r.am>=2?(r.am%2?-2:2):0))){
cases++;if(!blocks[0].length)continue;
let n=0,caches=R.map(()=>new Map()),opt=(i,o)=>{if(!caches[i].has(o))caches[i].set(o,decone(r,i,o));return caches[i].get(o)};
let keyMap=new Map(),keys=new Set();for(const [j,block] of blocks.entries())for(const k of block){const i=2*j;for(const l of opt(i,k.l))for(const v of opt(i+1,k.v)){const u=add(cv(a0,l.w),cv(a1,v.w)).concat(add(cv(a1,l.w),cv(a0,v.w))).map(x=>-x),send=l.n.concat(v.n),key=k.key+';'+(j?send.concat(u):u.concat(send)).join(',');if(!j){if(!keyMap.has(key))keyMap.set(key,[]);keyMap.get(key).push([l,v]);keys.add(key)}else if(keys.has(key)){n++;for(const z of keyMap.get(key))ok.push({g,profile:[...z,l,v]});}}}
sizes.push(keys.size);
}}return {cases,ok,sizes}}
// H1 last case: split every species and sign along one actual E-bit annihilating g.
function lift8(r,profile){const r8=[0,1,2,3,4,5,6,7],qs=[0,2,1,5],m=(r.am%2?-2:2),a=r.am>>1,cv8=z=>r8.map(x=>2*qs.reduce((sum,k)=>sum+z[x^k],0)),K=(i,x)=>(i<2&&x===0?2:0),opts=profile.map((o,i)=>{
const st=R.map(x=>{let arr=[],cp=(o.c[x]+o.p[x])/2,cm=(o.c[x]-o.p[x])/2,dp=(o.d[x]+o.q[x])/2,dm=(o.d[x]-o.q[x])/2;for(let u=0;u<=cp;u++)for(let v=0;v<=cm;v++)for(let y=0;y<=dp;y++)for(let z=0;z<=dm;z++)arr.push([u+v,y+z,u-v,y-z]);return arr});
let arr=[];for(const u of st[0])for(const v of st[1])for(const x of st[2])for(const y of st[3]){const lo=[u,v,x,y],f0=(k,V)=>lo.map(q=>q[k]).concat(lo.map((q,x)=>V[x]-q[k])),c=f0(0,o.c),d=f0(1,o.d),p=f0(2,o.p),q=f0(3,o.q),w=add(p,q,2);if(!i)w[0]-=3;
if([0,1].some(j=>(w[j]-w[j^2])%2||w[j]-w[j^2]!==w[j^4]-w[j^6]))continue;
const f=cv8(add(d,c,2)),t=add(c,d,2);if(f.some((v,j)=>v>16+3*K(i^2,j)))continue;
arr.push({f,t,sw:w.map(x=>-m*x),sn:cv8(add(q,p,2)).map(x=>r.sn*x)});}return arr});
let keys=new Set(),n=0,nb=[];for(const i of [0,2]){let v=0;for(const u of opts[i])for(const l of opts[i+1])if(eq(u.f,l.f)){
const t=add(u.t,l.t),need=t.map((x,j)=>16+3*K(i,j)-2*x);if(need.some(x=>x<0))continue;
let want=need.concat(a?l.sw.concat(u.sw):u.sw.concat(l.sw)),send=u.f.concat(u.sn,l.sn),key=(i?send.concat(want):want.concat(send)).join(',');
v++;if(!i)keys.add(key);else if(keys.has(key))n++;
}nb.push(v)}return{counts:opts.map(k=>k.length),blocks:nb,n}}// Verify real origin, spectral support, registered inputs and all scopes.
function certify(ordinaryText,shard){
const assert=(x,m)=>{if(!x)throw Error(m)};
const beta=[0,16,8,24,4,2,1,23],b=beta.reduce((x,y)=>x^y,0);assert(b===16,'b');
const old=e=>((e&1)?3:0)^((e&2)?5:0)^((e&4)?1:0)^((e&8)?8:0);
const G=Array.from({length:16},(_,j)=>j),B16=G.map(j=>beta.filter(x=>(x&15)===old(j)).length);
const sgn=(j,h)=>{let x=j&h,s=1;while(x){s=-s;x&=x-1}return s},BH=G.map(h=>G.reduce((s,j)=>s+B16[j]*sgn(j,h),0));
assert(eq(B16,[2,0,0,0,1,1,1,1,2,0,0,0,0,0,0,0]),'support');assert(eq(BH,[8,4,4,4,0,4,4,4,4,0,0,0,-4,0,0,0]),'zero set');
const ord=JSON.parse(ordinaryText);assert(shard.length===11200,'shard');const rows=[];
for(let i=0;i<shard.length;i+=14){const t=shard.slice(i,i+14),r=ord[parseInt(t.slice(0,3),36)];assert(r.r===5&&t[3]==='8'&&r.C.length===4,'bad rank size');
const p=[...t.slice(6,10)].map(x=>parseInt(x,36)-15),q=[...t.slice(10)].map(x=>parseInt(x,36)-15),am=parseInt(t[4],36),sn=t[5]==='1'?-1:1,w=p.map((x,j)=>x+2*q[j]-3*+(j===0));assert(w.every(x=>x%4===0),'w');
rows.push({...r,p,q,am,sn,w});}
const report={b,B16,BH,rows:[0,0,0],ordinaryScopes:[0,0],h1Nonzero:0,h1Zero:0,h1SignedRegistrations:0,h1CoarseRows:0,h1CoarseProfiles:0,h1SurvivingTypes:[],h1LiftCellOptions:0,h1LiftBlockPairs:0,h1LiftJoins:0,h2Registrations:0,h2JoinedRegistrations:0};
const seen=new Set(),typ=new Set();
for(const r of rows){const h=r.h;report.rows[h]++;if(h===0||(h===1&&r.w.some(x=>x!==0))){if(h===1)report.h1Nonzero++;
const k=[h,r.v,r.C,r.D,r.w.map(x=>Math.abs(x))].join('/');if(!seen.has(k)){seen.add(k);if(!h){for(const th of R){report.ordinaryScopes[0]++;assert(!h0(r,th),'h0 ordinary match '+k)}}else{for(const th of R)for(const g of R){report.ordinaryScopes[1]++;assert(!h1(r,th,g),'h1 nonzero ordinary match '+k)}}}
}else if(h===1){
report.h1Zero++;assert(r.am>=0&&r.am<4&&r.v===2&&eq(r.p,[-1,0,0,0])&&eq(r.q,[2,0,0,0]),'h1 baseline');const result=h1signed(r);report.h1SignedRegistrations+=result.cases;if(result.ok.length){report.h1CoarseRows++;typ.add([r.C,r.D].join('/'))}for(const z of result.ok){assert(z.g===0,'noncollapsed coarse match');report.h1CoarseProfiles++;const got=lift8(r,z.profile);report.h1LiftCellOptions+=tot(got.counts);report.h1LiftBlockPairs+=tot(got.blocks);report.h1LiftJoins+=got.n;}
}else{assert(h===2&&(r.v===0||r.v===1)&&r.am>=0&&r.am<2,'h2 bank');const t=h2all(r);report.h2Registrations+=t.cases;report.h2JoinedRegistrations+=t.ok.length;}}
report.h1SurvivingTypes=[...typ].sort();assert(eq(report.rows,[320,264,216])&&report.h1Nonzero===192&&report.h1Zero===72&&report.h1SignedRegistrations===504&&report.h1CoarseRows===32&&report.h1CoarseProfiles===80&&typ.size===4&&report.h1LiftJoins===0&&report.h2Registrations===9984&&!report.h2JoinedRegistrations,'census');return report;
}
if(typeof module!=='undefined'){module.exports=certify;if(require.main===module){const fs=require('fs'),path=require('path'),crypto=require('crypto');
if(!process.argv[2])throw Error('Usage: node verify.cjs /path/to/open-math-notes');
const root=path.join(process.argv[2],'four-role-parity-adjoint','beta8-signed-quotient-bank');
function read(p,sha){const b=fs.readFileSync(path.join(root,p));if(crypto.createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex')!==sha)throw Error('input blob mismatch: '+p);return b.toString('utf8')}
console.log(JSON.stringify(certify(read('author-ordinary-order.json','79c69dcf01a9e3ec212fe015fe2a6020adeeaa1f'),read('shards/D9-BETA8-ALL-RANK-QUOTIENT-SIGNED-JOIN-5-8-0.txt','17a48959e4c604413464ff10972089100951ccee')),null,2));}}
