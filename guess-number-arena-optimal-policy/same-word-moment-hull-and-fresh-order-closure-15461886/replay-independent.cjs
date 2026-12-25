const fs=require('fs'),zlib=require('zlib'),A=require('../r10/author-index.json'),R=require('../r10/native4.json'),D=require('./results.json'),P=require('../r10/results.json');
const fail=(x,m)=>{if(!x)throw Error(m)},sum=a=>a.reduce((x,y)=>x+y,0),w=t=>[362880,40320,5040,720,120,24,6,2,1,1][t.length],sort=C=>C.slice().sort().join(','),eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const k=(sec,id,C,M)=>JSON.stringify([sec,Array.isArray(id)?(sec==="small"?id[0]:id.slice(0,2)):id,sort(C),M]);
const inv=(s,role)=>[...s].map(x=>role.indexOf(x)).join(''),out=(s,role)=>[...s].map(x=>role[+x]).join('');
let reg=new Map;for(let [f,e]of A.F.entries()){let z=k(e.sec,e.id,e.C,e.M);fail(!reg.has(z),'duplicate representative');reg.set(z,f);}

const parts=(group,base='',d=D)=>d.parts[group].flatMap(([name])=>{let f=fs.readFileSync(base+name,'utf8');if(name.endsWith('.gz64'))f=f.trimEnd().split('\n').map(x=>zlib.gunzipSync(Buffer.from(x,'base64')).toString()).join('');return f.trimEnd().split('\n').map(JSON.parse)});
const p12=require('../r12/results.json'),p11=require('../r11/results.json'),ledger=parts('ledger','../r10/',P),native=new Map(parts('native').map(e=>[e[0],e])),edits=new Map(parts('edits').map(e=>[e[0],e])),old12=new Map(parts('native','../r12/',p12).map(e=>[e[0],e])),old11=new Map(parts('native','../r11/',p11).map(e=>[e[0],e])),exposed=new Map(parts('exposed')),exc=new Map(parts('exception')),fresh=new Map(parts('fresh')),curr=new Map;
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


let gain=0,oldEdited=0,edited=0,targets=0,open=0,inc=0,closed=0,stage=Array(8).fill(0),wins=[0,0,0,0],seen=new Map,seenopen=new Set,seenedit=new Set,covered=new Set,childBySite=new Set(R.section.map(e=>sort(e.phys))),np=0,ncommon=0,nexception=0,nfresh=0;
for(let [j,x] of exposed){let [C,m,roles]=A.J[j];C=C.split(',');let M=A.F[roles[0][0]].M;
 if(x.ap){fail(play(C,4,M,x.ap,C,z=>z)[0]===x.adv,'canonical exposed '+j);np++}
 if(x.sp){fail(play(C,4,M,x.sp,C,z=>z)[0]===x.sync,'common '+j);let common=new Set(x.sp[1].map(y=>JSON.stringify(y[1][0])));fail(common.size<=1,'not common');ncommon++}
 let e=exc.get(j),f=fresh.get(j);if(e.plan){fail(play(C,4,M,e.plan,C,z=>z)[0]===e.v,'exception '+j);nexception++}
 if(f?.final[2]){fail(play(C,4,M,f.final[2],C,z=>z)[0]===f.final[0],'fresh '+j);nfresh++}
}
for(let e of R.upper){
 const normalize=t=>inv(t,e.role),C=e.C.map(normalize),f=reg.get(k(e.sec,e.id,C,e.M));fail(f!==undefined,'missing parent');let a=A.F[f],j=curr.get(f),r=ledger[f],v11=old11.get(f)||[f,j.j,r[3],r[3],r[4],r[4],r[4]],v12=old12.get(f)||[f,j.j,v11[3],v11[3],v11[6],v11[6],v11[6],v11[6]];
 let [op,c]=type(e.t);fail(a.q[0]===op&&a.q[2]===c&&a.q[1]===normalize(e.q),'literal stem mismatch');
 for(let child of e.parts){let key=sort(child);fail(childBySite.has(key)&&!covered.has(key),'actual child ancestry lost');covered.add(key)}
 seen.set(f,(seen.get(f)||0)+1);stage[0]+=v12[3];stage[1]+=v12[7];
 let trans=s=>out(out(s,j.p),e.role);fail(sort(j.C.map(trans))===sort(e.C),'native renaming');
 if(v12[3]===v12[7]){fail(!native.has(f),'old exact entered');for(let k=2;k<=6;k++)stage[k]+=v12[7];stage[7]+=v12[3];continue}
 let nr=native.get(f);fail(nr&&nr[1]===j.j&&nr[2]===v12[3]&&nr[4]===v12[7]&&nr[3]<=nr[9]&&nr.slice(4,10).every((x,i,v)=>!i||x<=v[i-1]),'native mismatch');open++;inc+=e.C.length;seenopen.add(f);for(let k=2;k<=6;k++)stage[k]+=nr[k+3];stage[7]+=nr[3];closed+=nr[3]===nr[9];
 if(!edits.has(f)){fail(nr[3]===v12[3],'uncertified edit');continue}
 let ed=edits.get(f),plan=ed[8]==='exception'?exc.get(j.j).plan:ed[8]==='hull'?exposed.get(j.j).ap:fresh.get(j.j).final[2];
 fail(ed[6]===v12[3]&&ed[7]===nr[3]&&plan&&eq(plan[0].map((v,i)=>i===1?out(v,j.p):v),ed[9])&&ed[2]===a.sec&&eq(ed[3],a.id)&&ed[4]===a.m&&ed[5]===e.C.length,'edit source '+f);
 seenedit.add(f);let v=play(e.C,4,e.M,plan,j.C,trans);fail(eq(v,ed[10]),'wrong reward '+f+' '+v);
 wins=wins.map((x,i)=>x+v[i]);edited++;targets+=e.C.length;oldEdited+=v12[3];gain+=v[0]-v12[3];
}
fail(covered.size===R.section.length&&seen.size===A.F.length&&Array.from(seen).every(([f,n])=>n===A.F[f].m),'native coverage');
fail(seenopen.size===2251&&open===3442&&inc===150210&&seenedit.size===286&&closed===240,'native totals');
fail(eq(stage,[1197297,1314994,1314330,1310515,1309976,1309976,1295872,1198356]),'section stages '+stage);
fail(gain===1059&&edited===408&&eq(wins,[20090,9805,36,5935]),'final signed '+[gain,edited,wins]);
console.log(JSON.stringify({actualParents:R.upper.length,roles:seen.size,covered:covered.size,open,inc,closed,stage,edited,targets,oldEdited,wins,gain,recovery,np,ncommon,nexception,nfresh}));
