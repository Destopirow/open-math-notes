'use strict';
// All donor tests use the whole observable cohort. No hidden target is an input to the action selector.
function weave(C,E,S,b0,M0,opt={}){const N=C.length,W=C.map(E.weight),all=C.map((_,i)=>i),ix=new Map(C.map((t,i)=>[t,i])),cap=opt.cap??4,limit=opt.maxStates??0,pref=opt.root?.[1]??'any';
let nodes=[],rows=[],R=new Map,by=new Map,inv=all.map(()=>[]),sig=(A,b,M)=>b+'/'+M+'/'+A.join('.'),rootWord;
function row(k,q){let ky=k+'/'+q,o=R.get(ky);if(o)return o;let obs=new Map(),l=Uint8Array.from(C,t=>{let y=E.obs(k,q,t);if(!obs.has(y))obs.set(y,obs.size);return obs.get(y)});o={id:rows.length,k,q,w:q.length,l,rank:obs.size};rows.push(o);R.set(ky,o);return o}
function groups(A,r){let m=new Map;for(let i of A){let v=r.l[i];if(!m.has(v))m.set(v,[]);m.get(v).push(i)}return m}
let sp=new Set,ids=new Set;
function index(A,b,M,p){if(!p)return;let [k,q,ch]=p,r=row(k,q),key=sig(A,b,M),lk=key+'/'+r.id,z=by.get(key);if(!z)by.set(key,z=[]);if(!sp.has(lk)){sp.add(lk);z.push(r.id);let d={n:A.length,b,M,r,id:nodes.length};for(let i of A)inv[i].push(d.id);nodes.push(d)}let g=groups(A,r);for(let [t,u]of ch){let i=ix.get(t);if(i===undefined)throw Error('unknown');let T=g.get(r.l[i]);if(!T?.includes(i))throw Error('not observable');index(T,b-1-(M>>r.w&1),M|1<<r.w,u)}}
for(let p of S)index(all,b0,M0,p);
let WORD=[...rows],seen=new Int16Array(nodes.length),avoid=new Set,cache=new Map,stats={states:0,partial:0,exact:0,solved:0,leaves:0},num=0,element=new Int16Array(100),mult=new Int32Array(100),maxW=new Int16Array(100),labels=new Uint8Array(100);
function price1(A,b,r,m){let g=0,s=0,c=0;for(let i of A){let y=r.l[i];if(!element[y]++)labels[g++]=y;mult[y]+=W[i];if(W[i]>maxW[y])maxW[y]=W[i]}for(let j=0;j<g;j++){let y=labels[j],n=element[y],w=mult[y];c+=Math.max(0,(b+1)*maxW[y]-w);s+=w*Math.log(n);element[y]=mult[y]=maxW[y]=0}return [c,g,s]}
function go(A,b,M){let id=sig(A,b,M),was=cache.get(id);if(was)return was;stats.states++;let mass=0,h=0;for(let i of A){mass+=W[i];h=Math.max(h,W[i])}let v=Math.max(0,(b+1)*h-mass),p=null;let ideal=(b-1)*mass,save=()=>{let o=[v,p];cache.set(id,o);return o};if(A.length===1||b<2||ideal<=v)return save();
let ex=by.get(id)||[],asks=new Set(ex),selected=[];stats.exact+=ex.length;
if(A.length<=21){let bestCandidate=new Map;for(let r of WORD){if(r.rank<2)continue;let fee=1+(M>>r.w&1),b1=b-fee;if(b1<1||b1*mass<=v)continue;let [sc,n,loss]=price1(A,b1,r,mass);if(sc>v){v=sc;p=[r.k,r.q,[]];if(v===ideal){stats.leaves++;return save()}}if(b1>=2&&n>1){let est=b1*mass-1.23*loss-0.06*Math.max(0,r.w-3),z=bestCandidate.get(r.w);if(!z||est>z[0])bestCandidate.set(r.w,[est,r.id])}}if(A.length<=14)for(let a of [...bestCandidate.values()].sort((x,y)=>y[0]-x[0]).slice(0,2))asks.add(a[1]);}
let matched=[];for(let i of A)for(let j of inv[i]){let d=nodes[j];if(d.n>A.length*3||d.n<A.length/3||Math.abs(d.b-b)>2)continue;if(!seen[j]++)matched.push(j)}
let best=new Map;for(let j of matched){let d=nodes[j],a=seen[j];seen[j]=0;if(asks.has(d.r.id)||a<Math.min(2,A.length)||a*3<Math.min(A.length,d.n))continue;let s=2*a/(A.length+d.n)-.032*Math.abs(b-d.b)-.024*(d.M!==M);let z=best.get(d.r.id);if(!z||s>z[0])best.set(d.r.id,[s,d.r.id])}
let lim=cap;if(!ex.length&&A.length>45)lim=Math.min(cap,3);if(!ex.length&&A.length<21)lim=Math.min(cap,2);for(let [s,j] of [...best.values()].sort((a,b)=>b[0]-a[0]||a[1]-b[1]).slice(0,lim)){asks.add(j);stats.partial++}
if(A.length===N&&pref!=='any'){asks.clear();let q=pref;let r=rows.find(r=>r.q===q&&r.k===opt.root[0]&&S.some(p=>p&&p[0]===r.k&&p[1]===q));if(!r)throw Error('root missing '+q);asks.add(r.id)}
for(let j of asks){let r=rows[j],b1=b-1-(M>>r.w&1),m=M|1<<r.w;if(b1<=0||b1*mass<=v)continue;let G=groups(A,r);if(G.size<=1)continue;let s=0,ch=[];for(let T of G.values()){let [x,u]=go(T,b1,m);s+=x;if(u)ch.push([C[T[0]],u])}if(s>v){v=s;p=[r.k,r.q,ch]}if(v>=ideal)break}
stats.solved++;if(limit&&stats.solved>limit)throw Error('budget');return save()}

let [v,plan]=go(all,b0,M0),signed=E.signed(C,b0,M0,plan);if(v!==signed[0])throw Error('replay');return {v,plan,signed,stats}}
module.exports={weave};
