const fs=require('fs'),A=require('./author-index.json'),R=require('./native4.json'),D=require('./results.json');
const fail=(x,m)=>{if(!x)throw Error(m)},sum=a=>a.reduce((x,y)=>x+y,0),w=t=>[362880,40320,5040,720,120,24,6,2,1,1][t.length],sort=C=>C.slice().sort().join(','),eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const k=(sec,id,C,M)=>JSON.stringify([sec,Array.isArray(id)?(sec==="small"?id[0]:id.slice(0,2)):id,sort(C),M]);
const inv=(s,role)=>[...s].map(x=>role.indexOf(x)).join(''),out=(s,role)=>[...s].map(x=>role[+x]).join('');
let reg=new Map;for(let [f,e]of A.F.entries()){let z=k(e.sec,e.id,e.C,e.M);fail(!reg.has(z),'duplicate representative');reg.set(z,f);}
const parts=group=>D.parts[group].flatMap(([name])=>fs.readFileSync(name,'utf8').trimEnd().split('\n').map(JSON.parse));
const ledger=parts('ledger'),edits=new Map(parts('edits').map(e=>[e[0],e])),small=new Map(parts('small')),portfolio=new Map(parts('portfolio')),window=new Map(parts('window')),curr=new Map;
for(let [j,[C,m,rows]]of A.J.entries())for(let [f,p,old,t]of rows){fail(!curr.has(f),'dup J');curr.set(f,{j,C:C.split(','),p,old,t});}
let childBySite=new Map;for(let [i,e]of R.section.entries()){let key=sort(e.phys);fail(!childBySite.has(key),'child overlap');childBySite.set(key,i)}
function reply(op,q,c,t){
 if(op==='Y')return [...q].filter(d=>t.includes(d)).length;
 if(op==='R'){let a=[];for(let n=2;n<=q.length;n++){let v=0;for(let i=0;i+n<=q.length;i++)v+=t.includes(q.slice(i,i+n));a.push(v)}return a.join(',')}
 if(op==='L'){let dp=new Uint8Array(t.length+1);for(let x of q){let a=0;for(let j=1;j<=t.length;j++){let b=dp[j];dp[j]=Math.max(dp[j],dp[j-1],a+Number(x===t[j-1]));a=b}}return dp[t.length]}
 fail(op==='G'&&(q.length===1?c===0:c>0&&c<q.length),'G cut');let a=0,b=0;for(let j=0;j<q.length;j++)if(q[j]===t[j]){if(j<c)a++;else b++}return a+','+b
}
function type(t){return t<=136?['G',t===128?0:t-128]:[t===137?'Y':t===138?'L':'R',0]}
function settle(C,b,M){let a=C.reduce((a,t)=>w(a)>=w(t)?a:t),score=(b+1)*w(a)-sum(C.map(w));if(score>0)return [score,1,C.length-1,0];for(let t of C){let rem=b,paid=M;function ask(op,q,c){rem=Math.max(0,rem-1-Number(!!(paid&(1<<q.length))));paid|=1<<q.length;return reply(op,q,c,t)}
let known=[...'0123456789'].filter(d=>ask('Y',d,0)===1),freq=Object.fromEntries(known.map(x=>[x,0]));for(let i=0;i<known.length;i++)for(let j=i+1;j<known.length;j++){let v=ask('L',known[i]+known[j],0);fail(v===1||v===2,'physical safe order');freq[v===2?known[j]:known[i]]++}fail(rem===0&&known.sort((a,b)=>freq[a]-freq[b]).join('')===t,'safe zero')}
return [0,0,0,C.length]}
function play(C,b,M,plan,canon,trans){if(!plan)return settle(C,b,M);let [[op,q,c],children]=plan;q=trans(q);let fee=1+Number(!!(M&(1<<q.length)));fail(/^[0-9]{1,9}$/.test(q)&&b>=fee,'legal paid action');let cells=new Map();for(let t of C){let r=reply(op,q,c,t);if(!cells.has(r))cells.set(r,[]);cells.get(r).push(t)}
let next=new Map;for(let [i,p]of children){let t=trans(canon[i]);fail(C.includes(t),'not in subgroup');let lab=reply(op,q,c,t);fail(!next.has(lab),'nonphysical branch');next.set(lab,p)}
let v=[0,0,0,0];for(let [r,T]of cells){let a=play(T,b-fee,M|(1<<q.length),next.get(r),canon,trans);a.forEach((x,i)=>v[i]+=x)}return v}
let same=[0,0,0,0,0],priceGain=0;function partSig(C,op,q,c){let a=new Map;return C.map(t=>{let z=reply(op,q,c,t);if(!a.has(z))a.set(z,a.size);return a.get(z)}).join(",")}
let wins=[0,0,0,0],old=0,edited=0,targets=0,covered=new Set,seen=new Map,actualGain=0,fullOld=0,by={},childCount=0;
for(let e of R.upper){
 const normalize=t=>inv(t,e.role),C=e.C.map(normalize),f=reg.get(k(e.sec,e.id,C,e.M));fail(f!==undefined,'missing parent '+JSON.stringify([e.sec,e.id,C.length,e.role]));
 let a=A.F[f],j=curr.get(f),r=ledger[f];fail(r[0]===f&&r[1]===j.j&&r[2]===a.old&&r[2]===j.old,'ledger');
 let [op,c]=type(e.t);fail(a.q[0]===op&&a.q[2]===c&&a.q[1]===normalize(e.q),'literal stem mismatch');
 let seenLocal=new Set;
 for(let child of e.parts){let key=sort(child),z=childBySite.get(key);fail(z!==undefined&&!covered.has(z),'actual child ancestry lost');covered.add(z);
 let v=sort(child.map(normalize)),i=a.ids.find(i=>sort(A.E[i][2])===v);fail(i!==undefined&&!seenLocal.has(i),'child role mismatch');seenLocal.add(i);childCount++}
 fail(seenLocal.size===a.ids.length,'missing children');
 seen.set(f,(seen.get(f)||0)+1);fullOld+=a.old;const m=Math.log2(1016^e.M),B=by[m]??=[0,0,0,0];B[0]++;B[1]+=e.parts.length;B[2]+=e.C.length;B[3]+=a.old;
 let trans=s=>out(out(s,j.p),e.role);fail(sort(j.C.map(trans))===sort(e.C),'native question renaming');
 if(!edits.has(f))continue;let ed=edits.get(f);let src=({small,portfolio,exchange:window})[ed[6]].get(ed[7]);fail(src&&src.v===ed[5]&&ed[4]===a.old,'edit source');
 let v=play(e.C,4,e.M,src.plan,j.C,trans);same[0]++;if(src.plan){let [kind,q,cut]=src.plan[0];q=trans(q);same[1]+=q.length===e.q.length;let match=partSig(e.C,op,e.q,c)===partSig(e.C,kind,q,cut);if(match){same[2]++;same[3]+=q.length===e.q.length;priceGain+=v[0]-a.old;fail(q.length===2&&e.q.length===3,"price effect");}same[4]+=!!(e.M&(1<<q.length));}fail(eq(v,ed[8]),'wrong reward f='+f+' '+v+' vs '+ed[8]);wins=wins.map((x,i)=>x+v[i]);edited++;targets+=e.C.length;old+=a.old;actualGain+=v[0]-a.old;
}
fail(covered.size===R.section.length&&seen.size===A.F.length&&Array.from(seen).every(([f,n])=>n===A.F[f].m),'full native coverage');
fail(fullOld===1192990&&actualGain===2223&&old===25232&&edited===812&&targets===9531&&eq(wins,[27455,8680,74,777]),'final signed total');
console.log(JSON.stringify({actualParents:R.upper.length,roles:seen.size,childCount,fullOld,edited,targets,old,wins,actualGain,by,same,priceGain}));
