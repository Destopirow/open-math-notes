'use strict';
const fs=require('fs'),G=require('./groups.json'),A=require('./open-large.json'),D=require('./candidate4.json');
const ds='0123456789',ok=(x,s)=>{if(!x)throw Error(s)},eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b),W=x=>2*x.length;
function labels(C,q,mode,k){return C.map(t=>{
 if(mode==='R'){let z=[];for(let l=q.length;l>=2;l--){let n=0;for(let j=0;j+l<=q.length;j++)if(t.includes(q.slice(j,j+l)))n++;z.push(n)}return z.join(',')}
 if(mode==='G'){let a=0,b=0;for(let i=0;i<q.length;i++)if(q[i]===t[i])i<k?a++:b++;return 10*a+b}
 if(mode==='Y')return [...q].filter(d=>t.includes(d)).length;
 if(mode==='L'){let dp=Array(t.length+1).fill(0);for(let d of q){let prev=0;for(let j=1;j<=t.length;j++){let old=dp[j];dp[j]=d===t[j-1]?prev+1:Math.max(dp[j],dp[j-1]);prev=old}}return dp[t.length]}
 throw Error(mode)
})}
function partition(C,r){let H=new Map;for(let i=0;i<C.length;i++){let k=r[i];if(!H.has(k))H.set(k,[]);H.get(k).push(C[i])}return [...H.values()]}
function paid(C,q,op,k){let P=partition(C,labels(C,q,op,k));return 2*P.filter(g=>g.length===1).length}
function unique(C,questions){let M=new Map;for(let [q,op,k]of questions){let p=partition(C,labels(C,q,op,k));let key=JSON.stringify(p.map(g=>g.slice().sort().join(',')).sort());M.set(key,p)}return [...M.values()]}
const q1=[...ds].flatMap(d=>[[d,'Y',0],[d,'G',1]]);
let q2=[];for(let a of ds)for(let b of ds)for(let op of ['Y','G','R','L'])q2.push([a+b,op,1]);
function fresh(C){let best=Math.max(0,8-W(C));for(let [first,second]of [[q1,q2],[q2,q1]])for(let P of unique(C,first)){let v=0;for(let p of P){let a=Math.max(0,6-W(p));for(let S of unique(p,second))a=Math.max(a,2*S.filter(q=>q.length===1).length);v+=a}best=Math.max(best,v)}return best}
const remaining=G.filter(g=>g.val<g.upper),max=Math.max(...remaining.map(g=>g.m)),cohort=remaining.filter(g=>g.m===max),sum=Array(15).fill(0),seen=new Set;
ok(remaining.length===2350&&remaining.reduce((s,r)=>s+r.m,0)===4038&&cohort.length===32&&max===13,'cohort');let out=[];
for(let row of D.rows){let g=cohort.find(g=>eq(g.id,row.id)&&g.sec===row.sec);ok(g&&g.m===row.m&&g.val===row.old&&g.upper===row.oldUpper&&eq(g.C,row.C.slice().sort()),'previous certified group');ok(!seen.has(g.idx),'duplicate');seen.add(g.idx);let C=g.C;function score(q,op,k){return paid(C,q,op,k)}
 ok(C.every(t=>t.length===7&&new Set(t).size===7&&eq([...t].sort(),[...C[0]].sort())),'same support');
 ok(fresh(C)===row.F,'fresh exact');ok(score(row.R.word,'R',0)===row.R.opt,'R witness');ok(score(row.G.act[0],'G',row.G.act[1])===row.G.hi,'G witness');
 ok(Math.max(row.F,row.R.opt,row.G.hi,12)===row.exact&&row.old>=14,'all-mode max');let actual=A.filter(e=>e.sec===g.sec&&eq(e.id.slice(0,2),g.id.slice(0,2))&&e.C.includes(g.id[2])&&eq(e.C.slice().sort(),g.C)&&e.mass===g.W);
 ok(actual.length===13,'physical history multiplicity');let stat=[0,0,0,0,0];let found=[];
 for(let e of actual){ok(e.b===3&&e.M===1016,'physical balance');if(row.edit){let [op,q,k]=row.edit;ok(op==='R'&&q.length===9&&e.b-1-Number(!!(e.M&(1<<9)))===1,'new paid debit');let physical=[...q].map(d=>e.role[+d]).join('');let P=partition(e.phys,labels(e.phys,physical,op,k));let v=0;for(let p of P){if(p.length===1){v+=2;stat[2]++;}else{for(let t of p){let b=1,M=e.M;let support=[];function pay(q){b=Math.max(0,b-1-Number(!!(M&(1<<q.length))));M|=1<<q.length}
 for(let d of ds){pay(d);if(t.includes(d))support.push(d)}let tally=Object.fromEntries(support.map(d=>[d,0]));for(let i=0;i<support.length;i++)for(let j=i+1;j<support.length;j++){let a=support[i],c=support[j];pay(a+c);tally[t.indexOf(a)<t.indexOf(c)?c:a]++}ok(b===0&&support.sort((a,b)=>tally[a]-tally[b]).join('')===t,'safe zero recovery');stat[4]++;}}}ok(v===row.exact&&v>row.old,'edit score');stat[0]+=row.old;stat[1]+=v;found.push([e.site,e.id,e.role,physical,v]);}}
 let m=g.m;for(let [i,x]of [1,m,C.length*m,g.val*m,g.upper*m,row.exact*m,Number(!!row.edit),row.edit?m:0,row.edit?m*C.length:0,stat[0],stat[1],stat[2],stat[3],stat[4],W(C)*m].entries())sum[i]+=x;out.push({idx:row.idx,F:row.F,physical:actual.length,old:row.old,upper:row.oldUpper,exact:row.exact,grafts:found})}
ok(eq(sum,D.sum),'cohort totals '+JSON.stringify(sum));let perfect=D.rows.filter(r=>r.exact===W(r.C)).length*13;
let C=D.rows.find(r=>r.idx===58684).C, best=0;for(let i=0;i<1000;i++)best=Math.max(best,paid(C,'365910'+String(i).padStart(3,'0'),'R',0));ok(best===20,'shared suffix exact');
let diag=D.diag.forbiddenIndependent[3],map=new Map;for(let [t,q,k]of diag){ok(C.includes(t)&&q.startsWith('365910')&&labels([t],q,'R',0)[0].split(',').reverse().join(',')===D.diag.labels[k],'relaxed literal choice');map.set(t,k)}ok(map.size===42,'relax all worlds');let val=2*partition(C,C.map(t=>map.get(t))).filter(p=>p.length===1).length;ok(val===36,'relaxed value');
fs.writeFileSync('maxorbit-replay-details.json',JSON.stringify(out));console.log(JSON.stringify({sum,perfect,nonperfect:416-perfect,remaining:4038-416,conditional:[1191073+390,1225867-12792+8528],newLower:15454603+390,shared:best,forbidden:val},null,2));
