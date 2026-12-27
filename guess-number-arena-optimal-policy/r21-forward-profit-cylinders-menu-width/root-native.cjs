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
const old20=read20('native'),older=rd('../r19','exchange'),now=rd('.','native'),fronts=rd('.','fronts'),proofs=rd('.','proofs');
const prior=new Set(fs.readdirSync('../r18').filter(x=>x.startsWith('consequences-')).flatMap(f=>fs.readFileSync('../r18/'+f,'utf8').trim().split('\n').flatMap(l=>JSON.parse(zlib.gunzipSync(Buffer.from(l,'base64'))))).find(r=>r[0]==='grafts')[2].ledger.map(r=>r[0]));
let old=new Map(),last=new Map(),fresh=new Map();
for(let a of older.values())for(let r of a.native){fail(!old.has(r[0]),'old dup');old.set(r[0],r)}
for(let a of old20.values())for(let r of a.nat){fail(!last.has(r[0]),'last dup');last.set(r[0],r)}
for(let [j,a]of now)for(let r of a.nat){fail(!fresh.has(r[0]),'new dup');fresh.set(r[0],{r,a})}
let seen=new Map,covered=new Set,childBySite=new Set(R.section.map(e=>sort(e.phys))),checked=new Set,cls=new Set,edit=0,gain=0,drop=0,close=0,upchange=0,open=0,small=0,large=0,lgap=0,sgap=0,signed=[0,0,0,0],origCount=0;
for(let e of R.upper){const norm=t=>inv(t,e.role),C=e.C.map(norm),f=reg.get(k(e.sec,e.id,C,e.M));fail(f!==undefined,'parent');let a=A.F[f],j=curr.get(f),nr=native.get(f);let [op,c]=type(e.t);fail(a.q[0]===op&&a.q[2]===c&&a.q[1]===norm(e.q),'stem');seen.set(f,(seen.get(f)||0)+1);for(let child of e.parts){let key=sort(child);fail(childBySite.has(key)&&!covered.has(key),'ancestry');covered.add(key)}let trans=s=>out(out(s,j.p),e.role);fail(sort(j.C.map(trans))===sort(e.C),'name transfer');let q=fresh.get(f),or=last.get(f)??old.get(f);
if(!nr||nr[3]>=nr[6]||prior.has(f)){fail(!q,'old exact');continue;}
let l=or?.[5]??nr[3],u=or?.[6]??nr[6],fr=or?.[7]??nr[7],pa=or?.[8]??Math.max(...nr[8]);if(l===u){fail(!q,'old closed');continue;}
open++;if(C.length>32){fail(!q,'large changed');large++;lgap+=u-l;continue;}
fail(q&&last.has(f)&&fr>l&&pa<=l,'missing fresh-only');small++;sgap+=u-l;checked.add(f);cls.add(j.j);
let [id,ct,L,U,v,h,f2,p2,lit]=q.r;fail(id===f&&ct===j.t&&L===l&&U===u&&p2===pa&&v===h&&f2<=fr,'native endpoints/ct');fail(q.a.j===j.j&&eq(q.a.C,j.C)&&e.M===(1016^(1<<q.a.m)),'fee names');
fail(v===Math.max(l,q.a.lo)&&f2===Math.min(fr,q.a.fu)&&h===Math.min(u,Math.max(f2,p2,nr[10])),'changed endpoint equation');
if(v>l){let src=q.a.orig.find(x=>x[0]===id);fail(src&&src[1]===j.p&&src[2]===e.M&&src[3]===a.sec&&eq(src[4],a.id)&&sort(src[5])===sort(a.C),'literal origin');let sc=play(e.C,4,e.M,q.a.plan,j.C,trans);fail(eq(sc,lit)&&sc[0]===v,'literal signed');sc.forEach((x,i)=>signed[i]+=x);edit++;origCount++}else fail(lit===null,'unimproved lit');gain+=v-l;drop+=u-h;close+=+(v===h);upchange+=+(h<u);
}
fail(seen.size===A.F.length&&covered.size===R.section.length&&Array.from(seen).every(([f,n])=>n===A.F[f].m),'physical coverage');
fail(checked.size===fresh.size&&open===1572&&small===170&&large===1402&&cls.size===145&&sgap===869&&lgap===63764&&edit===9&&gain===12&&drop===857&&close===170&&upchange===169&&eq(signed,[470,203,7,38]),'totals '+JSON.stringify({open,small,large,classes:cls.size,sgap,lgap,edit,gain,drop,close,upchange,signed}));
function masks(C,q){let a=new Map;for(let i=0;i<C.length;i++){let r=reply(...q,C[i]);a.set(r,(a.get(r)??0n)|(1n<<BigInt(i)))}return [...a.values()]}
function score(C,q){let a=new Map;for(let t of C){let r=reply(...q,t),v=a.get(r)??[0,0];v[0]+=w(t);v[1]=Math.max(v[1],w(t));a.set(r,v)}return sum([...a.values()].map(([m,h])=>Math.max(0,2*h-m)))}
let cc=[0,0,0,0,0],prc=0;for(let [j,g]of fronts){let a=now.get(j),p=old20.get(j);fail(a&&p&&eq(g.C,a.C)&&g.m===a.m&&g.fin[0]===p.v&&g.fin[1]===p.fu,'front prior');let d=g.ds.map(([id,mask,L,U,key,pi,c])=>{let S=g.C.filter((_,i)=>(BigInt(mask>>>0)>>BigInt(i))&1n);let row=proofs.get(key);if(!row)return [BigInt(mask>>>0),L,U,L,U];let [K,q]=row;fail(sort(S.map(t=>out(t,pi)))===K,'canonical gate identity');if(q.lower>L){let [op,word,cut]=q.word;let real=[op,inv(word,pi),cut];fail(score(S,real)===q.lower,'literal tariff lower');}prc++;return [BigInt(mask>>>0),L,U,Math.max(L,q.lower),Math.min(U,Math.max(L,q.upper))]});let v=g.fin[0],u=v;for(let [q,z,cap,ids,l0,u0]of g.rows){let M=masks(g.C,q);let got=ids.map(i=>d[i][0]);fail(new Set(got).size===got.length&&got.every(x=>M.includes(x)),'physical full reply');const x=k=>ids.reduce((s,i)=>s+d[i][k],z);fail(x(1)===l0&&Math.min(cap,x(2))===u0,'old row arithmetic');v=Math.max(v,x(3));u=Math.max(u,Math.min(cap,x(4)));cc[1]++;cc[3]+=M.length;}fail(v===a.lo&&Math.min(g.fin[1],u)===a.fu,'new full row maxima');for(let o of g.nat){let t=p.nat.find(x=>x[0]===o[0]);fail(eq(o,t.slice(0,9)),'predecessor native table '+JSON.stringify([o,t]));let r=a.nat.find(x=>x[0]===o[0]);let roof=Math.min(o[6],Math.max(o[5],o[8],Math.min(o[7],u)));fail(roof===r[5]&&r[4]===roof,'native exact via physical gates');cc[4]+=o[2]}cc[0]++;cc[2]+=d.length;}
fail(eq(cc,[145,4370,7301,13679,170]),'front totals '+cc);console.log(JSON.stringify({parents:R.upper.length,roles:seen.size,children:covered.size,open,small,large,classes:cls.size,sgap,lgap,edit,gain,drop,close,upchange,signed,recovery,front:cc,pricedOccurrences:prc}));
