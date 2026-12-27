const fs=require('fs'),zlib=require('zlib'),A=require('../r10/author-index.json'),R=require('../r10/native4.json'),D=require('../r17/results.json'),P=require('../r10/results.json');
const fail=(x,m)=>{if(!x)throw Error(m)},sum=a=>a.reduce((x,y)=>x+y,0),w=t=>[362880,40320,5040,720,120,24,6,2,1,1][t.length],sort=C=>C.slice().sort().join(','),eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const k=(sec,id,C,M)=>JSON.stringify([sec,Array.isArray(id)?(sec==="small"?id[0]:id.slice(0,2)):id,sort(C),M]);
const inv=(s,role)=>[...s].map(x=>role.indexOf(x)).join(''),out=(s,role)=>[...s].map(x=>role[+x]).join('');
let reg=new Map;for(let [f,e]of A.F.entries()){let z=k(e.sec,e.id,e.C,e.M);fail(!reg.has(z),'duplicate representative');reg.set(z,f);}

const parts=(group,base='',d=D)=>d.parts[group].flatMap(([name])=>{let f=fs.readFileSync(base+name,'utf8');if(name.endsWith('.gz64'))f=f.trimEnd().split('\n').map(x=>zlib.gunzipSync(Buffer.from(x,'base64')).toString()).join('');return f.trimEnd().split('\n').map(JSON.parse)});
const native=new Map(parts('native','../r17/').map(e=>[e[0],e])),curr=new Map;
for(let [j,[C,m,rows]]of A.J.entries())for(let [f,p,old,t]of rows){fail(!curr.has(f),'dup J');curr.set(f,{j,C:C.split(','),p,old,t});}
function reply(op,q,c,t){
 if(op==='Y')return [...q].filter(d=>t.includes(d)).length;
 if(op==='R'){let a=[];for(let n=2;n<=q.length;n++){let v=0;for(let i=0;i+n<=q.length;i++)v+=t.includes(q.slice(i,i+n));a.push(v)}return a.join(',')}
 if(op==='L'){let dp=new Uint8Array(t.length+1);for(let x of q){let a=0;for(let j=1;j<=t.length;j++){let b=dp[j];dp[j]=Math.max(dp[j],dp[j-1],a+Number(x===t[j-1]));a=b}}return dp[t.length]}
 fail(op==='G'&&(q.length===1?c===0:c>0&&c<q.length),'G cut');let a=0,b=0;for(let j=0;j<q.length;j++)if(q[j]===t[j]){if(j<c)a++;else b++}return a+','+b
}
function type(t){return t<=136?['G',t===128?0:t-128]:[t===137?'Y':t===138?'L':'R',0]}
let recovery=0;
function settle(C,b,M){let a=C.reduce((a,t)=>w(a)>=w(t)?a:t),score=(b+1)*w(a)-sum(C.map(w));if(score>0)return [score,1,C.length-1,0];for(let t of C){let rem=b,paid=M;function ask(op,q,c){recovery++;rem=Math.max(0,rem-1-Number(!!(paid&(1<<q.length))));paid|=1<<q.length;return reply(op,q,c,t)}
let known=[...'0123456789'].filter(d=>ask('Y',d,0)===1),freq=Object.fromEntries(known.map(x=>[x,0]));for(let i=0;i<known.length;i++)for(let j=i+1;j<known.length;j++){let v=ask('L',known[i]+known[j],0);fail(v===1||v===2,'physical safe order');freq[v===2?known[j]:known[i]]++}fail(rem===0&&known.sort((a,b)=>freq[a]-freq[b]).join('')===t,'safe zero')}
return [0,0,0,C.length]}
function play(C,b,M,plan,canon,trans){if(!plan)return settle(C,b,M);let [[op,q,c],children]=plan;q=trans(q);let fee=1+Number(!!(M&(1<<q.length)));fail(/^[0-9]{1,9}$/.test(q)&&b>=fee,'legal paid action');let cells=new Map();for(let t of C){let r=reply(op,q,c,t);if(!cells.has(r))cells.set(r,[]);cells.get(r).push(t)}
let next=new Map;for(let [i,p]of children){let t=trans(canon[i]);fail(C.includes(t),'not in subgroup');let lab=reply(op,q,c,t);fail(!next.has(lab),'nonphysical branch');next.set(lab,p)}
let v=[0,0,0,0];for(let [r,T]of cells){let a=play(T,b-fee,M|(1<<q.length),next.get(r),canon,trans);a.forEach((x,i)=>v[i]+=x)}return v}
function partSig(C,op,q,c){let a=new Map;return C.map(t=>{let z=reply(op,q,c,t);if(!a.has(z))a.set(z,a.size);return a.get(z)}).join(",")}







const rd=(dir,key)=>{let x=JSON.parse(fs.readFileSync(dir+'/index.json')),a=new Map,fr=new Map;for(let [p,h,n]of x.parts[key]){let s=fs.readFileSync(dir+'/'+p,'utf8');fail(require('crypto').createHash('sha1').update('blob '+Buffer.byteLength(s)+'\0').update(s).digest('hex')===h,'shard sha');let ls=s.trimEnd().split('\n');fail(ls.length===n,'shard count');for(let l of ls){let [k,b,c]=l.split(' ');if(k.startsWith('@')){let id=+k.slice(1),v=fr.get(id)??[];fail(+b===v.length,'fragment');v.push(c);fr.set(id,v)}else{fail(!a.has(+k),'duplicate');a.set(+k,JSON.parse(zlib.gunzipSync(Buffer.from(b,'base64'))))}}}for(let [k,v]of fr){fail(!a.has(k),'fragment duplicate');a.set(k,JSON.parse(zlib.gunzipSync(Buffer.from(v.join(''),'base64'))))}return a};
const read20=(prefix)=>new Map(fs.readdirSync('../r20').filter(x=>x.startsWith(prefix+'-')).sort().flatMap(f=>fs.readFileSync('../r20/'+f,'utf8').trim().split('\n').map(l=>{let [j,b]=l.split(' ');return [+j,JSON.parse(zlib.gunzipSync(Buffer.from(b,'base64')))]})));
const old20=read20('native'),older=rd('../r19','exchange'),old21=rd('../r21','native');
const prior=new Set(fs.readdirSync('../r18').filter(x=>x.startsWith('consequences-')).flatMap(f=>fs.readFileSync('../r18/'+f,'utf8').trim().split('\n').flatMap(l=>JSON.parse(zlib.gunzipSync(Buffer.from(l,'base64'))))).find(r=>r[0]==='grafts')[2].ledger.map(r=>r[0]));
let old=new Map(),last=new Map(),small=new Map();
for(let a of older.values())for(let r of a.native){fail(!old.has(r[0]),'old dup');old.set(r[0],r)}
for(let a of old20.values())for(let r of a.nat){fail(!last.has(r[0]),'last dup');last.set(r[0],r)}
for(let a of old21.values())for(let r of a.nat){fail(!small.has(r[0]),'r21 dup');small.set(r[0],r)}
const readR=(dir,key)=>{let x=JSON.parse(fs.readFileSync(dir+'/index.json')),r=x.records[key];return JSON.parse(r.parts.map(([f])=>fs.readFileSync(dir+'/'+f,'utf8')).join(''))};
const prev=new Map();for(let g of require('../r22/hosts.json'))for(let r of readR('../r22','native:'+g.j).w)prev.set(r[0],r);
const fresh=new Map();
for(let g of require('./hosts.json')){let a=readR('.','agenda-'+g.j);for(let o of g.orig){let id=o[0],n=g.rr.find(r=>r[0]===id),lit=a.orig.find(r=>r.id===id);fail(!fresh.has(id)&&!!n&&!!lit,'duplicate orig');fresh.set(id,{g,a,o,n,lit});}}
const seen=new Map,covered=new Set,childBySite=new Set(R.section.map(e=>sort(e.phys))),checked=new Map,classes=new Set,other=new Set;
let gain=0,drop=0,open=0,remain=0,rgap=0,wgap=0,edits=0,signed=[0,0,0,0],oldClosed=0;
for(let e of R.upper){
 const norm=t=>inv(t,e.role),C=e.C.map(norm),f=reg.get(k(e.sec,e.id,C,e.M));fail(f!==undefined,'parent');
 let a=A.F[f],j=curr.get(f),nr=native.get(f);let [op,c]=type(e.t);fail(a.q[0]===op&&a.q[2]===c&&a.q[1]===norm(e.q),'stem');seen.set(f,(seen.get(f)||0)+1);
 for(let child of e.parts){let key=sort(child);fail(childBySite.has(key)&&!covered.has(key),'ancestry');covered.add(key)}
 let trans=s=>out(out(s,j.p),e.role);fail(sort(j.C.map(trans))===sort(e.C),'name transfer');let q=fresh.get(f),or=small.get(f)??last.get(f)??old.get(f);
 if(!nr||nr[3]>=nr[6]||prior.has(f)){fail(!q,'old exact');continue}
 let l=or?.[5]??nr[3],u=or?.[6]??nr[6];if(l===u){fail(!q,'old closed');continue}
 if(prev.has(f)){let r=prev.get(f);fail(r[2]===l&&r[3]===u&&r[4]===r[5]&&!q,'r22 checked');oldClosed++;continue}
 open++;if(C.length!==34){fail(C.length>=35&&!q,'unregistered size');remain++;rgap+=u-l;other.add(j.j);continue}
 fail(q,'missing 34');let {g,a:ag,o,n,lit}=q;
 fail(n[3]===l&&n[6]===u&&ag.F>=l&&ag.F<=u&&g.j===j.j&&eq(g.C,j.C)&&e.M===(1016^(1<<g.m)),'native exact');
 fail(o[0]===f&&o[1][1]===j.p&&o[2]===e.M&&o[4]===a.sec&&eq(o[5],a.id)&&sort(o[3])===sort(a.C),'original named tuple');
 checked.set(f,(checked.get(f)||0)+1);classes.add(j.j);wgap+=u-l;
 let sc=play(e.C,4,e.M,ag.policy,j.C,trans);fail(eq(sc,lit.gains)&&sc[0]===ag.F,'literal signed strategy '+f+' '+JSON.stringify([sc,lit.gains]));if(ag.F>l){edits++;sc.forEach((x,i)=>signed[i]+=x)}
 gain+=ag.F-l;drop+=u-ag.F;
}
fail(seen.size===A.F.length&&covered.size===R.section.length&&Array.from(seen).every(([f,n])=>n===A.F[f].m),'physical coverage');
for(let [f,q]of fresh)fail(checked.get(f)===q.o[1][3],'real entrance multiplicity');
let result={parents:R.upper.length,roles:seen.size,children:covered.size,open,remain,classes:classes.size,other:other.size,rgap,wgap,gain,drop,edits,signed,oldClosed,recovery};
console.log(JSON.stringify(result));fail(checked.size===30&&classes.size===28&&open===1365&&remain===1322&&other.size===710&&rgap===61823&&wgap===1094&&gain===24&&drop===1070&&edits===15&&eq(signed,[688,462,2,46])&&oldClosed===37,'totals');console.log('PASS');


const j7010=require('./hosts.json').find(g=>g.j===7010),t=readR('.','chosen-7010');
let o=j7010.orig[0],translate=s=>out(s,o[1][1]);let C=j7010.C.map(translate);
for(let i=0;i<t.plans.length;i++)fail(eq(play(C,4,o[2],t.plans[i],j7010.C,translate),t.scores[i][0]),'real conflict signed');
let j9480=require('./hosts.json').find(g=>g.j===9480),sh=readR('.','sharedcontrol-9480'),o6=j9480.orig[0],t6=s=>out(s,o6[1][1]);
for(let k of ['solve1','free1','two'])fail(eq(play(j9480.C.map(t6),4,o6[2],sh[k].pol,j9480.C,t6),sh[k].out),'actual distinct menu signed');
let same=readR('.','samefees-9480');for(let r of same.records)for(let i=0;i<2;i++)fail(eq(play(j9480.C.map(t6),4,o6[2],r.plans[i],j9480.C,t6),r.signed[i]),'same-name history signed');
console.log('PASS all 55 pairs, J7010, three J9480 menu plans, recovery',recovery);
