'use strict';
const fs=require('node:fs'),zlib=require('node:zlib'),crypto=require('node:crypto'),D=require('./results.json'),A=require('../r10/author-index.json'),P=require('../r16/results.json');
const assert=(b,m)=>{if(!b)throw Error(m)},sum=a=>a.reduce((x,y)=>x+y,0),eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b),fact=n=>n<2?1:n*fact(n-1),wt=s=>fact(9-s.length),digits='0123456789',map=(s,p)=>[...s].map(x=>p[+x]).join(''),per=p=>[...p].sort().join('')===digits;
function read(g,base='.',manifest=D){return manifest.parts[g].flatMap(([name,h,n])=>{let b=fs.readFileSync(base+'/'+name);assert(crypto.createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex')===h,'file hash '+name);let t=b.toString().trimEnd();if(name.endsWith('.gz64'))t=t.split('\n').map(x=>zlib.gunzipSync(Buffer.from(x,'base64')).toString()).join('').trimEnd();let r=t.split('\n').map(JSON.parse);assert(r.length===n,'manifest row count');return r})}
const J=A.J.map(a=>a[0].split(',')),old=new Map(read('native','../r16',P).filter(r=>r[3]<r[7]).map(r=>[r[1],r])),front=new Map(read('front')),registry=read('registry').map(a=>a[1]),sources=read('source').map(a=>a[1]),S=registry.map(a=>a[0].split(',')),orb=read('orbit'),seed=new Map(read('seed')),piv=new Map(read('pivots')),paid=new Map(read('paid')),end=new Map([...seed,...piv]);
function response([o,q,c],t){assert(/^[0-9]{1,9}$/.test(q),'word');if(o==='Y')return String([...q].filter(d=>t.includes(d)).length);if(o==='R'){let v=[];for(let n=2;n<=q.length;n++){let k=0;for(let a=0;a+n<=q.length;a++)if(t.includes(q.slice(a,a+n)))k++;v.push(k)}return v.join('/')}if(o==='L'){let d=Array(t.length+1).fill(0);for(let x of q){let next=[0];for(let j=1;j<=t.length;j++)next.push(Math.max(next[j-1],d[j],d[j-1]+ +(x===t[j-1])));d=next}return String(d[t.length])}assert(o==='G'&&(q.length===1?c===0:0<c&&c<q.length),'G cut');let v=[0,0];for(let i=0;i<q.length;i++)v[+(i>=c)]+=+(q[i]===t[i]);return v.join('/')}
function groups(C,q){let M=new Map();for(let [i,t]of C.entries()){let y=response(q,t);if(!M.has(y))M.set(y,[]);M.get(y).push(i)}return M}
function value(C,q){return sum([...groups(C,q).values()].map(a=>{let w=a.map(i=>wt(C[i]));return Math.max(0,2*Math.max(...w)-sum(w))}))}
let stats={fronts:0,words:0,allFeedback:0,gates:0,refs:0,termWords:0,primalCards:0,primalTerms:0,incidences:0,rational:0,rounded:0,columns:0,rayAblationCards:0,rayUse:0,upperRoots:0,masks:0,oldMenu:0,newMenu:0};
function rayRoof(s,a,ds,old){if(!ds.length)return s;let one=Math.min(...ds.map(i=>a[i][0]+ds.length-1));if(old)return one;let layers=[s,s-1].map((v,k)=>{let d=[0,0,0];for(let i of ds){let bits=a[i][k+1];if(!bits)return -Infinity;if(bits&2)d[1]++;else if(bits&4)d[2]++;else d[0]++}return v-d[0]+d[1]+Math.floor(d[2]/2)});return Math.min(one,Math.max(...layers,s-2+ds.length))}
const cards=new Map(orb),oldAb=new Map(read('single-ray')),out=[];
const pairSig=(a,b)=>a.length+':'+b.length+':'+[...b].map(s=>a.includes(s)?a.indexOf(s):'-').join(',');
for(let id of [767,796,797,865,1273]){
 const T=S[id],W=sum(T.map(wt)),lookup=new Map(T.map((s,i)=>[s,i])),idx=new Map(),tc=Array(10).fill(0),tables=[new Map(),new Map()];
 for(let t of T)tc[t.length]++;
 for(let [a,i]of T.entries())for(let [b,j]of T.entries()){if(a===b)continue;let k=pairSig(i,j);if(!idx.has(k))idx.set(k,[]);idx.get(k).push([i,j])}
 let donors=0,anchors=0,maps=0,active=0;
 for(let [di,[ty,N,U,ref,adj]]of sources.entries()){
 let B=ty==='exchange'?2:1,credit=ty==='ray'?2:0,nc=Array(10).fill(0),nw=sum(N.map(wt));
 for(let s of N)nc[s.length]++;
 let max=sum(nc.map((n,l)=>n&&Math.min(n,tc[l])*fact(9-l)));
 if((B+1)*max<=nw+U[2]-credit)continue;
 donors++;
 const digitsUsed=[...new Set(N.join(''))].sort(),seen=new Set();
 for(let [ia,a]of N.entries())for(let [ib,b]of N.entries()){
 if(ia===ib)continue;let list=idx.get(pairSig(a,b));if(!list)continue;
 for(let [x,y]of list){
 let p=Array(10).fill(-1),used=new Set;
 let yes=true;for(let [s,t]of [[a,x],[b,y]])for(let k=0;k<s.length;k++){let q=+s[k],v=+t[k];if(p[q]!==-1&&p[q]!==v)yes=false;else if(p[q]===-1&&used.has(v))yes=false;p[q]=v;used.add(v)}
 if(!yes)throw Error('pair signature');anchors++;
 let rem=digitsUsed.filter(d=>p[+d]===-1);
 function go(k){
 if(k<rem.length){let d=+rem[k];for(let v=0;v<10;v++)if(!used.has(v)){p[d]=v;used.add(v);go(k+1);p[d]=-1;used.delete(v)}return}
 maps++;let key=digitsUsed.map(d=>p[+d]).join('');if(seen.has(key))return;seen.add(key);active++;
 let I=[],del=[],loss=0,mass=0;
 for(let [h,s]of N.entries()){let j=lookup.get([...s].map(c=>p[+c]).join(''));if(j===undefined){del.push(h);loss+=wt(s)}else{I.push(j);mass+=wt(s)}}
 I.sort((a,b)=>a-b);let k0=I.join(',');
 for(let z=0;z<2;z++){let cap=ty==='exchange'?Math.floor((U[2]+loss)/2):ty==='ray'?rayRoof(U[2],adj,del,!!z):U[2]+loss,v=mass-cap;if(v<=0)continue;let old=tables[z].get(k0);if(old===undefined||old<v)tables[z].set(k0,v)}
 }go(0)
 }
 }
 }
 let st=[];for(let k=0;k<2;k++){let c=k===0?cards.get(id).cert[2]:oldAb.get(id),T=tables[k],d=BigInt(c[5][2]),price=new Map(c[7].map(([i,v])=>[i,BigInt(v)])),best=Math.max(0,...T.values());assert(T.size===c[0]&&best===c[1],'complete direct universe '+id+' '+k+' '+T.size+' '+c[0]+' '+best+' '+c[1]);for(let [support,v]of T){let p=support.split(',').reduce((s,i)=>s+(price.get(+i)??0n),0n);assert(p>=d*BigInt(v),'direct dual '+id)}st.push([T.size,best,c[2],c[3]])}
 let a={id,donors,anchors,maps,active,st};out.push(a);console.log(JSON.stringify(a));
}
