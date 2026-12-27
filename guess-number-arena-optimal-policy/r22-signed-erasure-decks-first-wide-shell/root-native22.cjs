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
let old=new Map(),last=new Map(),small=new Map(),fresh=new Map();
for(let a of older.values())for(let r of a.native){fail(!old.has(r[0]),'old dup');old.set(r[0],r)}
for(let a of old20.values())for(let r of a.nat){fail(!last.has(r[0]),'last dup');last.set(r[0],r)}
for(let a of old21.values())for(let r of a.nat){fail(!small.has(r[0]),'r21 dup');small.set(r[0],r)}
const ix=JSON.parse(fs.readFileSync('index.json')),data=k=>JSON.parse(ix.records[k].parts.map(([f])=>fs.readFileSync(f,'utf8')).join(''));
for(let g of require('./hosts.json')){let z=data('native:'+g.j);for(let r of z.w){fail(!fresh.has(r[0]),'new dup');fresh.set(r[0],{r,g,z})}}
let seen=new Map,covered=new Set,childBySite=new Set(R.section.map(e=>sort(e.phys))),checked=new Map,cls=new Set,othercls=new Set,edit=0,gain=0,drop=0,close=0,open=0,remaining=0,rgap=0,smallclosed=0,wgap=0,signed=[0,0,0,0],upchange=0;
for(let e of R.upper){
 const norm=t=>inv(t,e.role),C=e.C.map(norm),f=reg.get(k(e.sec,e.id,C,e.M));fail(f!==undefined,'parent');
 let a=A.F[f],j=curr.get(f),nr=native.get(f);let [op,c]=type(e.t);fail(a.q[0]===op&&a.q[2]===c&&a.q[1]===norm(e.q),'stem');seen.set(f,(seen.get(f)||0)+1);
 for(let child of e.parts){let key=sort(child);fail(childBySite.has(key)&&!covered.has(key),'ancestry');covered.add(key)}
 let trans=s=>out(out(s,j.p),e.role);fail(sort(j.C.map(trans))===sort(e.C),'name transfer');let q=fresh.get(f),or=small.get(f)??last.get(f)??old.get(f);
 if(!nr||nr[3]>=nr[6]||prior.has(f)){fail(!q,'old exact');continue}
 let l=or?.[5]??nr[3],u=or?.[6]??nr[6];if(l===u){fail(!q,'old closed');if(small.has(f))smallclosed++;continue}
 open++;if(C.length!==33){fail(C.length>=34&&!q,'small or unregistered change');remaining++;rgap+=u-l;othercls.add(j.j);continue}
 fail(q,'missing wide');let [id,ct,L,U,v,h,src,lit]=q.r;let g=q.g,z=q.z;
 fail(id===f&&ct===j.t&&L===l&&U===u&&v===h&&g.j===j.j&&eq(g.C,j.C)&&e.M===(1016^(1<<g.m)),'native exact and names');
 fail(g.orig.some(x=>x[0]===id&&x[1][1]===j.p&&x[2]===e.M&&x[4]===a.sec&&eq(x[5],a.id)&&sort(x[3])===sort(a.C)),'original named tuple');
 checked.set(f,(checked.get(f)||0)+1);cls.add(j.j);wgap+=u-l;
 if(v>l){let sc=play(e.C,4,e.M,z.plan,j.C,trans);fail(eq(sc,lit.gains)&&sc[0]===v,'literal signed strategy '+id+' '+JSON.stringify([sc,lit.gains]));sc.forEach((x,i)=>signed[i]+=x);edit++}else fail(lit===null,'unimproved lit');
 gain+=v-l;drop+=u-h;close+=+(v===h);upchange+=+(h<u);
}
fail(seen.size===A.F.length&&covered.size===R.section.length&&Array.from(seen).every(([f,n])=>n===A.F[f].m),'physical coverage');
for(let [f,q]of fresh)fail(checked.get(f)===q.r[1],'real entrance multiplicity');
fail(checked.size===fresh.size&&cls.size===20&&open===1402&&remaining===1365&&othercls.size===738&&rgap===62917&&wgap===847&&gain===39&&drop===808&&close===37&&edit===23&&upchange===37&&eq(signed,[1342,691,1,67]),'totals '+JSON.stringify({open,remaining,cls:cls.size,other:othercls.size,rgap,wgap,gain,drop,close,edit,upchange,signed,smallclosed}));
console.log('PASS',JSON.stringify({parents:R.upper.length,roles:seen.size,children:covered.size,open,remaining,classes:cls.size,other:othercls.size,rgap,wgap,gain,drop,close,edit,upchange,signed,smallclosed,recovery}));
