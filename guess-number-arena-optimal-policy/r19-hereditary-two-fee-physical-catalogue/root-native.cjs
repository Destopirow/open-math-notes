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






const records=new Map(fs.readdirSync('.').filter(x=>x.startsWith('exchange-')).flatMap(f=>fs.readFileSync(f,'utf8').trim().split('\n').map(l=>{let [j,b]=l.split(' ');return [+j,JSON.parse(zlib.gunzipSync(Buffer.from(b,'base64')))]})));
const prior=new Set(fs.readdirSync('../r18').filter(x=>x.startsWith('consequences-')).flatMap(f=>fs.readFileSync('../r18/'+f,'utf8').trim().split('\n').flatMap(l=>JSON.parse(zlib.gunzipSync(Buffer.from(l,'base64'))))).find(r=>r[0]==='grafts')[2].ledger.map(r=>r[0]));
let rows=new Map;for(let [j,a] of records)for(let r of a.native){fail(r[1]===j&&!rows.has(r[0]),'unique native');rows.set(r[0],{r,a})}
let gain=0,drop=0,closure=0,edit=0,small=0,oldGap=0,newGap=0,open=0,checked=new Set,seen=new Map,covered=new Set,childBySite=new Set(R.section.map(e=>sort(e.phys))),signed=[0,0,0,0],cohort={};
for(let e of R.upper){
 const normalize=t=>inv(t,e.role),C=e.C.map(normalize),f=reg.get(k(e.sec,e.id,C,e.M));fail(f!==undefined,'missing parent');let a=A.F[f],j=curr.get(f),nr=native.get(f);let [op,c]=type(e.t);fail(a.q[0]===op&&a.q[2]===c&&a.q[1]===normalize(e.q),'literal stem mismatch');
 for(let child of e.parts){let key=sort(child);fail(childBySite.has(key)&&!covered.has(key),'actual child ancestry lost');covered.add(key)}
 seen.set(f,(seen.get(f)||0)+1);let trans=s=>out(out(s,j.p),e.role);fail(sort(j.C.map(trans))===sort(e.C),'native renaming');
 if(!nr||nr[3]>=nr[6]||prior.has(f)){fail(!rows.has(f),'old exact entered');continue}
 open++;oldGap+=nr[6]-nr[3];let q=rows.get(f);if(C.length>32){fail(!q,'outside changed');newGap+=nr[6]-nr[3];continue}fail(q,'missing small');small++;checked.add(f);
 let [id,jid,ct,l,u,nl,nu,fr,pa,lit]=q.r;fail(id===f&&jid===j.j&&ct===j.t&&l===nr[3]&&u===nr[6],'old native endpoints');fail(nl===Math.max(l,q.a.v)&&fr===Math.min(nr[7],q.a.fu)&&pa===Math.max(...nr[8].map((x,i)=>Math.min(x,q.a.P[i])))&&nu===Math.min(u,Math.max(nr[10],fr,pa))&&nl<=nu,'new endpoints');
 if(nl>l){fail(q.a.plan,'missing plan');let v=play(e.C,4,e.M,q.a.plan,j.C,trans);fail(eq(v,lit)&&v[0]===nl,'literal score');v.forEach((x,i)=>signed[i]+=x);edit++}else fail(lit===null,'unchanged replay');
 gain+=nl-l;drop+=u-nu;newGap+=nu-nl;closure+=+(nu===nl);let name=C.length<=13?'<=13':C.length<=20?'14-20':'21-32';let z=cohort[name]??=[0,0,0,0];z[0]++;z[1]+=+(nu===nl);z[2]+=nl-l;z[3]+=u-nu;
}
fail(seen.size===A.F.length&&covered.size===R.section.length&&Array.from(seen).every(([f,n])=>n===A.F[f].m),'coverage');
fail(checked.size===rows.size&&open===1932&&small===530&&edit===73&&closure===143&&gain===175&&drop===1644&&oldGap===73466&&newGap===71647&&eq(signed,[2884,1379,8,97]),'totals '+JSON.stringify({open,small,edit,closure,gain,drop,oldGap,newGap,signed}));
console.log(JSON.stringify({parents:R.upper.length,roles:seen.size,covered:covered.size,open,small,rows:rows.size,edit,closure,gain,drop,oldGap,newGap,signed,cohort,recovery}));
