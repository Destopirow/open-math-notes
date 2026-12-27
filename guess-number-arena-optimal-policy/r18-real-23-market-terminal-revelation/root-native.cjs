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





const records=new Map(fs.readdirSync('.').filter(x=>x.startsWith('consequences-')).flatMap(f=>fs.readFileSync(f,'utf8').trim().split('\n').flatMap(l=>JSON.parse(zlib.gunzipSync(Buffer.from(l,'base64'))))).map(([t,k,v])=>[t+'/'+k,v]));
const G=records.get('grafts/0'), ledger=new Map(G.ledger.map(r=>[r[0],r])),mods=new Map(G.mods.map(r=>[r[0],r])),plans=new Map(G.plans.map(r=>[r[0],r])),seen=new Map,checked=new Set,covered=new Set,childBySite=new Set(R.section.map(e=>sort(e.phys)));let score=0,base=0,drop=0,edit=0,targets=0,signed=[0,0,0,0],open=0,closed=0,hist=0,gap=0;
for(const e of R.upper){
 const normalize=t=>inv(t,e.role),C=e.C.map(normalize),f=reg.get(k(e.sec,e.id,C,e.M));fail(f!==undefined,'missing parent');let a=A.F[f],j=curr.get(f),nr=native.get(f);let [op,c]=type(e.t);fail(a.q[0]===op&&a.q[2]===c&&a.q[1]===normalize(e.q),'literal stem mismatch');
 for(let child of e.parts){let key=sort(child);fail(childBySite.has(key)&&!covered.has(key),'actual child ancestry lost');covered.add(key)}
 seen.set(f,(seen.get(f)||0)+1);let trans=s=>out(out(s,j.p),e.role);fail(sort(j.C.map(trans))===sort(e.C),'native renaming');
 if(!nr||nr[3]>=nr[6]){fail(!ledger.has(f),'old exact entered');continue}
 open++;let l=ledger.get(f);
 if(!l){fail(nr[7]>nr[3]&&Math.max(...nr[8])>nr[3],'outside not both');gap+=nr[6]-nr[3];continue}
 fail(l[1]===j.j&&l[3]===nr[3]&&l[4]===nr[6]&&l[2]===j.t,'ledger');let plan=plans.get(j.j),next=Math.max(nr[3],plan[1]);fail(l[5]===next&&Math.max(...nr[8],nr[10])<=next&&next<=nr[6],'fresh-only closure');closed++;drop+=nr[6]-next;checked.add(f);
 if(next===nr[3]){fail(!mods.has(f),'unexpected edit');continue}
 const m=mods.get(f);fail(m&&m[1]===j.j&&m[2]===a.sec&&eq(m[3],a.id)&&m[4]===j.t&&m[5]===j.p&&m[6]===e.C.length&&m[8]===nr[3]&&m[9]===next,'mod metadata');const v=play(e.C,4,e.M,plan[3],j.C,trans);fail(eq(v,m[10])&&v[0]===next,'literal physical score');v.forEach((x,i)=>signed[i]+=x);score+=v[0];base+=nr[3];edit++;targets+=e.C.length;
}
fail(covered.size===R.section.length&&seen.size===A.F.length&&Array.from(seen).every(([f,n])=>n===A.F[f].m),'native coverage');
fail(checked.size===ledger.size&&open===1957&&closed===25&&gap===73466&&drop===111&&edit===7&&targets===198&&score===627&&base===609&&eq(signed,[627,193,1,4]),'totals '+JSON.stringify({open,closed,gap,drop,edit,targets,base,score,signed}));
console.log(JSON.stringify({parents:R.upper.length,roles:seen.size,covered:covered.size,open,closed,gap,drop,edit,targets,base,score,signed,recovery}))
